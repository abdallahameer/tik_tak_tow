import { useState } from "react";
import Players from "./assets/Components/players";
import GameBoard from "./assets/Components/GameBoard";
import Log from "./assets/Components/Log";
import GameOver from "./assets/Components/GameOver";
import { WINNING_COMBINATIONS } from "./assets/Components/winning-combinations";

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function Gameturns(gameturn) {
  let currentPlayer = "X";
  if (gameturn.length > 0 && gameturn[0].player === "X") {
    currentPlayer = "O";
  }
  return currentPlayer;
}

function App() {
  const [player, setPlayer] = useState({
    X: "player 1",
    O: "player 2",
  });
  const [gameTurnsBoard, setGameTurnsBoard] = useState([]);

  let gameBoard = [...initialGameBoard.map((array) => [...array])];

  for (const turn of gameTurnsBoard) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }
  let winner;
  for (const combination of WINNING_COMBINATIONS) {
    const FirstSquare = gameBoard[combination[0].row][combination[0].column];
    const SecondSquare = gameBoard[combination[1].row][combination[1].column];
    const Thirdquare = gameBoard[combination[2].row][combination[2].column];

    if (
      FirstSquare &&
      FirstSquare === SecondSquare &&
      FirstSquare === Thirdquare
    ) {
      winner = player[FirstSquare];
    }
  }

  const hasDraw = gameTurnsBoard.length === 9 && !winner;

  const activePlayer = Gameturns(gameTurnsBoard);

  function SetSelcterHandler(rowIndex, colIndex) {
    setGameTurnsBoard((preTurn) => {
      const currentPlayer = Gameturns(preTurn);
      const updatedTurn = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...preTurn,
      ];
      return updatedTurn;
    });
  }

  function Restart() {
    setGameTurnsBoard([]);
  }

  function HandlerPlayerName(symbol, newName) {
    setPlayer((preplayerName) => {
      return {
        ...preplayerName, 
        [symbol]: newName 
      };
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Players onChangeName={HandlerPlayerName} name="Player 1" symbol="X" isActive={activePlayer === "X"} />
          <Players onChangeName={HandlerPlayerName} name="Player 2" symbol="O" isActive={activePlayer === "O"} />
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} reStart={Restart} />}
        <GameBoard SymbolSelector={SetSelcterHandler} board={gameBoard} />
      </div>
      <Log turnsList={gameTurnsBoard} />
    </main>
  );
}

export default App;
