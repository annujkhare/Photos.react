// Component that uses the custom hook useFetch
import React from "react";
import useFetch from "../hooks/useFetch";
import "./DataDisplay.css";

const DataDisplay = () => {
  const { data, loading, error } = useFetch("https://jsonplaceholder.typicode.com/photos");

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <div className="photo-container">
      <h1>Photos</h1>
      <div className="photo-grid">
        {data.slice(0, 9).map((photo) => (
          <div className="photo-card" key={photo.id}>
            <img src={photo.thumbnailUrl} alt={photo.title} />
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DataDisplay;
