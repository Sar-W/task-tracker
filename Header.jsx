import React, { useContext } from "react";
import { TaskContext } from "../store/taskContext";

const Header = () => {
  const { darkMode, setDarkMode } = useContext(TaskContext);

  return (
    <header className={darkMode ? "bg-gray-800 text-white p-4" : "bg-gray-100 text-black p-4"}>
      <h1 className="text-2xl font-bold">Task Tracker</h1>
      <button
        className="ml-4 px-2 py-1 border rounded"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
};

export default Header;
