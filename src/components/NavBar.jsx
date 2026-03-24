import React from "react";

function NavBar({ page, setPage }) {
  return (
    <div>
        <button onClick={() => setPage("home")} style={{ color: page === "home" ? "red" : "black" }}>
        Home
        </button>
        <button onClick={() => setPage("about")} style={{ color: page === "about" ? "red" : "black" }}>
        About
        </button>
        <button onClick={() => setPage("contact")} style={{ color: page === "contact" ? "red" : "black" }}>
        Contact
        </button>

    </div>
  );
}

export default NavBar;