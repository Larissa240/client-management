import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../style/CadastroCliente.css'; 

const CadastroCliente = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome: '',
    email: '',
    cpf: '',
    endereco: '',
  });

  const formatarCPF = (value) => {
    const apenasNumeros = value.replace(/\D/g, '');
    const valorLimitado = apenasNumeros.slice(0, 11);
    let cpfFormatado = valorLimitado.replace(/(\d{3})(\d)/, '$1.$2');
    cpfFormatado = cpfFormatado.replace(/(\d{3})(\d)/, '$1.$2');
    cpfFormatado = cpfFormatado.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    
    return cpfFormatado;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'cpf') {
      setForm({ ...form, [name]: formatarCPF(value) });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const clientesAtuais = JSON.parse(localStorage.getItem('clientes')) || [];
    const novoCliente = { ...form, id: Date.now() };
    const novaListaDeClientes = [...clientesAtuais, novoCliente];
    localStorage.setItem('clientes', JSON.stringify(novaListaDeClientes));

    console.log('Novo cliente salvo:', novoCliente);

    navigate('/'); 
  };

  return (
    <div className="cadastro-container">
      <h2>🧾 Cadastro de Cliente</h2>
      <form onSubmit={handleSubmit} className="form-cadastro">
        <label>Nome:</label>
        <input name="nome" value={form.nome} onChange={handleChange} required />

        <label>E-mail:</label>
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>CPF:</label>
        <input
          name="cpf"
          value={form.cpf}
          onChange={handleChange}
          placeholder="000.000.000-00"
          maxLength="14" 
          required
        />

        <label>Endereço:</label>
        <input
          name="endereco"
          value={form.endereco}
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