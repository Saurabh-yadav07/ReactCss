import React from "react";

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg container my-4 p-3 rounded-4"
      style={{
        backdropFilter: "blur(10px)",
        background: "rgba(255, 255, 255, 0.25)",
        border: "1px solid rgba(255, 255, 255, 0.4)",
      }}
    >
      <h1 className="navbar-brand fw-bold text-white">Brand Name</h1>

      <ul className="d-flex gap-4 list-unstyled ms-auto me-4 text-white fs-5">
        <li>Opportunities</li>
        <li>Experience</li>
      </ul>

      <div className="d-flex gap-2">
        <button className="btn btn-outline-light px-4">Login</button>
        <button className="btn btn-light px-4">SignUp</button>
      </div>
    </nav>
  );
};

export default Navbar;
