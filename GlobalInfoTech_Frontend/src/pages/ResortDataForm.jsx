import React, { useState } from "react";
import clientIntakeData from "./client_intake_data";

const ResortDataForm = () => {
  const [formData, setFormData] = useState(clientIntakeData);

  /* ---------------- GENERIC UPDATE HELPERS ---------------- */

  const updateSection = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const updateNested = (section, parent, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [parent]: {
          ...prev[section][parent],
          [field]: value,
        },
      },
    }));
  };

  const toggleArrayValue = (section, field, value) => {
    const arr = formData[section][field] || [];
    const updated = arr.includes(value)
      ? arr.filter((v) => v !== value)
      : [...arr, value];
    updateSection(section, field, updated);
  };

  const handleFileUpload = (section, field, files) => {
    updateSection(section, field, Array.from(files));
  };

  /* ---------------- ROOM HANDLERS ---------------- */

  const updateRoom = (index, field, value) => {
    const updated = [...formData.roomDetails];
    updated[index][field] = value;
    setFormData({ ...formData, roomDetails: updated });
  };

  const updateRoomPricing = (index, field, value) => {
    const updated = [...formData.roomDetails];
    updated[index].pricing[field] = value;
    setFormData({ ...formData, roomDetails: updated });
  };

  const addRoom = () => {
    setFormData({
      ...formData,
      roomDetails: [
        ...formData.roomDetails,
        {
          roomName: "",
          roomDescription: "",
          roomSize: "",
          maximumOccupancy: "",
          bedType: "",
          numberOfRooms: "",
          pricing: {
            weekdayPrice: "",
            weekendPrice: "",
            seasonalPrice: "",
            extraBedPrice: "",
          },
          roomAmenities: [],
          roomImages: [],
        },
      ],
    });
  };

  const removeRoom = (index) => {
    setFormData({
      ...formData,
      roomDetails: formData.roomDetails.filter((_, i) => i !== index),
    });
  };

  /* ---------------- PACKAGE HANDLERS ---------------- */

  const updatePackage = (index, field, value) => {
    const updated = [...formData.packagesAndOffers];
    updated[index][field] = value;
    setFormData({ ...formData, packagesAndOffers: updated });
  };

  const addPackage = () => {
    setFormData({
      ...formData,
      packagesAndOffers: [
        ...formData.packagesAndOffers,
        {
          packageName: "",
          packageDescription: "",
          inclusions: "",
          price: "",
          validityDates: "",
        },
      ],
    });
  };

  /* ---------------- TESTIMONIAL HANDLERS ---------------- */

  const updateTestimonial = (index, field, value) => {
    const updated = [...formData.testimonialsAndReviews];
    updated[index][field] = value;
    setFormData({ ...formData, testimonialsAndReviews: updated });
  };

  const addTestimonial = () => {
    setFormData({
      ...formData,
      testimonialsAndReviews: [
        ...formData.testimonialsAndReviews,
        {
          guestName: "",
          rating: "",
          reviewText: "",
          googleReviewLink: "",
        },
      ],
    });
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("FINAL DATA:", formData);
    alert("Form Submitted Successfully!");
  };

  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-10 text-center">
          Resort Client Intake Form
        </h1>

        <form onSubmit={handleSubmit} className="space-y-14">

          {/* BASIC INFO */}
          <Section title="Basic Resort Information">
            <Grid>
              <Input label="Resort Name"
                value={formData.basicResortInformation.resortName}
                onChange={(v) => updateSection("basicResortInformation", "resortName", v)} />
              <Input label="Tagline"
                value={formData.basicResortInformation.tagline}
                onChange={(v) => updateSection("basicResortInformation", "tagline", v)} />
              <Input label="Year Established"
                value={formData.basicResortInformation.yearEstablished}
                onChange={(v) => updateSection("basicResortInformation", "yearEstablished", v)} />
              <Input label="Resort Category"
                value={formData.basicResortInformation.resortCategory}
                onChange={(v) => updateSection("basicResortInformation", "resortCategory", v)} />
              <Input label="Star Rating"
                value={formData.basicResortInformation.starRating}
                onChange={(v) => updateSection("basicResortInformation", "starRating", v)} />
              <Textarea label="About Resort"
                value={formData.basicResortInformation.aboutResort}
                onChange={(v) => updateSection("basicResortInformation", "aboutResort", v)} />
            </Grid>
          </Section>

          {/* LOCATION & CONTACT */}
          <Section title="Location & Contact Details">
            <Grid>
              <Input label="Complete Address"
                value={formData.locationAndContactDetails.completeAddress}
                onChange={(v) => updateSection("locationAndContactDetails", "completeAddress", v)} />
              <Input label="Google Maps Link"
                value={formData.locationAndContactDetails.googleMapsLink}
                onChange={(v) => updateSection("locationAndContactDetails", "googleMapsLink", v)} />
              <Input label="Contact Number"
                value={formData.locationAndContactDetails.contactNumber}
                onChange={(v) => updateSection("locationAndContactDetails", "contactNumber", v)} />
              <Input label="WhatsApp Number"
                value={formData.locationAndContactDetails.whatsappNumber}
                onChange={(v) => updateSection("locationAndContactDetails", "whatsappNumber", v)} />
              <Input label="Email Address"
                value={formData.locationAndContactDetails.emailAddress}
                onChange={(v) => updateSection("locationAndContactDetails", "emailAddress", v)} />
              <Input label="Instagram"
                value={formData.locationAndContactDetails.socialMedia.instagram}
                onChange={(v) => updateNested("locationAndContactDetails", "socialMedia", "instagram", v)} />
              <Input label="Facebook"
                value={formData.locationAndContactDetails.socialMedia.facebook}
                onChange={(v) => updateNested("locationAndContactDetails", "socialMedia", "facebook", v)} />
              <Input label="YouTube"
                value={formData.locationAndContactDetails.socialMedia.youtube}
                onChange={(v) => updateNested("locationAndContactDetails", "socialMedia", "youtube", v)} />
            </Grid>
          </Section>

          {/* BOOKING & STAY POLICIES */}
          <Section title="Booking & Stay Policies">

            <div className="grid md:grid-cols-2 gap-4">
              {Object.keys(formData.bookingAndStayPolicies).map((key) => (
                <div key={key}>
                  <label className="block mb-1 font-medium">
                    {formatLabel(key)}
                  </label>

                  <input
                    type="file"
                    onChange={(e) =>
                      updateSection(
                        "bookingAndStayPolicies",
                        key,
                        Array.from(e.target.files)
                      )
                    }
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              ))}
            </div>

          </Section>
          {/* AMENITIES */}
          <Section title="Resort Amenities">
            <div className="grid md:grid-cols-3 gap-3">
              {formData.resortAmenitiesAndFacilities.amenitiesList.map(item => (
                <Checkbox
                  key={item}
                  label={item}
                  onChange={() => toggleArrayValue(
                    "resortAmenitiesAndFacilities",
                    "additionalAmenities",
                    item
                  )}
                />
              ))}
            </div>
          </Section>

          {/* FOOD & DINING */}
          <Section title="Food & Dining">
            <Grid>
              {Object.keys(formData.foodAndDining).map((key) => (
                <Input key={key}
                  label={formatLabel(key)}
                  value={formData.foodAndDining[key]}
                  onChange={(v) => updateSection("foodAndDining", key, v)} />
              ))}
            </Grid>
          </Section>

          {/* ROOMS */}
          <Section title="Room Details">
            {formData.roomDetails.map((room, index) => (
              <div key={index} className="border p-6 rounded-lg space-y-4">
                <Grid>
                  {["roomName", "roomDescription", "roomSize", "maximumOccupancy", "bedType", "numberOfRooms"]
                    .map(field => (
                      <Input key={field}
                        label={formatLabel(field)}
                        value={room[field]}
                        onChange={(v) => updateRoom(index, field, v)} />
                    ))}
                </Grid>

                <h4 className="font-semibold">Pricing</h4>
                <Grid>
                  {Object.keys(room.pricing).map(field => (
                    <Input key={field}
                      label={formatLabel(field)}
                      value={room.pricing[field]}
                      onChange={(v) => updateRoomPricing(index, field, v)} />
                  ))}
                </Grid>

                <FileInput
                  label="Room Images"
                  multiple
                  onChange={(files) => updateRoom(index, "roomImages", files)}
                />

                <button type="button"
                  onClick={() => removeRoom(index)}
                  className="text-red-500">
                  Remove Room
                </button>
              </div>
            ))}
            <button type="button"
              onClick={addRoom}
              className="px-4 py-2 bg-blue-600 text-white rounded-md">
              + Add Room
            </button>
          </Section>

          {/* PACKAGES */}
          <Section title="Packages & Offers">
            {formData.packagesAndOffers.map((pkg, index) => (
              <div key={index} className="border p-6 rounded-lg space-y-4">
                <Grid>
                  {Object.keys(pkg).map(field => (
                    <Input key={field}
                      label={formatLabel(field)}
                      value={pkg[field]}
                      onChange={(v) => updatePackage(index, field, v)} />
                  ))}
                </Grid>
              </div>
            ))}
            <button type="button"
              onClick={addPackage}
              className="px-4 py-2 bg-blue-600 text-white rounded-md">
              + Add Package
            </button>
          </Section>

          {/* TESTIMONIALS */}
          <Section title="Testimonials">
            {formData.testimonialsAndReviews.map((t, index) => (
              <div key={index} className="border p-6 rounded-lg space-y-4">
                <Grid>
                  {Object.keys(t).map(field => (
                    <Input key={field}
                      label={formatLabel(field)}
                      value={t[field]}
                      onChange={(v) => updateTestimonial(index, field, v)} />
                  ))}
                </Grid>
              </div>
            ))}
            <button type="button"
              onClick={addTestimonial}
              className="px-4 py-2 bg-blue-600 text-white rounded-md">
              + Add Testimonial
            </button>
          </Section>

          {/* BRANDING */}
          <Section title="Branding & Technical Assets">
            <Grid>
              <FileInput
                label="Upload Logo"
                onChange={(files) => updateSection(
                  "brandingAndTechnicalAssets",
                  "logoProvided",
                  files
                )}
              />
              {["fontPreference", "domainName", "hostingDetails"]
                .map(field => (
                  <Input key={field}
                    label={formatLabel(field)}
                    value={formData.brandingAndTechnicalAssets[field]}
                    onChange={(v) => updateSection(
                      "brandingAndTechnicalAssets",
                      field,
                      v
                    )}
                  />
                ))}
            </Grid>
          </Section>

          {/* ADMIN PANEL */}
          <Section title="Admin Panel Requirements">
            <div className="grid md:grid-cols-3 gap-3">
              {Object.keys(formData.adminPanelRequirements)
                .filter(k => k !== "additionalRequirements")
                .map(key => (
                  <Checkbox key={key}
                    label={formatLabel(key)}
                    checked={formData.adminPanelRequirements[key]}
                    onChange={() => updateSection(
                      "adminPanelRequirements",
                      key,
                      !formData.adminPanelRequirements[key]
                    )}
                  />
                ))}
            </div>
            <Textarea
              label="Additional Requirements"
              value={formData.adminPanelRequirements.additionalRequirements}
              onChange={(v) => updateSection(
                "adminPanelRequirements",
                "additionalRequirements",
                v
              )}
            />
          </Section>

          {/* DECLARATION */}
          <Section title="Client Declaration">
            <Grid>
              {Object.keys(formData.clientDeclaration).map(key => (
                <Input key={key}
                  type={key === "date" ? "date" : "text"}
                  label={formatLabel(key)}
                  value={formData.clientDeclaration[key]}
                  onChange={(v) => updateSection("clientDeclaration", key, v)}
                />
              ))}
            </Grid>
          </Section>

          <div className="text-center">
            <button className="px-10 py-3 bg-green-600 text-white rounded-lg text-lg">
              Submit Form
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

/* ================= REUSABLE COMPONENTS ================= */

const Section = ({ title, children }) => (
  <section>
    <h2 className="text-xl font-semibold mb-6 border-b pb-2">{title}</h2>
    {children}
  </section>
);

const Grid = ({ children }) => (
  <div className="grid md:grid-cols-2 gap-4">{children}</div>
);

const Input = ({ label, type = "text", value, onChange }) => (
  <div>
    <label className="block mb-1 font-medium">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>
);

const Textarea = ({ label, value, onChange }) => (
  <div className="col-span-2">
    <label className="block mb-1 font-medium">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
    />
  </div>
);

const Checkbox = ({ label, checked, onChange }) => (
  <label className="flex items-center space-x-2">
    <input type="checkbox" checked={checked} onChange={onChange} />
    <span>{label}</span>
  </label>
);

const FileInput = ({ label, multiple, onChange }) => (
  <div>
    <label className="block mb-1 font-medium">{label}</label>
    <input
      type="file"
      multiple={multiple}
      onChange={(e) => onChange(Array.from(e.target.files))}
      className="w-full"
    />
  </div>
);

const formatLabel = (key) =>
  key.replace(/([A-Z])/g, " $1")
    .replace(/^./, str => str.toUpperCase());

export default ResortDataForm;
