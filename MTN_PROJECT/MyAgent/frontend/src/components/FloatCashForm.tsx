import React, { useState } from "react";
import axios from "axios";
import "./floatcash.css";
const FloatCashForm = ({ onClose, onSuccess, token, customers }) => {
  const [formData, setFormData] = useState({
    customer: "",
    amount: "",
    type: "float_out",
    note: "",
    currency: "FCFA",
    passcode: "",
  });
  const [error, setError] = useState("");
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customer || !formData.amount || !formData.passcode) {
      setError("Customer, amount, and passcode are required.");
      return;
    }
    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== "") data.append(key, value);
    });
    try {
      await axios.post("http://localhost:8000/api/transactions/", data, {
        headers: { Authorization: `Token ${token}` },
      });
      onSuccess();
      onClose();
    } catch (error) {
      setError(error?.response?.data?.error || "Error creating transaction");
      console.error("Error creating transaction:", error);
    }
  };
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Add Float/Cash Transaction</h3>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit} className="transaction-form">
          <select
            name="customer"
            value={formData.customer}
            onChange={handleInputChange}
            required
          >
            <option value="">Select Customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name} ({customer.an})
              </option>
            ))}
          </select>
          <input
            name="amount"
            type="number"
            value={formData.amount}
            onChange={handleInputChange}
            placeholder="Amount"
            required
            step="0.01"
          />
          <select
            name="type"
            value={formData.type}
            onChange={handleInputChange}
            required
          >
            <option value="float_out">Float Out</option>
            <option value="cash_out">Cash Out</option>
            <option value="float_return">Float Return</option>
            <option value="cash_return">Cash Return</option>
          </select>
          <input
            name="note"
            type="text"
            value={formData.note}
            onChange={handleInputChange}
            placeholder="Note (optional)"
          />
          <input
            name="currency"
            type="text"
            value={formData.currency}
            onChange={handleInputChange}
            placeholder="Currency (default FCFA)"
          />
          <input
            type="password"
            name="passcode"
            value={formData.passcode}
            onChange={handleInputChange}
            placeholder="Passcode"
            required
            autoComplete="off"
          />
          <div className="form-actions">
            <button type="submit" className="submit-btn">Save Transaction</button>
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default FloatCashForm;