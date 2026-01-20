import React from "react";   
function Sidebar({
  searchName,
  setSearchName,
  emailFilter,
  setEmailFilter,
  phoneFilter,
  setPhoneFilter,
  clearFilters,
  styles,
}) {
  return (
    <div style={styles.sidebar}>
      <h3>Filters</h3>

      <input
        style={styles.input}
        placeholder="Search by name"
        value={searchName}
        onChange={e => setSearchName(e.target.value)}
      />

      <select
        style={styles.input}
        value={emailFilter}
        onChange={e => setEmailFilter(e.target.value)}
      >
        <option value="all">All Emails</option>
        <option value="@gmail.com">Gmail</option>
        <option value="@yahoo.com">Yahoo</option>
        <option value="@outlook.com">Outlook</option>
      </select>

      <select
        style={styles.input}
        value={phoneFilter}
        onChange={e => setPhoneFilter(e.target.value)}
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
  );
}

export default Sidebar;
