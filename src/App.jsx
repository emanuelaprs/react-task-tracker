import { useEffect, useState } from "react";
import { Trash, Pencil } from "@phosphor-icons/react";

const App = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function showFeedback(message, type = "success") {
    setFeedbackMessage({ text: message, type: type });
    setTimeout(() => {
      setFeedbackMessage({ text: "", type: "" });
    }, 2000);
  }

  function handleAddTask() {
    const trimmedTask = task.trim();
    if (trimmedTask === "") return;
    
    const duplicatedTask = tasks.some(
      (t) => t.text.toLowerCase() === trimmedTask.toLowerCase()
    )
    if (duplicatedTask) {
      showFeedback("Task già esistente!", "error");
      return;
    }

    const newTask = {
      text: trimmedTask,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
    showFeedback("Task aggiunto con successo!");
  }

  function handleDeleteTask(taskIndex) {
    const taskText = tasks[taskIndex].text;
    const confirmDelete =window.confirm(`Sei sicuro di voler eliminare il task: "${taskText}"?`);
    if (!confirmDelete) return;
    
    const updatedTasks = tasks.filter((_, index) => index !== taskIndex);
    setTasks(updatedTasks);
    showFeedback("Task eliminato con successo!");
  }

  function handleToggleTask(taskIndex) {
    const updatedTasks = tasks.map((task, index) => {
      if (index === taskIndex) {
        return { ...task, completed: !task.completed };
      }
      return task;
    });

    setTasks(updatedTasks);
  }

  function handleEditTask(index) {
    setEditIndex(index);
    setEditText(tasks[index].text);
    setIsModalOpen(true);
  }

  function handleSaveTask() {
    const updatedTasks = tasks.map((task, i) => {
      if (i === editIndex) return { ...task, text: editText };
      return task;
    });

    setTasks(updatedTasks);
    setEditIndex(null);
    setEditText("");
    setIsModalOpen(false);
    showFeedback("Task aggiornato!");
  }

  return (
    <>
      <div className="app-container">
        <h1>Task Tracker</h1>

        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Scrivi un task"
        />

        <button onClick={handleAddTask}>Aggiungi</button>

        <ul>
          {tasks.map((t, i) => (
            <li key={i}>

              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => handleToggleTask(i)}
              />

              <span className={t.completed ? "completed" : ""}>{t.text}</span>

              <Pencil
                size={20}
                weight="bold"
                onClick={() => handleEditTask(i)}
                className="pencil-icon"
              />

              <Trash
                size={20}
                weight="bold"
                onClick={() => handleDeleteTask(i)}
                className="trash-icon"
              />

            </li>
          ))}
        </ul>

        {feedbackMessage.text && (
          <div className={`feedback-message ${feedbackMessage.type}`}>
            {feedbackMessage.text}
          </div>
        )}

        {isModalOpen && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Modifica Task</h2>

              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />

              <div className="modal-buttons">
                <button onClick={handleSaveTask}>Salva</button>
                <button onClick={() => setIsModalOpen(false)}>Annulla</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;