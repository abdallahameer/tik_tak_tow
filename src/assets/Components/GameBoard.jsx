

export default function GameBoard({ SymbolSelector, board }) {
  
  // const [gameBoard, setGameBoard] = useState(initialGameBoard);
  // function HandleSymbolSquare(rowIndex, colIndex) {
  //   setGameBoard((privGameBord) => {
  //     const updatedBoard = [...privGameBord.map((innerArray) => [...innerArray])];
  //     updatedBoard[rowIndex][colIndex] = activePlayerSymbol
  //     return updatedBoard
  //   });

  //   SymbolSelector()
  // }
  return (
    <ol id="game-board">
      {board.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, colIndex) => (
              <li key={colIndex}>
                <button onClick={() => SymbolSelector(rowIndex, colIndex)} disabled={playerSymbol !== null}>
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
