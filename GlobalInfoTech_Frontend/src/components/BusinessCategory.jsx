"use client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import businessCategories from "../data/business_category";

const BusinessCategory = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const navigate = useNavigate();

  const createSlug = (text) =>
    text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  const handleBusinessClick = (business) => {
    const slug = createSlug(business);
    navigate(`/form/${slug}`);
  };

  return (
    <div className="relative w-64">
      <div className="border rounded-lg shadow-md bg-white">
        <h3 className="text-xl text-center bg-blue-500 rounded-t-lg p-2 text-gray-100 font-bold">Business Categories</h3>
        {businessCategories.map((category) => (
          <div
            key={category.id}
            onMouseEnter={() => setHoveredCategory(category)}
            onMouseLeave={() => setHoveredCategory(null)}
            className="relative group"
          >
            {/* Category Item */}
            <div className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b">
              {category.category}
            </div>

            {/* Business List */}
            {hoveredCategory?.id === category.id && (
              <div className="absolute left-full top-0 w-64 bg-white border rounded-lg shadow-lg z-50">
                {category.businesses.map((business, index) => (
                  <div
                    key={index}
                    onClick={() => handleBusinessClick(business)}
                    className="px-4 py-2 hover:bg-blue-100 cursor-pointer border-b"
                  >
                    {business}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessCategory;
