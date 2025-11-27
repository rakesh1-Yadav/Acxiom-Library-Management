import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const AddBook = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    totalCopies: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/books", form);
      navigate("/books");
    } catch (error) {
      console.log(error);
      alert("Error adding book");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add New Book</h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="title"
          placeholder="Title"
          className="input input-bordered w-full"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          className="input input-bordered w-full"
          value={form.author}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          className="input input-bordered w-full"
          value={form.category}
          onChange={handleChange}
        />

        <input
          type="number"
          name="totalCopies"
          placeholder="Total Copies"
          className="input input-bordered w-full"
          value={form.totalCopies}
          onChange={handleChange}
          required
        />

        <button className="btn btn-primary w-full">Add Book</button>
      </form>
    </div>
  );
};

export default AddBook;
