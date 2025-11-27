import { useState } from "react";
import api from "../api";

const Membership = () => {
  const [mode, setMode] = useState("add"); // add or update
  const [membershipNo, setMembershipNo] = useState("");
  const [userData, setUserData] = useState(null);

  const [duration, setDuration] = useState("6"); // default 6 months
  const [extendDuration, setExtendDuration] = useState("6");
  const [cancel, setCancel] = useState(false);

  // Fetch member details for update
  const handleSearch = async () => {
    if (!membershipNo.trim()) {
      alert("Membership number required");
      return;
    }

    try {
      const res = await api.get(`/membership/${membershipNo}`);
      setUserData(res.data);
    } catch {
      alert("Membership not found");
      setUserData(null);
    }
  };

  // Add membership
  const handleAdd = async () => {
    if (!duration) return alert("Select a membership duration");

    try {
      await api.post("/membership/add", { duration });
      alert("Membership Added Successfully");
      setDuration("6");
    } catch (err) {
      alert("Error adding membership");
    }
  };

  // Update membership
  const handleUpdate = async () => {
    if (!userData) return alert("No member loaded");

    try {
      await api.put("/membership/update", {
        membershipNo,
        extend: !cancel,
        months: extendDuration,
      });

      alert("Membership Updated!");
      setUserData(null);
    } catch (err) {
      alert("Error updating membership");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Membership</h1>

      {/* Mode Switch */}
      <div className="flex gap-4 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="mode"
            value="add"
            checked={mode === "add"}
            onChange={() => setMode("add")}
          />
          Add Membership
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="mode"
            value="update"
            checked={mode === "update"}
            onChange={() => setMode("update")}
          />
          Update Membership
        </label>
      </div>

      {/* ADD MEMBERSHIP */}
      {mode === "add" && (
        <div className="bg-white p-4 rounded shadow space-y-4">
          <h2 className="text-xl font-semibold">Add Membership</h2>

          {/* Duration selection */}
          <label className="label">Select Duration</label>

          <div className="space-y-2">
            <label className="flex items-center gap-3">
              <input
                type="radio"
                name="duration"
                value="6"
                checked={duration === "6"}
                onChange={(e) => setDuration(e.target.value)}
              />
              6 Months (Default)
            </label>

            <label className="flex items-center gap-3">
              <input
                type="radio"
                name="duration"
                value="12"
                onChange={(e) => setDuration(e.target.value)}
              />
              1 Year
            </label>

            <label className="flex items-center gap-3">
              <input
                type="radio"
                name="duration"
                value="24"
                onChange={(e) => setDuration(e.target.value)}
              />
              2 Years
            </label>
          </div>

          <button className="btn btn-primary w-full" onClick={handleAdd}>
            Add Membership
          </button>
        </div>
      )}

      {/* UPDATE MEMBERSHIP */}
      {mode === "update" && (
        <div className="bg-white p-4 rounded shadow space-y-4">
          <h2 className="text-xl font-semibold">Update Membership</h2>

          <input
            type="text"
            placeholder="Membership Number"
            className="input input-bordered w-full"
            value={membershipNo}
            onChange={(e) => setMembershipNo(e.target.value)}
          />

          <button className="btn btn-secondary w-full" onClick={handleSearch}>
            Load Member
          </button>

          {userData && (
            <div className="bg-base-200 p-4 rounded space-y-3">
              <p><b>Name:</b> {userData.name}</p>
              <p><b>Current End Date:</b> {userData.endDate.split("T")[0]}</p>

              <hr />

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={cancel}
                  onChange={() => setCancel(!cancel)}
                />
                Cancel Membership
              </label>

              {!cancel && (
                <>
                  <label className="label">Extend Membership By:</label>

                  <select
                    className="select select-bordered w-full"
                    value={extendDuration}
                    onChange={(e) => setExtendDuration(e.target.value)}
                  >
                    <option value="6">6 Months (Default)</option>
                    <option value="12">1 Year</option>
                    <option value="24">2 Years</option>
                  </select>
                </>
              )}

              <button className="btn btn-primary w-full" onClick={handleUpdate}>
                Update Membership
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Membership;
