import { useState } from "react";
import Board from "./components/Board";
import { initialBoard } from "./data/initialBoard";
import "./App.css";
import { getLegalMoves,isKingInCheck } from "./engine/moveGenerator";
import {
  isCheckmate,
  isStalemate
} from "./engine/gameState";

function isWhitePiece(piece){
  return piece === piece.toUpperCase();
}

function App() {
  const [legalMoves,setLegalMoves] = 
    useState([]);

  const [board,setBoard] =
    useState(initialBoard);

  const [selected,setSelected] =
    useState(null);

  const [turn,setTurn] =
    useState("white");

  const [gameStatus, setGameStatus] =
  useState("playing");

  const handleSquareClick =
    (row,col)=>{
      if(gameStatus !== "playing"){
        return;
      }

      if (!selected) {

        const piece = board[row][col];

        if (!piece) return;

        const whiteTurn = turn === "white";

        if (whiteTurn && !isWhitePiece(piece)) {
          return;
        }

        if (!whiteTurn && isWhitePiece(piece)) {
          return;
        }

        setSelected({ row, col });

        setLegalMoves(
          getLegalMoves(board, row, col)
        );

        return;
      }

      const allowed =
        legalMoves.some(
          move =>
          move.row===row &&
          move.col===col
        );

      if (!allowed) {

        setSelected(null);
        setLegalMoves([]);

        return;
      }
      const testBoard =
        board.map(
          row => [...row]
        );
      testBoard[row][col] =
        testBoard[
          selected.row
        ][selected.col];

      testBoard[
        selected.row
      ][selected.col] = null;

      if(
        isKingInCheck(
          testBoard,
          turn
        )
      ){

        setSelected(null);

        return;
      }

      const newBoard =
        board.map(r=>[...r]);

      newBoard[row][col] =
        newBoard[
          selected.row
        ][selected.col];

      newBoard[
        selected.row
      ][selected.col] = null;

      setBoard(newBoard);

      setSelected(null);

      setLegalMoves([]);

      const nextColor =
        turn === "white"
          ? "black"
          : "white";

      if(
        isCheckmate(
          newBoard,
          nextColor
        )
      ){
        setGameStatus(
          `${turn} wins by checkmate`
        );
      }
      else if(
        isStalemate(
          newBoard,
          nextColor
        )
      ){
        setGameStatus(
          "Draw by stalemate"
        );
      }

      setTurn(nextColor);
    };

  return (
    <div className="app">

      <h1>Chess AI</h1>

      <h2>
        Turn: {turn}
      </h2>
      {
        gameStatus !== "playing" && (

          <div
            style={{
              padding:"16px",
              marginBottom:"20px",
              border:"1px solid white",
              borderRadius:"8px"
            }}
          >
            {gameStatus}
          </div>

        )
      }
      <Board
        board={board}
        selected={selected}
        onSquareClick={
          handleSquareClick
        }
      />

    </div>
  );
}

export default App;