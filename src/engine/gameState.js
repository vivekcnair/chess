import { getLegalMoves } from "./moveGenerator";
import {
  isKingInCheck
} from "./moveGenerator";

function isWhite(piece){
  return piece === piece.toUpperCase();
}

export function getAllLegalMoves(board,color){

  const moves=[];

  for(let r=0;r<8;r++){

    for(let c=0;c<8;c++){

      const piece=board[r][c];

      if(!piece) continue;

      if(
        color==="white" &&
        !isWhite(piece)
      ) continue;

      if(
        color==="black" &&
        isWhite(piece)
      ) continue;

      const pieceMoves=
        getLegalMoves(
          board,
          r,
          c
        );

      pieceMoves.forEach(move=>{

        moves.push({
          from:{
            row:r,
            col:c
          },
          to:move
        });

      });

    }
  }

  return moves;
}

export function isCheckmate(
  board,
  color
){

  if(
    !isKingInCheck(
      board,
      color
    )
  ){
    return false;
  }

  const moves=
    getAllLegalMoves(
      board,
      color
    );

  for(const move of moves){

    const copy=
      board.map(
        row=>[...row]
      );

    copy[
      move.to.row
    ][
      move.to.col
    ]=
    copy[
      move.from.row
    ][
      move.from.col
    ];

    copy[
      move.from.row
    ][
      move.from.col
    ]=null;

    if(
      !isKingInCheck(
        copy,
        color
      )
    ){
      return false;
    }
  }

  return true;
}

export function isStalemate(
  board,
  color
){

  if(
    isKingInCheck(
      board,
      color
    )
  ){
    return false;
  }

  const moves=
    getAllLegalMoves(
      board,
      color
    );

  return moves.length===0;
}