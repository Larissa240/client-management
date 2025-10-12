import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import ListagemComp from "./components/ListagemComp";

function App() {
  return (
    <Router>
      <ListagemComp />
    </Router>
  );
}

export default App;