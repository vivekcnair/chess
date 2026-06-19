function isWhite(piece) {
  return piece && piece === piece.toUpperCase();
}

function isBlack(piece) {
  return piece && piece === piece.toLowerCase();
}

function inBounds(row, col) {
  return row >= 0 && row < 8 &&
         col >= 0 && col < 8;
}

function findKing(
  board,
  color
){

  const king =
    color === "white"
      ? "K"
      : "k";

  for(
    let r=0;
    r<8;
    r++
  ){

    for(
      let c=0;
      c<8;
      c++
    ){

      if(
        board[r][c] === king
      ){

        return {
          row:r,
          col:c
        };

      }
    }
  }

  return null;
}


function getPawnMoves(board,row,col,piece){

  const moves=[];

  const direction =
    piece === "P" ? -1 : 1;

  const startRow =
    piece === "P" ? 6 : 1;

  const nextRow =
    row + direction;

  if(
    inBounds(nextRow,col) &&
    !board[nextRow][col]
  ){
    moves.push({
      row:nextRow,
      col
    });
  }

  if(
    row === startRow &&
    !board[nextRow][col] &&
    !board[row + direction*2][col]
  ){
    moves.push({
      row:row + direction*2,
      col
    });
  }

  for(const dc of [-1,1]){

    const captureCol =
      col + dc;

    if(
      !inBounds(
        nextRow,
        captureCol
      )
    ) continue;

    const target =
      board[nextRow][captureCol];

    if(
      target &&
      isWhite(target)!==
      isWhite(piece)
    ){

      moves.push({
        row:nextRow,
        col:captureCol
      });

    }
  }

  return moves;
}

function getKnightMoves(board,row,col,piece){

  const moves=[];

  const offsets=[
    [-2,-1],
    [-2,1],
    [-1,-2],
    [-1,2],
    [1,-2],
    [1,2],
    [2,-1],
    [2,1]
  ];

  offsets.forEach(([dr,dc])=>{

    const r=row+dr;
    const c=col+dc;

    if(!inBounds(r,c))
      return;

    const target =
      board[r][c];

    if(
      !target ||
      isWhite(piece)!==
      isWhite(target)
    ){
      moves.push({row:r,col:c});
    }

  });

  return moves;
}

function getSlidingMoves(
  board,
  row,
  col,
  piece,
  directions
){

  const moves=[];

  directions.forEach(([dr,dc])=>{

    let r=row+dr;
    let c=col+dc;

    while(inBounds(r,c)){

      const target=
        board[r][c];

      if(!target){

        moves.push({
          row:r,
          col:c
        });

      }else{

        if(
          isWhite(target)!==
          isWhite(piece)
        ){
          moves.push({
            row:r,
            col:c
          });
        }

        break;
      }

      r+=dr;
      c+=dc;
    }
  });

  return moves;
}
function getRookMoves(
  board,row,col,piece
){

  return getSlidingMoves(
    board,
    row,
    col,
    piece,
    [
      [-1,0],
      [1,0],
      [0,-1],
      [0,1]
    ]
  );
}
function getBishopMoves(
  board,row,col,piece
){

  return getSlidingMoves(
    board,
    row,
    col,
    piece,
    [
      [-1,-1],
      [-1,1],
      [1,-1],
      [1,1]
    ]
  );
}
function getQueenMoves(
  board,row,col,piece
){

  return [
    ...getRookMoves(
      board,row,col,piece
    ),

    ...getBishopMoves(
      board,row,col,piece
    )
  ];
}
function getKingMoves(
  board,row,col,piece
){

  const moves=[];

  for(
    let dr=-1;
    dr<=1;
    dr++
  ){

    for(
      let dc=-1;
      dc<=1;
      dc++
    ){

      if(dr===0 && dc===0)
        continue;

      const r=row+dr;
      const c=col+dc;

      if(!inBounds(r,c))
        continue;

      const target=
        board[r][c];

      if(
        !target ||
        isWhite(target)!==
        isWhite(piece)
      ){

        moves.push({
          row:r,
          col:c
        });

      }
    }
  }

  return moves;
}

export function getLegalMoves(
  board,
  row,
  col
){

  const piece =
    board[row][col];

  if(!piece)
    return [];

  switch(piece.toLowerCase()){

    case "p":
      return getPawnMoves(
        board,row,col,piece
      );

    case "n":
      return getKnightMoves(
        board,row,col,piece
      );

    case "r":
      return getRookMoves(
        board,row,col,piece
      );

    case "b":
      return getBishopMoves(
        board,row,col,piece
      );

    case "q":
      return getQueenMoves(
        board,row,col,piece
      );

    case "k":
      return getKingMoves(
        board,row,col,piece
      );

    default:
      return [];
  }
}

export function isKingInCheck(board, color) {

  const kingPos = findKing(board, color);

  if (!kingPos) return false;

  const enemyIsWhite = color === "black";

  for (let r = 0; r < 8; r++) {

    for (let c = 0; c < 8; c++) {

      const piece = board[r][c];

      if (!piece) continue;

      if (isWhite(piece) !== enemyIsWhite)
        continue;

      const moves =
        getLegalMoves(board, r, c);

      const attacksKing =
        moves.some(
          move =>
            move.row === kingPos.row &&
            move.col === kingPos.col
        );

      if (attacksKing)
        return true;
    }
  }

  return false;
}