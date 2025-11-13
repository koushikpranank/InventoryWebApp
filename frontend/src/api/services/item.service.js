import axiosInstance from "../axios.config";

const ItemService = {
  async getAll() {
    return (await axiosInstance.get("/items")).data;
  },
  async getLowStock() {
    return (await axiosInstance.get("/items/low-stock")).data;
  },
  async create(data) {
    return (await axiosInstance.post("/items", data)).data;
  },
  async update(id, data) {
    return (await axiosInstance.put(`/items/${id}`, data)).data;
  },
  async delete(id) {
    return (await axiosInstance.delete(`/items/${id}`)).data;
  },
};

export default ItemService;
