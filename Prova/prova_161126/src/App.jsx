import { useState } from "react";

function Senha({senha, dadoSenha, senhaAtendida, atendido}) {
  return (
    <>
      <p>{senha}</p>
      <p>{senhaAtendida ? "Em atendimento":"Aguardando"}</p>
      {atendido && senhaAtendida ? <p>Concluída</p>:
      <button onClick={() => dadoSenha(senha)}>{senhaAtendida ? "Concluir":"Chamar"}</button>}
      <hr />
    </> 
  )
};

function PainelAtendimento({senhas}) {
  const [quantidadeSenhas, setQuantidadeSenhas] = useState(senhas);
  const [quantidadeAtendimentos, setQuantidadeAtendimentos] =  useState(senhas.length)
  const [atendimentosFinalizados, setAtendimentosFinalizados] = useState(0);
  const [senhasAtendidas, setSenhasAtendidas] = useState([]);
  const [atendido, setAtendido] = useState(false)
  const [emAtendimento, setEmAtendimento] = useState("");

  function dadoSenha(senha) {
    
    if (!senhasAtendidas.includes(senha)) {
      setSenhasAtendidas([...senhasAtendidas, senha]);
      setAtendimentosFinalizados(atendimentosFinalizados + 1);
      setQuantidadeAtendimentos(quantidadeAtendimentos - 1);
      setEmAtendimento(senha);
    } else {
      setAtendido(true);
    }

  };

  return (
    <>
      <h1>Painel de Atendimento</h1>
      <p>Atendimentos concluídos: {atendimentosFinalizados} de {quantidadeAtendimentos}</p>
      <p>{emAtendimento !=="" ? `Senha em atendimento: ${emAtendimento}`:"Nenhuma senha em Atendimento."}</p>
      <hr /> 
      {quantidadeSenhas.map((elemento, indice) => <Senha key={indice} 
        senha={elemento} 
        atendimentos={quantidadeAtendimentos}
        // status={statusAtendimento}
        dadoSenha={dadoSenha}
        senhaAtendida={senhasAtendidas.includes(elemento)}
        atendido={atendido}
      />)}
    </>
  )
};

export default function App() {
  return <>
    <PainelAtendimento senhas={["A01", "A02", "A03", "A04", "A05"]}/>
  </>
};