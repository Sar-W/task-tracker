import React, { useContext } from "react";
import Header from "../components/Header";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import { TaskContext } from "../store/taskContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { darkMode } = useContext(TaskContext);

  return (
    <div className={darkMode ? "bg-gray-900 min-h-screen text-white p-4" : "bg-white min-h-screen text-black p-4"}>
      <Header />
      <TaskInput />
      <TaskList />
      <Link to="/stats" className="mt-4 inline-block text-blue-500">Go to Stats</Link>
    </div>
  );
};

export default Home;
