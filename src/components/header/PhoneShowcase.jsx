import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGooglePlay } from "react-icons/fa";
import fireCrewScreen from "../../assets/hero-firecrew.jpg";
import quickPackScreen from "../../assets/hero-quickpack.jpg";
import wall2wallScreen from "../../assets/hero-wall2wall.jpg";
import "./phoneShowcase.css";

// Real screens from my apps. Fire Crew sits in front, the other two behind it.
const phones = [
  {
    key: "wall2wall",
    src: wall2wallScreen,
    alt: "Wall2Wall app welcome screen",
    label: "Wall2Wall",
    note: "Play Store",
    url: "https://play.google.com/store/apps/details?id=in.co.wall2wallinteriors.app",
    statusBar: "#9b8474",
    float: { y: [0, -12, 0] },
    duration: 6.5,
  },
  {
    key: "quickpack",
    src: quickPackScreen,
    alt: "QuickPack app home screen",
    label: "QuickPack",
    note: "Play Store",
    url: "https://play.google.com/store/apps/details?id=com.iclquickpack.icl",
    statusBar: "#ffffff",
    float: { y: [0, -14, 0] },
    duration: 6,
  },
  {
    key: "firecrew",
    src: fireCrewScreen,
    alt: "Fire Crew app home screen",
    label: "Fire Crew",
    note: "Play Store",
    url: "https://play.google.com/store/apps/details?id=com.krishna1994.client",
    statusBar: "#003466",
    float: { y: [0, -18, 0] },
    duration: 5,
  },
];

// Slot order on screen: left, centre (front), right.
const SLOTS = ["left", "center", "right"];
const SWAP_MS = 700;

const PhoneShowcase = () => {
  const reduceMotion = useReducedMotion();
  // Which phone sits in each slot. Fire Crew starts in front.
  const [order, setOrder] = useState(["wall2wall", "firecrew", "quickpack"]);
  // After a swap the old front phone slides under the cursor. Ignore it until
  // the pointer leaves it, so the two phones don't keep swapping back and forth.
  const blocked = useRef(null);
  const lockedUntil = useRef(0);

  const bringToFront = (key) => {
    if (key === blocked.current || Date.now() < lockedUntil.current) return;
    const from = order.indexOf(key);
    if (from === 1) return; // already in front
    const next = [...order];
    next[from] = order[1];
    next[1] = key;
    blocked.current = order[1];
    lockedUntil.current = Date.now() + SWAP_MS;
    setOrder(next);
  };

  const release = (key) => {
    if (blocked.current === key) blocked.current = null;
  };

  return (
    <div className="showcase" aria-label="Screens from my apps">
      <div className="showcase__glow" aria-hidden="true" />
      {/* Hover, tap or tab to a phone to bring it to the front */}
      {phones.map((p, i) => (
        <motion.figure
          key={p.key}
          className={`phone phone--${SLOTS[order.indexOf(p.key)]}`}
          onMouseEnter={() => bringToFront(p.key)}
          onMouseLeave={() => release(p.key)}
          onClick={() => {
            blocked.current = null;
            bringToFront(p.key);
          }}
          onFocus={() => bringToFront(p.key)}
          tabIndex={0}
          aria-label={`${p.label}: show in front`}
          initial={{ opacity: 0, y: 40 }}
          animate={
            reduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, ...p.float }
          }
          transition={
            reduceMotion
              ? { duration: 0.6 }
              : {
                  opacity: { duration: 0.8, delay: 0.3 + i * 0.2 },
                  y: {
                    duration: p.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.3 + i * 0.2,
                  },
                }
          }
        >
          {/* Tilt lives on an inner box: framer-motion owns the outer transform */}
          <div className="phone__tilt">
            <div className="phone__frame">
              <div className="phone__display">
                {/* Status bar strip so the camera pill never covers the app */}
                <span
                  className="phone__status"
                  style={{ background: p.statusBar }}
                  aria-hidden="true"
                >
                  <span className="phone__island" />
                </span>
                <img className="phone__screen" src={p.src} alt={p.alt} />
              </div>
            </div>
          </div>
        </motion.figure>
      ))}
      <ul className="showcase__caption">
        {[...phones].reverse().map((p) => (
          <li key={p.key}>
            {p.url ? (
              <a
                className="phone__label phone__label--link"
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.label} on Google Play (opens in a new tab)`}
              >
                <span className="phone__dot" aria-hidden="true" />
                {p.label} · {p.note}
                <FaGooglePlay className="phone__store" aria-hidden="true" />
              </a>
            ) : (
              <span className="phone__label">
                <span className="phone__dot" aria-hidden="true" />
                {p.label} · {p.note}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PhoneShowcase;
