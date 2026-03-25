import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

function About() {
  const [text, setText] = useState("");

  useEffect(() => {
    fetch("/about_mokas.txt")
      .then(res => res.text())
      .then(data => setText(data));
  }, []);

  return (
    <div className="container mt-4">
      <div className="about-container">
        <img src={logo} width="100" alt="logo" />
        <h2>Rólunk</h2>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default About;