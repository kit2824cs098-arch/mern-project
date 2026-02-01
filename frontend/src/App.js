import React from "react";
import CampusForm from "./components/CampusForm";
import CampusList from "./components/CampusList";
import "./App.css";
function App() {
  return (
    <>
      <header className="header">
        <h1>Campus360</h1>
        <p>Explore • Participate • Connect</p>
      </header>
      <div className="container">
        <CampusForm />
        <CampusList />
      </div>
    </>
  );
}
export default App;