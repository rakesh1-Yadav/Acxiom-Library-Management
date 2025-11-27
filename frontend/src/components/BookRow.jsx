export default function BookRow({ book, selectedBook, setSelectedBook }) {
  return (
    <tr>
      <td>{book.name}</td>
      <td>{book.author}</td>
      <td>{book.category}</td>
      <td>
        <input
          type="radio"
          name="selectedBook"
          className="radio"
          checked={selectedBook?._id === book._id}
          onChange={() => setSelectedBook(book)}
        />
      </td>
    </tr>
  );
}
