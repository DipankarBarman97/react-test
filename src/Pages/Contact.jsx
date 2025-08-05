import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");

  const handleReset = () => {
    setName("");
    setContact("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Name:", name);
    console.log("Contact:", contact);
    handleReset();
  };

  return (
    <div className="form-wrapper">
      <form onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <label htmlFor="">Name</label>
          <input
            type="text"
            placeholder="Type your Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="input-wrapper">
          <label htmlFor="">Contact no.</label>
          <input
            type="number"
            placeholder="Type your Contact No."
            value={contact}
            onChange={(e) => setContact(e.target.value)}
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default Contact;
