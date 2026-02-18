// create ResortDataForm.jsx with tailwindcss using "// client_intake_data.js

const clientIntakeData = {
    basicResortInformation: {
        resortName: "",
        tagline: "",
        aboutResort: "",
        yearEstablished: "",
        resortCategory: "",
        starRating: ""
    },

    locationAndContactDetails: {
        completeAddress: "",
        googleMapsLink: "",
        contactNumber: "",
        whatsappNumber: "",
        emailAddress: "",
        socialMedia: {
            instagram: "",
            facebook: "",
            youtube: ""
        }
    },

    roomDetails: [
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
                extraBedPrice: ""
            },
            roomAmenities: [],
            roomImages: []
        }
    ],

    bookingAndStayPolicies: {
        checkInTime: "",
        checkOutTime: "",
        minimumStay: "",
        childPolicy: "",
        petPolicy: "",
        idProofRequired: "",
        gstApplicable: "",
        advancePayment: "",
        cancellationPolicy: ""
    },

    resortAmenitiesAndFacilities: {
        amenitiesList: [
            "Swimming Pool",
            "Restaurant",
            "Bar",
            "Spa",
            "Gym",
            "Parking",
            "Wi-Fi",
            "Conference Hall",
            "Banquet / Wedding Lawn",
            "Kids Play Area",
            "Indoor Games",
            "Outdoor Games",
            "Bonfire",
            "DJ / Music",
            "Power Backup",
            "Wheelchair Access"
        ],
        additionalAmenities: []
    },

    packagesAndOffers: [
        {
            packageName: "",
            packageDescription: "",
            inclusions: "",
            price: "",
            validityDates: ""
        }
    ],

    activitiesAndExperiences: {
        activitiesOffered: [],
        additionalCharges: "",
        media: {
            images: [],
            videos: []
        }
    },

    foodAndDining: {
        restaurantName: "",
        cuisineTypes: [],
        vegNonVeg: "",
        complimentaryBreakfast: "",
        menuAvailable: ""
    },

    galleryContent: {
        images: [],
        videosOrReels: []
    },

    testimonialsAndReviews: [
        {
            guestName: "",
            rating: "",
            reviewText: "",
            googleReviewLink: ""
        }
    ],

    legalAndPaymentDetails: {
        gstNumber: "",
        privacyPolicy: "",
        termsAndConditions: "",
        paymentGatewayPreference: ""
    },

    brandingAndTechnicalAssets: {
        logoProvided: "",
        brandColors: [],
        fontPreference: "",
        domainName: "",
        hostingDetails: ""
    },

    adminPanelRequirements: {
        manageRooms: false,
        updatePricing: false,
        blockDates: false,
        viewBookings: false,
        downloadInvoices: false,
        manageOffers: false,
        userManagement: false,
        additionalRequirements: ""
    },

    additionalNotes: "",

    clientDeclaration: {
        clientName: "",
        signature: "",
        date: ""
    }
};

export default clientIntakeData;