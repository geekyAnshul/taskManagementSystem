

import API from "../api/api";
import { useEffect, useState } from "react";
import { PlusCircle, Calendar, Flag, FileText, User } from "lucide-react";

export default function TaskForm({ isAdmin }) {
  const [users, setUsers] = useState([]);
  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "low",
    assignedTo: "",
  });

  useEffect(() => {
    if (isAdmin) {
      API.get("/admin/users").then(res => setUsers(res.data));
    }
  }, [isAdmin]);

  const createTask = async () => {
    const url = isAdmin ? "/admin/tasks" : "/tasks";
    await API.post(url, task);
    window.location.reload();
  };

  return (
    <div className="bg-white border-[#94c635] border-2  rounded-3xl shadow-[#94c635] shadow-xs p-8 mb-10">

      <h3 className="text-2xl font-bold text-[#94c635] mb-6 flex items-center gap-2">
        <PlusCircle /> {isAdmin ? "Assign Task" : "Create Task"}
      </h3>

     
      <input
        className="w-full mb-4 p-3 rounded-xl bg-gray-50"
        placeholder="Task title"
        onChange={e => setTask({ ...task, title: e.target.value })}
      />

      
      <textarea
        className="w-full mb-4 p-3 rounded-xl bg-gray-50"
        placeholder="Task description"
        onChange={e => setTask({ ...task, description: e.target.value })}
      />

     
      <input
        type="date"
        className="w-full mb-4 p-3 rounded-xl bg-gray-50"
        onChange={e => setTask({ ...task, dueDate: e.target.value })}
      />

  
      <select
        className="w-full mb-4 p-3 rounded-xl bg-gray-50"
        onChange={e => setTask({ ...task, priority: e.target.value })}
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

     
      {isAdmin && (
        <select
          className="w-full mb-4 p-3 rounded-xl bg-gray-50"
          onChange={e => setTask({ ...task, assignedTo: e.target.value })}
        >
          <option>Select User</option>
          {users.map(user => (
            <option key={user._id} value={user._id}>
              {user.name}
            </option>
          ))}
        </select>
      )}

      <button
        onClick={createTask}
        className="bg-[#94c635] cursor-pointer text-white w-full py-3 rounded-xl font-bold"
      >
        {isAdmin ? "Assign Task" : "Add Task"}
      </button>

    </div>
  );
}
