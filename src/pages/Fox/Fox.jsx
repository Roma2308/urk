import React, { useEffect, useState } from "react";
import "./Fox.css";

function Fox() {
  const [fox, setFox] = useState(null);

  useEffect(() => {
    fetch("https://randomfox.ca/floof/")
      .then(res => res.json())
      .then(data => setFox(data))
      .catch(err => console.log(err));
  }, []);

  if (!fox) {
    return <div>Loading...</div>; // Пока данные не пришли
  }

  return (
    <div className="fox-card">
      <a href={fox.link} rel="noreferrer">
        <img src={fox.image} alt="Random Fox" />
      </a>
    </div>
  );
}

export default Fox;
