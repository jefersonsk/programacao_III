import { useState } from "react";

function PrecoProduto() {
  const [temDesconto, setTemDesconto] = useState(false)
  const produtos = 
    [
      {item: "Placa-mãe", preco: 125},
      {item: "Mouse", preco: 35}
    ];

  return (
    <>
      <ul>
        {produtos.map((produto, index) => (
          <li key={index} style={{color: temDesconto ? "green":"black", fontWeight: temDesconto ? "bold":"normal"}}>
            {produto.item}: R$ {temDesconto ? produto.preco * 0.9:produto.preco} {temDesconto ? " - EM PROMOÇÃO":""}
          </li>
        ))}
      </ul>
      <button onClick={() => setTemDesconto(true)}>Aplicar Desconto</button>
      <button onClick={() => setTemDesconto(false)}>Remover Desconto</button>
    </>
  )
}

export default function App() {
  return <>
    <PrecoProduto />
  </>
}