import React from "react";
import { motion } from "framer-motion"; // Import motion from Framer Motion
import { FaApple, FaAndroid } from "react-icons/fa";
import CTA from "./CTA";
import "./header.css";
import PhoneShowcase from "./PhoneShowcase";

// Quick facts a recruiter should see on the first screen, shown as one line.
const facts = [
  { value: "3+", label: "years" },
  { value: "7", label: "projects" },
  { value: "2", label: "apps live on Play Store" },
];

const Header = () => {
  return (
    <header id="home">
      <div className="container header__container">
        <motion.p
          className="header__eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi, I'm Krishna Mohan
        </motion.p>
        <motion.h1
          className="header__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <span>React Native</span> Developer
        </motion.h1>

        <motion.p
          className="header__tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          I build and ship apps for{" "}
          <span className="header__platform header__platform--ios">
            <FaApple aria-hidden="true" />
            iOS
          </span>
          ,{" "}
          <span className="header__platform header__platform--android">
            <FaAndroid aria-hidden="true" />
            Android
          </span>{" "}
          and the&nbsp;web.
        </motion.p>

        <motion.p
          className="header__facts"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          {facts.map((f, i) => (
            <React.Fragment key={f.label}>
              {i > 0 && <span className="header__facts-sep">·</span>}
              <span className="header__fact">
                <strong>{f.value}</strong> {f.label}
              </span>
            </React.Fragment>
          ))}
        </motion.p>

        <CTA />
      </div>

      <PhoneShowcase />
    </header>
  );
};

export default Header;
