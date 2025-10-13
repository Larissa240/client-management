import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/ListagemComp.css'; 

const dadosIniciaisMock = [
  { id: 1, nome: 'João Silva', email: 'joao.silva@gmail.com', cpf: '123.456.789-00', endereco: 'Rua das Flores, 123' },
  { id: 2, nome: 'Maria Souza', email: 'maria.souza@hotmail.com', cpf: '987.654.321-00', endereco: 'Av. Brasil, 45' },
  { id: 3, nome: 'Carlos Lima', email: 'carlos.lima@yahoo.com', cpf: '456.789.123-99', endereco: 'Rua Central, 890' },
];

const ListagemComp = () => {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState(() => {
    const clientesSalvos = localStorage.getItem('clientes');
    if (clientesSalvos) {
      return JSON.parse(clientesSalvos);
    } else {
      localStorage.setItem('clientes', JSON.stringify(dadosIniciaisMock));
      return dadosIniciaisMock;
    }
  });

  const [filtro, setFiltro] = useState('');
  const [clienteEditando, setClienteEditando] = useState(null);
  const formatarCPF = (value) => {
    const apenasNumeros = value.replace(/\D/g, '');
    const valorLimitado = apenasNumeros.slice(0, 11);
    let cpfFormatado = valorLimitado.replace(/(\d{3})(\d)/, '$1.$2');
    cpfFormatado = cpfFormatado.replace(/(\d{3})(\d)/, '$1.$2');
    cpfFormatado = cpfFormatado.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return cpfFormatado;
  };

  const clientesFiltrados = useMemo(() => {
    return clientes.filter((cliente) =>
      Object.values(cliente).some((valor) =>
        valor.toString().toLowerCase().includes(filtro.toLowerCase())
      )
    );
  }, [clientes, filtro]);

  const handleSalvarEdicao = () => {
    const clientesAtualizados = clientes.map((c) =>
      c.id === clienteEditando.id ? clienteEditando : c
    );
    setClientes(clientesAtualizados);
    localStorage.setItem('clientes', JSON.stringify(clientesAtualizados));
    setClienteEditando(null);
  };

  const handleExcluir = (clienteId) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      const clientesAtualizados = clientes.filter((c) => c.id !== clienteId);
      
      setClientes(clientesAtualizados);
      localStorage.setItem('clientes', JSON.stringify(clientesAtualizados));
    }
  };

  const handleEditar = (cliente) => {
    setClienteEditando({ ...cliente });
  };

  const handleFecharModal = () => {
    setClienteEditando(null);
  };

  return (
    <div className="listagem-container">
      <h2>📋 Listagem de Clientes</h2>

      <div className="top-bar">
        <input
          type="text"
          placeholder="Buscar por nome, e-mail, CPF ou endereço..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          className="input-filtro"
        />
        <button className="btn-cadastrar" onClick={() => navigate('/cadastro')}>
          ➕ Cadastrar Cliente
        </button>
      </div>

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
          {clientesFiltrados.length > 0 ? (
            clientesFiltrados.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.nome}</td>
                <td>{cliente.email}</td>
                <td>{cliente.cpf}</td>
                <td>{cliente.endereco}</td>
                <td className="acoes-cell"> 
                  <button
                    className="btn-editar"
                    onClick={() => handleEditar(cliente)}
                  >
                    ✏️ Editar
                  </button>
                  <button
                    className="btn-excluir" 
                    onClick={() => handleExcluir(cliente.id)}
                  >
                    🗑️ Excluir
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="sem-resultados">
                Nenhum cliente encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {clienteEditando && (
        <div className="modal-overlay" onClick={handleFecharModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Editar Cliente</h3>
            <label>Nome:</label>
            <input
              type="text"
              value={clienteEditando.nome}
              onChange={(e) =>
                setClienteEditando({ ...clienteEditando, nome: e.target.value })
              }
            />
            <label>E-mail:</label>
            <input
              type="email"
              value={clienteEditando.email}
              onChange={(e) =>
                setClienteEditando({ ...clienteEditando, email: e.target.value })
              }
            />
            <label>CPF:</label>
            <input
              type="text"
              value={clienteEditando.cpf}
              onChange={(e) =>
                setClienteEditando({ ...clienteEditando, cpf: formatarCPF(e.target.value) })
              }
              maxLength="14"
            />
            <label>Endereço:</label>
            <input
              type="text"
              value={clienteEditando.endereco}
              onChange={(e) =>
                setClienteEditando({
                  ...clienteEditando,
                  endereco: e.target.value,
                })
              }
            />

            <div className="modal-buttons">
              <button onClick={handleSalvarEdicao} className="btn-salvar">
                💾 Salvar
              </button>
              <button onClick={handleFecharModal} className="btn-cancelar">
                ❌ Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListagemComp;
