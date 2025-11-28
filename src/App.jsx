import React from "react";
import Navbar from "./components/Navbar";
import FormSection from "./components/FormSection";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="bg-white min-vh-100 d-flex flex-column">
      <Navbar />
      <FormSection />
      <Footer />
    </div>
  );
}

export default App;
