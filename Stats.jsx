import React, { useContext } from "react";
import { TaskContext } from "../store/taskContext";
import { Link } from "react-router-dom";
import Header from "../components/Header";

const Stats = () => {
  const { tasks, darkMode } = useContext(TaskContext);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const remaining = total - completed;

  return (
    <div className={darkMode ? "bg-gray-900 min-h-screen text-white p-4" : "bg-white min-h-screen text-black p-4"}>
      <Header />
      <h2 className="text-xl font-bold my-4">Stats</h2>
      <p>Total Tasks: {total}</p>
      <p>Completed Tasks: {completed}</p>
      <p>Remaining Tasks: {remaining}</p>
      <Link to="/" className="mt-4 inline-block text-blue-500">Back to Home</Link>
    </div>
  );
};

export default Stats;
