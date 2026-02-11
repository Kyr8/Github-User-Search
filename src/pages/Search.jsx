import { useState } from "react";

export default function Search() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!username.trim()) return;

    setError("");
    setUser(null);

    try {
      const res = await fetch(`https://api.github.com/users/${username}`);

      if (res.status === 200) {
        const data = await res.json();
        setUser(data);

        saveToHistory(username, true, data);
      } else {
        setError("User not found");
        saveToHistory(username, false, null);
      }
    } catch {
      setError("Something went wrong");
    }
  }

  function saveToHistory(term, success, userData) {
    const oldHistory = JSON.parse(localStorage.getItem("history")) || [];

    const newEntry = {
      id: Date.now(),
      term,
      success,
      user: userData,
    };

    oldHistory.unshift(newEntry);

    localStorage.setItem("history", JSON.stringify(oldHistory));
  }

  return (
    <div className="container">
      <h2 className="title">Search GitHub User</h2>
      <div className="search-box">
        <input
          className="input"
          placeholder="Enter username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button className="btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {user && (
        <div className="card">
          <img className="avatar" src={user.avatar_url} alt="avatar" />

          <div>
            <p className="label">GitHub User Name</p>
            <h3>{user.login}</h3>
          </div>
        </div>
      )}
    </div>
  );
}
