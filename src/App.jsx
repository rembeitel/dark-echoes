import React from "react";
import "./index.css";
import { episodeList } from "./data.js";
import Episodes from "./assets/components/Episodes/Episodes";
import Details from "./assets/components/Details/Details";

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = React.useState(null);
  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <Episodes
          episodeData={episodeList}
          setSelectedEpisode={setSelectedEpisode}
          selectedEpisode={selectedEpisode}
        />
        <Details selectedEpisode={selectedEpisode} />
      </main>
    </>
  );
}
