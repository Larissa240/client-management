import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as clientService from '../services/clientService';
import '../style/CadastroCliente.css'; 

const CadastroCliente = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await clientService.createClient(form);

      alert('Cliente cadastrado com sucesso!');
      navigate('/'); 
    } catch (error) {
      console.error('Erro ao cadastrar cliente:', error);
      alert('Ocorreu um erro ao cadastrar o cliente. Verifique os dados e tente novamente.');
    }
  };

  return (
    <div className="cadastro-container">
      <h2>🧾 Cadastro de Cliente</h2>

      <form onSubmit={handleSubmit} className="form-cadastro">

        <label>Nome:</label>
        <input 
          name="name" 
          value={form.name} 
          onChange={handleChange} 
          required 
        />

        <label>E-mail:</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Telefone:</label>
        <input
          name="phone" 
          value={form.phone}
          onChange={handleChange}
          placeholder="(XX) XXXXX-XXXX"
          required
        />

        <label>Endereço:</label>
        <input
          name="address" 
          value={form.address}
          onChange={handleChange}
          required
        />

        <div className="botoes">
          <button type="submit" className="btn-salvar">Salvar</button>
          <button
            type="button"
            className="btn-voltar"
            onClick={() => navigate('/')}
          >
            Voltar
          </button>
        </div>
      </form>
    </div>
  );
};

export default CadastroCliente;