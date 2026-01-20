import React from "react";   
function ContactForm({
  name,
  phone,
  email,
  setName,
  setPhone,
  setEmail,
  editId,
  saveContact,
  styles,
}) {
  return (
    <div style={styles.form}>
      <h3>{editId ? "Edit Contact" : "Add Contact"}</h3>

      <input
        style={styles.input}
        placeholder="Name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Phone"
        value={phone}
        onChange={e => setPhone(e.target.value)}
      />

      <input
        style={styles.input}
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />

      <button style={styles.addBtn} onClick={saveContact}>
        {editId ? "Update" : "Add"}
      </button>
    </div>
  );
}

export default ContactForm;
