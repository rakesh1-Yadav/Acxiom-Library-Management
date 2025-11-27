import { useEffect, useState } from "react";
import api from "../api";
import BookRow from "../components/BookRow";

const Books = () => {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Books</h1>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Total Copies</th>
              <th>Available</th>
            </tr>
          </thead>

          <tbody>
            {books.length > 0 ? (
              books.map((book) => <BookRow key={book._id} book={book} />)
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4">
                  No books found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Books;
