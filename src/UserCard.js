import React from "react";
export default function UserCard({ user, onOpen }) {
  return (
    <article className="card" tabIndex={0} onClick={() => onOpen(user)} onKeyDown={(e) => e.key === "Enter" && onOpen(user)}>
      <div className="cardHeader">
        <div className="avatar" aria-hidden="true">
          {user.name?.charAt(0)}
        </div>
        <div>
          <h2 className="name">{user.name}</h2>
          <p className="muted">@{user.username}</p>
        </div>
      </div>
      <div className="divider" />
      <div className="rows">
        <p><span className="label">Email</span> <span className="value">{user.email}</span></p>
        <p><span className="label">Phone</span> <span className="value">{user.phone}</span></p>
        <p><span className="label">Company</span> <span className="value">{user.company?.name}</span></p>
        <p><span className="label">City</span> <span className="value">{user.address?.city}</span></p>
      </div>
      <button className="ghostBtn" type="button" onClick={(e) => { e.stopPropagation(); onOpen(user); }}>
        View details →
      </button>
    </article>
  );
}