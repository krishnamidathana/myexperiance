import React from "react";
import { motion } from "framer-motion";
import "./work.css";

// Work history (same as the resume). Newest first.
const jobs = [
  {
    company: "ChromaBlend Studios",
    role: "Full Stack Developer",
    dates: "Dec 2024 – Present",
    location: "India",
    summary:
      "Building and shipping production mobile and web apps for in-house products and clients.",
    highlights: [
      "Published Fire Crew on the Play Store: 100+ downloads, 4.3★ rating, Razorpay subscriptions.",
      "Built Wall2Wall, a role-based interior design firm app for Android, iOS and web.",
      "Built Kidillam, a hyperlocal delivery app with surge pricing and real-time tracking.",
    ],
    projects: ["Fire Crew", "Wall2Wall", "Kidillam"],
  },
  {
    company: "OneX9 Software",
    role: "Full Stack Developer",
    dates: "Nov 2023 – Nov 2024",
    location: "India",
    summary:
      "Built web, mobile and API features for healthcare, e-commerce and retail ERP products.",
    highlights: [
      "Integrated India's ABDM / ABHA health ID into a hospital management system.",
      "Delivered QuickPack sales orders, SMS OTP login and Amazon SP-API orders.",
      "Built mobile POS and retail ERP apps with GST invoices and reports.",
    ],
    projects: ["HMS", "QuickPack", "OneX9 POS ERP", "Oblum"],
  },
];

const Work = () => {
  return (
    <section id="work">
      <h5>Where I've Worked</h5>
      <h2>Work Experience</h2>
      <div className="container work__timeline">
        {jobs.map((job, i) => (
          <motion.article
            key={job.company}
            className="work__item"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <span className="work__dot" aria-hidden="true" />
            <div className="work__card">
              <div className="work__head">
                <div>
                  <h3>{job.company}</h3>
                  <p className="work__role">{job.role}</p>
                </div>
                <div className="work__meta">
                  <span className="work__dates">{job.dates}</span>
                  <span>{job.location}</span>
                </div>
              </div>
              <p className="work__summary">{job.summary}</p>
              <ul className="work__highlights">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="work__projects">
                {job.projects.map((p) => (
                  <a key={p} href="#portfolio" className="work__chip">
                    {p}
                  </a>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Work;
