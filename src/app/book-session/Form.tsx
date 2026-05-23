"use client";

import React, { useState } from "react";

const BookSessionForm: React.FC = () => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  return (
    <div className="flex justify-center items-start py-12 px-4 bg-white">
      <div className="w-full max-w-5xl">
        {showSuccess && (
          <div className="mb-8 w-full rounded-full bg-[#FFD800] text-center py-3 text-base sm:text-lg font-times">
            You Will Receive a Meeting Link in your E mail Shortly
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-gray-200 shadow-sm px-6 sm:px-10 py-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6">
            <input
              type="text"
              placeholder="First Name"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
              required
            />
            <input
              type="date"
              placeholder="Date of Birth"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
              required
            />
            <input
              type="time"
              placeholder="Time of Birth"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
            />
            <input
              type="text"
              placeholder="Place of Birth"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
              required
            />
            <input
              type="text"
              placeholder="Consultation Type"
              className="w-full border border-gray-300 rounded-none px-4 py-2 text-sm sm:text-base placeholder-gray-400 focus:outline-none focus:border-black"
            />
          </div>

          <div className="flex items-center mb-6">
            <input
              id="terms"
              type="checkbox"
              className="h-4 w-4 text-black border-gray-300 rounded-sm focus:ring-black mr-3"
              required
            />
            <label htmlFor="terms" className="text-sm sm:text-base font-times">
              Do you agree our Terms and Condition
            </label>
          </div>

          <button
            type="submit"
            className="mt-4 w-full bg-black text-[#FFD800] py-3 text-base sm:text-lg font-times tracking-wide hover:bg-gray-900 transition-colors"
          >
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookSessionForm;

