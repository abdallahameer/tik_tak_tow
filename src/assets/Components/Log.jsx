export default function Log({ turnsList }) {
  return (
    <ol id="log">
      {turnsList.map((turns) => (
        <li key={`${turns.row}${turns.col}`}>
          {turns.player} selected {turns.square.row}, {turns.square.col}
        </li>
      ))}
    </ol>
  );
}
