import { useEffect, useState } from "react";

function ListPage({ resource }) {
  const BASE_URL = "https://swapi.py4e.com/api"; // ✅ CORS-friendly API
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(`${BASE_URL}/${resource}/?page=${page}`);
        const data = await res.json();
        setItems(data.results || []);
        setCount(data.count || 0);
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [resource, page]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>{resource.charAt(0).toUpperCase() + resource.slice(1)}</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {/* SWAPI objects don’t always have "name", sometimes "title" (films) */}
            {item.name || item.title}
          </li>
        ))}
      </ul>

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {page} / {Math.ceil(count / 10)}
        </span>
        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={items.length === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default ListPage;
