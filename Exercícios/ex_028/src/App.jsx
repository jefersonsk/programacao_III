import { useState } from "react";

function Calculadora() {
  const [calculos, setCalculos] = useState("");

  return (
    <>
      <p>{calculos || "0"}</p>
      <button onClick={() => setCalculos(calculos + "7")}>7</button>
      <button onClick={() => setCalculos(calculos + "8")}>8</button>
      <button onClick={() => setCalculos(calculos + "9")}>9</button>
      <button onClick={() => setCalculos(calculos + "*")}>X</button>
      <br />
      <button onClick={() => setCalculos(calculos + "4")}>4</button>
      <button onClick={() => setCalculos(calculos + "5")}>5</button>
      <button onClick={() => setCalculos(calculos + "6")}>6</button>
      <button onClick={() => setCalculos(calculos + "/")}>/</button>
      <br />
      <button onClick={() => setCalculos(calculos + "1")}>1</button>
      <button onClick={() => setCalculos(calculos + "2")}>2</button>
      <button onClick={() => setCalculos(calculos + "3")}>3</button>
      <button onClick={() => setCalculos(calculos + "+")}>+</button>
      <br />
      <button onClick={() => setCalculos(calculos + "0")}>0</button>
      <button onClick={() => setCalculos(calculos + "-")}>-</button>
      <button onClick={() => setCalculos("")}>C</button>
      <button onClick={() => setCalculos(String(eval(calculos)))}>=</button>
    </>
  )
}

export default function App() {
  return <>
    <Calculadora />
  </>
}