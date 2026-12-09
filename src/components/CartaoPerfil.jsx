function CartaoPerfil({ nome, curso, descricao }) {
  return (
    <div className="card shadow" style={{ maxWidth: "24rem" }}>
      <div className="card-body">
        <h5 className="card-title">{nome}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{curso}</h6>
        <p className="card-text">{descricao}</p>
        <button
          className="btn btn-success"
          onClick={() => alert("Olá! Obrigado pela visita.")}
        >
          Cumprimentar
        </button>
      </div>
    </div>
  );
}
export default CartaoPerfil;