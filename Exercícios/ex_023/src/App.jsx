import { useState } from "react";

function Lampada() {
  const [ligada, setLigada] = useState(false);
  const [intensidade, setIntensidade] = useState("baixa");
  const instensidadeLampada = {
    baixa: "Pouca Luminosidada",
    media: "Luminosidade Padrão",
    alta: "Muita Luminosidade"
  };

function aumentarLuminosidade() {
  if (intensidade === "baixa") {
    setIntensidade("media")
  } else if (intensidade === "media") {
    setIntensidade("alta")
  }
};

  return (
    <>
      <input type="text" style={{backgroundColor: ligada ? 'yellow':'black'}} placeholder={ligada ? instensidadeLampada[intensidade]: ""}/>
      <button onClick={() => setLigada(!ligada)}>{ligada ? "Desligar":"Ligar"}</button>
      <button onClick={() => aumentarLuminosidade()}>Aumentar</button>
    </>
  )
}

export default function App() {
  return <>
    <Lampada />
  </>
}