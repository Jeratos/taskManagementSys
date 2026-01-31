import React, { useEffect, useState } from "react";
import { useCont } from "../context/context";

interface Task {
  id: string;
  title: string;
  description: string;
}

export default function Home() {
  const { getTasks, createTask, updateTask, deleteTask,deleteAllTasks } = useCont();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task>({
    id: "",
    title: "",
    description: "",
  });

  const fetchTasks = async () => {
    const data = await getTasks();
    if (data && data.success) {
      setTasks(data.tasks);
    }
  };

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      await updateTask(
        currentTask.id,
        currentTask.title,
        currentTask.description,
      );
    } else {
      await createTask(currentTask.title, currentTask.description);
    }
    setShowModal(false);
    resetForm();
    fetchTasks();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      await deleteTask(id);
      fetchTasks();
    }
  };

  const openEditModal = (task: Task) => {
    setCurrentTask({
      id: task.id,
      title: task.title,
      description: task.description,
    });
    setIsEditing(true);
    setShowModal(true);
  };

  const openAddModal = () => {
    resetForm();
    setIsEditing(false);
    setShowModal(true);
  };

  const resetForm = () => {
    setCurrentTask({ id: "", title: "", description: "" });
  };

  return (
    <div className="mt-15 min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto ">
        <div className="flex justify-between items-center mb-6 ">
          <h2 className="text-2xl font-bold text-gray-800">My Tasks</h2>
          <button
            onClick={openAddModal}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            + Add Task
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 relative mt-15">

            {tasks.length > 0 && (
        <button onClick={() => {deleteAllTasks(); fetchTasks();}} className="absolute top-[-50px] right-0 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition cursor-pointer">Delete All</button>
            )}
          {tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white p-5 rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {task.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{task.description}</p>
              </div>
              <div className="flex justify-end space-x-2 mt-4 border-t pt-3">
                <button
                  onClick={() => openEditModal(task)}
                  className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task.id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <p className="col-span-full text-center text-gray-500 mt-10">
              No tasks found. Click "Add Task" to get started.
            </p>
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold mb-4">
              {isEditing ? "Edit Task" : "New Task"}
            </h3>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={currentTask.title}
                  onChange={(e) =>
                    setCurrentTask({ ...currentTask, title: e.target.value })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                  placeholder="Task title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  required
                  rows={3}
                  value={currentTask.description}
                  onChange={(e) =>
                    setCurrentTask({
                      ...currentTask,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                  placeholder="Task details..."
                />
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
