import { useEffect, useState } from "react";
import CarsTable from "./components/CarsTable";
import Pagination from "./components/Pagination";
import ErrorBanner from "./components/ErrorBanner";
import CreateCarForm from "./components/CreateCarForm";
import UpdateCarForm from "./components/UpdateCarForm";
import DeleteCarForm from "./components/DeleteCarForm";

const LIMIT = 10;

function App() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  async function refreshCars(
    { limit = LIMIT, offset = (page - 1) * LIMIT } = {}) {
    const res = await fetch(`/api/cars?limit=${limit}&offset=${offset}`);

    if (!res.ok) throw new Error("Failed to fetch cars");

    const data = await res.json();
    setCars(data);
  }

  useEffect(() => {
    (async () => {
      setError("");
      setLoading(true);
      try {
        await refreshCars();
      } catch (e) {
        setError(e.message || "Error");
      } finally {
        setLoading(false);
      }
    })();
  }, [page]);

  async function createCar(payload) {
    setError("");
    const res = await fetch("/api/cars", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Failed to create car");
    }

    await refreshCars();
  }

  async function updateCar(id, patch) {
    setError("");
    const res = await fetch(`/api/cars/${id}`, {
      method: "put",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Failed to update car");
    }

    await refreshCars();
  }

  async function deleteCar(id) {
    setError("");
    const res = await fetch(`/api/cars/${id}`,
       { method: "DELETE" });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Failed to delete car");
    }

    await refreshCars();
  }

  if (loading) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Cars</h1>

      
      <CarsTable cars={cars} />
      <br />

      <Pagination
        page={page}
        limit={LIMIT}
        currentCount={cars.length}
        onNext={() => setPage((p) => p + 1)}
        onPrev={() => setPage((p) => Math.max(p - 1, 1))}
      />


      <CreateCarForm
        onCreate={async (payload) => {
          try {
            await createCar(payload);
          } catch (e) {
            setError(e.message || "Error");
          }
        }}
      />

      <UpdateCarForm
        onUpdate={async (id, patch) => {
          try {
            await updateCar(id, patch);
          } catch (e) {
            setError(e.message || "Error");
          }
        }}
      />

      <DeleteCarForm
        onDelete={async (id) => {
          try {
            await deleteCar(id);
          } catch (e) {
            setError(e.message || "Error");
          }
        }}
      />

      <ErrorBanner error={error} />
    </div>
  );
}

export default App;
