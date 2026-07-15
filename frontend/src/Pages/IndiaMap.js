import React, { useState, useCallback } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import INDIA_GEO_JSON from "../assests/indiaMap.json";
import { useNavigate } from 'react-router-dom'; // For navigation


import "./IndiaMap.css";



  
const statesData = {
  //states
   "Andhra Pradesh": { capital: "Amaravati", image: "https://example.com/amaravati.jpg" },
  "Arunachal Pradesh": { capital: "Itanagar", image: "https://example.com/itanagar.jpg" },
  "Assam": { capital: "Dispur", image: "https://example.com/dispur.jpg" },
  "Bihar": { capital: "Patna", image: "https://example.com/patna.jpg" },
  "Chhattisgarh": { capital: "Raipur", image: "https://example.com/raipur.jpg" },
  "Goa": { capital: "Panaji", image: "https://example.com/panaji.jpg" },
  "Gujarat": { capital: "Gandhinagar", image: "https://i.pinimg.com/736x/46/28/ed/4628ed9284115fa96d7c8237d02eb552.jpg" },
  "Haryana": { capital: "Chandigarh", image: "https://example.com/chandigarh.jpg" },
  "Himachal Pradesh": { capital: "Shimla", image: "https://example.com/shimla.jpg" },
  "Jharkhand": { capital: "Ranchi", image: "https://example.com/ranchi.jpg" },
  "Karnataka": { capital: "Bengaluru", image: "https://example.com/bengaluru.jpg" },
  "Kerala": { capital: "Thiruvananthapuram", image: "https://i.pinimg.com/474x/a2/37/11/a237115e6a5cd20ee26900e17bbf7332.jpg" },
  "Madhya Pradesh": { capital: "Bhopal", image: "https://example.com/bhopal.jpg" },
  "Maharashtra": { capital: "Mumbai", image: "https://maharashtramandal.ie/wp-content/uploads/2023/11/maharashtramap-1024x842.png" },
  "Manipur": { capital: "Imphal", image: "https://example.com/imphal.jpg" },
  "Meghalaya": { capital: "Shillong", image: "https://example.com/shillong.jpg" },
  "Mizoram": { capital: "Aizawl", image: "https://example.com/aizawl.jpg" },
  "Nagaland": { capital: "Kohima", image: "https://example.com/kohima.jpg" },
  "Odisha": { capital: "Bhubaneswar", image: "https://example.com/bhubaneswar.jpg" },
  "Punjab": { capital: "Chandigarh", image: "https://example.com/chandigarh.jpg" },
  "Rajasthan": { capital: "Jaipur", image: "https://www.shutterstock.com/image-vector/vector-design-rajasthani-family-showing-600w-362432207.jpg" },
  "Sikkim": { capital: "Gangtok", image: "https://example.com/gangtok.jpg" },
  "Tamil Nadu": { capital: "Chennai", image: "https://example.com/chennai.jpg" },
  "Telangana": { capital: "Hyderabad", image: "https://example.com/hyderabad.jpg" },
  "Tripura": { capital: "Agartala", image: "https://example.com/agartala.jpg" },
  "Uttar Pradesh": { capital: "Lucknow", image: "https://example.com/lucknow.jpg" },
  "Uttarakhand": { capital: " Dehradun (Winter), Bhararisen (Summer)", image: "https://example.com/dehradun.jpg" },
  "West Bengal": { capital: "Kolkata", image: "https://example.com/kolkata.jpg" },

  // UNION TERRITORIES
  "Andaman and Nicobar": { capital: "Port Blair", image: "https://example.com/portblair.jpg" },
  "Lakshadweep": { capital: "Kavaratti", image: "https://example.com/kavaratti.jpg" },
  "Delhi": { capital: "New Delhi", image: "https://example.com/newdelhi.jpg" },
  "Jammu and Kashmir": { capital: "Srinagar (Summer), Jammu (Winter)", image: "https://example.com/jammukashmir.jpg" },
};


const stateColors = ["#FFADAD", "#FFD6A5", "#FDFFB6", "#CAFFBF", "#9BF6FF", "#A0C4FF", "#BDB2FF", "#FFC6FF"];

const IndiaMap = () => {
  const navigate = useNavigate();

  const handleback = () => {
    navigate('/HomePage'); // Navigate to the homepage
  };
  
  const [selectedState, setSelectedState] = useState(null);
  const [activeState, setActiveState] = useState(null);

  const handleStateClick = useCallback((geo) => {
    const stateName = geo.properties.st_nm || geo.properties.name;
    setSelectedState({
      name: stateName,
      capital: statesData[stateName]?.capital || "Unknown",
      image: statesData[stateName]?.image || "https://example.com/default.jpg",
    });
    setActiveState(stateName);

  }, []);

  
  return (
    <div className="map-container">
      <button className="india-back-button" onClick={handleback}>
    <img src="/images/back-log.png" alt="Back" className="india-back-icon" />
  </button>
      <h1 className="title">✨Bharat Ek Khoj: Discover the Soul of India</h1>
      <div className="map-content">
        <div className="map-wrapper">

<ComposableMap 
          projection="geoMercator" 
          projectionConfig={{ scale: 450, center: [80,13] }} // Adjusted for better visibility
          width={500} // Ensure the width is enough
          height={430} // Adjusted height
        >
            <Geographies geography={INDIA_GEO_JSON}>
              {({ geographies }) =>
                geographies.map((geo, index) => {
                  const stateName = geo.properties.st_nm || geo.properties.name;
                  const isSmallState = stateName === "Lakshadweep";
                  return (
                    
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => handleStateClick(geo)}
                      className={`state ${activeState === stateName ? "active-state" : ""}`}
                      style={{
                        default: {
                          fill: isSmallState ? "#0077b6" : stateColors[index % stateColors.length],
                          stroke: "#000",
                          strokeWidth: isSmallState ? 5 : 0.5, // Make border thicker for visibility
                        },
                        hover: {
                          fill: isSmallState? "#005f8a" :"#ff6347",
                          cursor: "pointer",
                          outline: "none",
                        },
                        pressed: {
                          fill: isSmallState ? "#004466" :"#d62828",
                          outline: "none",
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ComposableMap>
        </div>
  
        {selectedState && (
          <div className="state-info-box">
            <h2>{selectedState.name}</h2>
            <p>Capital: {selectedState.capital}</p>
            <div className="image-container">
              <img src={selectedState.image} alt={selectedState.name} className="state-image" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export default IndiaMap;