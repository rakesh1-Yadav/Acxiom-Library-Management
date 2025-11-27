import { useState } from "react";
import api from "../api";

const UpdateBook = () => {
  const [searchId, setSearchId] = useState("");
  const [book, setBook] = useState(null);

  const [form, setForm] = useState({
    type: "book", // book or movie (default)
    title: "",
    author: "",
    category: "",
    totalCopies: "",
  });

  const handleSearch = async () => {
    if (!searchId.trim()) return alert("Please enter Serial No or Book ID");

    try {
      const res = await api.get(`/books/${searchId}`);
      setBook(res.data);

      setForm({
        type: res.data.type,
        title: res.data.title,
        author: res.data.author,
        category: res.data.category,
        totalCopies: res.data.totalCopies,
      });
    } catch (err) {
      alert("Book not found");
      setBook(null);
    }
  };

  const handleUpdate = async () => {
    if (!form.title.trim() || !form.author.trim() || !form.totalCopies) {
      return alert("All fields are mandatory");
    }

    try {
      await api.put(`/books/${searchId}`, form);
      alert("Book Updated Successfully!");
    } catch (err) {
      alert("Error updating book");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Update Book</h1>

      {/* Search Box */}
      <div className="bg-white p-4 rounded shadow space-y-3 mb-6">
        <input
          type="text"
          placeholder="Enter Serial No or Book ID"
          className="input input-bordered w-full"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />

        <button className="btn btn-secondary w-full" onClick={handleSearch}>
          Load Book
        </button>
      </div>

      {/* Update Form */}
      {book && (
        <div className="bg-white p-4 rounded shadow space-y-4">

          {/* Book / Movie Type */}
          <div className="space-y-2">
            <label className="font-semibold">Select Type</label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                value="book"
                checked={form.type === "book"}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              />
              Book (Default)
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                value="movie"
                checked={form.type === "movie"}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              />
              Movie
            </label>
          </div>

          <input
            type="text"
            placeholder="Title"
            className="input input-bordered w-full"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Author"
            className="input input-bordered w-full"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Category"
            className="input input-bordered w-full"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />

          <input
            type="number"
            placeholder="Total Copies"
            className="input input-bordered w-full"
            value={form.totalCopies}
            onChange={(e) => setForm({ ...form, totalCopies: e.target.value })}
            required
          />

          <button className="btn btn-primary w-full" onClick={handleUpdate}>
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
};

export default UpdateBook;
