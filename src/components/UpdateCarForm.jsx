import { useState } from "react";

export default function UpdateCarForm({ onUpdate }) {
  const [id, setId] = useState("");
  const [carName, setCarName] = useState("");
  const [efficiency, setEfficiency] = useState("");
  const [fastCharge, setFastCharge] = useState("");
  const [price, setPrice] = useState("");
  const [range, setRange] = useState("");
  const [topSpeed, setTopSpeed] = useState("");
  const [acceleration, setAcceleration] = useState("");

  async function handleSubmit() {
    const numId = Number(id);
    if (!numId) throw new Error("id is required");

    const patch = {};
    if (carName !== "") patch.car_name = carName;
    if (efficiency !== "") patch.efficiency = Number(efficiency);
    if (fastCharge !== "") patch.fast_charge = Number(fastCharge);
    if (price !== "") patch.price = Number(price);
    if (range !== "") patch.range = Number(range);
    if (topSpeed !== "") patch.top_speed = Number(topSpeed);
    if (acceleration !== "") patch.acceleration = Number(acceleration);

    await onUpdate(numId, patch);

    setId("");
    setCarName("");
    setEfficiency("");
    setFastCharge("");
    setPrice("");
    setRange("");
    setTopSpeed("");
    setAcceleration("");
  }

  return (
    <div style={{ marginTop: 25 }}>
      <h2>Update Car</h2>

      <input type="number" placeholder="id (required)" value={id} onChange={(e) => setId(e.target.value)} />
      <input type="text" placeholder="car_name" value={carName} onChange={(e) => setCarName(e.target.value)} />
      <input type="number" placeholder="efficiency" value={efficiency} onChange={(e) => setEfficiency(e.target.value)} />
      <input type="number" placeholder="fast_charge" value={fastCharge} onChange={(e) => setFastCharge(e.target.value)} />
      <input type="number" placeholder="price" value={price} onChange={(e) => setPrice(e.target.value)} />
      <input type="number" placeholder="range" value={range} onChange={(e) => setRange(e.target.value)} />
      <input type="number" placeholder="top_speed" value={topSpeed} onChange={(e) => setTopSpeed(e.target.value)} />
      <input type="number" placeholder="acceleration" value={acceleration} onChange={(e) => setAcceleration(e.target.value)} />

      <br />
      <button onClick={handleSubmit}>Update Car</button>
    </div>
  );
}
