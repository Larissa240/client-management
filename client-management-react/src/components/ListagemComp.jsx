import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import * as clientService from '../services/clientService';
import '../style/ListagemComp.css'; 

const ListagemComp = () => {
  const navigate = useNavigate();

  const [clientes, setClientes] = useState([]);
  const [filtro, setFiltro] = useState('');
  const [clienteEditando, setClienteEditando] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await clientService.getAllClients();
        setClientes(response.data);
      } catch (err) {
        console.error('Erro ao buscar clientes:', err);
        setError('Não foi possível carregar os clientes. Tente novamente mais tarde.');
      }
    };

    fetchClients();
  }, []);

  const clientesFiltrados = useMemo(() => {
    return clientes.filter((cliente) =>
      Object.values(cliente).some((valor) =>
        valor && valor.toString().toLowerCase().includes(filtro.toLowerCase())
      )
    );
  }, [clientes, filtro]);

  const handleSalvarEdicao = async () => {
    if (!clienteEditando) return;

    try {
      const response = await clientService.updateClient(clienteEditando.id, clienteEditando);
      const clienteAtualizado = response.data;

      setClientes(clientes.map((c) =>
        c.id === clienteAtualizado.id ? clienteAtualizado : c
      ));

      setClienteEditando(null);
    } catch (err) {
      console.error('Erro ao atualizar cliente:', err);
      alert('Falha ao atualizar o cliente.');
    }
  };

  const handleExcluir = async (clienteId) => {
    if (window.confirm('Tem certeza que deseja excluir este cliente?')) {
      try {
        await clientService.deleteClient(clienteId);
        setClientes(clientes.filter((c) => c.id !== clienteId));
      } catch (err) {
        console.error('Erro ao excluir cliente:', err);
        alert('Falha ao excluir o cliente.');
      }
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
      {error && <p className="error-message">{error}</p>}

      <div className="top-bar">
        <input
          type="text"
          placeholder="Buscar por nome, e-mail, telefone ou endereço..."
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
            <th>Telefone</th>
            <th>Endereço</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {clientesFiltrados.length > 0 ? (
            clientesFiltrados.map((cliente) => (
              <tr key={cliente.id}>
                <td>{cliente.name}</td>
                <td>{cliente.email}</td>
                <td>{cliente.phone}</td>
                <td>{cliente.address}</td>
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
            <label htmlFor='edit-name'>Nome:</label>
            <input
              id='edit-name'
              type="text"
              value={clienteEditando.name}
              onChange={(e) =>
                setClienteEditando({ ...clienteEditando, name: e.target.value })
              }
            />
            <label htmlFor='edit-email'>E-mail:</label>
            <input
              id='edit-email'
              type="email"
              value={clienteEditando.email}
              onChange={(e) =>
                setClienteEditando({ ...clienteEditando, email: e.target.value })
              }
            />
            <label htmlFor='edit-phone'>Telefone:</label>
            <input
              id='edit-phone'
              type="text"
              value={clienteEditando.phone}
              onChange={(e) =>
                setClienteEditando({ ...clienteEditando, phone: e.target.value })
              }
            />
            <label htmlFor='edit-address'>Endereço:</label>
            <input
              id='edit-address'
              type="text"
              value={clienteEditando.address}
              onChange={(e) =>
                setClienteEditando({ ...clienteEditando, address: e.target.value })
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