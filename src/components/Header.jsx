import React from "react";

const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 shadow-md">
      <h1 className="text-2xl font-bold">AI Task Manager</h1>
      <button
        onClick={toggleDarkMode}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
      >
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
};

export default Header;
