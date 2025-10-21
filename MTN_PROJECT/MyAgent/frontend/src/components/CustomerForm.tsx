// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./customer.css";
// const CustomerForm = ({ token, customer, onClose, onUpdateSuccess }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     alias: "",
//     pn: "",
//     an: "",
//     photo: null,
//     location_name: "",
//     latitude: "",
//     longitude: "",
//     location_photo: null,
//     passcode: "",
//   });
//   useEffect(() => {
//     if (customer) {
//       setFormData({
//         ...formData,
//         ...customer,
//         photo: null,
//         location_photo: null,
//         passcode: "",
//       });
//     }
//   }, [customer]);
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };
//   const handleFileChange = (e) => {
//     const { name, files } = e.target;
//     setFormData({ ...formData, [name]: files[0] });
//   };
//   const handleGeolocation = () => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           setFormData({
//             ...formData,
//             latitude: position.coords.latitude,
//             longitude: position.coords.longitude,
//           });
//         },
//         (error) => console.error("Geolocation error:", error)
//       );
//     }
//   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = new FormData();
//     Object.keys(formData).forEach((key) => {
//       if (formData[key]) data.append(key, formData[key]);
//     });
//     try {
//       if (customer) {
//         await axios.patch(
//           `http://localhost:8000/api/customers/${customer.id}/`,
//           data,
//           { headers: { Authorization: `Token ${token}` } }
//         );
//       } else {
//         await axios.post("http://localhost:8000/api/customers/", data, {
//           headers: { Authorization: `Token ${token}` },
//         });
//       }
//       onUpdateSuccess();
//     } catch (error) {
//       console.error("Error saving customer:", error);
//     }
//   };
//   return (
//     <form onSubmit={handleSubmit} className="customer-form">
//       <h3>{customer ? "Edit Customer" : "Add New Customer"}</h3>
//       {/* Profile Photo Preview */}
//       {customer?.photo && (
//         <img
//           src={`http://localhost:8000${customer.photo}`}
//           alt="Current Profile"
//           className="customer-photo"
//         />
//       )}
//       {/* Location Photo Preview */}
//       {customer?.location_photo && (
//         <img
//           src={`http://localhost:8000${customer.location_photo}`}
//           alt="Current Location"
//           className="customer-photo"
//         />
//       )}
//       <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Name" required />
//       <input name="alias" value={formData.alias} onChange={handleInputChange} placeholder="Alias" />
//       <input name="pn" value={formData.pn} onChange={handleInputChange} placeholder="Personal Number" required />
//       <input name="an" value={formData.an} onChange={handleInputChange} placeholder="Agent Number" required />
//       <input type="file" name="photo" onChange={handleFileChange} accept="image/*" />
//       <input name="location_name" value={formData.location_name} onChange={handleInputChange} placeholder="Location Name" required />
//       <button type="button" onClick={handleGeolocation}>📍 Capture Geolocation</button>
//       <input type="number" name="latitude" value={formData.latitude || ""} onChange={handleInputChange} placeholder="Latitude" required />
//       <input type="number" name="longitude" value={formData.longitude || ""} onChange={handleInputChange} placeholder="Longitude" required />
//       <input type="file" name="location_photo" onChange={handleFileChange} accept="image/*" />
//       <input type="password" name="passcode" value={formData.passcode} onChange={handleInputChange} placeholder="Passcode" required />
//       <div className="form-actions">
//         <button type="submit" className="submit-btn">{customer ? "Update" : "Save"}</button>
//         <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
//       </div>
//     </form>
//   );
// };
// export default CustomerForm;





// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import "./customer.css";
// const CustomerForm = ({
//   onClose,
//   onSave,
//   token,
//   initialData = {},
//   customerData = {},
//   isEditMode = false,
// }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     alias: "",
//     pn: "",
//     an: "",
//     photo: null,
//     location_name: "",
//     latitude: null,
//     longitude: null,
//     location_photo: null,
//     passcode: "",
//   });
//   const [error, setError] = useState("");
//   useEffect(() => {
//     if (isEditMode && initialData) {
//       setFormData({
//         ...formData,
//         name: initialData.name || "",
//         alias: initialData.alias || "",
//         pn: initialData.pn || "",
//         an: initialData.an || "",
//         location_name: initialData.location_name || "",
//         latitude: initialData.latitude || null,
//         longitude: initialData.longitude || null,
//         passcode: "", // always required when saving
//       });
//     } else {
//       setFormData({
//         name: "",
//         alias: "",
//         pn: "",
//         an: "",
//         photo: null,
//         location_name: "",
//         latitude: null,
//         longitude: null,
//         location_photo: null,
//         passcode: "",
//       });
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [isEditMode, initialData]);
//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]:
//         name === "latitude" || name === "longitude" ? parseFloat(value) : value,
//     });
//   };
//   const handleFileChange = (e) => {
//     const { name, files } = e.target;
//     setFormData({ ...formData, [name]: files[0] });
//   };
//   const handleGeolocation = () => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           setFormData({
//             ...formData,
//             latitude: position.coords.latitude,
//             longitude: position.coords.longitude,
//           });
//         },
//         (error) => console.error("Geolocation error:", error)
//       );
//     }
//   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = new FormData();
//     Object.keys(formData).forEach((key) => {
//       if (formData[key] !== null && formData[key] !== "") {
//         data.append(key, formData[key]);
//       }
//     });
//     const url = isEditMode
//       ? `http://localhost:8000/api/customers/${customerData.id}/`
//       : "http://localhost:8000/api/customers/";
//     const method = isEditMode ? "patch" : "post";
//     try {
//       await axios[method](url, data, {
//         headers: { Authorization: `Token ${token}` },
//       });
//       onSave();
//       onClose();
//     } catch (error) {
//       setError(error.response?.data?.error || "Error saving customer");
//       console.error(
//         `Error ${isEditMode ? "updating" : "creating"} customer:`,
//         error
//       );
//     }
//   };
//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <h3>{isEditMode ? "Edit Customer" : "Add New Customer"}</h3>
//         {error && <div style={{ color: "red" }}>{error}</div>}
//         {isEditMode && customerData.photo && (
//           <div>
//             <p>Current Photo:</p>
//             <img
//               src={
//                 customerData.photo.startsWith("http")
//                   ? customerData.photo
//                   : `http://localhost:8000${customerData.photo}`
//               }
//               alt={customerData.alias || customerData.name}
//               className="customer-photo"
//               style={{ maxWidth: "100px" }}
//             />
//           </div>
//         )}
//         {isEditMode && customerData.location_photo && (
//           <div>
//             <p>Current Location Photo:</p>
//             <img
//               src={
//                 customerData.location_photo.startsWith("http")
//                   ? customerData.location_photo
//                   : `http://localhost:8000${customerData.location_photo}`
//               }
//               alt={`${customerData.location_name} Photo`}
//               className="customer-photo"
//               style={{ maxWidth: "100px" }}
//             />
//           </div>
//         )}
//         <form onSubmit={handleSubmit} className="customer-form">
//           <input
//             name="name"
//             value={formData.name}
//             onChange={handleInputChange}
//             placeholder="Name"
//             required
//           />
//           <input
//             name="alias"
//             value={formData.alias}
//             onChange={handleInputChange}
//             placeholder="Alias"
//           />
//           <input
//             name="pn"
//             value={formData.pn}
//             onChange={handleInputChange}
//             placeholder="Personal Number"
//             required
//           />
//           <input
//             name="an"
//             value={formData.an}
//             onChange={handleInputChange}
//             placeholder="Agent Number"
//             required
//           />
//           <input
//             type="file"
//             name="photo"
//             onChange={handleFileChange}
//             accept="image/*"
//             capture="user"
//           />
//           <input
//             name="location_name"
//             value={formData.location_name}
//             onChange={handleInputChange}
//             placeholder="Location Name"
//             required
//           />
//           <button type="button" onClick={handleGeolocation}>
//             📍 Capture Geolocation
//           </button>
//           <input
//             type="number"
//             name="latitude"
//             value={formData.latitude || ""}
//             onChange={handleInputChange}
//             placeholder="Latitude"
//             required
//           />
//           <input
//             type="number"
//             name="longitude"
//             value={formData.longitude || ""}
//             onChange={handleInputChange}
//             placeholder="Longitude"
//             required
//           />
//           <input
//             type="file"
//             name="location_photo"
//             onChange={handleFileChange}
//             accept="image/*"
//             capture="user"
//           />
//           <input
//             type="password"
//             name="passcode"
//             value={formData.passcode}
//             onChange={handleInputChange}
//             placeholder="Passcode"
//             required
//           />
//           <div className="form-actions">
//             <button type="submit" className="submit-btn">
//               {isEditMode ? "Update" : "Save"}
//             </button>
//             <button type="button" className="cancel-btn" onClick={onClose}>
//               Cancel
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };
// export default CustomerForm;




import React, { useState, useEffect } from "react";
import axios from "axios";
import "./customer.css";
const CustomerForm = ({
  onClose,
  onSave,
  token,
  initialData = {},
  customerData = {},
  isEditMode = false,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    alias: "",
    pn: "",
    an: "",
    photo: null,
    location_name: "",
    latitude: null,
    longitude: null,
    location_photo: null,
    passcode: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (isEditMode && initialData) {
      setFormData({
        name: initialData.name || "",
        alias: initialData.alias || "",
        pn: initialData.pn || "",
        an: initialData.an || "",
        photo: null,
        location_name: initialData.location_name || "",
        latitude: initialData.latitude || null,
        longitude: initialData.longitude || null,
        location_photo: null,
        passcode: "",
      });
    } else {
      setFormData({
        name: "",
        alias: "",
        pn: "",
        an: "",
        photo: null,
        location_name: "",
        latitude: null,
        longitude: null,
        location_photo: null,
        passcode: "",
      });
    }
  }, [isEditMode]);
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        (name === "latitude" || name === "longitude") && value === ""
          ? null
          : name === "latitude" || name === "longitude"
          ? parseFloat(value)
          : value,
    });
  };
  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };
  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => console.error("Geolocation error:", error)
      );
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== null && formData[key] !== "") {
        data.append(key, formData[key]);
      }
    });
    const url = isEditMode
      ? `http://localhost:8000/api/customers/${customerData.id}/`
      : "http://localhost:8000/api/customers/";
    const method = isEditMode ? "patch" : "post";
    try {
      await axios[method](url, data, {
        headers: { Authorization: `Token ${token}` },
      });
      onSave();
      onClose();
    } catch (error) {
      setError(error.response?.data?.error || "Error saving customer");
      console.error(`Error ${isEditMode ? "updating" : "creating"} customer:`, error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{isEditMode ? "Edit Customer" : "Add New Customer"}</h3>
        {error && <div style={{ color: "red" }}>{error}</div>}
        {isEditMode && customerData.photo && (
          <div>
            <p>Current Photo:</p>
            <img
              src={
                customerData.photo.startsWith("http")
                  ? customerData.photo
                  : `http://localhost:8000${customerData.photo}`
              }
              alt={customerData.alias || customerData.name}
              className="customer-photo"
              style={{ maxWidth: "100px" }}
            />
          </div>
        )}
        {isEditMode && customerData.location_photo && (
          <div>
            <p>Current Location Photo:</p>
            <img
              src={
                customerData.location_photo.startsWith("http")
                  ? customerData.location_photo
                  : `http://localhost:8000${customerData.location_photo}`
              }
              alt={`${customerData.location_name} Photo`}
              className="customer-photo"
              style={{ maxWidth: "100px" }}
            />
          </div>
        )}
        <form onSubmit={handleSubmit} className="customer-form">
          <input name="name" value={formData.name} onChange={handleInputChange} placeholder="Name" required />
          <input name="alias" value={formData.alias} onChange={handleInputChange} placeholder="Alias" />
          <input name="pn" value={formData.pn} onChange={handleInputChange} placeholder="Personal Number" required />
          <input name="an" value={formData.an} onChange={handleInputChange} placeholder="Agent Number" required />
          <input type="file" name="photo" onChange={handleFileChange} accept="image/*" capture="user" />
          <input name="location_name" value={formData.location_name} onChange={handleInputChange} placeholder="Location Name" required />
          <button type="button" onClick={handleGeolocation}>📍 Capture Geolocation</button>
          <input type="number" name="latitude" value={formData.latitude || ""} onChange={handleInputChange} placeholder="Latitude" required />
          <input type="number" name="longitude" value={formData.longitude || ""} onChange={handleInputChange} placeholder="Longitude" required />
          <input type="file" name="location_photo" onChange={handleFileChange} accept="image/*" capture="user" />
          <input type="password" name="passcode" value={formData.passcode} onChange={handleInputChange} placeholder="Passcode" required autoComplete="off" />
          <div className="form-actions">
            {loading ? (
              <div className="spinner"></div>
            ) : (
              <>
                <button type="submit" className="submit-btn">
                  {isEditMode ? "Update" : "Save"}
                </button>
                <button type="button" className="cancel-btn" onClick={onClose}>
                  Cancel
                </button>
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
export default CustomerForm;