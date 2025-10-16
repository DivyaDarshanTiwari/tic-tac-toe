import { useState } from "react";

function Square({
  value,
  onSquareClick,
}: {
  value?: string | null;
  onSquareClick?: () => void;
}) {
  return (
    <>
      <div>
        <button className="b-12 h-12 m-0.5" onClick={onSquareClick}>
          {value}
        </button>
      </div>
    </>
  );
}

export default function Board() {
  const [x_or_o, setX_or_o] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));
  const winner = calculateWinner(squares);
  let status;
  if (winner != null) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (x_or_o ? "X" : "O");
  }
  function handleClick(i: number) {
    if (squares[i] || calculateWinner(squares) != null) return;
    const newArray = [...squares];
    if (x_or_o) {
      newArray[i] = "X";
    } else {
      newArray[i] = "O";
    }
    setX_or_o((prev) => !prev);
    setSquares(() => newArray);
    calculateWinner(squares);
  }
  function calculateWinner(squares: (string | null)[]) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] == squares[b] && squares[a] == squares[c]) {
        return squares[a];
      }
    }
    return null;
  }
  return (
    <>
      <div className="mb-4 text-center text-2xl font-bold">{status}</div>
      <div className="flex items-center justify-center ">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="flex items-center justify-center">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="flex items-center justify-center">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}
