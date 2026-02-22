export const businessFormConfig = {
  "Hospitality & Travel": {
    rooms: {
      title: "Room Details",
      template: {
        roomName: "",
        roomType: "",
        price: "",
        occupancy: "",
        amenities: "",
        images: [],
      },
      fields: [
        { name: "roomName", label: "Room Name", type: "text" },
        { name: "roomType", label: "Room Type", type: "text" },
        { name: "price", label: "Price Per Night", type: "number" },
        { name: "occupancy", label: "Max Occupancy", type: "number" },
        { name: "amenities", label: "Amenities", type: "textarea" },
        { name: "images", label: "Room Images", type: "file", multiple: true },
      ],
    },
  },

  "Education & Training": {
    courses: {
      title: "Courses Offered",
      template: {
        courseName: "",
        duration: "",
        fees: "",
        description: "",
      },
      fields: [
        { name: "courseName", label: "Course Name", type: "text" },
        { name: "duration", label: "Duration", type: "text" },
        { name: "fees", label: "Fees", type: "number" },
        { name: "description", label: "Description", type: "textarea" },
      ],
    },
  },

  "Health & Medical": {
    doctors: {
      title: "Doctors Information",
      template: {
        name: "",
        specialization: "",
        experience: "",
        fee: "",
        photo: null,
      },
      fields: [
        { name: "name", label: "Doctor Name", type: "text" },
        { name: "specialization", label: "Specialization", type: "text" },
        { name: "experience", label: "Experience (years)", type: "number" },
        { name: "fee", label: "Consultation Fee", type: "number" },
        { name: "photo", label: "Photo", type: "file" },
      ],
    },
  },
};