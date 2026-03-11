import { useState } from "react";
import React from "react";

function Ca() {
  const [a, setA] = useState("");

  function handleclick(e) {
    let temp = e.target.innerText;

    if (temp === "AC") {
      setA("");
      return;
    } 
    else if (temp === "DEL") {
      setA(a.slice(0, -1));
      return;
    } 
    else if (temp === "=") {
      if (a !== "") {
        setA(eval(a).toString());
      } else {
        setA("Error");
      }
      return;
    }

    setA(a + temp);
  }
  return (
    <>
      <div className="bg-black text-white w-[300px] h-[100px] text-4xl ml-[500px] mt-[50px] border-2 flex items-end justify-end p-5">
        {a || 0}
      </div>

      <div className="w-[300px] gap-2 h-[400px] mt-[25px] ml-[500px] grid-cols-4 grid-rows-5 grid border-2">
        <button className="bg-red-700 col-span-2 p-5 text-4xl" onClick={handleclick}>AC</button>
        <button className="bg-green-500 col-span-2 p-5 text-4xl" onClick={handleclick}>DEL</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">1</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">2</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">3</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">+</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">4</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">5</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">6</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">-</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">7</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">8</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">9</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">/</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-pink-800">0</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">.</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">=</button>
        <button onClick={handleclick} className="text-4xl p-5 bg-orange-500">%</button>
      </div>
    </>
  );
}

export default Ca;