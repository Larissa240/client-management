import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ListagemComp from "./components/ListagemComp";
import CadastroCliente from "./screens/CadastroCliente";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ListagemComp />} />
        <Route path="/cadastro" element={<CadastroCliente />} />
      </Routes>
    </Router>
  );
}

export default App;
