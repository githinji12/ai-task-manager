import React from "react";
import { motion } from "framer-motion";

const TaskItem = ({ task, onDelete }) => {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      className="flex justify-between items-center bg-gray-200 dark:bg-gray-700 p-3 mb-2 rounded shadow"
    >
      <span>{task.text}</span>
      <button
        onClick={() => onDelete(task.id)}
        className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
      >
        Delete
      </button>
    </motion.li>
  );
};

export default TaskItem;
