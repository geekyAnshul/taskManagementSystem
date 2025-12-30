

import API from "../api/api";
import { useEffect, useState } from "react";
import { CheckCircle, Trash2, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TaskList({ isAdmin }) {

  const [tasks, setTasks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();
  const tasksPerPage = 3;

 useEffect(() => {
  const fetchTasks = async () => {
    try {
      const url = isAdmin ? "/admin/tasks" : "/tasks";
      const res = await API.get(url);
      console.log(res.data)
      setTasks(res.data.slice().reverse());
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
    }
  };

  fetchTasks();
}, [isAdmin]);


  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);

  const totalPages = Math.ceil(tasks.length / tasksPerPage);


  const deleteTask = async (id) => {
    if (window.confirm("Delete task?")) {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    }
  };


  const updateStatus = async (id) => {
  await API.put(`/tasks/status/${id}`, {
    status: "completed"
  });

  setTasks(prev =>
    prev.map(task =>
      task._id === id
        ? { ...task, status: "completed" }
        : task
    )
  );
};


  const priorityColor = {
    low: "bg-blue-100 text-blue-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6">

      <h3 className="text-2xl font-bold text-[#94c635]">Your Tasks</h3>

      {tasks.length === 0 && (
        <p className="text-gray-500">No tasks found</p>
      )}

    
      {currentTasks.map(task => (
        <div
          key={task._id}
         onClick={() =>
  navigate(`/task/${task._id}`, {
    state: { task }
  })
}

          className="bg-white rounded-2xl border-[#94c635] border-2  p-6 flex justify-between cursor-pointer"
        >
          <div>
            <h4 className="text-xl font-bold">{task.title}</h4>
            <p className="text-gray-500 text-sm mt-1">{task.description}</p>

            {isAdmin && (
              <p className="text-xs text-gray-400 mt-1">
                Assigned to: {task.assignedTo?.name} | Created by: {task.createdBy?.name}
              </p>
            )}

            <div className="flex gap-4 mt-4 text-sm items-center">
              <span className={`px-3 py-1 rounded-full ${priorityColor[task.priority]}`}>
                {task.priority}
              </span>

              <span className="flex items-center gap-1 text-gray-500">
                <Clock size={16} />
                {new Date(task.dueDate).toLocaleDateString()}
              </span>

              <span className={`font-semibold ${
                task.status === "completed" ? "text-green-600" : "text-orange-500"
              }`}>
                {task.status}
              </span>
            </div>
          </div>

          <div className="flex gap-3">
            {task.status !== "completed" && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  updateStatus(task._id);
                }}
                className="text-green-600"
              >
                <CheckCircle />
              </button>
            )}

            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(task._id);
              }}
              className="text-red-500"
            >
              <Trash2 />
            </button>
          </div>
        </div>
      ))}

      
      {totalPages > 1 && (
        <div className="flex cursor-pointer justify-center gap-2 mt-6">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="px-4 py-2  cursor-pointer rounded-lg bg-gray-200 disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2  cursor-pointer rounded-lg ${
                currentPage === i + 1
                  ? "bg-[#94c635]  cursor-pointer text-white"
                  : "bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="px-4 py-2  cursor-pointer rounded-lg bg-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}
