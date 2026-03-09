import React, { useEffect, useState } from "react";
import { FaUser, FaEye, FaTrash } from "react-icons/fa";
import { getUsers } from "../../api/usersApi";
import "./styles/Users.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="users-page">

      <div className="users-header">
        <h2 className="users-title">Users</h2>
        <input
          className="users-search-input"
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="users-table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user.id}>
                <td className="users-user-cell">
                  <FaUser className="users-icon" />
                  {user.name}
                </td>
                <td>{user.email}</td>
                <td>
                  <span className="users-role-badge">
                    {user.role}
                  </span>
                </td>
                <td className="users-actions">
                  <button
                    className="users-btn users-view-btn"
                    onClick={() => setSelectedUser(user)}
                  >
                    <FaEye />
                  </button>

                  <button
                    className="users-btn users-delete-btn"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <div className="users-modal">
          <div className="users-modal-content">
            <h3>User Details</h3>
            <p><strong>Name:</strong> {selectedUser.name}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Role:</strong> {selectedUser.role}</p>

            <button
              className="users-close-btn"
              onClick={() => setSelectedUser(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default Users;