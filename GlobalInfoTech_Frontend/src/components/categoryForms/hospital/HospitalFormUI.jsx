import React from "react";
import {
    addArrayItem,
    updateArrayItem,
} from "../../formServices/commonFormServices";
import { doctorTemplate } from "../../formServices/hospitalFormServices";
import Section from "../../ui/Section";
import Input from "../../ui/Input";
import Grid from "../../ui/Grid";
const HospitalFormUI = ({ formData, setFormData }) => (
    <Section title="Doctors Information">
        {formData.doctors.map((doc, index) => (
            <div key={index} className="border p-4 rounded space-y-3">
                <Grid>
                    <Input
                        placeholder="Doctor Name"
                        value={doc.doctorName}
                        onChange={(v) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "doctors",
                                index,
                                "doctorName",
                                v
                            )
                        }
                    />
                    <Input
                        placeholder="Specialization"
                        value={doc.specialization}
                        onChange={(v) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "doctors",
                                index,
                                "specialization",
                                v
                            )
                        }
                    />
                    <Input
                        placeholder="Experience (years)"
                        value={doc.experience}
                        onChange={(v) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "doctors",
                                index,
                                "experience",
                                v
                            )
                        }
                    />
                    <Input
                        placeholder="Consultation Fee"
                        value={doc.consultationFee}
                        onChange={(v) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "doctors",
                                index,
                                "consultationFee",
                                v
                            )
                        }
                    />
                </Grid>

                <input
                    type="file"
                    className="input"
                    onChange={(e) =>
                        updateArrayItem(
                            formData,
                            setFormData,
                            "doctors",
                            index,
                            "photo",
                            e.target.files[0]
                        )
                    }
                />
            </div>
        ))}

        <button
            type="button"
            onClick={() =>
                addArrayItem(formData, setFormData, "doctors", doctorTemplate)
            }
            className="px-4 py-2 bg-blue-600 text-white rounded"
        >
            + Add Doctor
        </button>
    </Section>
);

export default HospitalFormUI;