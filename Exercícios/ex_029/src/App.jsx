import { useState } from "react";
import "./App.css";

function JogoDaMemoria() {
  const [itens, setItens] = useState([
    {id:1, letra: "A"},
    {id:2, letra: "A"},
    {id:3, letra: "B"},
    {id:4, letra: "B"},
    {id:5, letra: "C"},
    {id:6, letra: "C"},
    {id:7, letra: "D"},
    {id:8, letra: "D"},
    {id:9, letra: "E"},
    {id:10, letra: "E"}
  ])
  const [reveladas, setReveladas] = useState([])
  const embaralhar = () => {
    const copia = [... itens];
    for (let i = copia.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    setItens(copia);
    setReveladas([]);
  }
  const virar = (id) => {
    if (reveladas.includes(id)) {
      setReveladas(reveladas.filter((i) => i !== id))
    } else {
      setReveladas([...reveladas, id])
    }
  }

  function comparar() {
    
  }

  return (
    <>
      <p>Cartas</p>
      {itens.map((carta) => <button key={carta.id} onClick={() => virar(carta.id)} className="botao-carta">{reveladas.includes(carta.id) ? carta.letra:"?"}</button>)}
      <br />
      <button className="botao-jogo" onClick={embaralhar}>Embaralhar</button>
    </>
  )
}

export default function App() {
  return (
    <>
      <JogoDaMemoria />
    </>
  )
}