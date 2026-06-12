import { useState, useEffect } from "react";
import Header from "./components/Header";
import FormularioTarefa from "./components/FormularioTarefa";
import TarefaItem from "./components/TarefaItem";
import Filtros from "./components/Filtros";

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [filtro, setFiltro] = useState("todas");

  useEffect(() => {
    document.body.style.backgroundColor = temaEscuro
      ? "#1e1e1e"
      : "#ffffff";

    document.body.style.color = temaEscuro
      ? "#ffffff"
      : "#000000";
  }, [temaEscuro]);

  const adicionarTarefa = (texto) => {
    if (texto.trim() === "") return;

    const novaTarefa = {
      id: Date.now(),
      texto,
      concluida: false,
    };

    setTarefas([...tarefas, novaTarefa]);
  };

  const alternarConclusao = (id) => {
    setTarefas(
      tarefas.map((tarefa) =>
        tarefa.id === id
          ? {
              ...tarefa,
              concluida: !tarefa.concluida,
            }
          : tarefa
      )
    );
  };

  const removerTarefa = (id) => {
    setTarefas(
      tarefas.filter(
        (tarefa) => tarefa.id !== id
      )
    );
  };

  const tarefasFiltradas = tarefas.filter(
    (tarefa) => {
      if (filtro === "ativas") {
        return !tarefa.concluida;
      }

      if (filtro === "concluidas") {
        return tarefa.concluida;
      }

      return true;
    }
  );

  return (
    <>
      <Header
        temaEscuro={temaEscuro}
        setTemaEscuro={setTemaEscuro}
      />

      <FormularioTarefa
        adicionarTarefa={adicionarTarefa}
      />

      <Filtros
        filtro={filtro}
        setFiltro={setFiltro}
        temaEscuro={temaEscuro}
      />

      <ul>
        {tarefasFiltradas.map((tarefa) => (
          <TarefaItem
            key={tarefa.id}
            tarefa={tarefa}
            alternarConclusao={alternarConclusao}
            removerTarefa={removerTarefa}
          />
        ))}
      </ul>
    </>
  );
}

export default App;