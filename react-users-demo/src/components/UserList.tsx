import React, { useState } from "react";
import UserCard from "./UserCard";
import type { User } from "../types";

interface UserListProps {
  users: User[];
}

const UserList: React.FC<UserListProps> = ({ users }) => {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "email" | null>(null);

  const filteredUsers = users
    .filter(
      (u) =>
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => {
      if (!sortBy) return 0;
      return a[sortBy].localeCompare(b[sortBy]);
    });

  const handleSort = (key: "name" | "email") => {
    setSortBy(key);
  };

  return (
    <div>
      
      <input
        type="text"
        placeholder="Search by name or email..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: "100%",
          padding: "10px 16px",
          fontSize: "16px",
          border: "2px solid #b00020", 
          borderRadius: "5px", 
          backgroundColor: "#fff", 
          color: "#b00020", 
          outline: "none",
          marginBottom: "20px",
          cursor: "text",
        }}
      />

     
      <div className="sort-buttons" style={{ marginBottom: "20px" }}>
        <button
          className="sort-button"
          onClick={() => handleSort("name")}
          style={{
            backgroundColor: "#b00020",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            marginRight: "10px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Sort by Name
        </button>
        <button
          className="sort-button"
          onClick={() => handleSort("email")}
          style={{
            backgroundColor: "#b00020",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Sort by Email
        </button>
      </div>

  
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default UserList;
