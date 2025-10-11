import { useState } from 'react';
import '../style/ListagemComp.css';

const ListagemComp = () => {
  const [clientes] = useState([
    { id: 1, nome: 'João Silva', email: 'joao.silva@gmail.com', cpf: '123.456.789-00', endereco: 'Rua das Flores, 123' },
    { id: 2, nome: 'Maria Souza', email: 'maria.souza@hotmail.com', cpf: '987.654.321-00', endereco: 'Av. Brasil, 45' },
    { id: 3, nome: 'Carlos Lima', email: 'carlos.lima@yahoo.com', cpf: '456.789.123-99', endereco: 'Rua Central, 890' },
    { id: 4, nome: 'Fernanda Rocha', email: 'fernanda.rocha@gmail.com', cpf: '789.123.456-11', endereco: 'Rua das Oliveiras, 78' },
  ]);

  const handleEditar = (id) => {
    console.log(`Editar cliente ID: ${id}`);
  };

  return (
    <div className="listagem-container">
      <h2>📋 Listagem de Clientes</h2>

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
          {clientes.map((cliente) => (
            <tr key={cliente.id}>
              <td>{cliente.nome}</td>
              <td>{cliente.email}</td>
              <td>{cliente.cpf}</td>
              <td>{cliente.endereco}</td>
              <td>
                <button
                  className="btn-editar"
                  onClick={() => handleEditar(cliente.id)}
                >
                  ✏️ Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListagemComp;
