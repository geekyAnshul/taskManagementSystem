


import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Flag,
  CheckCircle,
  Pencil,
  User
} from "lucide-react";
import API from "../api/api";
import { getUserRole } from "../helper/getUserRole";

import { useState } from "react";

export default function TaskDetail() {
  const navigate = useNavigate();
  const location = useLocation();

  



  const task = location.state?.task;

  if (!task) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-500">
        No task data found
      </div>
    );
  }

const role = getUserRole();

  const [isEditing, setIsEditing] = useState(false);
const [editedTask, setEditedTask] = useState(task);

const handleSave = async () => {
  try {
    const res = await API.put(`/admin/tasks/${task._id}`, editedTask);
    setIsEditing(false);
    Object.assign(task, res.data); 
  } catch (error) {
    console.error("Update failed", error);
  }
};

  const statusColor =
    task.status === "completed"
      ? "bg-green-100 text-green-700"
      : "bg-orange-100 text-orange-700";

  const priorityColor = {
    low: "bg-blue-100 text-blue-700",
    medium: "bg-yellow-100 text-yellow-700",
    high: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6">

      <div className="w-full  max-w-5xl">

        
        <button
          onClick={() => navigate(-1)}
          className="flex items-center  cursor-pointer gap-2 text-gray-500 hover:text-[#94c635] mb-6 text-lg font-semibold"
        >
          <ArrowLeft size={22} /> Back to Tasks
        </button>

       
        <div className="bg-white border-2 border-[#94c635] rounded-[32px] shadow-2xl p-12">

          
          <div className="flex flex-col lg:flex-row justify-between gap-6">

           <div className="flex items-start justify-between gap-6">

  {isEditing ? (
    <input
      className="text-4xl font-extrabold text-[#94c635] border-b outline-none w-full"
      value={editedTask.title}
      onChange={e =>
        setEditedTask({ ...editedTask, title: e.target.value })
      }
    />
  ) : (
    <h2 className="text-5xl font-extrabold text-[#94c635]">
      {task.title}
    </h2>
  )}

  {role === "admin" && (
    <button
      onClick={() => setIsEditing(!isEditing)}
      className="p-3 rounded-full bg-slate-100 hover:bg-slate-200"
    >
      <Pencil size={22} />
    </button>
  )}
</div>


            <div className="flex gap-4 flex-wrap">
              <span className={`px-6 py-2 mt-3 rounded-full text-lg font-bold ${statusColor}`}>
                <CheckCircle size={18} className="inline mr-2 " />
                {task.status}
              </span>

              <span className={`px-6 py-2 mt-3 rounded-full text-lg font-bold ${priorityColor[task.priority]}`}>
                <Flag size={18} className="inline mr-2" />
                {task.priority}
              </span>
            </div>

          </div>

         
          <div className="mt-12">
           {isEditing ? (
  <textarea
    className="w-full bg-gray-50 p-6 rounded-xl text-lg outline-none"
    rows="5"
    value={editedTask.description}
    onChange={e =>
      setEditedTask({ ...editedTask, description: e.target.value })
    }
  />
) : (
  <p className="bg-gray-50 p-8 rounded-2xl text-lg text-gray-600">
    {task.description}
  </p>
)}


           
          </div>

          {isEditing && role === "admin" && (
  <div className="flex justify-end mt-8">
    <button
      onClick={handleSave}
      className="px-8 py-3 bg-[#94c635] cursor-pointer text-white rounded-xl font-bold hover:opacity-90"
    >
      Save Changes
    </button>
  </div>
)}


          <hr className="my-12" />

          {/* Meta Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-lg">

            <div className="flex items-center gap-4">
              <Calendar size={26} className="text-gray-400" />
              <div>
                <p className="font-bold text-gray-700">Due Date</p>
                <p className="text-gray-500">
                  {new Date(task.dueDate).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Calendar size={26} className="text-gray-400" />
              <div>
                <p className="font-bold text-gray-700">Created At</p>
                <p className="text-gray-500">
                  {new Date(task.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <User size={26} className="text-gray-400" />
              <div>
                <p className="font-bold text-gray-700">Assigned To</p>
                <p className="text-gray-500">
                  {task.assignedTo?.name || "You"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <User size={26} className="text-gray-400" />
              <div>
                <p className="font-bold text-gray-700">Created By</p>
                <p className="text-gray-500">
                  {task.createdBy?.name || "You"}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
