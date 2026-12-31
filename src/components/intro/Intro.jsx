import React, { useEffect } from "react";
import { VscFolderLibrary } from "react-icons/vsc";
import { BiBriefcase } from "react-icons/bi";
import { SiApple, SiAppstore, SiGoogleplay } from "react-icons/si";
import "./intro.css";

import { motion, useAnimation } from "framer-motion"; // Import motion and useAnimation
import { useInView } from "react-intersection-observer"; // Import useInView
import dev from "../../assets/dev.png";

const cards = [
  { icon: BiBriefcase, text: "3+ Years Experience" },
  { icon: VscFolderLibrary, text: "30+ Completed Projects" },
];

const Intro = () => {
  const buttonControls = useAnimation(); // Controls for card and button animation

  const [ref, inView] = useInView({ threshold: 0.3 }); // Start the animation when About scrolls into view

  useEffect(() => {
    if (inView) {
      buttonControls.start({ x: 0 }); // Slide cards and button in from the right
    }
  }, [buttonControls, inView]);

  return (
    <section id="about" ref={ref}>
      <h2>About Me</h2>
      <div className="container about__container">
        <img src={dev} alt="Developer illustration" />
        <motion.div className="about__content">
          <motion.div className="about__cards">
            {cards.map(({ icon: Icon, text }, i) => (
              <motion.article
                key={text}
                className="about__card"
                initial={{ x: 1700 }}
                animate={buttonControls}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
              >
                <Icon size={30} color="#4db5ff" className="about__card-icon" />
                <h5>{text}</h5>
              </motion.article>
            ))}
          </motion.div>
          <p className="about__text">
            I'm a React Native developer with 3+ years of experience taking
            mobile and web apps from idea to release. At ChromaBlend Studios I
            build products like Fire Crew and Wall2Wall (both live on the Play
            Store) and Kidillam. Before that, at OneX9 Software, I worked on
            healthcare, e-commerce and retail ERP apps.
          </p>
          <p className="about__text">
            I work across the stack, from React Native and Expo screens to
            Node.js APIs, MySQL and Convex, and I enjoy building apps that real
            teams use every day. I handle iOS and Android releases end to end:{" "}
            <span className="about__tool about__tool--appstore">
              <SiAppstore aria-hidden="true" />
              App Store Connect
            </span>
            ,{" "}
            <span className="about__tool about__tool--testflight">
              <SiApple aria-hidden="true" />
              TestFlight
            </span>
            , code signing and{" "}
            <span className="about__tool about__tool--play">
              <SiGoogleplay aria-hidden="true" />
              Play Console
            </span>
            .
          </p>
          <motion.a
            href="#contact"
            className="btn btn-primary about__button"
            initial={{ x: 1700 }}
            animate={buttonControls}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            Let's Talk
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Intro;
