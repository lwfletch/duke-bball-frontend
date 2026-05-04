import { useEffect, useState } from "react";
import PlayerCard from "./PlayerCard";
import { fetchPlayers } from "./api";
import "./App.css";

export default function App() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPlayers()
      .then(setPlayers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-inner">
          <h1>Duke Blue Devils</h1>
          <p className="app-subtitle">Basketball</p>
        </div>
      </header>

      <main className="app-main">
        {!loading && players.length > 0 && (
          <p className="app-hint">Click a card to flip it</p>
        )}
        {loading && <p className="app-status">Loading players...</p>}
        {error && <p className="app-status app-error">Error: {error}</p>}
        {!loading && !error && players.length === 0 && (
          <p className="app-status">No players found.</p>
        )}
        <div className="cards-grid">
          {players.map((player) => (
            <PlayerCard key={`${player.player_id}-${player.season}`} player={player} />
          ))}
        </div>
      </main>
    </div>
  );
}
