import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import UserCard from "./UserCard";
import "./styles.css";
export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("az"); 
  const [selectedUser, setSelectedUser] = useState(null);
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setListOfUser(res.data);
    } catch (e) {
      setError("Could not load users. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = listOfUser.filter((u) => {
      const haystack = [
        u.name,
        u.username,
        u.email,
        u.company?.name,
        u.address?.city,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    return sort === "az" ? sorted : sorted.reverse();
  }, [listOfUser, query, sort]);
  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h1 className="title">Users Dashboard</h1>
<p className="subtitle">
  Real-world React patterns: API integration, search, sorting, and reusable components
</p>

        </div>
        <div className="controls">
          <div className="inputWrap">
            <span className="inputIcon">⌕</span>
            <input
              className="input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, company..."
              aria-label="Search users"
            />
          </div>
          <select className="select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort users">
            <option value="az">Sort: A → Z</option>
            <option value="za">Sort: Z → A</option>
          </select>
          <button className="btn" onClick={fetchUsers} type="button">
            Refresh
          </button>
        </div>
      </header>
      {error && (
        <div className="alert" role="alert">
          <div>
            <strong>Something went wrong.</strong>
            <div className="muted">{error}</div>
          </div>
          <button className="btn" onClick={fetchUsers} type="button">Retry</button>
        </div>
      )}
      <main className="grid">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <div className="card skeleton" key={i}>
                <div className="skRow skBig" />
                <div className="skRow" />
                <div className="skRow" />
                <div className="skRow" />
              </div>
            ))
          : filteredAndSorted.map((user) => (
              <UserCard key={user.id} user={user} onOpen={setSelectedUser} />
            ))}
      </main>
      {!loading && !error && filteredAndSorted.length === 0 && (
        <p className="empty">No users match your search.</p>
      )}
      {selectedUser && (
        <div className="modalOverlay" onClick={() => setSelectedUser(null)} role="presentation">
          <div className="modal" role="dialog" aria-modal="true" aria-label="User details" onClick={(e) => e.stopPropagation()}>
            <div className="modalHeader">
              <div>
                <h2 className="modalTitle">{selectedUser.name}</h2>
                <p className="muted">@{selectedUser.username}</p>
              </div>
              <button className="iconBtn" onClick={() => setSelectedUser(null)} aria-label="Close modal" type="button">
                ✕
              </button>
            </div>
            <div className="modalBody">
              <div className="detailGrid">
                <div className="detailBox">
                  <p className="label">Email</p>
                  <p className="value">{selectedUser.email}</p>
                </div>
                <div className="detailBox">
                  <p className="label">Phone</p>
                  <p className="value">{selectedUser.phone}</p>
                </div>
                <div className="detailBox">
                  <p className="label">Company</p>
                  <p className="value">{selectedUser.company?.name}</p>
                </div>
                <div className="detailBox">
                  <p className="label">Website</p>
                  <a
                    className="link"
                    href={`https://${selectedUser.website}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {selectedUser.website}
                  </a>
                </div>
                <div className="detailBox" style={{ gridColumn: "1 / -1" }}>
                  <p className="label">Address</p>
                  <p className="value">
                    {selectedUser.address?.street}, {selectedUser.address?.suite}, {selectedUser.address?.city}
                  </p>
                </div>
              </div>
            </div>
            <div className="modalFooter">
              <button className="btnSecondary" onClick={() => setSelectedUser(null)} type="button">
                Close
              </button>
              <button
                className="btn"
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(selectedUser.email);
                }}
              >
                Copy email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}