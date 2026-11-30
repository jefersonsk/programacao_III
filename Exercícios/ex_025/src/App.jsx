import { useState } from "react";

function Player() {
  const [estaTocando, setEstaTocando] = useState(false);
  const [volume, setVolume] = useState(0);

  return (
    <>
      <p />Sweet Child o'Mine
      <p>{estaTocando ? "TOCANDO":"PAUSADA"} - Volume: {volume}</p>
      <button onClick={() => setEstaTocando(!estaTocando)}>{estaTocando ? "Pause":"Play"}</button>
      <button onClick={() => setVolume(Math.min(10, volume + 1))}>Aumentar Volume</button>
    </>
  )
};

export default function App() {
  return <>
    <Player />
  </>
}