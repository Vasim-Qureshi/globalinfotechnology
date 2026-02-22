import React from "react";
import {
    addArrayItem,
    updateArrayItem,
    removeArrayItem,
} from "../../formServices/commonFormServices";
import { roomTemplate } from "../../formServices/hotelFormServices";
import Section from "../../ui/Section";
import Input from "../../ui/Input";
import Grid from "../../ui/Grid";

const HotelFormUI = ({ formData, setFormData }) => {
    return (
        <Section title="Room Details">
            {formData.rooms.map((room, index) => (
                <div key={index} className="border p-4 rounded-lg space-y-3">
                    <Grid>
                        <Input
                            placeholder="Room Name"
                            value={room.roomName}
                            onChange={(v) =>
                                updateArrayItem(
                                    formData,
                                    setFormData,
                                    "rooms",
                                    index,
                                    "roomName",
                                    v
                                )
                            }
                        />
                        <Input
                            placeholder="Room Type"
                            value={room.roomType}
                            onChange={(v) =>
                                updateArrayItem(
                                    formData,
                                    setFormData,
                                    "rooms",
                                    index,
                                    "roomType",
                                    v
                                )
                            }
                        />
                        <Input
                            placeholder="Price"
                            value={room.price}
                            onChange={(v) =>
                                updateArrayItem(
                                    formData,
                                    setFormData,
                                    "rooms",
                                    index,
                                    "price",
                                    v
                                )
                            }
                        />
                        <Input
                            placeholder="Max Occupancy"
                            value={room.maxOccupancy}
                            onChange={(v) =>
                                updateArrayItem(
                                    formData,
                                    setFormData,
                                    "rooms",
                                    index,
                                    "maxOccupancy",
                                    v
                                )
                            }
                        />
                    </Grid>

                    <textarea
                        className="input"
                        placeholder="Amenities"
                        value={room.amenities}
                        onChange={(e) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "rooms",
                                index,
                                "amenities",
                                e.target.value
                            )
                        }
                    />

                    <input
                        type="file"
                        multiple
                        className="input"
                        onChange={(e) =>
                            updateArrayItem(
                                formData,
                                setFormData,
                                "rooms",
                                index,
                                "images",
                                Array.from(e.target.files)
                            )
                        }
                    />

                    <button
                        type="button"
                        className="text-red-500"
                        onClick={() =>
                            removeArrayItem(formData, setFormData, "rooms", index)
                        }
                    >
                        Remove Room
                    </button>
                </div>
            ))}

            <button
                type="button"
                onClick={() =>
                    addArrayItem(formData, setFormData, "rooms", roomTemplate)
                }
                className="px-4 py-2 bg-blue-600 text-white rounded"
            >
                + Add Room
            </button>
        </Section>
    );
};

export default HotelFormUI;