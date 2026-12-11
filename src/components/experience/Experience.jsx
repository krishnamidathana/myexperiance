import React from "react";
import {
  SiExpo,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiApple,
  SiAppstore,
  SiGoogleplay,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import "./experience.css";

// SVG icons that were already in the project
import Html5Icon from "../../assets/html5.svg";
import Css3Icon from "../../assets/css3.svg";
import JsIcon from "../../assets/js.svg";
import ReactIcon from "../../assets/react.svg";
import BootstrapIcon from "../../assets/bootstrap.svg";
import TailwindIcon from "../../assets/tailwind.svg";
import ScssIcon from "../../assets/sass.svg";
import FirebaseIcon from "../../assets/firebase.svg";
import GitIcon from "../../assets/git.svg";
import ReduxIcon from "../../assets/redux.svg";
import MongodbIcon from "../../assets/mongodb.svg";
import PostmanIcon from "../../assets/postman.svg";

// Each row slides in from alternating sides when it scrolls into view.
// A skill uses either an SVG file (src) or a react-icons component (Icon + color).
const rows = [
  {
    title: "Mobile",
    skills: [
      { title: "React Native", Icon: TbBrandReactNative, color: "#61dafb" },
      { title: "Expo", Icon: SiExpo, color: "#ffffff" },
      { title: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
      { title: "JavaScript", src: JsIcon },
      { title: "Redux", src: ReduxIcon },
      { title: "Firebase", src: FirebaseIcon },
      { title: "TestFlight", Icon: SiApple, color: "#ffffff" },
      { title: "App Store Connect", Icon: SiAppstore, color: "#0d96f6" },
      { title: "Play Console", Icon: SiGoogleplay, color: "#3ddc84" },
    ],
  },
  {
    title: "Web",
    skills: [
      { title: "React.js", src: ReactIcon },
      { title: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
      { title: "Tailwind", src: TailwindIcon },
      { title: "HTML", src: Html5Icon },
      { title: "CSS", src: Css3Icon },
      { title: "Sass", src: ScssIcon },
      { title: "Bootstrap", src: BootstrapIcon },
    ],
  },
  {
    title: "Backend & Tools",
    skills: [
      { title: "Node.js", Icon: SiNodedotjs, color: "#5fa04e" },
      { title: "Express", Icon: SiExpress, color: "#ffffff" },
      { title: "MySQL", Icon: SiMysql, color: "#4479a1" },
      { title: "MongoDB", src: MongodbIcon },
      { title: "Git", src: GitIcon },
      { title: "Postman", src: PostmanIcon },
    ],
  },
];

// Each row is one line that scrolls on its own: rows 1 and 3 move left, row 2 moves right.
const SkillRow = ({ row, reverse }) => {
  // One "set" is the skills repeated twice so it is wider than the screen;
  // the track holds two sets so the loop has no gap.
  const set = [...row.skills, ...row.skills];
  const track = [...set, ...set];
  return (
    <div className="experience__row">
      <h3 className="experience__row-title">{row.title}</h3>
      <div className="experience__marquee">
        <div
          className={`experience__track${
            reverse ? " experience__track--reverse" : ""
          }`}
        >
          {track.map((skill, i) => (
            <ArticleDetails
              key={`${skill.title}-${i}`}
              {...skill}
              hidden={i >= row.skills.length}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  return (
    <section id="experience">
      <h2>Skills</h2>
      <div className="container experience__container">
        {rows.map((row, i) => (
          <SkillRow key={row.title} row={row} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
};

const ArticleDetails = ({ src, Icon, color, title, hidden }) => (
  <article className="experience__details" aria-hidden={hidden || undefined}>
    {src ? (
      <img src={src} className="experience__details-icon" alt={`${title} icon`} />
    ) : (
      <Icon
        className="experience__details-icon"
        color={color}
        aria-label={`${title} icon`}
      />
    )}
    <h4>{title}</h4>
  </article>
);

export default Experience;
