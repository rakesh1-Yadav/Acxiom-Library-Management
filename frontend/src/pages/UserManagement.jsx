import { useState } from "react";
import api from "../api";

const UserManagement = () => {
  const [mode, setMode] = useState("new"); // new or existing
  const [membershipNo, setMembershipNo] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [loadedUser, setLoadedUser] = useState(null);

  const handleMode = (m) => {
    setMode(m);
    setLoadedUser(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
  };

  // Fetch existing user
  const handleSearch = async () => {
    if (!membershipNo.trim()) {
      alert("Membership number required");
      return;
    }

    try {
      const res = await api.get(`/users/${membershipNo}`);
      setLoadedUser(res.data);

      setForm({
        name: res.data.name,
        email: res.data.email,
        phone: res.data.phone,
        address: res.data.address,
      });
    } catch {
      alert("User not found");
      setLoadedUser(null);
    }
  };

  // Submit new user
  const handleNewSubmit = async () => {
    if (!form.name.trim()) {
      return alert("Name is mandatory");
    }

    try {
      await api.post("/users", form);
      alert("User created successfully!");

      setForm({
        name: "",
        email: "",
        phone: "",
        address: "",
      });
    } catch (err) {
      alert("Error creating user");
    }
  };

  // Update existing user
  const handleUpdate = async () => {
    if (!loadedUser) return alert("Load a user first");

    try {
      await api.put(`/users/${membershipNo}`, form);
      alert("User updated successfully!");
    } catch {
      alert("Error updating user");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">User Management</h1>

      {/* Mode selection */}
      <div className="flex gap-6 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            checked={mode === "new"}
            onChange={() => handleMode("new")}
          />
          New User (Default)
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            checked={mode === "existing"}
            onChange={() => handleMode("existing")}
          />
          Existing User
        </label>
      </div>

      {/* NEW USER */}
      {mode === "new" && (
        <div className="bg-white rounded shadow p-4 space-y-4">

          <input
            type="text"
            placeholder="Name (mandatory)"
            className="input input-bordered w-full"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Phone"
            className="input input-bordered w-full"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <textarea
            placeholder="Address"
            className="textarea textarea-bordered w-full"
            value={form.address}
            onChange={(e) =>
              setForm({ ...form, address: e.target.value })
            }
          />

          <button
            className="btn btn-primary w-full"
            onClick={handleNewSubmit}
          >
            Add User
          </button>
        </div>
      )}

      {/* EXISTING USER */}
      {mode === "existing" && (
        <div className="bg-white rounded shadow p-4 space-y-4">

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Membership Number"
              className="input input-bordered w-full"
              value={membershipNo}
              onChange={(e) => setMembershipNo(e.target.value)}
            />

            <button className="btn btn-secondary" onClick={handleSearch}>
              Load
            </button>
          </div>

          {loadedUser && (
            <>
              <input
                type="text"
                placeholder="Name (mandatory)"
                className="input input-bordered w-full"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />

              <input
                type="email"
                placeholder="Email"
                className="input input-bordered w-full"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Phone"
                className="input input-bordered w-full"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
              />

              <textarea
                placeholder="Address"
                className="textarea textarea-bordered w-full"
                value={form.address}
                onChange={(e) =>
                  setForm({ ...form, address: e.target.value })
                }
              />

              <button
                className="btn btn-primary w-full"
                onClick={handleUpdate}
              >
                Update User
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default UserManagement;
