import ContactCard from "./ContactCard";

function ContactList({ contacts, editContact, deleteContact, styles }) {
  return (
    <div style={styles.grid}>
      {contacts.map(c => (
        <ContactCard
          key={c._id}
          contact={c}
          editContact={editContact}
          deleteContact={deleteContact}
          styles={styles}
        />
      ))}
    </div>
  );
}

export default ContactList;
