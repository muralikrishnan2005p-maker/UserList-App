import React from "react";

function UserCard({ user }) {
  return (
    <li>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </li>
  );
}

export default UserCard;