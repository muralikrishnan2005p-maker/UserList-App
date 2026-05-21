import React, { useState } from "react";

function Search({ onSearch }) {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <input
      type="text"
      placeholder="Search user..."
      value={value}
      onChange={handleChange}
    />
  );
}

export default Search;