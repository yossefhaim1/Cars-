import { useState } from "react";

export default function CreateCarForm({ onCreate }) {
  const [carName, setCarName] = useState("");
  const [efficiency, setEfficiency] = useState("");
  const [fastCharge, setFastCharge] = useState("");
  const [price, setPrice] = useState("");
  const [range, setRange] = useState("");
  const [topSpeed, setTopSpeed] = useState("");
  const [acceleration, setAcceleration] = useState("");

  async function handleSubmit() {
    const payload = { car_name: carName };

    if (efficiency !== "") payload.efficiency = Number(efficiency);
    if (fastCharge !== "") payload.fast_charge = Number(fastCharge);
    if (price !== "") payload.price = Number(price);
    if (range !== "") payload.range = Number(range);
    if (topSpeed !== "") payload.top_speed = Number(topSpeed);
    if (acceleration !== "") payload.acceleration = Number(acceleration);

    await onCreate(payload);

    // reset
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
      <h2>Add New Car</h2>

      <input
        type="text"
        placeholder="car_name (required)"
        value={carName}
        onChange={(e) => setCarName(e.target.value)}
      />

      <input type="number" placeholder="efficiency" value={efficiency} onChange={(e) => setEfficiency(e.target.value)} />
      <input type="number" placeholder="fast_charge" value={fastCharge} onChange={(e) => setFastCharge(e.target.value)} />
      <input type="number" placeholder="price" value={price} onChange={(e) => setPrice(e.target.value)} />
      <input type="number" placeholder="range" value={range} onChange={(e) => setRange(e.target.value)} />
      <input type="number" placeholder="top_speed" value={topSpeed} onChange={(e) => setTopSpeed(e.target.value)} />
      <input type="number" placeholder="acceleration" value={acceleration} onChange={(e) => setAcceleration(e.target.value)} />

      <br />
      <button onClick={handleSubmit}>Add Car</button>
    </div>
  );
}
