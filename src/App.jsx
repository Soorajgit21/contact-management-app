import { useState } from "react";
import ContactItem from "./ContactItem";

function App() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [contacts, setContacts] = useState([]);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [idCounter, setIdCounter] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !phone) {
      
      setError("All fields are required");
      return;
    }

    if (phone.length !== 10) {
      <br/>
      setError("Phone number must be exactly 10 digits");
      return;
    }

    setError("");

    if (editId !== null) {
      setContacts(
        contacts.map((c) =>
          c.id === editId ? { ...c, name, phone } : c
        )
      );
      setEditId(null);
    } else {
      setContacts([...contacts, { id: idCounter, name, phone }]);
      setIdCounter(idCounter + 1);
    }

    setName("");
    setPhone("");
  }

  function editContact(contact) {
    setName(contact.name);
    setPhone(contact.phone);
    setEditId(contact.id);
  }

  function deleteContact(id) {
    setContacts(contacts.filter((c) => c.id !== id));
  }

  return (
    <div style={appStyle}>
      {/* HEADER */}
      <div style={headerStyle}>
        <h2>📞 Contact Management App</h2>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          style={inputStyle}
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={inputStyle}
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        
        {error && <p style={{ color: "yellow" }}>{error}</p>}

        <button style={buttonStyle}>
          {editId !== null ? "Update Contact" : "Add Contact"}
        </button>
      </form>

      {/* CONTACT LIST */}
      <div style={listStyle}>
        {contacts.length === 0 && <p>No contacts yet</p>}

        {contacts.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            onEdit={editContact}
            onDelete={deleteContact}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- STYLES ---------- */

const appStyle = {
  width: "100%",
  height: "100%",
  background: "linear-gradient(135deg, #04dcf8, #0a0a0a)",
  display: "flex",
  flexDirection: "column",
};

const headerStyle = {
  padding: "15px",
  textAlign: "center",
  background: "rgba(0,0,0,0.2)",
  color: "white",
};

const formStyle = {
  padding: "15px",
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
  background: "rgba(255,255,255,0.15)",
};

const inputStyle = {
  padding: "10px",
  flex: "1",
  minWidth: "200px",
  borderRadius: "5px",
  border: "none",
};

const buttonStyle = {
  padding: "10px 20px",
  background: "#4CAF50",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const listStyle = {
  flex: 1,
  padding: "15px",
  overflowY: "auto", // scroll ONLY here
};

export default App;
