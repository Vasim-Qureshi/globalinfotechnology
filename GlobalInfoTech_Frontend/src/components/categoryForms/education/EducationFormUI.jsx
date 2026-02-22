import React from "react";
import {
    addArrayItem,
    updateArrayItem,
} from "../../formServices/commonFormServices";
import { courseTemplate } from "../../formServices/educationFormServices";
import Section from "../../ui/Section";
import Input from "../../ui/Input";
import Grid from "../../ui/Grid";

const EducationFormUI = ({ formData, setFormData }) => (
    <Section title="Courses Offered">
        {formData.courses.map((course, index) => (
            <div key={index} className="border p-4 rounded space-y-3">
                <Grid>
                    <Input
                        placeholder="Course Name"
                        value={course.courseName}
                        onChange={(v) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "courses",
                                index,
                                "courseName",
                                v
                            )
                        }
                    />
                    <Input
                        placeholder="Duration"
                        value={course.duration}
                        onChange={(v) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "courses",
                                index,
                                "duration",
                                v
                            )
                        }
                    />
                    <Input
                        placeholder="Fees"
                        value={course.fees}
                        onChange={(v) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "courses",
                                index,
                                "fees",
                                v
                            )
                        }
                    />
                </Grid>

                <textarea
                    className="input"
                    placeholder="Description"
                    value={course.description}
                    onChange={(e) =>
                        updateArrayItem(
                            formData,
                            setFormData,
                            "courses",
                            index,
                            "description",
                            e.target.value
                        )
                    }
                />
            </div>
        ))}

        <button
            type="button"
            onClick={() =>
                addArrayItem(formData, setFormData, "courses", courseTemplate)
            }
            className="px-4 py-2 bg-blue-600 text-white rounded"
        >
            + Add Course
        </button>
    </Section>
);

export default EducationFormUI;