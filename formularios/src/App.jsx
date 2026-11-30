import { useEffect, useState } from "react";
import { buscarDados } from "./components/funcionarioAPI";
import Datatable from "./components/Datatable";

const baseURL = "http://localhost:3000";
const pathURL = "/funcionarios";

const iniciaisFiltros = {
  nome: "",
}

export default function App() {
  const [funcionarios, setFuncionarios] = useState([]);
  const [erros, setErros] = useState("");
  const [carregando, setCarregando] = useState(true);
  const url = new URL (pathURL, baseURL);
  const [filtros, setFiltros] = useState(iniciaisFiltros);
    const handleFiltro = (event) => {
    const {name, value} = event.target;
    setFiltros((currentFiltros) => (
      {...currentFiltros, [name]: value}));
  };
  
  useEffect(() => {
    let requestAtual = true;
    buscarDados(url)
      .then((data) => {
        if (requestAtual) setFuncionarios(data);
      })
      .catch(() => {
       if (requestAtual)  setErros("Um erro ocorreu #18")
      })
      .finally(
        setCarregando(false)
  );

    return () => {
      requestAtual = false;
    }
  }, []); // Sempre usar o array de dependência [] ao final do useEffect

  return (
    <>
      <h1>Lista de Funcionários</h1>
      <Datatable dados={funcionarios} carregando={carregando} erros={erros} filtros={filtros} handleFiltro={handleFiltro}/>
    </>
  );
}