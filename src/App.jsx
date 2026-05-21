import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  // ✅ Load from localStorage first (IMPORTANT)
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("users");
    return saved ? JSON.parse(saved) : null;
  });

  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // ✅ Only first time API call (if no local data)
  useEffect(() => {
    if (users === null) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          setUsers(data);
          localStorage.setItem("users", JSON.stringify(data));
        });
    }
  }, []);

  // ✅ Save every change (ADD / DELETE / EDIT)
  useEffect(() => {
    if (users !== null) {
      localStorage.setItem("users", JSON.stringify(users));
    }
  }, [users]);

  // ➕ Add
  const addUser = () => {
    if (!name || !email) return;

    const newUser = {
      id: Date.now(),
      name,
      email,
    };

    setUsers([...users, newUser]);
    setName("");
    setEmail("");
  };

  // ❌ DELETE (🔥 MAIN FIX)
  const deleteUser = (id) => {
    const updated = users.filter((u) => u.id !== id);
    setUsers(updated); // 👉 இது localStorage கும் save ஆகும்
  };

  // ✏️ Edit
  const editUser = (id) => {
    const newName = prompt("Enter new name");
    const newEmail = prompt("Enter new email");

    if (!newName || !newEmail) return;

    const updated = users.map((u) =>
      u.id === id ? { ...u, name: newName, email: newEmail } : u
    );

    setUsers(updated);
  };

  // 🔍 Search
  const filteredUsers =
    users?.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    ) || [];

  return (
    <div className="container">
      <h1>User List App</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add */}
      <div>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={addUser}>Add</button>
      </div>

      {/* List */}
      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>

            <button onClick={() => editUser(user.id)}>Edit</button>
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;