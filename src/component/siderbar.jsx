import React, { useState } from "react";

const FilterSidebar = () => {
  const [priceRange, setPriceRange] = useState([0, 999999]);
  const [condition, setCondition] = useState("Any");

  const handlePriceChange = (e, index) => {
    const newRange = [...priceRange];
    newRange[index] = Number(e.target.value);
    setPriceRange(newRange);
  };

  return (
    <div className="w-64 bg-white border rounded-lg p-4 space-y-6 shadow-sm">
      {/* Category */}
      <div>
        <h3 className="font-semibold mb-2">Category</h3>
        <div className="space-y-1">
          {["Mobile accessory", "Electronics", "Smartphones", "Modem tech"].map(
            (cat, idx) => (
              <label key={idx} className="flex items-center space-x-2">
                <input type="checkbox" className="accent-blue-500" />
                <span>{cat}</span>
              </label>
            )
          )}
        </div>
        <button className="text-blue-500 text-sm mt-1">See all</button>
      </div>

      {/* Brands */}
      <div>
        <h3 className="font-semibold mb-2">Brands</h3>
        <div className="space-y-1">
          {["Samsung", "Apple", "Huawei", "Pocco", "Lenovo"].map((brand, idx) => (
            <label key={idx} className="flex items-center space-x-2">
              <input type="checkbox" className="accent-blue-500" />
              <span>{brand}</span>
            </label>
          ))}
        </div>
        <button className="text-blue-500 text-sm mt-1">See all</button>
      </div>

      {/* Features */}
      <div>
        <h3 className="font-semibold mb-2">Features</h3>
        <div className="space-y-1">
          {[
            "Metallic",
            "Plastic cover",
            "8GB Ram",
            "Super power",
            "Large Memory",
          ].map((feat, idx) => (
            <label key={idx} className="flex items-center space-x-2">
              <input type="checkbox" className="accent-blue-500" />
              <span>{feat}</span>
            </label>
          ))}
        </div>
        <button className="text-blue-500 text-sm mt-1">See all</button>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-2">Price range</h3>
        <div className="flex items-center space-x-2">
          <input
            type="number"
            value={priceRange[0]}
            onChange={(e) => handlePriceChange(e, 0)}
            className="w-16 border rounded p-1 text-sm"
          />
          <span>-</span>
          <input
            type="number"
            value={priceRange[1]}
            onChange={(e) => handlePriceChange(e, 1)}
            className="w-16 border rounded p-1 text-sm"
          />
        </div>
        <button className="mt-2 bg-blue-500 text-white px-3 py-1 rounded text-sm">
          Apply
        </button>
      </div>

      {/* Condition */}
      <div>
        <h3 className="font-semibold mb-2">Condition</h3>
        <div className="space-y-1">
          {["Any", "Refurbished", "Brand new", "Old items"].map((cond, idx) => (
            <label key={idx} className="flex items-center space-x-2">
              <input
                type="radio"
                name="condition"
                checked={condition === cond}
                onChange={() => setCondition(cond)}
                className="accent-blue-500"
              />
              <span>{cond}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Ratings */}
      <div>
        <h3 className="font-semibold mb-2">Ratings</h3>
        <div className="space-y-1">
          {[5, 4, 3].map((stars, idx) => (
            <div key={idx} className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    i < stars ? "text-orange-400" : "text-gray-300"
                  }
                >
                  ★
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
