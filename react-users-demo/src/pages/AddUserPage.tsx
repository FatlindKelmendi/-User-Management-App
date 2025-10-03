import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import type { User } from "../types";
import { addUser } from "../redux/usersSlice";
import type { AppDispatch } from "../redux";

const AddUserPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return alert("Name and email are required");

    const newUser: User = {
      id: Math.floor(Math.random() * 10000),
      name,
      email,
      phone: "",
      website: "",
      company: { name: "" },
      address: { street: "", suite: "", city: "", zipcode: "" },
    };
    dispatch(addUser(newUser));
    navigate("/");
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "60px",
          backgroundColor: "#b00020",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          padding: "0 20px",
          gap: "15px",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            backgroundColor: "transparent",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Home
        </button>
        <button
          onClick={() => navigate("/add-user")}
          style={{
            backgroundColor: "transparent",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Add User
        </button>
      </div>

      
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "100px 20px 40px 20px",
        }}
      >
        <form
          onSubmit={handleSubmit}
          style={{
            backgroundColor: "#fff",
            padding: "40px",
            borderRadius: "15px",
            width: "100%",
            maxWidth: "500px",
            border: "3px solid #b00020",
            boxShadow: "0 6px 15px rgba(176,0,32,0.3)",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              marginBottom: "30px",
              fontSize: "20px",
              color: "#b00020",
            }}
          >
            Add New User
          </h2>

          <div style={{ marginBottom: "20px" }}>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                padding: "12px",
                width: "100%",
                borderRadius: "5px",
                border: "2px solid #b00020",
                backgroundColor: "#fff",
                color: "#b00020",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "text",
              }}
            />
          </div>

          <div style={{ marginBottom: "30px" }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: "12px",
                width: "100%",
                borderRadius: "5px",
                border: "2px solid #b00020",
                backgroundColor: "#fff",
                color: "#b00020",
                fontWeight: "bold",
                fontSize: "16px",
                cursor: "text",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#b00020",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Add User
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddUserPage;
