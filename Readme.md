# 📘 **Employee & Department Management API**

A simple **Node.js + Express + MongoDB** REST API for managing employees and departments.

---

## 🚀 **Features**

- Employee management (Create, Read, Update, Delete)
- Department management (Create, Read, Update, Delete)
- Mongoose models with validation
- Relation: Each employee belongs to a department

---

## 🛠 **Tech Stack**

| Technology             | Description            |
| ---------------------- | ---------------------- |
| **Node.js**            | Backend runtime        |
| **Express.js**         | Web framework          |
| **MongoDB (Mongoose)** | NoSQL database ORM     |
| **Postman**            | API testing            |
| **Nodemon**            | Auto-reload dev server |

---

## 📦 **Installation**

### 1️⃣ Clone the repository

```sh
git clone https://github.com/Shreyas107/express-mongodb-crud-practice.git
cd express-mongodb-crud-practice
```

### 2️⃣ Install dependencies

```sh
npm install
```

### 3️⃣ Create a `.env` file

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/employeeDB
```

### 4️⃣ Start the server

```sh
nodemon server.js
```

---

# 📚 **API Documentation**

Below is a list of all available routes.

---

# 🧩 **Department API**

### **➡ GET /dept/all**

Fetch all departments.

### **➡ POST /dept/add**

Create a new department.

### **➡ PUT /dept/update/:deptId**

Update department details.

### **➡ DELETE /dept/delete/:deptId**

Delete a department.

---

# 👥 **Employee API**

### **➡ GET /emp/all**

Fetch all employees.

### **➡ POST /emp/add**

Create a new employee.

### **➡ GET /emp/:deptId**

Get all employees in a department.

### **➡ PUT /emp/update/:empId**

Update employee details.

### **➡ DELETE /emp/delete/:empId**

Delete employee by ID.

---

# 🧪 **Testing the API**

Use Postman to test apis:

1. Open Postman
2. Click "Import"
3. Upload the collection JSON
4. Start testing the endpoints

---
