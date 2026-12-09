import "bootstrap/dist/css/bootstrap.min.css"; // configuração do framework
import Cabecalho from "./components/Cabecalho";
import CartaoPerfil from "./components/CartaoPerfil";
import Rodape from "./components/Rodape";

function App() {
  return (
    <>
      <Cabecalho />
      <div className="container mt-4">
        <div className="row g-4">
          <div className="col-md-6">
            <CartaoPerfil
              nome="Arthur Duarte Nascimento"
              curso="Curso Técnico em Informatica"
              descricao="Pro Player de Dark Souls, muito prestativo"
            />
          </div>
          <div className="col-md-6">
            <div className="alert alert-info">Bem-vindo à minha página!</div>
          </div>
        </div>
      </div>
      <Rodape />
    </>
  );
}
export default App;