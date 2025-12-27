import React, { useEffect, useState } from "react";

function App() {
  const [contacts, setContacts] = useState([]);
  const [displayContacts, setDisplayContacts] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  // Filters
  const [searchName, setSearchName] = useState("");
  const [emailFilter, setEmailFilter] = useState("all");
  const [phoneFilter, setPhoneFilter] = useState("all");
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    const res = await fetch("http://localhost:5000/api/contacts");
    const data = await res.json();
    setContacts(data);
    setDisplayContacts(data);
  };

  const applyFilters = () => {
    let filtered = [...contacts];

    if (searchName) {
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    if (emailFilter !== "all") {
      filtered = filtered.filter((c) =>
        c.email.toLowerCase().endsWith(emailFilter)
      );
    }

    if (phoneFilter !== "all") {
      filtered = filtered.filter((c) =>
        c.phone.startsWith(phoneFilter)
      );
    }

    setDisplayContacts(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, [searchName, emailFilter, phoneFilter, contacts]);

  const saveContact = async () => {
    if (!name || !phone || !email) {
      alert("Fill all fields");
      return;
    }

    const contact = { name, phone, email };

    if (editId) {
      await fetch(`http://localhost:5000/api/contacts/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      setEditId(null);
    } else {
      await fetch("http://localhost:5000/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
    }

    clearForm();
    fetchContacts();
  };

  const editContact = (c) => {
    setEditId(c._id);
    setName(c.name);
    setPhone(c.phone);
    setEmail(c.email);
  };

  const deleteContact = async (id) => {
    await fetch(`http://localhost:5000/api/contacts/${id}`, {
      method: "DELETE",
    });
    fetchContacts();
  };

  const clearForm = () => {
    setName("");
    setPhone("");
    setEmail("");
    setEditId(null);
  };

  const clearFilters = () => {
    setSearchName("");
    setEmailFilter("all");
    setPhoneFilter("all");
    setDisplayContacts(contacts);
  };

  const sortContacts = () => {
    const sorted = [...displayContacts].sort((a, b) =>
      sortAsc
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
    );
    setDisplayContacts(sorted);
    setSortAsc(!sortAsc);
  };

  return (
    <div style={styles.page}>
      {/* SIDE FILTER PANEL */}
      <div style={styles.sidebar}>
        <h3>🔎 Filters</h3>

        <input
          style={styles.input}
          placeholder="Search by name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />

        <select
          style={styles.input}
          value={emailFilter}
          onChange={(e) => setEmailFilter(e.target.value)}
        >
          <option value="all">All Emails</option>
          <option value="@gmail.com">Gmail</option>
          <option value="@yahoo.com">Yahoo</option>
          <option value="@outlook.com">Outlook</option>
        </select>

        <select
          style={styles.input}
          value={phoneFilter}
          onChange={(e) => setPhoneFilter(e.target.value)}
        >
          <option value="all">All Numbers</option>
          <option value="9">Starts with 9</option>
          <option value="8">Starts with 8</option>
          <option value="7">Starts with 7</option>
        </select>

        <button style={styles.clearBtn} onClick={clearFilters}>
          Clear Filters
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.main}>
        <h1>📒 Contact Book</h1>

        <p>Total Contacts: {displayContacts.length}</p>

        {/* FORM */}
        <div style={styles.form}>
          <h3>{editId ? "Edit Contact" : "Add Contact"}</h3>

          <input
            style={styles.input}
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button style={styles.addBtn} onClick={saveContact}>
            {editId ? "Update" : "Add"}
          </button>
        </div>

        <button style={styles.sortBtn} onClick={sortContacts}>
          Sort {sortAsc ? "A–Z" : "Z–A"}
        </button>

        {/* CONTACT LIST */}
        <div style={styles.grid}>
          {displayContacts.map((c) => (
            <div key={c._id} style={styles.card}>
              <h3>{c.name}</h3>
              <p>📞 {c.phone}</p>
              <p>📧 {c.email}</p>

              <button style={styles.editBtn} onClick={() => editContact(c)}>
                Edit
              </button>
              <button
                style={styles.deleteBtn}
                onClick={() => deleteContact(c._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 🎨 STYLES */
const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "linear-gradient(to right, #c6ffdd, #fbd786)",
    fontFamily: "Segoe UI",
  },
  sidebar: {
    width: "220px",
    background: "#ffffff",
    padding: "15px",
    boxShadow: "2px 0 8px rgba(0,0,0,0.1)",
  },
  main: {
    flex: 1,
    padding: "20px",
  },
  form: {
    background: "white",
    padding: "15px",
    maxWidth: "500px",
    borderRadius: "8px",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    boxSizing: "border-box",
  },
  addBtn: {
    background: "#4caf50",
    color: "white",
    padding: "10px",
    border: "none",
    cursor: "pointer",
  },
  sortBtn: {
    background: "#673ab7",
    color: "white",
    padding: "10px",
    border: "none",
    marginBottom: "20px",
    cursor: "pointer",
  },
  clearBtn: {
    background: "#9e9e9e",
    color: "white",
    padding: "8px",
    border: "none",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "8px",
  },
  editBtn: {
    background: "#ff9800",
    color: "white",
    border: "none",
    padding: "6px",
    marginRight: "8px",
    cursor: "pointer",
  },
  deleteBtn: {
    background: "#f44336",
    color: "white",
    border: "none",
    padding: "6px",
    cursor: "pointer",
  },
};

export default App;


