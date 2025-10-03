import React from "react";
import { useParams } from "react-router-dom";
import type { User } from "../types";

interface UserDetailsPageProps {
  users: User[];
}

const UserDetailsPage: React.FC<UserDetailsPageProps> = ({ users }) => {
  const { id } = useParams<{ id: string }>();
  const user = users.find(u => u.id === Number(id));

  if (!user) return <p>User not found</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
      <p>Company: {user.company.name}</p>
      <p>
        Address: {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}
      </p>
    </div>
  );
};

export default UserDetailsPage;
