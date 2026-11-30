import { useState } from "react";

function BotaoBloqueado() {
  const [bloqueado, setBloqueado] = useState(false)
  return (
    <>
      <button disabled={bloqueado} onClick={() => setBloqueado(true)}>{bloqueado ? "Botão Bloqueado" : "Clique uma vez"}</button>
    </>
  )
}

export default function App() {
  return (
    <>
      <BotaoBloqueado />
    </>
  )
}