import { useState } from "react";
import bom

function ItemAvaliado({nomeItem}) {
    return (
        <>
            <p>{nomeItem}</p>
        </>
    )
}

function PesquisaSatisfacao() {
    const listaItens = ["Avaliação"]
    return (
        <>
            <ItemAvaliado nomeItem={listaItens} />
        </>
    )
}

export default function App() {
    return (
        <PesquisaSatisfacao />
    )
}