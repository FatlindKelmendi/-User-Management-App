import React, { useState } from "react";
import type { User } from "../types";
import UserList from "../components/UserList";

interface HomePageProps {
  users: User[];
}

const HomePage: React.FC<HomePageProps> = ({ users }) => {
  const [sortField, setSortField] = useState<"name" | "email">("name");
  const [sortAsc, setSortAsc] = useState(true);

  const sortedUsers = [...users].sort((a, b) => {
    const fieldA = a[sortField].toLowerCase();
    const fieldB = b[sortField].toLowerCase();
    return sortAsc ? (fieldA > fieldB ? 1 : -1) : (fieldA < fieldB ? 1 : -1);
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Users</h1>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "20px",
          justifyContent: "flex-start",
        }}
      >
        <label style={{ fontWeight: "bold" }}>Sort by:</label>

        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as "name" | "email")}
          style={{
            padding: "8px 12px",
            borderRadius: "5px",
            border: "2px solid #b00020",
            backgroundColor: "#b00020",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
             marginLeft: "20px", 
          }}
        >
          <option value="name">Name</option>
          <option value="email">Email</option>
        </select>

        <button
          onClick={() => setSortAsc(!sortAsc)}
          style={{
            padding: "8px 16px",
            borderRadius: "5px",
            border: "2px solid #b00020",
            backgroundColor: "#b00020",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {sortAsc ? "Asc" : "Desc"}
        </button>
      </div>

      <UserList users={sortedUsers} />
    </div>
  );
};

export default HomePage;
