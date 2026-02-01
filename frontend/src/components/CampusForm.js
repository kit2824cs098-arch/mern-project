import React, { useState } from "react";
function CampusForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/campus", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });
      if (!res.ok) {
        throw new Error("Failed");
      }
      alert("Campus activity added successfully");
      setTitle("");
      setDescription("");
    } catch (error) {
      alert("Failed to add campus activity");
    }
  };
  return (
    <div className="box">
      <h2>Add Campus Activity</h2>
      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
}
export default CampusForm;