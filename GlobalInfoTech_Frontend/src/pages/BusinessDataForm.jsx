import React, { useState } from "react";
import clientData from "./business_client_intake_data";

const BusinessDataForm = ({ category, businessType }) => {
  const [formData, setFormData] = useState({
    ...clientData,
    basicInformation: {
      ...clientData.basicInformation,
      category,
      businessType,
    },
  });

  const isHotel =
    category === "Hospitality & Travel" &&
    ["Hotel", "Resort", "Guest House", "Homestay"].includes(businessType);

  const isSchool =
    category === "Education & Training";

  const isClinic =
    category === "Health & Medical";

  const addDoctor = () => {
    setFormData((prev) => ({
      ...prev,
      doctors: [
        ...prev.doctors,
        {
          doctorName: "",
          specialization: "",
          experience: "",
          consultationFee: "",
          photo: null,
        },
      ],
    }));
  };

  const updateDoctor = (index, field, value) => {
    const updated = [...formData.doctors];
    updated[index][field] = value;
    setFormData({ ...formData, doctors: updated });
  };

  const addCourse = () => {
    setFormData((prev) => ({
      ...prev,
      courses: [
        ...prev.courses,
        {
          courseName: "",
          duration: "",
          fees: "",
          description: "",
        },
      ],
    }));
  };

  const updateCourse = (index, field, value) => {
    const updated = [...formData.courses];
    updated[index][field] = value;
    setFormData({ ...formData, courses: updated });
  };


  const addRoom = () => {
    setFormData((prev) => ({
      ...prev,
      rooms: [
        ...prev.rooms,
        {
          roomName: "",
          roomType: "",
          price: "",
          maxOccupancy: "",
          amenities: "",
          images: [],
        },
      ],
    }));
  };

  const updateRoom = (index, field, value) => {
    const updated = [...formData.rooms];
    updated[index][field] = value;
    setFormData({ ...formData, rooms: updated });
  };

  const removeRoom = (index) => {
    setFormData({
      ...formData,
      rooms: formData.rooms.filter((_, i) => i !== index),
    });
  };

  const updateSection = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleFileUpload = (section, field, files) => {
    updateSection(section, field, Array.from(files));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("BUSINESS FORM DATA 👉", formData);
    alert("Business Data Submitted!");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12 mt-20">

      {/* BASIC INFO */}
      <Section title="Basic Business Information">
        <Grid>
          <Input
            placeholder="Business Name"
            value={formData.basicInformation.businessName}
            onChange={(v) =>
              updateSection("basicInformation", "businessName", v)
            }
          />
          <Input
            placeholder="Tagline"
            value={formData.basicInformation.tagline}
            onChange={(v) =>
              updateSection("basicInformation", "tagline", v)
            }
          />
          <Input
            placeholder="Year Established"
            value={formData.basicInformation.yearEstablished}
            onChange={(v) =>
              updateSection("basicInformation", "yearEstablished", v)
            }
          />
          <Input
            placeholder="Category"
            value={category}
            disabled
          />
          <Input
            placeholder="Business Type"
            value={businessType}
            disabled
          />
          <textarea
            className="input col-span-2"
            placeholder="About Business"
            value={formData.basicInformation.aboutBusiness}
            onChange={(e) =>
              updateSection(
                "basicInformation",
                "aboutBusiness",
                e.target.value
              )
            }
          />
        </Grid>
      </Section>

      {/* CONTACT */}
      <Section title="Location & Contact">
        <Grid>
          <Input
            placeholder="Complete Address"
            value={formData.locationAndContact.address}
            onChange={(v) =>
              updateSection("locationAndContact", "address", v)
            }
          />
          <Input
            placeholder="Google Map Link"
            value={formData.locationAndContact.googleMapLink}
            onChange={(v) =>
              updateSection("locationAndContact", "googleMapLink", v)
            }
          />
          <Input
            placeholder="Phone Number"
            value={formData.locationAndContact.phone}
            onChange={(v) =>
              updateSection("locationAndContact", "phone", v)
            }
          />
          <Input
            placeholder="WhatsApp Number"
            value={formData.locationAndContact.whatsapp}
            onChange={(v) =>
              updateSection("locationAndContact", "whatsapp", v)
            }
          />
          <Input
            placeholder="Email"
            value={formData.locationAndContact.email}
            onChange={(v) =>
              updateSection("locationAndContact", "email", v)
            }
          />
          <Input
            placeholder="Website"
            value={formData.locationAndContact.website}
            onChange={(v) =>
              updateSection("locationAndContact", "website", v)
            }
          />
        </Grid>
      </Section>

      {isClinic && (
        <Section title="Doctors Information">
          {formData.doctors.map((doc, index) => (
            <div key={index} className="border p-4 rounded-lg space-y-3">
              <Grid>
                <Input
                  placeholder="Doctor Name"
                  value={doc.doctorName}
                  onChange={(v) => updateDoctor(index, "doctorName", v)}
                />
                <Input
                  placeholder="Specialization"
                  value={doc.specialization}
                  onChange={(v) =>
                    updateDoctor(index, "specialization", v)
                  }
                />
                <Input
                  placeholder="Experience (years)"
                  value={doc.experience}
                  onChange={(v) => updateDoctor(index, "experience", v)}
                />
                <Input
                  placeholder="Consultation Fee"
                  value={doc.consultationFee}
                  onChange={(v) =>
                    updateDoctor(index, "consultationFee", v)
                  }
                />
              </Grid>

              <input
                type="file"
                className="input"
                onChange={(e) =>
                  updateDoctor(index, "photo", e.target.files[0])
                }
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addDoctor}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            + Add Doctor
          </button>
        </Section>
      )}

      {isSchool && (
        <Section title="Courses Offered">
          {formData.courses.map((course, index) => (
            <div key={index} className="border p-4 rounded-lg space-y-3">
              <Grid>
                <Input
                  placeholder="Course Name"
                  value={course.courseName}
                  onChange={(v) => updateCourse(index, "courseName", v)}
                />
                <Input
                  placeholder="Duration"
                  value={course.duration}
                  onChange={(v) => updateCourse(index, "duration", v)}
                />
                <Input
                  placeholder="Fees"
                  value={course.fees}
                  onChange={(v) => updateCourse(index, "fees", v)}
                />
              </Grid>

              <textarea
                className="input"
                placeholder="Course Description"
                value={course.description}
                onChange={(e) =>
                  updateCourse(index, "description", e.target.value)
                }
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addCourse}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            + Add Course
          </button>
        </Section>
      )}

      {isHotel && (
        <Section title="Room Details">
          {formData.rooms.map((room, index) => (
            <div key={index} className="border p-4 rounded-lg space-y-3">
              <Grid>
                <Input
                  placeholder="Room Name"
                  value={room.roomName}
                  onChange={(v) => updateRoom(index, "roomName", v)}
                />
                <Input
                  placeholder="Room Type (AC/Non-AC)"
                  value={room.roomType}
                  onChange={(v) => updateRoom(index, "roomType", v)}
                />
                <Input
                  placeholder="Price Per Night"
                  value={room.price}
                  onChange={(v) => updateRoom(index, "price", v)}
                />
                <Input
                  placeholder="Max Occupancy"
                  value={room.maxOccupancy}
                  onChange={(v) => updateRoom(index, "maxOccupancy", v)}
                />
              </Grid>

              <textarea
                className="input"
                placeholder="Room Amenities"
                value={room.amenities}
                onChange={(e) =>
                  updateRoom(index, "amenities", e.target.value)
                }
              />

              <input
                type="file"
                multiple
                className="input"
                onChange={(e) =>
                  updateRoom(index, "images", Array.from(e.target.files))
                }
              />

              <button
                type="button"
                className="text-red-500"
                onClick={() => removeRoom(index)}
              >
                Remove Room
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={addRoom}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            + Add Room
          </button>
        </Section>
      )}


      {/* GALLERY */}
      <Section title="Business Gallery">
        <input
          type="file"
          multiple
          accept="image/*"
          className="input"
          onChange={(e) =>
            handleFileUpload("gallery", "gallery", e.target.files)
          }
        />
      </Section>

      {/* DOCUMENTS */}
      <Section title="Legal & Documents">
        {/* <Grid>
          <Input
            placeholder="GST Number"
            value={formData.legalAndDocuments.gstNumber}
            onChange={(v) =>
              updateSection("legalAndDocuments", "gstNumber", v)
            }
          />
          <Input
            placeholder="Registration Number"
            value={formData.legalAndDocuments.registrationNumber}
            onChange={(v) =>
              updateSection("legalAndDocuments", "registrationNumber", v)
            }
          />
        </Grid> */}

        <input
          type="file"
          multiple
          className="input"
          onChange={(e) =>
            handleFileUpload(
              "legalAndDocuments",
              "businessLicense",
              e.target.files
            )
          }
        />
      </Section>

      {/* DECLARATION */}
      <Section title="Client Declaration">
        <Grid>
          <Input
            placeholder="Client Name"
            value={formData.clientDeclaration.clientName}
            onChange={(v) =>
              updateSection("clientDeclaration", "clientName", v)
            }
          />
          <Input
            type="date"
            value={formData.clientDeclaration.date}
            onChange={(v) =>
              updateSection("clientDeclaration", "date", v)
            }
          />
          <Input
            placeholder="Signature"
            value={formData.clientDeclaration.signature}
            onChange={(v) =>
              updateSection("clientDeclaration", "signature", v)
            }
          />
        </Grid>
      </Section>

      <div className="text-center">
        <button className="px-8 py-3 bg-green-600 text-white rounded-lg">
          Submit Business Form
        </button>
      </div>
    </form>
  );
};

export default BusinessDataForm;

/* ---------------- REUSABLE UI ---------------- */

const Section = ({ title, children }) => (
  <section>
    <h2 className="text-xl font-semibold mb-6 border-b pb-2">
      {title}
    </h2>
    {children}
  </section>
);

const Grid = ({ children }) => (
  <div className="grid md:grid-cols-2 gap-4">{children}</div>
);

const Input = ({ type = "text", placeholder, value, onChange, disabled }) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    disabled={disabled}
    onChange={(e) => onChange?.(e.target.value)}
    className="input"
  />
);
