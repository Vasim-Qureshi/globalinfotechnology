"use client";
import React, { useState } from "react";
import businessCategories from "../data/business_category";
import BusinessDataForm from "./BusinessDataForm";

const BusinessCategory = () => {
    const [categoryId, setCategoryId] = useState("");
    const [businessType, setBusinessType] = useState("");

    const selectedCategory = businessCategories.find(
        (c) => c.id === Number(categoryId)
    );

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow">
                <h1 className="text-2xl font-bold mb-6 text-center">
                    Business Website Data Form
                </h1>

                {/* CATEGORY */}
                <div className="mb-4">
                    <label className="block mb-1 font-medium">Business Category</label>
                    <select
                        className="input"
                        value={categoryId}
                        onChange={(e) => {
                            setCategoryId(e.target.value);
                            setBusinessType("");
                        }}
                    >
                        <option value="">Select Category</option>
                        {businessCategories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.category}
                            </option>
                        ))}
                    </select>
                </div>

                {/* BUSINESS TYPE */}
                {selectedCategory && (
                    <div className="mb-6">
                        <label className="block mb-1 font-medium">Business Type</label>
                        <select
                            className="input"
                            value={businessType}
                            onChange={(e) => setBusinessType(e.target.value)}
                        >
                            <option value="">Select Business</option>
                            {selectedCategory.businesses.map((biz) => (
                                <option key={biz} value={biz}>
                                    {biz}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                {/* FORM */}
                {businessType && (
                    <BusinessDataForm
                        category={selectedCategory.category}
                        businessType={businessType}
                    />
                )}
            </div>

            <style>{`
        .input {
          @apply w-full p-3 border rounded-md focus:ring-2 focus:ring-blue-500;
        }
      `}</style>
        </div>
    );
};

export default BusinessCategory;
