import { useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const IssueBook = () => {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [selected, setSelected] = useState(null);

  const [form, setForm] = useState({
    bookId: "",
    bookName: "",
    author: "",
    issueDate: "",
    returnDate: "",
    remarks: "",
  });

  // Load all books
  useEffect(() => {
    api.get("/books").then((res) => setBooks(res.data));
  }, []);

  // When issue date changes → auto set return date (+15 days)
  const handleIssueDate = (e) => {
    const issue = e.target.value;
    const ret = new Date(issue);
    ret.setDate(ret.getDate() + 15);

    setForm({
      ...form,
      issueDate: issue,
      returnDate: ret.toISOString().split("T")[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selected)
      return alert("Please select a book to issue.");

    try {
      await api.post("/issue", form);
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert("Error issuing book");
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Issue Book</h1>

      {/* Search Results */}
      <table className="table w-full mb-6">
        <thead>
          <tr>
            <th>Select</th>
            <th>Book</th>
            <th>Author</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>
                <input
                  type="radio"
                  name="selectBook"
                  onChange={() => {
                    setSelected(b);
                    setForm({
                      ...form,
                      bookId: b._id,
                      bookName: b.title,
                      author: b.author,
                    });
                  }}
                />
              </td>
              <td>{b.title}</td>
              <td>{b.author}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Issue Form */}
      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          value={form.bookName}
          className="input input-bordered w-full"
          placeholder="Book Name"
          readOnly
          required
        />

        <input
          type="text"
          value={form.author}
          className="input input-bordered w-full"
          placeholder="Author"
          readOnly
          required
        />

        <input
          type="date"
          name="issueDate"
          className="input input-bordered w-full"
          min={new Date().toISOString().split("T")[0]}
          value={form.issueDate}
          onChange={handleIssueDate}
          required
        />

        <input
          type="date"
          name="returnDate"
          className="input input-bordered w-full"
          value={form.returnDate}
          max={
            form.issueDate
              ? new Date(new Date(form.issueDate).setDate(new Date(form.issueDate).getDate() + 15))
                  .toISOString()
                  .split("T")[0]
              : ""
          }
          onChange={(e) =>
            setForm({ ...form, returnDate: e.target.value })
          }
          required
        />

        <textarea
          name="remarks"
          className="textarea textarea-bordered w-full"
          placeholder="Remarks (optional)"
          value={form.remarks}
          onChange={(e) => setForm({ ...form, remarks: e.target.value })}
        />

        <button className="btn btn-primary w-full">Issue Book</button>
      </form>
    </div>
  );
};

export default IssueBook;
