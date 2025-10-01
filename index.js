
import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    const res = await fetch(`/api/search?query=${query}`);
    const data = await res.json();
    setResults(data.files || []);
    setLoading(false);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Adobe Stock Search</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Adobe Stock (e.g. foot)"
          style={{ padding: "10px", width: "300px" }}
        />
        <button type="submit" style={{ padding: "10px 20px", marginLeft: "10px" }}>
          Search
        </button>
      </form>

      {loading && <p>Loading...</p>}

      {results.length > 0 && (
        <table border="1" cellPadding="10" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Keywords</th>
              <th>Downloads</th>
            </tr>
          </thead>
          <tbody>
            {results.map((file, idx) => (
              <tr key={idx}>
                <td>{file.title}</td>
                <td>{file.keywords?.join(", ")}</td>
                <td>{file.nb_downloads}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
