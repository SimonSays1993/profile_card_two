import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

const skillsData = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "lightBlue",
  },
  {
    skill: "JavaScript",
    level: "intermediate",
    color: "yellow",
  },
  {
    skill: "Web Design",
    level: "advanced",
    color: "lightGreen",
  },
  {
    skill: "Vapor",
    level: "beginner",
    color: "orange",
  },
  {
    skill: "Swift",
    level: "intermediate",
    color: "teal",
  },
  {
    skill: "SwiftUI",
    level: "beginner",
    color: "red",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <Data />
    </div>
  );
}

function Avatar() {
  return (
    <div>
      <img className="avatar" src="photo_one.JPG" alt="profile avatar"></img>
    </div>
  );
}

function Data() {
  return (
    <div className="data">
      <Intro />
      <SkillList />
    </div>
  );
}

function Intro() {
  return (
    <div>
      <h1>Simon McNeil</h1>
      <p>
        Currently an iOS developer working at TouchBistro in Toronto, ON that
        has an interest in learn the React framework and full stack web
        development
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <div className="skill-list">
      {skillsData.map((info) => (
        <Skill
          key={info.skill}
          skill={info.skill}
          level={info.level}
          color={info.color}
        />
      ))}
    </div>
  );
}

function Skill({ skill, level, color }) {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{skill}</span>

      {/* One way to use multiple conditions (I prefer this) */}
      <span>{getEmoji(level)}</span>

      {/* Could have done it also this way 
        <span>
          {level === "beginner" && "👶"}
          {level === "intermediate" && "👍"}
          {level === "advanced" && "💪"}
        </span>
      */}
    </div>
  );
}

function getEmoji(level) {
  if (level === "advanced") {
    return "💪";
  } else if (level === "intermediate") {
    return "👍";
  } else {
    return "👶";
  }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
