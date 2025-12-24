import React, { useContext } from "react";
import { TaskContext } from "../store/taskContext";

const TaskItem = ({ task }) => {
  const { toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <li className={`flex items-center justify-between my-2 p-2 border ${task.completed ? "line-through text-gray-400" : ""}`}>
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        <span className="ml-2">{task.text}</span>
      </div>
      <button onClick={() => deleteTask(task.id)} className="text-red-500">Delete</button>
    </li>
  );
};

export default TaskItem;
