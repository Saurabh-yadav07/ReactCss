import React from "react";
const FormSection = () => {
  return (
    <section className="d-flex justify-content-center align-items-center my-5">
      <form className="p-4 border rounded shadow-sm" style={{ width: "320px" }}>
        <input
          type="text"
          placeholder="Your name"
          className="form-control mb-3"
        ></input>

        <input
          type="email"
          placeholder="E-mail"
          className="form-control mb-3"
        ></input>

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
        ></input>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </section>
  );
};
export default FormSection;
