import React, { useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./redux";
import { setUsers } from "./redux/usersSlice";
import HomePage from "./pages/HomePage";
import UserDetailsPage from "./pages/UserDetailsPage";
import AddUserPage from "./pages/AddUserPage";
import type { User } from "./types";
import "./App.css";

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector((state: RootState) => state.users.users);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data: User[]) => dispatch(setUsers(data)));
  }, [dispatch]);

  return (
    <div>
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/add-user">Add User</Link>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage users={users} />} />
          <Route path="/users/:id" element={<UserDetailsPage users={users} />} />
          <Route path="/add-user" element={<AddUserPage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
