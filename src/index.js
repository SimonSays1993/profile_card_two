import React from "react";
import ReactDOM from "react-dom/client";
import "./styles.css";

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
      <Skill color="lightBlue" skill="HTML+CSS" emoji="💪" />
      <Skill color="yellow" skill="JavaScript" emoji="🏂" />
      <Skill color="lightGreen" skill="Web Design" emoji="🎸" />
      <Skill color="orange" skill="Vapor" emoji="🐸" />
      <Skill color="teal" skill="Swift" emoji="🍕" />
      <Skill color="red" skill="SwiftUI" emoji="☕️" />
    </div>
  );
}

function Skill(props) {
  return (
    <div className="skill" style={{ backgroundColor: props.color }}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
