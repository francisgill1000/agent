import { clsx } from "clsx";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const parseApiError = (error) => {
  console.log("🚀 ~ parseApiError ~ error:", error)
  if (error.response) {

    const status = error.response.status;
    const responseData = error.response.data;

    if (status === 422) {
      return (
        responseData.message || "Validation failed. Please check the form fields for errors."
      );

      // You may also want to integrate responseData.errors with react-hook-form's setError here

    } else if (status >= 500) {
      // 500: Server error
      return ("A critical server error occurred. Please try again later.");
    } else {
      // Other errors (401, 403, 404, etc.)
      return (responseData.message || `An error occurred with status ${status}.`);
    }

  } else {
    // Network error
    return ("Network error: Could not connect to the API.");
  }
}

export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timeout to update debounced value after the specified delay
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function: Cancel the previous timeout if value changes before the delay
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // Re-run effect only if value or delay changes

  return debouncedValue;
};

export function timeAgo(dateString) {
  // Remove microseconds and add 'Z' for UTC
  const cleaned = dateString.split('.')[0] + 'Z';
  const date = new Date(cleaned);
  const now = new Date();
  const diff = (now - date) / 1000; // seconds

  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;

  const days = Math.floor(diff / 86400);
  return days === 1 ? "yesterday" : `${days} days ago`;
}


export const leadStatusClass = {
  "New": {
    border: "border-blue-400",
    bg: "bg-blue-400",
    text: "text-blue-800",
  },
  "Contacted": {
    border: "border-orange-400",
    bg: "bg-orange-400",
    text: "text-orange-800",
  },
  "Interested": {
    border: "border-red-400",
    bg: "bg-red-400",
    text: "text-red-800",
  },
  "Closed-Lost": {
    border: "border-white",
    bg: "bg-white/50",
    text: "text-white/50",
  },
  "Closed-Won": {
    border: "border-white/10",
    bg: "bg-gray-400/50",
    text: "text-white",
  },
};
