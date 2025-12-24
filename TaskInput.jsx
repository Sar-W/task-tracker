import React, { useState, useContext } from "react";
import { TaskContext } from "../store/taskContext";

const TaskInput = () => {
  const [text, setText] = useState("");
  const { addTask } = useContext(TaskContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex my-4">
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a task"
        className="flex-1 border px-2 py-1"
      />
      <button type="submit" className="ml-2 px-3 py-1 bg-blue-500 text-white rounded">
        Add Task
      </button>
    </form>
  );
};

export default TaskInput;
