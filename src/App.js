import React from "react";
import BookingForm from "./components/BookingForm";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Little Lemon</h1>
        <p>Reserve your table</p>
      </header>
      <main>
        <BookingForm />
      </main>
      <footer>
        <small>© Little Lemon</small>
      </footer>
    </div>
  );
}

export default App;
