import React from "react";
import "./Episodes.css";

function Episodes({ selectedEpisode, episodeData, setSelectedEpisode }) {
  return (
    <section className="episodes">
      <h2>The Episodes</h2>
      <ul>
        {episodeData.map((episode) => (
          <li
            key={episode.id}
            onClick={() => {
              setSelectedEpisode(episode);
              console.log(selectedEpisode);
            }}
          >
            {episode.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Episodes;
