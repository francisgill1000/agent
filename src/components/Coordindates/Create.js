"use client"

import React from 'react';

// NOTE: In a real Next.js app, the font links should be in the main layout/head.
// The Tailwind config should be in a separate tailwind.config.js file.

// Mocking the custom Tailwind CSS classes defined in the original HTML's <script> block
// In a real project, these are handled by the main tailwind.config.js
// For demonstration, we'll assume the classes are available.
/*
const customTailwindClasses = {
  primary: '#10B981',
  'background-dark': '#061410',
  'surface-dark': '#0A201A',
  'text-primary-dark': '#E5E7EB',
  'text-secondary-dark': '#9CA3AF',
  'border-dark': '#1F2937',
};
*/

const LocationCapture = () => {
  // Example state for the input field (optional but good practice for forms)
  const [locationNotes, setLocationNotes] = React.useState('');

  const handleMarkLocation = () => {
    console.log('Mark Location clicked!');
    // Logic to capture location would go here
  };

  return (
    <div className="relative mx-auto flex h-auto min-h-screen w-full max-w-md flex-col bg-background-dark group/design-root overflow-x-hidden">
      {/* Header */}
      <header className="flex items-center justify-between p-4 pt-6 absolute top-0 z-10 w-full bg-transparent">
        <button
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-dark/60 backdrop-blur-sm"
          aria-label="Menu"
        >
          <span className="material-symbols-outlined text-text-primary-dark text-xl">
            menu
          </span>
        </button>
        <h1 className="text-text-primary-dark text-lg font-semibold leading-tight tracking-tight">
          Location Capture
        </h1>
        <div className="flex w-10 shrink-0 items-center justify-end">
          {/* Placeholder for potential right-side header icon */}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 flex-col items-center justify-center p-4">
        <div className="flex w-full flex-col items-center justify-center text-center">
          {/* Time & Date Display */}
          <div className="mb-4 text-center">
            <p className="text-base font-medium text-text-secondary-dark">
              Oct 26, 2023
            </p>
            <p className="text-4xl font-bold tracking-tight text-text-primary-dark">
              10:30:15 AM
            </p>
          </div>

          {/* Employee Profile */}
          <img
            alt="Employee profile picture"
            className="my-6 h-24 w-24 rounded-full"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4as5fIuxfTRjtrGF8_SA9B4_RmxeFwlDuiUlETMY0WYHODkJ5qF3yo2-tCyHzcj_ocvtBsOqsUDsQpeuRSIzDzhyMf9JS1KBcVcKIoa74stFhf8BC9L_Oy8AobcPlsCFRFhXIG_ozdq70SPt8XjHLhE9KyJH-VdOG84qLQW1_jEIaby5KFkxrBh8p8C_agYkv9yhwMNVFhHnYj01RUm4FlJUoxArWX5etI57zBEN-B2l7TGBcu7_hIzl8vqn93FiLrR_JWpkN98Op"
          />
          <div className="mb-10 text-center">
            <p className="text-xl font-semibold text-text-primary-dark">
              James Rodriguez
            </p>
            <p className="text-base text-text-secondary-dark">EMP-45B12</p>
          </div>

          {/* Location Actions */}
          <div className="w-full max-w-sm">
            <div className="flex flex-col">
              {/* Description Input */}
              <div className="relative">
                <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary-dark">
                  edit_note
                </span>
                <input
                  className="form-input w-full rounded-lg border-0 bg-surface-dark py-3.5 pl-11 pr-4 text-base font-normal leading-normal text-text-primary-dark ring-1 ring-inset ring-border-dark placeholder:text-text-secondary-dark/60 focus:ring-2 focus:ring-inset focus:ring-primary"
                  id="location-notes"
                  placeholder="Add a description..."
                  type="text"
                  value={locationNotes}
                  onChange={(e) => setLocationNotes(e.target.value)}
                />
              </div>
            </div>

            {/* Mark Location Button */}
            <div className="pt-6">
              <button
                className="flex h-14 w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 text-lg font-bold leading-normal text-white shadow-[0_10px_20px_rgba(16,185,129,0.25)] transition-transform active:scale-[0.98]"
                onClick={handleMarkLocation}
              >
                <span className="material-symbols-outlined">
                  add_location_alt
                </span>
                <span>Mark Location</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LocationCapture;