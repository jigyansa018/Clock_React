import { useState } from "react";
import React from "react";
import Clock from "./clock";

function App() {
  //to add value to the color
  const [color,setColor] = useState('green');//by default value green
  const handleColorChange = (event) => {
    setColor(event.target.value); // change color based on dropdown
  };
  return (
    <div>
      <h1>Digital Clock Using React js</h1>
      {/* to create dropdown */}
      <select onChange={(event)=>setColor(event.target.value)} >
        <option value={"red"}>Red</option>
        <option value={"orange"}>Orange</option>
        <option value={"pink"}>Pink</option>
        <option value={"aqua"}>Aqua</option>

      </select>
      <Clock color ={color} />

    </div>
  );
}

export default App;
