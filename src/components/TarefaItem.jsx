function TarefaItem({
  tarefa,
  alternarConclusao,
  removerTarefa,
}) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        margin: "10px 0",
      }}
    >
      <span
        style={{
          textDecoration: tarefa.concluida
            ? "line-through"
            : "none",
        }}
      >
        {tarefa.texto}
      </span>

      <div>
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={() =>
            alternarConclusao(tarefa.id)
          }
        />

        <button
          onClick={() =>
            removerTarefa(tarefa.id)
          }
          style={{ marginLeft: "10px" }}
        >
          Remover
        </button>
      </div>
    </li>
  );
}

export default TarefaItem;