export default function CarsTable({ cars }) {
  return (
    <>
      <table border="1" cellPadding="5" cellSpacing="0" style={{ marginTop: 10 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Car Name</th>
            <th>Efficiency</th>
            <th>Fast Charge</th>
            <th>Price</th>
            <th>Range</th>
            <th>Top Speed</th>
            <th>Acceleration</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.car_name}</td>
              <td>{c.efficiency ?? ""}</td>
              <td>{c.fast_charge ?? ""}</td>
              <td>{c.price ?? ""}</td>
              <td>{c.range ?? ""}</td>
              <td>{c.top_speed ?? ""}</td>
              <td>{c.acceleration ?? ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
