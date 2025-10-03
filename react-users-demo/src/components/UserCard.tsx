import React from "react"; 
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { deleteUser, updateUser } from "../redux/usersSlice";
import type { AppDispatch } from "../redux";
import type { User } from "../types";

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(user.id));
    }
  };

  const handleUpdate = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newName = prompt("Enter new name:", user.name);
    const newEmail = prompt("Enter new email:", user.email);
    if (newName && newEmail) {
      dispatch(updateUser({ ...user, name: newName, email: newEmail }));
    }
  };

  return (
    <div
      className="user-card"
      onClick={() => navigate(`/users/${user.id}`)}
    >
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <p>{user.company.name}</p>
      <div className="card-buttons">
        <button className="update" onClick={handleUpdate}>Update</button>
        <button className="delete" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
};

export default UserCard;
