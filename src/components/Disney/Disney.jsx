import React from "react";
import "./Disney.css"
function Disney({ data }) {
  return (
    <div className="disney-container">
      {data.map((item) => (
        <div key={item.id} className="disney-card">
          <h4>{item.films}</h4>
          <img src={item.imageUrl} alt="" />
          <h3>{item.name}</h3>
        </div>
      ))}
    </div>
  )
}

export default Disney