const Datatable = ({dados, erros, carregando, filtros, handleFiltro}) => {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nome</th>
                    <th>Cargo</th>
                    <th>Data de Nascimento</th>
                    <th>Data de Admissão</th>
                    <th>Data de Demissão</th>
                    <th>CPF</th>
                    <th>Salário</th>
                </tr>
                <tr>
                    <th></th>
                    <th>
                        <input name="nome" type="text" placeholder="Filtro..." value={filtros["nome"]} onChange={handleFiltro}/>
                    </th>
                </tr>
            </thead>
            <tbody>
                {carregando && (
                    <tr>
                        <td colSpan={8}>Carregando dados... </td>
                    </tr>
                )}

                {erros && (
                    <tr>
                        <td colSpan={8}>Erro Encontrado </td>
                    </tr>
                )}

                {!carregando && !erros && dados.map((funcionario) => (
                        <tr key={funcionario.id}>
                            <td>{funcionario.id}</td>
                            <td>{funcionario.nome}</td>
                            <td>{funcionario.cargo}</td>
                            <td>{funcionario.dataNascimento}</td>
                            <td>{funcionario.dataAdmissao}</td>
                            <td>{funcionario.dataDemissao || "-"}</td>
                            <td>{funcionario.cpf}</td>
                            <td>{funcionario.salario}</td>
                        </tr>
                )
                )}
            </tbody>
        </table>
    )
}

export default Datatable;