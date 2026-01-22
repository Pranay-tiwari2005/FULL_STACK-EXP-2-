import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
  return (
    <div className="container mt-4">
      <h2 className="text-center">Bootstrap UI Components</h2>
      <div className="card p-3 mt-3">
        <input className="form-control" placeholder="Enter your name" />
        <input className="form-control" placeholder="Enter your age" />
        <button className="btn btn-warning">Submit</button>
      </div>
    </div>
  );
}

export default App;