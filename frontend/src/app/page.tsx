"use client";

import { useState } from "react";
import FormInput from "../components/FormInput";

export default function Home() {
  // State to store form data
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5001/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("✅ Data submitted successfully!");
        setFormData({ name: "", phone: "", email: "" }); // Reset form
      } else {
        const error = await res.json();
        alert(`❌ Error: ${error.message || "Failed to submit"}`);
      }
    } catch (err) {
      alert("❌ Network error. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-yellow-100 via-pink-100 to-blue-100 p-6">
      <div className="grid md:grid-cols-2 gap-10 bg-[#fffdf7] shadow-xl border border-yellow-100 rounded-3xl overflow-hidden max-w-5xl w-full">
        {/* LEFT SIDE IMAGE */}
        <div className="hidden md:flex items-center justify-center">
          <img
            src="/morning.jpg"
            alt="Good Morning"
            className="object-cover h-full w-full"
          />
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="flex items-center justify-center p-8">
          <form onSubmit={handleSubmit} className="w-full max-w-md">
            <h1 className="text-3xl font-bold mb-6 text-center text-blue-500">
              🌞 Good Morning!
            </h1>

            <FormInput
              label="Name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <FormInput
              label="Phone Number"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <FormInput
              label="Email Address"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded-xl hover:bg-blue-600 transition-colors font-semibold mt-4"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
