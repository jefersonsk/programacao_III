import {verso, listaCartas} from './Deck';
import "./App.css"
import { useState } from 'react';

function Carta({valor, id, virada, terminou, frente, dadosCarta}) {
  return (
    <>
      <button className="carta" disabled={virada || terminou ? true:false} onClick={() => dadosCarta(id, valor)}>
        <img src={virada ? frente:verso} />
      </button>
    </>
  )
}

function JogoVinteUm({tentativas, verso, listaCartas}) {
  const [virarCarta, setVirarCarta] = useState([]);
  const [tentativasRestantes, setTentativasRestantes] = useState(tentativas);
  const [somaValores, setSomaValores] = useState(0);
  let resultado = "";

    if (somaValores === 21) {
      resultado = "Você ganhou"
    } else if (somaValores > 21) {
      resultado = "Você perdeu!"
    } else if (tentativasRestantes === 0) {
      resultado = `Você terminou com ${somaValores} pontos!`
    };


  function  dadosCarta(id, valor) {
    setVirarCarta([...virarCarta, id]);
    setSomaValores(somaValores + valor);
    setTentativasRestantes(tentativasRestantes - 1);
  };

  return (
    <>
      {listaCartas.map((elemento) =>
        <Carta key={elemento.id} 
        valor={elemento.valor} 
        id={elemento.id} 
        frente={elemento.img} 
        virada={virarCarta.includes(elemento.id)}
        terminou={somaValores >= 21 || tentativasRestantes === 0}
        dadosCarta={dadosCarta}
        />
      )}
      <h3>Soma das cartas: {somaValores}</h3>
      <h3>Tentativas: {tentativasRestantes}</h3>
      <h3>{resultado}</h3>
    </>
  )
}

export default function App() {
  return (
    <>
      <JogoVinteUm tentativas={4} verso={verso} listaCartas={listaCartas}/> 
    </>
  )
}