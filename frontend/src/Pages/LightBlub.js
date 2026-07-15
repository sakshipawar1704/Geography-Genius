import React, { useState } from "react";
import "./LightBulb.css";

const LightBulb = () => {
  const [lightOn, setLightOn] = useState(false);

  const toggleLight = () => {
    setLightOn(!lightOn);
  };

  return (
    <div className={`lightbulb-container ${lightOn ? "light-on" : ""}`}>
      <div className="lightbulb" onClick={toggleLight}></div>
      <p className="click-text">💡 Click to {lightOn ? "Turn Off" : "Turn On"}</p>
    </div>
  );
};

export default LightBulb;
