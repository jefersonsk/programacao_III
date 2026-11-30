import { useState } from "react";

function Avisos() {
  const [alteraMensagem, setAlteraMensagem] = useState("");
  const alertas = {
    sucesso: {texto: "Sucesso", cor: "green"},
    erro: {texto: "Erro", cor: "red"},
    aviso: {texto: "Aviso", cor: "yellow"}
  }

  return (
    <>
      {alteraMensagem && <div style={{ backgroundColor: alertas[alteraMensagem].cor }}>{alertas[alteraMensagem].texto}</div>}

      <button onClick={() => setAlteraMensagem("sucesso")}>Sucesso</button>
      <button onClick={() => setAlteraMensagem("erro")}>Erro</button>
      <button onClick={() => setAlteraMensagem("aviso")}>Aviso</button>
    </>
  )
}

export default function App() {
  return (
    <>
      <Avisos />
    </>
  )
}