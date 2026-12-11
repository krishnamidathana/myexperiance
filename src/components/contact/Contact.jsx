import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SiGmail, SiWhatsapp, SiTelegram } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import "./contact.css";

// Each card is one big link. `brand` drives the icon colour and hover glow.
const channels = [
  {
    key: "email",
    title: "Email",
    detail: "krishnakrrish66@gmail.com",
    action: "Send an email",
    href: "mailto:krishnakrrish66@gmail.com",
    Icon: SiGmail,
    brand: "234, 67, 53",
  },
  {
    key: "whatsapp",
    title: "WhatsApp",
    detail: "Chat with me directly",
    action: "Start a chat",
    href: "https://wa.me/919182190176",
    Icon: SiWhatsapp,
    brand: "37, 211, 102",
    external: true,
  },
  {
    key: "telegram",
    title: "Telegram",
    detail: "@krishnakrrish66",
    action: "Send a message",
    href: "https://t.me/krishnakrrish66",
    Icon: SiTelegram,
    brand: "38, 165, 228",
    external: true,
  },
];

const Contact = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section id="contact">
      <h5>Get in touch</h5>
      <h2>Contact Me</h2>
      <p className="contact__intro">
        Open to remote React Native and full stack roles. Pick whatever is
        easiest for you.
      </p>
      <div className="container">
        <div className="contact__options">
          {channels.map((c, i) => (
            <motion.a
              key={c.key}
              className="contact__card"
              href={c.href}
              {...(c.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              style={{ "--brand": c.brand }}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
            >
              <span className="contact__icon" aria-hidden="true">
                <c.Icon />
              </span>
              <span className="contact__text">
                <span className="contact__title">{c.title}</span>
                <span className="contact__detail">{c.detail}</span>
              </span>
              <span className="contact__action">
                {c.action}
                <FiArrowUpRight aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
