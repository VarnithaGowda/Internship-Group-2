import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import styles from "./styles/styles";

function App() {
  const [contacts, setContacts] = useState([]);
  const [displayContacts, setDisplayContacts] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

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

  useEffect(() => {
    let filtered = [...contacts];

    if (searchName) {
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    if (emailFilter !== "all") {
      filtered = filtered.filter(c =>
        c.email.toLowerCase().endsWith(emailFilter)
      );
    }

    if (phoneFilter !== "all") {
      filtered = filtered.filter(c =>
        c.phone.startsWith(phoneFilter)
      );
    }

    setDisplayContacts(filtered);
  }, [searchName, emailFilter, phoneFilter, contacts]);

  const saveContact = async () => {
    if (!name || !phone || !email) {
      alert("Fill all fields");
      return;
    }

    for (let c of contacts) {
  if (c._id === editId) continue;

  const sameName = c.name.toLowerCase() === name.toLowerCase();
  const samePhone = c.phone === phone;
  const sameEmail = c.email.toLowerCase() === email.toLowerCase();

  // Exact duplicate → still block
  if (sameName && samePhone && sameEmail) {
    alert("Contact already exists");
    return;
  }

  // Phone duplicate
  if (samePhone && !sameEmail) {
    const confirmProceed = window.confirm(
      "This phone number already exists with a different email. Do you want to continue?"
    );
    if (!confirmProceed) return;
    break;
  }

  // Email duplicate
  if (sameEmail && !samePhone) {
    const confirmProceed = window.confirm(
      "This email already exists with a different phone number. Do you want to continue?"
    );
    if (!confirmProceed) return;
    break;
  }

  // Phone + Email same, name different
  if (samePhone && sameEmail && !sameName) {
    const confirmProceed = window.confirm(
      "Phone and Email already exist with a different name. Do you want to continue?"
    );
    if (!confirmProceed) return;
    break;
  }

  // Name duplicate only
  if (sameName && (!samePhone || !sameEmail)) {
    const confirmProceed = window.confirm(
      "This name already exists with different contact details. Do you want to continue?"
    );
    if (!confirmProceed) return;
    break;
  }
}


    const contact = { name, phone, email };

    if (editId) {
      await fetch(`http://localhost:5000/api/contacts/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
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

  const editContact = c => {
    setEditId(c._id);
    setName(c.name);
    setPhone(c.phone);
    setEmail(c.email);
  };

  const deleteContact = async id => {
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
      <Sidebar
        searchName={searchName}
        setSearchName={setSearchName}
        emailFilter={emailFilter}
        setEmailFilter={setEmailFilter}
        phoneFilter={phoneFilter}
        setPhoneFilter={setPhoneFilter}
        clearFilters={clearFilters}
        styles={styles}
      />

      <div style={styles.main}>
        <h1>Contact Book</h1>
        <p>Total Contacts: {displayContacts.length}</p>

        <ContactForm
          name={name}
          phone={phone}
          email={email}
          setName={setName}
          setPhone={setPhone}
          setEmail={setEmail}
          editId={editId}
          saveContact={saveContact}
          styles={styles}
        />

        <button style={styles.sortBtn} onClick={sortContacts}>
          Sort {sortAsc ? "A–Z" : "Z–A"}
        </button>

        <ContactList
          contacts={displayContacts}
          editContact={editContact}
          deleteContact={deleteContact}
          styles={styles}
        />
      </div>
    </div>
  );
}

export default App;
