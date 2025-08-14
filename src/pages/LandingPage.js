import React, { useEffect, useState } from "react";
import { createTask, getAllTasks, deleteTask , updateTask} from "../services/taskapi";
import TaskBox from "../components/TaskBox";

const LandingPage = () => {
  const [alltask, setAllTask] = useState([]);
  const [message, setMessage] = useState("");
  const [isClicked, SetIsClicked] = useState(false);
  const [newTask, setNewTask] = useState("");
  useEffect(() => {
    const alltasks = async () => {
      try {
        const tasks = await getAllTasks();
        setAllTask(tasks);
        console.log(tasks);
      } catch (error) {
        console.log(error);
        setMessage(error.response?.data?.message || "Failed to fetch tasks");
      }
    };
    alltasks();
  }, []);
  const handleCreateNewTask = async () => {
    try {
      const result = await createTask(newTask);
      console.log(result);
      setNewTask("");
      SetIsClicked(false);
      setAllTask((prev) => [...prev, result]);
    } catch (error) {
      console.log(error);
      setMessage(error.response?.data?.message || "task creation failed");
    }
  };
  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      setAllTask((prev) => prev.filter((task) => task._id !== id));
    } catch (err) {
      setMessage(err.message || "Failed to delete task");
    }
  };
  const handleTaskUpdate = async (id, updatedData) => {
    try {
      const updatedTask = await updateTask(id, updatedData);
      setAllTask((prev) =>
        prev.map((task) => (task._id === id ? updatedTask : task))
      );
    } catch (err) {
      setMessage(err.message || "Failed to update task");
    }
  };
  
  return (
    <div>
      <h1>Welcome to the TASKS PAGE</h1>
      <ul>
        {alltask.map((item) => (
          
            <li key={item._id}>
              <TaskBox
                title={item.title}
                completed={item.completed}
                id={item._id}
                onDelete={handleDeleteTask}
                onEdit={handleTaskUpdate}
              />
            </li>
          
        ))}
      </ul>
      <h3>Create a new task</h3>
      {!isClicked && (
        <button onClick={() => SetIsClicked(true)}>
          <h2>+</h2>
        </button>
      )}
      {isClicked && (
        <>
          <input
            type="text"
            placeholder="Enter a task here"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={handleCreateNewTask}>Create Task</button>
        </>
      )}
      {message && <p>{message}</p>}
    </div>
  );
};

export default LandingPage;
