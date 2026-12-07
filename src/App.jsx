
import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [tareas, setTareas] = useState(() => {
  const tareasGuardadas = localStorage.getItem("tareas");

  return tareasGuardadas
    ? JSON.parse(tareasGuardadas)
    : [];
  });
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [tipo, setTipo] = useState("");
  const [tareaSeleccionada, setTareaSeleccionada] = useState(null);
  const [filtroTipo, setFiltroTipo] = useState("Todas");
  const [filtroEstado, setFiltroEstado] = useState("Todas");
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}, [tareas]);

  function agregarTarea() {

    if (nombre === "" || descripcion === "" || tipo === "") {
      alert("Por favor, completa todos los campos");
      return;
    }

    const nuevaTarea = {
      id: Date.now(),
      nombre: nombre,
      descripcion: descripcion,
      tipo: tipo,
      completada: false
    };

    setTareas([...tareas, nuevaTarea]);

    setNombre("");
    setDescripcion("");
    setTipo("");
  }

  function completarTarea(id) {
    const nuevasTareas = tareas.map((tarea) => {
      if (tarea.id === id) {
        return {
          ...tarea,
          completada: !tarea.completada
        };
      }

      return tarea;
    });

    setTareas(nuevasTareas);
  }

  function eliminarTarea(id) {
    const nuevasTareas = tareas.filter(
      (tarea) => tarea.id !== id
    );

    setTareas(nuevasTareas);
  }

  function editarTarea(tarea) {
  setEditandoId(tarea.id);
  setNombre(tarea.nombre);
  setDescripcion(tarea.descripcion);
  setTipo(tarea.tipo);
}

function guardarEdicion() {
  const tareasActualizadas = tareas.map((tarea) => {
    if (tarea.id === editandoId) {
      return {
        ...tarea,
        nombre: nombre,
        descripcion: descripcion,
        tipo: tipo
      };
    }

    return tarea;
  });

  setTareas(tareasActualizadas);

  setNombre("");
  setDescripcion("");
  setTipo("");
  setEditandoId(null);
}

  const pendientes = tareas.filter(
    (tarea) => tarea.completada === false
  ).length;

  const completadas = tareas.filter(
    (tarea) => tarea.completada === true
  ).length;

  const tareasFiltradas = tareas.filter((tarea) => {

  const coincideTipo =
    filtroTipo === "Todas" || tarea.tipo === filtroTipo;

  const coincideEstado =
    filtroEstado === "Todas" ||
    (filtroEstado === "Pendientes" && !tarea.completada) ||
    (filtroEstado === "Completadas" && tarea.completada);

  return coincideTipo && coincideEstado;
  });

  return (
    <div className="container">

      <header className="header">
        <h1>To-do List</h1>
        <p>Organiza tus tareas de manera sencilla</p>
      </header>

      <section className="resumen">

        <div className="card">
          <h3>Tareas pendientes</h3>
          <p>{pendientes}</p>
        </div>

        <div className="card">
          <h3>Tareas completadas</h3>
          <p>{completadas}</p>
        </div>

      </section>

      <section className="contenido">

        <div className="seccion">
          <h2>Agregar nueva tarea</h2>

          <input
            type="text"
            placeholder="Nombre de la tarea"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <textarea
            placeholder="Descripción de la tarea"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />

          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
          >
            <option value="">Seleccionar tipo</option>
            <option value="Trabajo">Trabajo</option>
            <option value="Casa">Casa</option>
            <option value="Negocios">Negocios</option>
            <option value="Ocio">Ocio</option>
            <option value="Salud">Salud</option>
            <option value="Otros">Otros</option>
          </select>

          <button
          onClick={() => {
            if (nombre === "" || descripcion === "" || tipo === "") {
              alert("Por favor, completa todos los campos");
              return;
            }

            if (editandoId !== null) {
              guardarEdicion();
            } else {
              agregarTarea();
            }
          }}
        >
          {editandoId !== null ? "Guardar cambios" : "Agregar tarea"}
        </button>

            {editandoId !== null && (
            <button
              onClick={() => {
                setNombre("");
                setDescripcion("");
                setTipo("");
                setEditandoId(null);
              }}
            >
              Cancelar edición
            </button>
          )}

        </div>

        <div className="seccion">
          <h2>Mis tareas</h2>
          <div className="filtros">

            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
            >
              <option value="Todas">Todas las categorías</option>
              <option value="Trabajo">Trabajo</option>
              <option value="Casa">Casa</option>
              <option value="Negocios">Negocios</option>
              <option value="Ocio">Ocio</option>
              <option value="Salud">Salud</option>
              <option value="Otros">Otros</option>
            </select>

            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
            >
              <option value="Todas">Todos los estados</option>
              <option value="Pendientes">Pendientes</option>
              <option value="Completadas">Completadas</option>
            </select>

          </div>

          {tareas.length === 0 ? (
            <p className="mensaje">
              No tienes tareas registradas.
            </p>
          ) : (
            tareasFiltradas.map((tarea) => (
              <div className="tarea" key={tarea.id}>

                <h3
                  className="nombre-tarea"
                  onClick={() => setTareaSeleccionada(tarea)}
                >
                  {tarea.nombre}
                </h3>

                <p>{tarea.descripcion}</p>

                <span className="categoria">
                  {tarea.tipo}
                </span>

                <p>
                  Estado: {tarea.completada ? "Completada" : "Pendiente"}
                </p>

               <div className="acciones">

                <button
                  onClick={() => completarTarea(tarea.id)}
                >
                  {tarea.completada
                    ? "Marcar como pendiente"
                    : "Completar"}
                </button>

                <button
                  onClick={() => editarTarea(tarea)}
                >
                  Editar
                </button>

                <button
                  className="btn-eliminar"
                  onClick={() => eliminarTarea(tarea.id)}
                >
                  Eliminar
                </button>

              </div>

              </div>
            ))
          )}
        </div>

      </section>


      {tareaSeleccionada && (
        <div className="modal">

          <div className="modal-contenido">

            <h2>Detalles de la tarea</h2>

            <p>
              <strong>Nombre:</strong> {tareaSeleccionada.nombre}
            </p>

            <p>
              <strong>Descripción:</strong> {tareaSeleccionada.descripcion}
            </p>

            <p>
              <strong>Tipo:</strong> {tareaSeleccionada.tipo}
            </p>

            <p>
              <strong>Estado:</strong>{" "}
              {tareaSeleccionada.completada
                ? "Completada"
                : "Pendiente"}
            </p>

            <button
              onClick={() => setTareaSeleccionada(null)}
            >
              Cerrar
            </button>

          </div>

        </div>
      )}


    </div>
  );
}

export default App;
