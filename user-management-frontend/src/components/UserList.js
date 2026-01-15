import { useEffect, useState } from 'react';
import { getUsers, deleteUser } from '../api/userApi';
import { useNavigate } from 'react-router-dom';

function UserList({ users = [], onDelete, onEdit }) {
  if (!Array.isArray(users)) {
    return <p>Loading users...</p>;
  }

  if (users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {users.map((u) => (
          <tr key={u._id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.age}</td>
            <td>
              <button onClick={() => onEdit(u._id)}>Edit</button>
              <button onClick={() => onDelete(u._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;
