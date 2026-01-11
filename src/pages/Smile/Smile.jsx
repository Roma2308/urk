import React from "react";
import "./Smile.css";

function Smile({ data }) {

  const unicodeToEmoji = (arr) => {
    if (!arr || arr.length === 0) return "❓";
    const code = arr[0].replace("U+", "");
    return String.fromCodePoint(parseInt(code, 16));
  }


  return (
    <div className="smile-container">
      {data.map((item, index) => (
        <div key={index} className="smile-card">
          <h1>{unicodeToEmoji(item.unicode)}</h1>
          <h4>{item.name}</h4>
          <p>{item.category}</p>
        </div>
      ))}
    </div>
  );
}

export default Smile;
