import React from "react";
import { AnimatePresence, Reorder } from "framer-motion";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, setTasks }) => {
  const handleDelete = (id) => {
    const filtered = tasks.filter((t) => t.id !== id);
    setTasks(filtered);
  };

  return (
    <Reorder.Group
      axis="y"
      values={tasks}
      onReorder={setTasks}
      className="mt-4"
    >
      <AnimatePresence>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onDelete={handleDelete} />
        ))}
      </AnimatePresence>
    </Reorder.Group>
  );
};

export default TaskList;
