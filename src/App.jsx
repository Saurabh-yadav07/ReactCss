import React from "react";
import Navbar from "./components/Navbar";
import FormSection from "./components/FormSection";
import Footer from "./components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div  style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #4e54c8, #8f94fb)",
        paddingBottom: "40px",
      }} >
      <Navbar />
      <FormSection />
      <Footer />
    </div>
  );
}

export default App;
