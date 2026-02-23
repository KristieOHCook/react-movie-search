import { useState } from "react";

export default function Form({ moviesearch }) {
  // We keep track of what the user is typing here
  const [formData, setFormData] = useState({ searchterm: "" });

  const handleChange = (event) => {
    // This updates the state every time a key is pressed
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevents the page from refreshing
    moviesearch(formData.searchterm); // Sends the search term back to App.jsx
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="searchterm"
          onChange={handleChange}
          value={formData.searchterm}
          placeholder="Search for a movie..."
        />
        <input type="submit" value="Search" />
      </form>
    </div>
  );
}