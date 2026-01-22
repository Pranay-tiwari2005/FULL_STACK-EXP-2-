import React from "react";
import "./App.css";

function App() {
  const cards = [
    {
      title: "Card One",
      text: "This is the first Bootstrap card.",
      label: "New"
    },
    {
      title: "Card Two",
      text: "This is the second Bootstrap card.",
      label: "Featured"
    },
    {
      title: "Card Three",
      text: "This is the third Bootstrap card.",
      label: "Popular"
    }
  ];

  return (
    <div className="page">

      <h2 className="text-center mb-5">
        Experiment 2 – Card Based Layout
      </h2>

      <div className="container">
        <div className="row justify-content-center">
          {cards.map((card, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 shadow custom-card">
                <div className="card-body text-center">

                  {/* Label */}
                  <span className="badge bg-success mb-2">
                    {card.label}
                  </span>

                  <h5 className="card-title mt-2">
                    {card.title}
                  </h5>

                  <p className="card-text">
                    {card.text}
                  </p>

                  <button className="btn btn-primary">
                    Read More
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default App;