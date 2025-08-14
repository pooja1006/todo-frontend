import React, { useState } from "react";

const TaskBox = ({ title, completed, id, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);
  const [editCompleted, setEditCompleted] = useState(completed);
  const handleUpdate = () => {
    onEdit(id,{title: editedTitle, completed: editCompleted})
    setIsEditing(false);
  }
  return (
    <div
      style={{
        width: "200px",
        height: "200px",
        background: "#eee",
        border: "1px solid black",
        borderRadius: "2px",
      }}
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
          />
          <label>
            <input
              type="checkbox"
              value={editCompleted}
              onChange={(e) => setEditCompleted(e.target.checked)}
            />
            Completed
          </label>
          <button onClick={handleUpdate}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </>
      ) : (
        <>
          <h2>{title}</h2>
          {completed ? (
            <h3>task completed. Hurray</h3>
          ) : (
            <h3>task not completed. You can do it</h3>
          )}
          <button onClick={() => setIsEditing(true)}>Edit Task</button>
          <button onClick={() => onDelete(id)}>Delete Task</button>
        </>
      )}
    </div>
  );
};

export default TaskBox;
