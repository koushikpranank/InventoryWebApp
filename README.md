# 📦 MERN Inventory App

The **MERN Inventory App** is a full-stack web application meticulously engineered to provide a secure, seamless, and efficient platform for managing business inventory.  

It bridges the gap between business managers and their stock levels, offering a transparent system for tracking products and managing inventory in real-time. With a **robust backend** built on Node.js, Express, and MongoDB, and a **dynamic frontend** developed with React.js, this project exemplifies modern MERN stack development practices.

---

## ✨ Features

- **Full CRUD Operations**: Create, Read, Update, and Delete products with details like SKU, quantity, and description.  
- **Real-Time Inventory Tracking**: Instant updates on stock levels for managers.  
- **Secure Backend**: RESTful API with controllers, routes, and Mongoose models for structured data handling.  
- **Responsive Frontend**: Single-page application with React.js, delivering an intuitive and engaging user experience.  
- **Global State Management**: Efficient handling of product lists using React hooks (`useState`, `useEffect`).  
- **Separation of Concerns**: Clear distinction between backend (server) and frontend (client) for scalability and maintainability.  

---

## 🛠️ Tech Stack

| Category   | Technology          | Purpose                                                                 |
|------------|---------------------|-------------------------------------------------------------------------|
| **Frontend** | React.js            | Component-based UI for a responsive single-page application            |
| **Frontend** | Vite                | Fast build tool for modern React development                           |
| **Frontend** | Tailwind CSS        | Utility-first CSS framework for styling                                |
| **Backend**  | Node.js             | Event-driven runtime for server-side logic                             |
| **Backend**  | Express.js          | RESTful API framework for routing and middleware                       |
| **Backend**  | MongoDB             | NoSQL database for storing product and inventory data                  |
| **Backend**  | Mongoose            | ODM for defining schemas and managing MongoDB models                   |

---

## 🔑 Architecture

- **Controllers**: Handle core business logic.  
- **Routes**: Define API endpoints for product management.  
- **Models**: Mongoose schemas for products and inventory data.  
- **Middleware**: Authentication, error handling, and validation.  
- **Frontend SPA**: React-based single-page application with reusable components.  

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16.x or later)  
- npm / yarn  
- MongoDB instance (local or Atlas)  

---

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/mern-inventory-app.git
cd mern-inventory-app
```

---

### 2. Backend (Server) Setup
```bash
cd backend
npm install
```

Create a `.env` file in `/backend`:
```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_strong_secret_key
```

---

### 3. Frontend (Client) Setup
```bash
cd frontend
npm install
```

Create a `.env` file in `/frontend`:
```env
VITE_API_BASE_URL=http://localhost:5001
```

---

## 🏃 Running the Application

Start **Backend (Server)**:
```bash
npm run dev
```
Backend runs at: `http://localhost:5001`

Start **Frontend (Client)**:
```bash
npm run dev
```
Frontend runs at: `http://localhost:5173` (or similar port)

---

## 🤝 Contributing

1. Fork the Project  
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)  
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)  
4. Push to the Branch (`git push origin feature/AmazingFeature`)  
5. Open a Pull Request  

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.
