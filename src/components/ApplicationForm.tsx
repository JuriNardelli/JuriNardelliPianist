"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

const labelClass = "label mb-3 block text-[16px] text-muted";

export function ApplicationForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    experience: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("https://formspree.io/f/xkozdkbq", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", experience: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="border-t border-brass pt-8">
        <h3 className="font-display font-normal text-[28px]">
          Application received.
        </h3>
        <p className="mt-4 text-[19px] leading-[1.65] text-body">
          Thank you for your interest. I&apos;ll review your application and
          get back to you within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="app-name" className={labelClass}>
            Name
          </label>
          <input
            type="text"
            id="app-name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="field"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="app-email" className={labelClass}>
            Email
          </label>
          <input
            type="email"
            id="app-email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="field"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="experience" className={labelClass}>
          Piano experience
        </label>
        <select
          id="experience"
          required
          value={formData.experience}
          onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
          className="field"
        >
          <option value="">Select your level</option>
          <option value="beginner">Beginner (0-2 years)</option>
          <option value="intermediate">Intermediate (2-5 years)</option>
          <option value="advanced">Advanced (5+ years)</option>
          <option value="returning">Returning after a break</option>
        </select>
      </div>

      <div>
        <label htmlFor="app-message" className={labelClass}>
          Tell me about your goals
        </label>
        <textarea
          id="app-message"
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="field resize-none"
          placeholder="What do you hope to achieve? What pieces do you dream of playing?"
        />
      </div>

      {status === "error" && (
        <p className="text-[14px] text-[#d08a7a]">
          Something went wrong. Please try again or email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
        {status === "loading" ? "Sending" : "Submit application"}
      </button>

      <p className="text-[16px] text-muted">
        I&apos;ll respond within 48 hours to schedule a free consultation call.
      </p>
    </form>
  );
}
