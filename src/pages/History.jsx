import { useEffect, useState } from "react";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(stored);
  }, []);

  function clearOne(id) {
    const updated = history.filter((item) => item.id !== id);
    setHistory(updated);
    localStorage.setItem("history", JSON.stringify(updated));
  }

  function clearAll() {
    setHistory([]);
    localStorage.removeItem("history");
  }

  return (
    <div className="container">
      <h2 className="title">Your Search History</h2>

      <div className="history-header">
        <p>Search Term</p>
        <p>Search Result</p>
      </div>

      {history.map((item) => (
        <div key={item.id} className="history-row">
          <p>{item.term}</p>

          {item.success ? (
            <div className="history-user">
              <img
                className="avatar-small"
                src={item.user.avatar_url}
                alt="avatar"
              />
              <span>{item.user.login}</span>
            </div>
          ) : (
            <p className="notfound">Search result not found</p>
          )}

          <button className="delete-btn" onClick={() => clearOne(item.id)}>
            X
          </button>
        </div>
      ))}

      {history.length > 0 && (
        <button className="btn clear-btn" onClick={clearAll}>
          Clear Search History
        </button>
      )}
    </div>
  );
}
