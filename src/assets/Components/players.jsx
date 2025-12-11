import { useState } from "react";

export default function Players({ name, symbol, isActive, onchangeName }) {
  const [playerName, setPlayerName] = useState(name);
  const [editing, setEditing] = useState(false);

  function HandelEditingClick() {
    setEditing((isEditing) => !isEditing);

    if (editing) {
      onchangeName(symbol, playerName);
    }
  }
  function SaverPlayerName(event) {
    setPlayerName(event.target.value);
  }

  return (
    <>
      <li className={isActive ? "active" : undefined}>
        <span className="player">
          {!editing ? (
            <span className="player-name">{playerName}</span>
          ) : (
            <input
              type="text"
              required
              value={playerName}
              onChange={SaverPlayerName}
            ></input>
          )}
          <span className="player-symbol">{symbol}</span>
        </span>
      </li>
      <button onClick={HandelEditingClick}>{!editing ? "Edit" : "Save"}</button>
    </>
  );
}
