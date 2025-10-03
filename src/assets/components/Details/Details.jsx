import React from "react";
import "./Details.css";

function Details({ selectedEpisode }) {
  return (
    <div>
      <section className="id">Episode {selectedEpisode?.id}</section>
      <section className="title">{selectedEpisode?.title}</section>
      <section className="description">{selectedEpisode?.description}</section>
      <button className="button">Watch Now</button>
    </div>
  );
}

export default Details;
