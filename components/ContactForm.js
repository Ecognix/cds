"use client";

import { useState } from "react";
import { Arrow } from "./Icons";
import { whatsappLink } from "../lib/contact";

export default function ContactForm() {
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");

  function makeBrief(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = `Hello Creative Design Studios,\n\nMy name is ${data.get("name")}.\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nService required: ${data.get("type")}\nProject location: ${data.get("location") || "Guwahati / Regional"}\nPlot / Built-up area: ${data.get("area") || "Not specified"}\nApproximate budget: ${data.get("budget") || "Not specified"}\nPreferred timeline: ${data.get("timeline") || "Not specified"}\nReference link: ${data.get("reference") || "None"}\n\nProject Scope & Vision:\n${data.get("message")}`;
    setBrief(text);
    setStatus("");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus("Brief copied to clipboard! You can paste it into an email or WhatsApp message to Creative Design Studios.");
    } catch {
      setStatus("Could not copy automatically. Please select and copy the text below.");
    }
  }

  return (
    <div>
      <form className="contact-form" onSubmit={makeBrief}>
        <div className="form-grid">
          <label>
            Your name <input name="name" required placeholder="Full Name" />
          </label>
          <label>
            Email address <input type="email" name="email" required placeholder="you@domain.com" />
          </label>
          <label>
            Phone number <input type="tel" name="phone" placeholder="+91 91010 44018" />
          </label>
          <label>
            Service required{" "}
            <select name="type" required defaultValue="">
              <option value="" disabled>Select design discipline</option>
              <option>Architectural design & master planning</option>
              <option>Exterior design & facade engineering</option>
              <option>Turnkey interior architecture</option>
              <option>Complete turnkey construction (Architecture + Interior)</option>
              <option>Commercial & institutional architecture</option>
              <option>Structural & spatial consultation</option>
            </select>
          </label>
          <label>
            Project location <input name="location" placeholder="e.g. Dispur, Guwahati / Assam" />
          </label>
          <label>
            Plot / Built-up area <input name="area" placeholder="e.g. 3,500 sq.ft / 4 Katha" />
          </label>
          <label>
            Approximate budget <input name="budget" placeholder="e.g. ₹50L - ₹1.5 Cr / Flexible" />
          </label>
          <label>
            Target timeline <input name="timeline" placeholder="e.g. Immediate / Next 6-12 months" />
          </label>
          <label className="form-wide">
            Design reference link <input type="url" name="reference" placeholder="https://drive.google.com/... or Pinterest (optional)" />
          </label>
          <label className="form-wide">
            Brief your vision & requirements{" "}
            <textarea
              name="message"
              required
              rows="5"
              placeholder="Tell us about the site condition, architectural preferences, exterior facade styling, floor requirements, and target goals..."
            />
          </label>
        </div>
        <button className="form-button" type="submit">
          PREPARE YOUR PROJECT BRIEF <Arrow />
        </button>
        <p className="form-note">
          Preparing a brief summarizes your parameters so our architects and project directors can prepare tailored initial schematics.
        </p>
      </form>

      {brief && (
        <div className="brief-result">
          <h3>Your structured project brief</h3>
          <p>Review your project summary before sharing with Creative Design Studios.</p>
          <textarea aria-label="Prepared project brief" readOnly value={brief} rows="9" />
          <div className="brief-actions">
            <button type="button" className="form-button" onClick={copyBrief}>
              COPY BRIEF
            </button>
            {whatsappLink(brief) && (
              <a
                className="form-button whatsapp-button"
                href={whatsappLink(brief)}
                target="_blank"
                rel="noopener noreferrer"
              >
                DISCUSS ON WHATSAPP <Arrow />
              </a>
            )}
          </div>
          <p role="status">{status}</p>
        </div>
      )}
    </div>
  );
}
