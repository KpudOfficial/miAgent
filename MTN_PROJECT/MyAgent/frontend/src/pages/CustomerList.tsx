import React, { useState } from 'react';
import '../components/customer.css';
import axios from 'axios';
import CustomerForm from '../components/CustomerForm'; // keeps your existing form and styling
const typeMap = {
  float_out: 'Stock Out',
  cash_out: 'Cash Out',
  float_return: 'Stock In',
  cash_return: 'Cash In',
};
const CustomerList = ({ customers, token }) => {
  const [editCustomer, setEditCustomer] = useState(null); // customer being edited
  const [error, setError] = useState(''); // error messages
  const [detailsCustomer, setDetailsCustomer] = useState(null); // view details
  const [transactionsCustomer, setTransactionsCustomer] = useState(null); // customer for deals modal
  const [transactions, setTransactions] = useState([]); // transactions for selected customer
  const [sortBy, setSortBy] = useState('date'); // sorting in deals modal
  // ---------- EDIT CUSTOMER ----------
  const handleEdit = (customerId) => {
    const customerToEdit = customers.find((c) => c.id === customerId);
    if (!customerToEdit) {
      setError('Customer not found.');
      return;
    }
    const initialFormData = {
      name: customerToEdit.name,
      alias: customerToEdit.alias || '',
      pn: customerToEdit.pn,
      an: customerToEdit.an,
      photo: null, // file input should be null unless replaced
      location_name: customerToEdit.location_name,
      latitude: customerToEdit.latitude,
      longitude: customerToEdit.longitude,
      location_photo: null,
      passcode: '', // user must provide passcode to save edits
    };
    setEditCustomer({ ...customerToEdit, initialFormData });
  };
  // This mirrors your original logic: build FormData and patch the customer.
  // NOTE: passcode must be provided in formData (CustomerForm enforces it).
  const handleSaveEdit = async (formData) => {
    if (!token) {
      setError('Authentication token is missing');
      console.log('Authentication token is missing');
      return;
    }
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null && formData[key] !== '') {
        data.append(key, formData[key]);
      }
    });
    try {
      await axios.patch(
        `http://localhost:8000/api/customers/${editCustomer.id}/`,
        data,
        {
          headers: {
            Authorization: `Token ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      setEditCustomer(null);
      // preserving original behavior: reload to ensure consistent state (left unchanged per your instruction)
      window.location.reload();
    } catch (error) {
      setError(error.response?.data?.error || 'Error updating customer');
      console.error('Error updating customer:', error);
    }
  };
  const handleCloseEdit = () => {
    setEditCustomer(null);
    setError('');
  };
  // ---------- VIEW DETAILS ----------
  const handleViewDetails = (customerId) => {
    const customer = customers.find((c) => c.id === customerId);
    if (customer) {
      setDetailsCustomer(customer);
    } else {
      setError('Customer not found.');
    }
  };
  const handleCloseDetails = () => {
    setDetailsCustomer(null);
    setError('');
  };
  // ---------- VIEW TRANSACTIONS FOR A CUSTOMER (Deals) ----------
  const handleViewTransactions = async (customerId) => {
    try {
      const response = await axios.get(
        `http://localhost:8000/api/customers/${customerId}/transactions/`,
        { headers: { Authorization: `Token ${token}` } }
      );
      // apply default sort based on current sortBy value
      const txs = sortTransactions(response.data, sortBy);
      setTransactions(txs);
      setTransactionsCustomer(customers.find((c) => c.id === customerId));
    } catch (error) {
      setError(error.response?.data?.error || 'Error fetching transactions');
      console.error('Error fetching transactions:', error);
    }
  };
  const handleCloseTransactions = () => {
    setTransactionsCustomer(null);
    setTransactions([]);
    setError('');
  };
  // sorting helper (does not change any backend logic)
  const sortTransactions = (list, criterion) => {
    const sorted = [...list];
    if (criterion === 'date') {
      sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (criterion === 'amount') {
      sorted.sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount));
    } else if (criterion === 'type') {
      sorted.sort((a, b) => (a.type || '').localeCompare(b.type || ''));
    }
    return sorted;
  };
  return (
    <div className="customer-list">
      <h3>Registered Customers</h3>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <div className="customer-grid">
        {customers.map((customer) => (
          <div key={customer.id} className="customer-card">
            {customer.photo ? (
              <img
                src={
                  customer.photo.startsWith('http')
                    ? customer.photo
                    : `http://localhost:8000${customer.photo}`
                }
                alt={customer.alias || customer.name}
                className="customer-photo"
              />
            ) : (
              <div className="customer-photo" style={{ background: '#ccc' }}>
                No Photo
              </div>
            )}
            <div className="customer-info">
              <h4>{customer.name}</h4>
              <p><strong>Alias:</strong> {customer.alias || 'N/A'}</p>
              <p><strong>Agent No:</strong> {customer.an}</p>
              <p><strong>Location:</strong> {customer.location_name}</p>
            </div>
            <div className="customer-actions">
              <button onClick={() => handleEdit(customer.id)} className="action-btn edit-btn">Edit</button>
              <button onClick={() => handleViewDetails(customer.id)} className="action-btn view-btn">View Details</button>
              <button onClick={() => handleViewTransactions(customer.id)} className="action-btn trans-btn">Deals</button>
            </div>
          </div>
        ))}
      </div>
      {/* ---------- EDIT MODAL (uses your CustomerForm exactly) ---------- */}
      {editCustomer && (
        <CustomerForm
          onClose={handleCloseEdit}
          onSave={handleSaveEdit}
          token={token}
          initialData={editCustomer.initialFormData}
          customerData={editCustomer}
          isEditMode={true}
        />
      )}
      {/* ---------- DETAILS MODAL ---------- */}
      {detailsCustomer && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Customer Details</h3>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            <div className="customer-details">
              {detailsCustomer.photo && (
                <img
                  src={detailsCustomer.photo.startsWith('http') ? detailsCustomer.photo : `http://localhost:8000${detailsCustomer.photo}`}
                  alt={detailsCustomer.alias || detailsCustomer.name}
                  className="customer-photo"
                />
              )}
              {detailsCustomer.location_photo && (
                <img
                  src={detailsCustomer.location_photo.startsWith('http') ? detailsCustomer.location_photo : `http://localhost:8000${detailsCustomer.location_photo}`}
                  alt={`${detailsCustomer.location_name} Photo`}
                  className="customer-photo"
                />
              )}
              <p><strong>Name:</strong> {detailsCustomer.name}</p>
              <p><strong>Alias:</strong> {detailsCustomer.alias || 'N/A'}</p>
              <p><strong>Personal No:</strong> {detailsCustomer.pn}</p>
              <p><strong>Agent No:</strong> {detailsCustomer.an}</p>
              <p><strong>Location:</strong> {detailsCustomer.location_name}</p>
              <p><strong>Latitude:</strong> {detailsCustomer.latitude}</p>
              <p><strong>Longitude:</strong> {detailsCustomer.longitude}</p>
            </div>
            <button className="cancel-btn" onClick={handleCloseDetails}>Close</button>
          </div>
        </div>
      )}
      {/* ---------- TRANSACTIONS (Deals) MODAL ---------- */}
      {transactionsCustomer && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Transactions for {transactionsCustomer.name}</h3>
            <div style={{ marginBottom: 12 }}>
              <label style={{ marginRight: 8 }}>Sort by:</label>
              <select value={sortBy} onChange={(e) => {
                setSortBy(e.target.value);
                // re-sort the already-fetched list in-place
                setTransactions(sortTransactions(transactions, e.target.value));
              }}>
                <option value="date">Date (new → old)</option>
                <option value="amount">Amount (high → low)</option>
                <option value="type">Type (alphabetical)</option>
              </select>
            </div>
            {transactions.length > 0 ? (
              <ul className="transaction-list">
                {transactions.map((t) => (
                  <li key={t.id} className="transaction-item">
                    <div className="tx-line">
                      <strong className="tx-type">{typeMap[t.type] || t.type}</strong>
                      <span className="tx-amount">{t.amount} {t.currency}</span>
                      <span className="tx-date">{new Date(t.created_at).toLocaleString()}</span>
                    </div>
                    {t.note && <p className="tx-note"><em>Note:</em> {t.note}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No transactions found.</p>
            )}
            <button className="cancel-btn" onClick={handleCloseTransactions}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};
export default CustomerList;