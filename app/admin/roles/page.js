"use client";
import { useEffect, useState } from "react";

export default function AdminRolesPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("/api/admin")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  const updateRole = async (id, role) => {
    const res = await fetch("/api/admin", {
      method: "PUT",
      body: JSON.stringify({ id, role }),
    });
    if (res.ok) {
      const updated = await res.json();
      setUsers(users.map(u => (u._id === id ? updated : u)));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Role Management</h1>
      <table className="border w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td className="p-2 border">{u.name}</td>
              <td className="p-2 border">{u.email}</td>
              <td className="p-2 border">
                <select
                  value={u.role}
                  onChange={e => updateRole(u._id, e.target.value)}
                  className="border p-1"
                >
                  <option value="user">User</option>
                  <option value="nutritionist">Nutritionist</option>
                  <option value="researcher">Researcher</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
