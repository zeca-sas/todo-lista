function Filtros({
  filtro,
  setFiltro,
  temaEscuro,
}) {
  const estiloBotao = (tipo) => ({
    marginLeft: tipo === "todas" ? "0" : "10px",
    padding: "8px 12px",
    border:
      filtro === tipo
        ? `2px solid ${
            temaEscuro ? "#ffffff" : "#000000"
          }`
        : "1px solid #888",
    backgroundColor:
      filtro === tipo
        ? temaEscuro
          ? "#333333"
          : "#f0f0f0"
        : "transparent",
    color: temaEscuro
      ? "#ffffff"
      : "#000000",
    borderRadius: "5px",
    cursor: "pointer",
  });

  return (
    <div style={{ margin: "20px 0" }}>
      <button
        style={estiloBotao("todas")}
        onClick={() => setFiltro("todas")}
      >
        Todas
      </button>

      <button
        style={estiloBotao("ativas")}
        onClick={() => setFiltro("ativas")}
      >
        Ativas
      </button>

      <button
        style={estiloBotao("concluidas")}
        onClick={() => setFiltro("concluidas")}
      >
        Concluídas
      </button>
    </div>
  );
}

export default Filtros;