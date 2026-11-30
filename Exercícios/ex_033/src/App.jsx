import { useState } from "react";
import "./App.css";

function PainelAtendimento({senhas}) {
  const [concluidos, setConcluidos] = useState([]);
  const [emAtendimento, setEmAtendimento] = useState(null);

  function lidarComSenha(senha) {
    
    if (!emAtendimento) {
      setEmAtendimento(senha);
    } else if (emAtendimento === senha) {
      setConcluidos([...concluidos, senha]);
      setEmAtendimento(null)
    }
  };

  return (
    <>
      <h1>Painel de Atendimento</h1>
      <p>Atendimentos concluídos: {concluidos.length} de {senhas.length}</p>
      <p>{emAtendimento ? `Senha em atendimento: ${emAtendimento}`:concluidos.length === senhas.length ? "Todos os atendimentos foram concluídos!":"Nenhuma senha em atendimento no momento"}</p>
      <hr />
      {senhas.map((elemento, indice) => 
        <Senha key={indice} 
        senha={elemento} 
        lidarComSenha={lidarComSenha} 
        emAtendimento={emAtendimento} 
        concluidos={concluidos}/>)
      }
    </>
  )
};

function Senha({senha, lidarComSenha, emAtendimento, concluidos}) {
  return (
    <>
      <div className="painel-senhas">
        <div className="info-senhas">
          <h3>{senha}</h3>
          <p>{emAtendimento === senha ? "Em Atendimento":concluidos.includes(senha) ? "Concluída":"Aguardando"}</p>
        </div>
        {concluidos.includes(senha) ? <></>:
        <button onClick={() => lidarComSenha(senha)} 
          disabled={emAtendimento === senha || !emAtendimento ? false:true}>{emAtendimento === senha ? "Concluir":"Chamar"}</button>}
      </div>
    </>
  )
};

export default function App() {
  return (
    <>
      <PainelAtendimento senhas={["A01", "A02", "A03", "A04", "A05"]}/>
    </>
  )
};