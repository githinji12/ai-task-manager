import React, { useState } from "react";
import { motion } from "framer-motion";

const AIPanel = () => {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const handleSend = async () => {
    if (!prompt) return;

    // Simulated AI API response
    setResponse("Processing...");
    setTimeout(() => {
      setResponse(`AI Response: "${prompt}" processed successfully!`);
    }, 1000);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 px-4 py-2 bg-green-500 text-white rounded shadow hover:bg-green-600 transition-colors z-50"
      >
        {open ? "Close AI Panel" : "Open AI Panel"}
      </button>

      {open && (
        <motion.div
          initial={{ x: 300 }}
          animate={{ x: 0 }}
          exit={{ x: 300 }}
          className="fixed top-0 right-0 w-80 h-full bg-gray-100 dark:bg-gray-800 shadow-lg p-4 flex flex-col z-40"
        >
          <h2 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
            AI Panel
          </h2>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Type your prompt..."
            className="w-full h-24 p-2 mb-2 border rounded focus:outline-none focus:ring focus:ring-blue-400 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
          />
          <button
            onClick={handleSend}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors mb-2"
          >
            Send
          </button>
          <div className="bg-gray-200 dark:bg-gray-700 p-2 rounded flex-1 overflow-auto">
            {response}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default AIPanel;
