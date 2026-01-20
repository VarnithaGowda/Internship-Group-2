function ContactCard({ contact, editContact, deleteContact, styles }) {
  return (
    <div style={styles.card}>
      <h3>{contact.name}</h3>
      <p>{contact.phone}</p>
      <p>{contact.email}</p>

      <button style={styles.editBtn} onClick={() => editContact(contact)}>
        Edit
      </button>

      <button style={styles.deleteBtn} onClick={() => deleteContact(contact._id)}>
        Delete
      </button>
    </div>
  );
}

export default ContactCard;
