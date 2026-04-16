import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ---------------- FETCH ITEMS ----------------
  const fetchItems = async () => {
    try {
      const res = await API.get("/items");
      setItems(res.data);
    } catch (err) {
      console.log("Fetch Items Error:", err.response?.data || err.message);
    }
  };

  // ---------------- FETCH STATS ----------------
  const fetchStats = async () => {
    try {
      const res = await API.get("/items/stats");
      setStats(res.data);
    } catch (err) {
      console.log("Fetch Stats Error:", err.response?.data || err.message);
    }
  };

  // ---------------- ADD ITEM ----------------
  const addItem = async () => {
    if (!title.trim()) return;

    try {
      const res = await API.post("/items", {
        title,
        status: "pending",
      });

      console.log("Added:", res.data);

      setTitle("");
      fetchItems();
      fetchStats();
    } catch (err) {
      console.log("Add Item Error:", err.response?.data || err.message);
    }
  };

  // ---------------- DELETE ITEM ----------------
  const deleteItem = async (id) => {
    try {
      await API.delete(`/items/${id}`);
      fetchItems();
      fetchStats();
    } catch (err) {
      console.log("Delete Error:", err.response?.data || err.message);
    }
  };

  // ---------------- UPDATE STATUS ----------------
  const updateStatus = async (id, status) => {
    try {
      const item = items.find((i) => i.id === id);

      await API.put(`/items/${id}`, {
        title: item.title,
        status,
      });

      fetchItems();
      fetchStats();
    } catch (err) {
      console.log("Update Error:", err.response?.data || err.message);
    }
  };

  // ---------------- LOGOUT ----------------
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ---------------- FILTERED ITEMS ----------------
  const filteredItems = items
    .filter((item) => (filter === "all" ? true : item.status === filter))
    .filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );

  // ---------------- INIT ----------------
  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchItems();
    fetchStats();
  }, [navigate, token]);

  return (
    <div className="min-h-screen bg-[#003049] p-6 text-white">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between mb-6">
          <h1 className="text-3xl font-bold">Dashboard</h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white text-black p-4 rounded text-center">
            Total: {stats.total || 0}
          </div>
          <div className="bg-white text-black p-4 rounded text-center">
            Active: {stats.active || 0}
          </div>
          <div className="bg-white text-black p-4 rounded text-center">
            Pending: {stats.pending || 0}
          </div>
          <div className="bg-white text-black p-4 rounded text-center">
            Completed: {stats.completed || 0}
          </div>
        </div>

        {/* SEARCH + FILTER */}
        <div className="bg-white p-4 rounded mb-4 flex gap-2 text-black">
          <input
            className="flex-1 p-2 border rounded"
            placeholder="Search..."
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="p-2 border rounded"
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* ADD TASK */}
        <div className="bg-white p-4 rounded mb-4 flex gap-2 text-black">
          <input
            className="flex-1 p-2 border rounded"
            placeholder="New task..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <button
            onClick={addItem}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        {/* LIST */}
        <ul className="space-y-2">
          {filteredItems.length === 0 ? (
            <p className="text-center text-gray-300">No tasks yet 🚀</p>
          ) : (
            filteredItems.map((item) => (
              <li
                key={item.id}
                className="bg-white text-black p-3 rounded flex justify-between items-center"
              >
                <div>
                  <p>{item.title}</p>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item.id, e.target.value)
                    }
                    className="mt-1 border p-1 rounded"
                  >
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <button
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>

      </div>
    </div>
  );
}

export default Dashboard;