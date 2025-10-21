import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBoxes,
  FaMoneyBillWave,
  FaChartLine,
  FaCog,
} from "react-icons/fa";
import axios from "axios";
import CustomerList from "./CustomerList";
import CustomerForm from "../components/CustomerForm";
import TransactionList from "./TransactionList";
import FloatCashForm from "../components/FloatCashForm";
import InventoryUploader from "./InventoryUploader";
import "./miagent_dashboard.css";
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showTxModal, setShowTxModal] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [transactions, setTransactions] = useState([]); // used if you want Dashboard-level tx cache
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const navigate = useNavigate();
  // On mount: check token; if present fetch customers (but avoid re-running unnecessarily)
  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      fetchCustomers();
      // we don't auto-fetch transactions here to avoid extra work on initial load;
      // TransactionList will fetch when the user opens the tab, but we still provide fetchTransactions
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, navigate]);
  // Fetch customers owned by logged-in user
  const fetchCustomers = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/customers/", {
        headers: { Authorization: `Token ${token}` },
      });
      setCustomers(response.data || []);
    } catch (error) {
      console.error("Error fetching customers:", error);
      if (error.response?.status === 401) {
        // session expired -> clear and redirect
        localStorage.removeItem("token");
        setToken("");
        navigate("/login");
      }
    }
  };
  // Fetch all transactions (global). This will update Dashboard.transactions cache.
  // TransactionList can call this function (passed as prop) to refresh Dashboard-level cache.
  const fetchTransactions = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/transactions/", {
        headers: { Authorization: `Token ${token}` },
      });
      setTransactions(response.data || []);
      return response.data || [];
    } catch (error) {
      console.error("Error fetching transactions:", error);
      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        setToken("");
        navigate("/login");
      }
      return [];
    }
  };
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setShowMobileNav(false);
    // Optionally fetch transactions when user opens the Transactions tab
    if (tab === "transactions") {
      fetchTransactions();
    }
  };
  const renderTab = () => {
    switch (activeTab) {
      case "overview":
        return <div className="tab-panel">Welcome to MiAgent</div>;
      case "customers":
        return (
          <div className="tab-panel">
            <h2>Agent Manager</h2>
            <button
              style={{ color: "white", background: "green", padding: "10px" }}
              className="tab-btn btn-primary"
              onClick={() => setShowCustomerModal(true)}
            >
              Add Customer
            </button>
            <CustomerList
              customers={customers}
              token={token}
              fetchCustomers={fetchCustomers}
            />
            {showCustomerModal && (
              <CustomerForm
                onClose={() => {
                  setShowCustomerModal(false);
                }}
                onSave={() => {
                  fetchCustomers();
                }}
                token={localStorage.getItem("token")}
              />
            )}
          </div>
        );
      case "inventory":
        return (
          <div className="tab-panel">
            <h2>Inventory Matching</h2>
            <InventoryUploader
              token={token}
              fetchCustomers={fetchCustomers}
            />
          </div>
        );
      case "transactions":
        return (
          <div className="tab-panel">
            <h2>Float & Cash Exchange Tracking</h2>
            <button
              className="tab-btn"
              onClick={() => setShowTxModal(true)}
              style={{ color: "blue" }}
            >
              Add Transaction
            </button>
            {/* TransactionList receives token, customers list, and a fetchTransactions callback.
                It can fetch transactions itself and also call fetchTransactions to refresh the Dashboard cache. */}
            <TransactionList
              token={token}
              customers={customers}
              fetchTransactions={fetchTransactions}
            />
            {showTxModal && (
              <FloatCashForm
                onClose={() => {
                  setShowTxModal(false);
                }}
                onSave={() => {
                  fetchTransactions();
                }}
                token={localStorage.getItem("token")}
              />
            )}
          </div>
        );
      default:
        return <div className="tab-panel">Select a tab</div>;
    }
  };
  // Sidebar (existing - unchanged)
  const sidebar = (
    <nav className="sidebar">
      <div className="logo">MiAgent</div>
      <ul className="nav-list">
        <li onClick={() => handleTabClick("overview")}>
          <FaHome /> Overview
        </li>
        <li onClick={() => handleTabClick("customers")}>
          <FaUsers /> Customers
        </li>
        <li onClick={() => handleTabClick("inventory")}>
          <FaBoxes /> Inventory
        </li>
        <li onClick={() => handleTabClick("transactions")}>
          <FaMoneyBillWave /> Transactions
        </li>
        <li><FaChartLine /> Reports</li>
        <li><FaCog /> Settings</li>
      </ul>
      <button className="mobile-toggle" onClick={() => setShowMobileNav(!showMobileNav)}>
        Menu
      </button>
    </nav>
  );
  // Main content (existing - unchanged)
  const mainContent = (
    <main className="main-content">
      <header className="header">
        <h1>Dashboard</h1>
        <button onClick={() => navigate("/login")}>Logout</button>
      </header>
      {renderTab()}
    </main>
  );
  return (
    <div className="dashboard">
      {sidebar}
      {mainContent}
    </div>
  );
};
export default Dashboard;