import { useState } from "react";

export default function DeleteCarForm({ onDelete }) {
  const [id, setId] = useState("");

  async function handleSubmit() {
    const numId = Number(id);
    if (!numId) throw new Error("id is required");

    await onDelete(numId);
    setId("");
  }

  return (
    <div style={{ marginTop: 25 }}>
      <h2>Delete Car</h2>

      <input type="number" placeholder="id" value={id} onChange={(e) => setId(e.target.value)} />

      <br />
      <button onClick={handleSubmit}>Delete Car</button>
    </div>
  );
}
