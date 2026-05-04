import { useState } from "react";
import "./PlayerCard.css";

const STAT_LABELS = {
  games_played: "GP",
  points_per_game: "PPG",
  rebounds_per_game: "RPG",
  assists_per_game: "APG",
  steals_per_game: "SPG",
  blocks_per_game: "BPG",
  field_goal_pct: "FG%",
  three_point_pct: "3P%",
  free_throw_pct: "FT%",
};

function formatStat(key, value) {
  const num = parseFloat(value);
  if (["field_goal_pct", "three_point_pct", "free_throw_pct"].includes(key)) {
    return `${(num * 100).toFixed(1)}%`;
  }
  if (key === "games_played") return num;
  return num.toFixed(1);
}

const PLACEHOLDER = (name) =>
  `https://placehold.co/160x180/003087/FFFFFF?text=${encodeURIComponent(
    name.split(" ").map((w) => w[0]).join("")
  )}`;

export default function PlayerCard({ player }) {
  const [flipped, setFlipped] = useState(false);
  const stats = player.stats || {};
  const imgSrc = player.image_url || PLACEHOLDER(player.name);

  return (
    <div
      className={`card-scene ${flipped ? "is-flipped" : ""}`}
      onClick={() => setFlipped((f) => !f)}
      title="Click to flip"
    >
      <div className="card">
        {/* FRONT */}
        <div className="card-face card-front">
          <div className="card-image-wrap">
            <img
              src={imgSrc}
              alt={player.name}
              className="card-image"
              onError={(e) => { e.currentTarget.src = PLACEHOLDER(player.name); }}
            />
          </div>

          <div className="card-name">{player.name}</div>

          <div className="card-columns">
            <div className="card-col">
              <span className="card-col-value">#{player.jersey_number}</span>
              <span className="card-col-label">Number</span>
            </div>
            <div className="card-col-divider" />
            <div className="card-col">
              <span className="card-col-value">{player.position}</span>
              <span className="card-col-label">Position</span>
            </div>
          </div>

          <div className="card-columns card-columns-bottom">
            <div className="card-col">
              <span className="card-col-value">{player.height}</span>
              <span className="card-col-label">Height</span>
            </div>
            <div className="card-col-divider" />
            <div className="card-col">
              <span className="card-col-value">{player.hometown}</span>
              <span className="card-col-label">Hometown</span>
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className="card-face card-back">
          <div className="card-back-header">
            <span className="card-name">{player.name}</span>
            <span className="card-jersey">#{player.jersey_number}</span>
          </div>
          <div className="card-back-season">{player.season}</div>
          <div className="stats-grid">
            {Object.entries(STAT_LABELS).map(([key, label]) => (
              <div className="stat-item" key={key}>
                <span className="stat-value">{formatStat(key, stats[key] ?? 0)}</span>
                <span className="stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
