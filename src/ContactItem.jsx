function ContactItem({ contact, onEdit, onDelete }) {
  return (
    <div style={cardStyle}>
      <p style={{ color: "#888" }}>
        <strong>ID:</strong> {contact.id}
      </p>
      <p>
        <strong>Name:</strong> {contact.name}
      </p>
      <p>
        <strong>Phone:</strong> {contact.phone}
      </p>

      <button onClick={() => onEdit(contact)} style={editBtn}>
        Edit
      </button>
      <button onClick={() => onDelete(contact.id)} style={deleteBtn}>
        Delete
      </button>
    </div>
  );
}

const cardStyle = {
  background: "#f9f9f9",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
  boxShadow: "0 0 5px #aaa",
};

const editBtn = {
  background: "#2196F3",
  color: "white",
  border: "none",
  padding: "6px 10px",
  marginRight: "6px",
  borderRadius: "4px",
  cursor: "pointer",
};

const deleteBtn = {
  background: "#f44336",
  color: "white",
  border: "none",
  padding: "6px 10px",
  borderRadius: "4px",
  cursor: "pointer",
};

export default ContactItem;
