import { useState } from "react";

function Lista() {
  const [texto, setTexto] = useState("");
  const [itensLista, setItensLista] = useState([]);

  function adicionarLista() {
    setItensLista([...itensLista, texto]);
    setTexto("");
  }

  return (
    <>
      <input type="text"
        value={texto}      
        onChange={(e) => setTexto(e.target.value)}
      />
      <button onClick={adicionarLista}>Adicionar na lista</button>
        {itensLista.map((elemento, index) =>
          <>
            <p key={index}>{elemento}</p>
            <button>Remover</button>
          </>
        )}
    </>
  )
};

export default function App() {
  return <>
    <Lista />
  </>
};