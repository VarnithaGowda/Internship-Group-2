const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    background: "#121212",
    color: "#e0e0e0",
    fontFamily: "Segoe UI",
  },

  sidebar: {
    width: "220px",
    background: "#1e1e1e",
    padding: "15px",
    borderRight: "1px solid #2c2c2c",
  },

  main: {
    flex: 1,
    padding: "25px",
  },

  form: {
    background: "#1e1e1e",
    padding: "20px",
    maxWidth: "500px",
    borderRadius: "12px",
    marginBottom: "20px",
  },

  input: {
    width: "90%",
    padding: "10px",
    marginBottom: "12px",
    background: "#2c2c2c",
    color: "#ffffff",
    border: "1px solid #3a3a3a",
    borderRadius: "6px",
    outline: "none",
  },

  addBtn: {
    background: "#1565c0",
    color: "white",
    padding: "10px 18px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  sortBtn: {
    background: "#263238",
    color: "#e0e0e0",
    padding: "10px 18px",
    border: "1px solid #37474f",
    borderRadius: "6px",
    marginBottom: "20px",
    cursor: "pointer",
  },

  clearBtn: {
    background: "#424242",
    color: "#ffffff",
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

grid: {
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)", 
  gap: "20px",
},

card: {
  background: "#1e1e1e",
  padding: "16px",
  borderRadius: "14px",
  border: "1px solid #2c2c2c",
  width: "auto",         
  maxWidth: "100%",      
},


 editBtn: {
  background: "#2e7d32",   
  color: "white",
  border: "none",
  padding: "6px 12px",
  marginRight: "8px",
  borderRadius: "6px",
  cursor: "pointer",
},

deleteBtn: {
  background: "#37474f",   // dark blue-grey (professional)
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
},


};

export default styles;
