import { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [stats, setStats] = useState({});
  const navigate = useNavigate();

  const fetchItems = async () => {
    const res = await axios.get("/items");
    setItems(res.data);
  };

  const fetchStats = async () => {
    try {
      const res = await axios.get("/items/stats");
      setStats(res.data);
    } catch (err) {
      console.log(err.response || err.message);
    }
  };

  const addItem = async () => {
    if (!title) return;

    await axios.post("/items", {
      title,
      status: "pending",
    });

    setTitle("");
    fetchItems();
    fetchStats();
  };

  const deleteItem = async (id) => {
    await axios.delete(`/items/${id}`);
    fetchItems();
    fetchStats();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchItems();
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-3xl">

        {/* HEADER */}
        <h1 className="text-2xl font-bold text-center mb-4">
          Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded mb-4"
        >
          Logout
        </button>

        {/* STATS */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-blue-100 p-4 rounded">
            Total: {stats.total || 0}
          </div>
          <div className="bg-green-100 p-4 rounded">
            Active: {stats.active || 0}
          </div>
          <div className="bg-yellow-100 p-4 rounded">
            Pending: {stats.pending || 0}
          </div>
          <div className="bg-purple-100 p-4 rounded">
            Completed: {stats.completed || 0}
          </div>
        </div>

        {/* ADD ITEM */}
        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border p-2 rounded"
            placeholder="New item"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            onClick={addItem}
            className="bg-green-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        {/* ITEMS LIST */}
        <div className="space-y-3">
          {items.length === 0 ? (
            <p className="text-center text-gray-500">
              No tasks yet 🚀
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded shadow-sm"
              >
                <span>{item.title}</span>

                <div className="flex gap-2">
                  <button className="bg-yellow-400 px-3 py-1 rounded">
                    Edit
                  </button>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;