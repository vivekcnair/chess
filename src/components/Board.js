import Square from "./Square";

const pieces = {
  K: "♔",
  Q: "♕",
  R: "♖",
  B: "♗",
  N: "♘",
  P: "♙",

  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟"
};

function Board({
  board,
  onSquareClick,
  selected
}) {

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(8,70px)"
      }}
    >
      {board.map((row,rowIndex)=>

        row.map((piece,colIndex)=>{

          const dark =
            (rowIndex + colIndex) % 2 === 1;

          const isSelected =
            selected &&
            selected.row === rowIndex &&
            selected.col === colIndex;

          return (
            <Square
              key={`${rowIndex}-${colIndex}`}
              piece={
                piece
                  ? pieces[piece]
                  : ""
              }
              isDark={dark}
              selected={isSelected}
              onClick={() =>
                onSquareClick(
                  rowIndex,
                  colIndex
                )
              }
            />
          );
        })
      )}
    </div>
  );
}

export default Board;