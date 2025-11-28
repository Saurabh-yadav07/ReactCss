import React from "react";
import Navbar from "./components/Navbar";
import FormSection from "./components/FormSection";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      <div className="container d-flex flex-column justify-content-center">
        <Navbar />
        <FormSection />
        <Footer />
      </div>
    </>
  );
}

export default App;
