import React, { useState } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
interface InventoryUploaderProps {
  token: string | null;
  fetchCustomers: () => void;
}
const InventoryUploader: React.FC<InventoryUploaderProps> = ({ token, fetchCustomers }) => {
  const [uploading, setUploading] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);
  const onDrop = async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    const file = acceptedFiles[0];
    if (!file.name.endsWith('.xlsx')) {
      alert("Please upload an XLSX file only.");
      return;
    }
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const response = await axios.post("http://localhost:8000/api/customers/inventory/upload/", formData, {
        headers: {
          Authorization: `Token ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      if (response.data.success) {
        setNotifications(response.data.notifications.map((n: any) => n.message));
        fetchCustomers();
        alert(`Matched and flagged ${response.data.matched} customers.`);
      } else {
        alert("No matches found.");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed. Check console.");
    } finally {
      setUploading(false);
    }
  };
  const downloadTemplate = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/customers/inventory/template/", {
        headers: { Authorization: `Token ${token}` },
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "inventory_template.xlsx");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download error:", error);
      alert("Download failed.");
    }
  };
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [".xlsx"] },
    multiple: false,
  });
  return (
    <div className="inventory-uploader">
      <h3>Upload Inventory Excel</h3>
      <p>Drag & drop an XLSX file with PN in column A, AN in column B (header row skipped).</p>
      <div
        {...getRootProps()}
        className={`dropzone ${isDragActive ? "active" : ""}`}
      >
        <input {...getInputProps()} />
        <p>{isDragActive ? "Drop the file here..." : "Drop XLSX file here or click to select"}</p>
      </div>
      {uploading && <p>Uploading...</p>}
      {notifications.length > 0 && (
        <div className="notifications">
          <h4>Notifications:</h4>
          <ul>
            {notifications.map((msg, index) => (
              <li key={index}>{msg}</li>
            ))}
          </ul>
        </div>
      )}
      <button onClick={downloadTemplate} className="download-btn">
        Download Template
      </button>
    </div>
  );
};
export default InventoryUploader;