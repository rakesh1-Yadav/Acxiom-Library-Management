import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api";

const FinePay = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { returnData } = location.state || {};

  const [form, setForm] = useState({
    bookName: "",
    author: "",
    serialNo: "",
    issueDate: "",
    returnDate: "",
    fine: 0,
    finePaid: false,
    remarks: "",
  });

  useEffect(() => {
    if (!returnData) {
      alert("No return data found!");
      navigate("/return-book");
      return;
    }

    setForm({
      bookName: returnData.bookName,
      author: returnData.author,
      serialNo: returnData.serialNo,
      issueDate: returnData.issueDate,
      returnDate: returnData.returnDate,
      fine: returnData.fine,
      finePaid: false,
      remarks: "",
    });
  }, [returnData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleConfirm = async () => {
    if (form.fine > 0 && !form.finePaid) {
      alert("Please mark 'Fine Paid' before confirming.");
      return;
    }

    try {
      await api.post("/return/confirm", form);
      alert("Book return and payment completed!");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert("Error completing the transaction");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Fine Payment</h1>

      <div className="bg-white p-4 rounded shadow space-y-3">

        <input
          className="input input-bordered w-full"
          value={form.bookName}
          disabled
        />

        <input
          className="input input-bordered w-full"
          value={form.author}
          disabled
        />

        <input
          className="input input-bordered w-full"
          value={form.serialNo}
          disabled
        />

        <input
          className="input input-bordered w-full"
          value={`Issued: ${form.issueDate}`}
          disabled
        />

        <input
          className="input input-bordered w-full"
          value={`Returned: ${form.returnDate}`}
          disabled
        />

        <input
          className="input input-bordered w-full"
          value={`Fine Amount: ₹${form.fine}`}
          disabled
        />

        {/* Fine Paid Checkbox */}
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            className="checkbox"
            name="finePaid"
            checked={form.finePaid}
            onChange={handleChange}
          />
          <span>Fine Paid</span>
        </label>

        {/* Remarks */}
        <textarea
          className="textarea textarea-bordered w-full"
          name="remarks"
          placeholder="Remarks (optional)"
          value={form.remarks}
          onChange={handleChange}
        />

        <button onClick={handleConfirm} className="btn btn-primary w-full">
          Confirm
        </button>
      </div>
    </div>
  );
};

export default FinePay;
