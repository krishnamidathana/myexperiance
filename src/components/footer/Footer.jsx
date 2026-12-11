import React from "react";
import { FaGithub } from "react-icons/fa";
import "./footer.css";

// Slim footer: copyright and GitHub only. The floating menu covers navigation.
const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <small className="footer__copyright">
          &copy; {year} Krishna Mohan
        </small>
        <a
          className="footer__link"
          href="https://github.com/krishnamidathana"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub aria-hidden="true" />
          GitHub
        </a>
      </div>
    </footer>
  );
};

export default Footer;
