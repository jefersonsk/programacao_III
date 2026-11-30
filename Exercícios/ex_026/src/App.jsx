import { useState } from "react";

function Aviso() {
  const [alternaAviso, setAlternaAviso] = useState(false);
  return (
    <>
      {alternaAviso ? <h2 style={{color: "red", background: "yellow"}}>ALERTA! AVISO!</h2>:<p>Alerta! Aviso!</p>}
      <button onClick={() => setAlternaAviso(!alternaAviso)}>Alternar modo de aviso</button>
    </>
  )
};

export default function App() {
  return <>
    <Aviso />
  </>
}