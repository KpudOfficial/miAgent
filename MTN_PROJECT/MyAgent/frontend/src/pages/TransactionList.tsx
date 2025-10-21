import React, { useEffect, useState } from "react";
import axios from "axios";
import FloatCashForm from "../components/FloatCashForm";
import "../components/floatcash.css";

const typeMap: Record<string, string> = {
  float_out: "Float Out",
  cash_out: "Cash Out",
  float_return: "Float Return",
  cash_return: "Cash Return",
};

const TransactionList = ({ token, customers, fetchTransactions }) => {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState({ name: "", type: "" });
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      const data = await fetchTransactions();
      setTransactions(data);
    } catch (err: any) {
      console.error("Error fetching transactions:", err);
    }
  };

  // Group transactions by customer, sort by created_at, and compute running balance per group
  const computeRunningBalances = (txs: any[]) => {
    const grouped = txs.reduce((acc: any, tx: any) => {
      const customerId = tx.customer;
      if (!acc[customerId]) acc[customerId] = [];
      acc[customerId].push(tx);
      return acc;
    }, {});

    Object.keys(grouped).forEach((customerId: string) => {
      // Sort by created_at ascending
      grouped[customerId].sort((a: any, b: any) => new Date(a.created_at) - new Date(b.created_at));

      let balance = 0;
      grouped[customerId].forEach((tx: any) => {
        const amount = parseFloat(tx.amount);
        if (tx.type === "float_out" || tx.type === "cash_out") {
          balance += amount;
        } else if (tx.type === "float_return" || tx.type === "cash_return") {
          balance -= amount;
          if (balance < 0) balance = 0; // Prevent negative, matching backend logic
        }
        tx.running_balance = balance.toFixed(2); // Add running balance to each tx
      });
    });

    // Flatten back to list
    return txs;
  };

  const transactionsWithRunning = computeRunningBalances([...transactions]); // Copy to avoid mutating state

  const enrichedTransactions = transactionsWithRunning.map((tx: any) => {
    const customer = customers.find((c: any) => c.id === tx.customer);
    return {
      ...tx,
      customer_name: customer?.name || "Unknown",
      customer_number: customer?.an || "",
    };
  });

  const filtered = enrichedTransactions.filter((t: any) => {
    const matchesName =
      filter.name === "" ||
      t.customer_name?.toLowerCase().includes(filter.name.toLowerCase()) ||
      t.customer_number?.includes(filter.name);
    const matchesType = filter.type === "" || t.type === filter.type;
    return matchesName && matchesType;
  });

  return (
    <div className="tx-container">
      {error && <div className="tx-error">{error}</div>}

      <div className="tx-header">
        <h2>Transactions</h2>
        <div className="filters">
          <input
            placeholder="Filter by customer name/number"
            value={filter.name}
            onChange={(e: any) => setFilter({ ...filter, name: e.target.value })}
          />
          <select
            value={filter.type}
            onChange={(e: any) => setFilter({ ...filter, type: e.target.value })}
          >
            <option value="">All Types</option>
            {Object.entries(typeMap).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
          <button onClick={() => setShowModal(true)}>+ Add Transaction</button>
        </div>
      </div>

      <div className="tx-table-wrapper">
        <table className="tx-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Currency</th>
              <th>Date</th>
              <th>Note</th>
              <th>Outstanding</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t: any) => (
              <tr key={t.id}>
                <td>{t.customer_name} ({t.customer_number})</td>
                <td>{typeMap[t.type] || t.type}</td>
                <td>{t.amount}</td>
                <td>{t.currency}</td>
                <td>{new Date(t.created_at).toLocaleString()}</td>
                <td>{t.note || "—"}</td>
                <td>{t.running_balance} {t.currency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <FloatCashForm
          token={token}
          customers={customers}
          onClose={() => setShowModal(false)}
          onSuccess={loadTransactions}
        />
      )}
    </div>
  );
};
export default TransactionList;