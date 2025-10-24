import React from "react";
import useFetch from "./useFetch";
import "./App.css";

function App() {
  const { data: photos, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/photos?_limit=12"
  );

  if (loading) return <h2 className="loading">Loading...</h2>;
  if (error) return <h2 className="error">Error: {error}</h2>;

  return (
    <div className="App">
      <h1>Photos</h1>
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <div className="photo-card" key={photo.id}>
            <div
              className="color-box"
              style={{ backgroundColor: getColor(index) }}
            >
              <span>600 x 600</span>
            </div>
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function getColor(index) {
  const colors = [
    "#90EE90",
    "#800080",
    "#00FF7F",
    "#C71585",
    "#FF69B4",
    "#4169E1",
    "#7FFFD4",
    "#AFEEEE",
    "#6A0DAD",
    "#20B2AA",
    "#ADFF2F",
    "#DA70D6",
  ];
  return colors[index % colors.length];
}

export default App;
