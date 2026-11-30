import { useState } from "react";

function Semaforo() {
  const [corAtual, setCorAtual] = useState("red")
  const nomes = {red: "VERMELHO", yellow: "AMARELO", green: "VERDE"}

  function proximaCor() {
    if (corAtual === "red") {
      setCorAtual("yellow")
    } else if (corAtual === "yellow") {
      setCorAtual("green")
    } else {
      setCorAtual("red")
    }
  }

  return (
    <>
      <p style={{color: corAtual}}>{nomes[corAtual]}</p>
      <button onClick={() => proximaCor()}>Próxima Cor</button>
    </>
  )
}

export default function App() {
  return <>
    <Semaforo />
  </>
}