import { useState, useMemo } from 'react';
import '../style/ListagemComp.css';

const ListagemComp = () => {
  const [clientes] = useState([
    { id: 1, nome: 'João Silva', email: 'joao.silva@gmail.com', cpf: '123.456.789-00', endereco: 'Rua das Flores, 123' },
    { id: 2, nome: 'Maria Souza', email: 'maria.souza@hotmail.com', cpf: '987.654.321-00', endereco: 'Av. Brasil, 45' },
    { id: 3, nome: 'Carlos Lima', email: 'carlos.lima@yahoo.com', cpf: '456.789.123-99', endereco: 'Rua Central, 890' },
    { id: 4, nome: 'Fernanda Rocha', email: 'fernanda.rocha@gmail.com', cpf: '789.123.456-11', endereco: 'Rua das Oliveiras, 78' },
    { id: 5, nome: 'Lucas Pereira', email: 'lucas.pereira@outlook.com', cpf: '111.222.333-44', endereco: 'Av. São João, 999' },
    { id: 6, nome: 'Juliana Costa', email: 'juliana.costa@gmail.com', cpf: '555.666.777-88', endereco: 'Rua do Sol, 101' },
    { id: 7, nome: 'Eduardo Alves', email: 'eduardo.alves@hotmail.com', cpf: '999.888.777-66', endereco: 'Rua das Acácias, 450' },
    { id: 8, nome: 'Patrícia Gomes', email: 'patricia.gomes@gmail.com', cpf: '333.222.111-00', endereco: 'Travessa Esperança, 20' },
    { id: 9, nome: 'Rafael Martins', email: 'rafael.martins@yahoo.com', cpf: '222.333.444-55', endereco: 'Rua Marechal, 150' },
    { id: 10, nome: 'Camila Duarte', email: 'camila.duarte@gmail.com', cpf: '444.555.666-77', endereco: 'Rua Primavera, 18' },
    { id: 11, nome: 'André Santos', email: 'andre.santos@gmail.com', cpf: '555.444.333-22', endereco: 'Av. das Nações, 12' },
    { id: 12, nome: 'Lívia Melo', email: 'livia.melo@hotmail.com', cpf: '666.777.888-99', endereco: 'Rua Azul, 321' },
  ]);

  const [filtro, setFiltro] = useState('');
  const [paginaAtual, setPaginaAtual] = useState(1);
  const clientesPorPagina = 5;

  const clientesFiltrados = useMemo(() => {
    return clientes.filter((cliente) =>
      Object.values(cliente).some((valor) =>
        valor.toString().toLowerCase().includes(filtro.toLowerCase())
      )
    );
  }, [clientes, filtro]);

  const totalPaginas = Math.ceil(clientesFiltrados.length / clientesPorPagina);
  const indiceInicial = (paginaAtual - 1) * clientesPorPagina;
  const clientesPaginados = clientesFiltrados.slice(indiceInicial, indiceInicial + clientesPorPagina);

  const handleEditar = (id) => {
    console.log(`Editar cliente ID: ${id}`);
  };

  const handlePagina = (novaPagina) => {
    if (novaPagina >= 1 && novaPagina <= totalPaginas) setPaginaAtual(novaPagina);
  };

  return (
    <div className="listagem-container">
      <h2>📋 Listagem de Clientes</h2>

      <input
        type="text"
        placeholder="Buscar por nome, e-mail, CPF ou endereço..."
        value={filtro}
        onChange={(e) => {
          setFiltro(e.target.value);
          setPaginaAtual(1);
        }}
        className="input-filtro"
      />

      <table className="tabela-clientes">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>CPF</th>
            <th>Endereço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientesPaginados.length > 0 ? (
            clientesPaginados.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nome}</td>
                <td>{cliente.email}</td>
                <td>{cliente.cpf}</td>
                <td>{cliente.endereco}</td>
                <td>
                  <button className="btn-editar" onClick={() => handleEditar(cliente.id)}>
                    ✏️ Editar
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="sem-resultados">Nenhum cliente encontrado.</td>
            </tr>
          )}
        </tbody>
      </table>

      {totalPaginas > 1 && (
        <div className="paginacao">
          <button onClick={() => handlePagina(paginaAtual - 1)} disabled={paginaAtual === 1}>
            ⬅️ Anterior
          </button>
          <span>Página {paginaAtual} de {totalPaginas}</span>
          <button onClick={() => handlePagina(paginaAtual + 1)} disabled={paginaAtual === totalPaginas}>
            Próxima ➡️
          </button>
        </div>
      )}
    </div>
  );
};

export default ListagemComp;
