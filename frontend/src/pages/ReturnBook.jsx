import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

const ReturnBook = () => {
  const [issuedBooks, setIssuedBooks] = useState([]);
  const [selected, setSelected] = useState(null);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    bookName: "",
    author: "",
    serialNo: "",
    issueDate: "",
    returnDate: "",
  });

  // Load all issued books
  useEffect(() => {
    api.get("/issue")
      .then((res) => setIssuedBooks(res.data))
      .catch(() => alert("Error loading issued books"));
  }, []);

  const handleConfirmReturn = () => {
    if (!selected) return alert("Please select a book");
    if (!form.serialNo.trim()) return alert("Serial number is required");

    // Calculate fine — backend will confirm in FinePay
    const today = new Date();
    const dueDate = new Date(form.returnDate);
    let fine = 0;

    if (today > dueDate) {
      const diffDays = Math.ceil(
        (today - dueDate) / (1000 * 60 * 60 * 24)
      );
      fine = diffDays * 10; // example ₹10/day fine
    }

    // Send data to FinePay page
    navigate("/finepay", {
      state: {
        returnData: {
          bookName: form.bookName,
          author: form.author,
          serialNo: form.serialNo,
          issueDate: form.issueDate,
          returnDate: form.returnDate,
          fine,
        },
      },
    });
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Return Book</h1>

      {/* ------------------- ISSUED BOOK LIST ------------------- */}
      <table className="table w-full mb-6">
        <thead>
          <tr>
            <th></th>
            <th>Book</th>
            <th>Author</th>
            <th>Issued On</th>
          </tr>
        </thead>

        <tbody>
          {issuedBooks.map((item) => (
            <tr key={item._id}>
              <td>
                <input
                  type="radio"
                  name="returnSelect"
                  onChange={() => {
                    setSelected(item);
                    setForm({
                      bookName: item.bookName,
                      author: item.author,
                      serialNo: "",
                      issueDate: item.issueDate.split("T")[0],
                      returnDate: item.returnDate.split("T")[0],
                    });
                  }}
                />
              </td>
              <td>{item.bookName}</td>
              <td>{item.author}</td>
              <td>{item.issueDate.split("T")[0]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ------------------- RETURN FORM ------------------- */}
      {selected && (
        <div className="bg-white p-4 shadow rounded space-y-4">

          <input
            type="text"
            className="input input-bordered w-full"
            value={form.bookName}
            placeholder="Book Name"
            readOnly
          />

          <input
            type="text"
            className="input input-bordered w-full"
            value={form.author}
            placeholder="Author"
            readOnly
          />

          <input
            type="text"
            className="input input-bordered w-full"
            value={form.serialNo}
            placeholder="Serial Number (required)"
            onChange={(e) =>
              setForm({ ...form, serialNo: e.target.value })
            }
            required
          />

          <input
            type="date"
            className="input input-bordered w-full"
            value={form.issueDate}
            readOnly
          />

          <input
            type="date"
            className="input input-bordered w-full"
            value={form.returnDate}
            onChange={(e) =>
              setForm({ ...form, returnDate: e.target.value })
            }
            required
          />

          <button
            className="btn btn-primary w-full"
            onClick={handleConfirmReturn}
          >
            Confirm Return
          </button>
        </div>
      )}
    </div>
  );
};

export default ReturnBook;
