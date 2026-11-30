import { useState } from "react";
import "./App.css";

function Tecla({numero, posicao, onMudar}) {

  return (
    <>
      <div className="tecla">
        <button className="botao-tecla" onClick={() => numero === 0 ? onMudar(9, posicao):onMudar(numero - 1, posicao)}>-</button>
        <p>{numero}</p>
        <button className="botao-tecla" onClick={() => numero === 9 ? onMudar(0, posicao):onMudar(numero + 1, posicao)}>+</button>
      </div>
    </>
  )
};

function Cofre({senha}) {
  const [tentativaUsuario, setTentativaUsuario] = useState(Array(senha.length).fill(0));
  const [resultado, setResultado] = useState("");
  const [tentativas, setTentativas] = useState(3);  

  function onMudar(numero, posicao) {
    const copia = [... tentativaUsuario];
    copia[posicao] = numero;
    setTentativaUsuario(copia);
  };

  function abrir() {
    let tentativaNormalizada = tentativaUsuario.join("");

    setResultado(tentativaNormalizada === senha ? "Cofre Aberto!":"Senha Errada!");

    setTentativas(tentativaNormalizada !== senha ? tentativas -1:tentativas)
  };

  return (
    <>
      {tentativaUsuario.map((elemento, indice) => <Tecla key={indice} numero={elemento} posicao={indice} onMudar={onMudar} />)}
      <button onClick={abrir} disabled={tentativas === 0 || resultado === "Cofre Aberto!"}>Abrir</button>
      <p>Você tem {tentativas} tentativas.</p>
      <p>{resultado}</p>
    </>
  )
}

export default function App() {
  return <>
    <Cofre senha="12345"/>
  </>
};