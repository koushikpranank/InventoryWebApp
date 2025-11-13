import { useState, useEffect } from "react";
import { Bar, Pie, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ItemService from "../api/services/item.service";
import Navbar from "../components/common/Navbar";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import Input from "../components/common/Input";
import toast, { Toaster } from "react-hot-toast";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    sku: "",
    price: "",
    quantity: "",
    reorder_point: "",
    status: "active",
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await ItemService.getAll();
        setItems(response.data.items || []);
      } catch {
        toast.error("Failed to fetch items");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await ItemService.update(editingItem.id, formData);
        toast.success("Item updated successfully!");
      } else {
        await ItemService.create(formData);
        toast.success("Item created successfully!");
      }
      setIsModalOpen(false);
      resetForm();
      fetchItems();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description || "",
      category: item.category || "",
      sku: item.sku || "",
      price: item.price || "",
      quantity: item.quantity || "",
      reorder_point: item.reorder_point || "",
      status: item.status,
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await ItemService.delete(id);
      toast.success("Item deleted successfully!");
      fetchItems();
    } catch {
      toast.error("Failed to delete item");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      category: "",
      sku: "",
      price: "",
      quantity: "",
      reorder_point: "",
      status: "active",
    });
    setEditingItem(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  // CHARTS CONFIG
  const totalStock = items.reduce((sum, i) => sum + i.quantity, 0);
  const categories = [
    ...new Set(items.map((i) => i.category || "Uncategorized")),
  ];
  const categoryTotals = categories.map((c) =>
    items.filter((i) => i.category === c).reduce((s, i) => s + i.quantity, 0)
  );

  const statusCount = {
    active: items.filter((i) => i.status === "active").length,
    inactive: items.filter((i) => i.status === "inactive").length,
    archived: items.filter((i) => i.status === "archived").length,
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, grid: { color: "#F3F4F6" } },
      x: { grid: { color: "#F9FAFB" } },
    },
  };

  const barData = {
    labels: categories,
    datasets: [
      {
        label: "Stock by Category",
        data: categoryTotals,
        backgroundColor: "#6366F1",
        borderRadius: 6,
      },
    ],
  };

  const pieData = {
    labels: ["Active", "Inactive", "Archived"],
    datasets: [
      {
        label: "Items",
        data: [statusCount.active, statusCount.inactive, statusCount.archived],
        backgroundColor: ["#22C55E", "#EAB308", "#9CA3AF"],
      },
    ],
  };

  const lineData = {
    labels: items.map((i) => i.name),
    datasets: [
      {
        label: "Quantities",
        data: items.map((i) => i.quantity),
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59,130,246,0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Toaster position="top-right" />
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Inventory Dashboard
          </h1>
          <Button onClick={openCreateModal}>+ Add Item</Button>
        </div>

        {/* Responsive 3-column chart grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Stock by Category", Chart: Bar, data: barData },
            { title: "Item Status", Chart: Pie, data: pieData },
            { title: "Quantity by Item", Chart: Line, data: lineData },
          ].map(({ title, Chart, data }, idx) => (
            <div key={idx} className="bg-white p-4 rounded-lg shadow-sm">
              <h3 className="text-center text-gray-700 mb-2 font-semibold">
                {title}
              </h3>
              <div className="h-56 w-full" style={{ aspectRatio: "1.8 / 1" }}>
                <Chart data={data} options={chartOptions} />
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                {[
                  "Name",
                  "Category",
                  "SKU",
                  "Price",
                  "Quantity",
                  "Reorder",
                  "Status",
                  "Actions",
                ].map((header) => (
                  <th
                    key={header}
                    className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-3">{item.name}</td>
                  <td className="px-6 py-3">{item.category || "-"}</td>
                  <td className="px-6 py-3">{item.sku || "-"}</td>
                  <td className="px-6 py-3">₹{item.price}</td>
                  <td className="px-6 py-3">{item.quantity}</td>
                  <td className="px-6 py-3">{item.reorder_point}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        item.status === "active"
                          ? "bg-green-100 text-green-800"
                          : item.status === "inactive"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-3 space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="text-blue-600 hover:text-blue-900 font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-900 font-semibold"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={editingItem ? "Edit Item" : "Add New Item"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
          />
          <Input
            label="SKU"
            name="sku"
            value={formData.sku}
            onChange={handleInputChange}
          />
          <Input
            label="Price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleInputChange}
          />
          <Input
            label="Quantity"
            name="quantity"
            type="number"
            value={formData.quantity}
            onChange={handleInputChange}
          />
          <Input
            label="Reorder Point"
            name="reorder_point"
            type="number"
            value={formData.reorder_point}
            onChange={handleInputChange}
          />
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="border border-gray-300 rounded-md py-2 px-3 w-full"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              {editingItem ? "Update" : "Create"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
              className="flex-1"
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Dashboard;
