function Header({
  temaEscuro,
  setTemaEscuro,
}) {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px",
      }}
    >
      <h1
  style={{
    color: temaEscuro ? "#ffffff" : "#000000",
  }}
>
  Lista de Tarefas
      </h1>

      <button
        onClick={() =>
          setTemaEscuro(!temaEscuro)
        }
      >
        {temaEscuro
          ? "Claro"
          : "Escuro"}
      </button>
    </header>
  );
}

export default Header;