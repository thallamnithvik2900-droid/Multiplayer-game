import Square from "./Square";

function Board({ board, onClick }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(3,100px)",
      gap: "5px",
      justifyContent: "center"
    }}>
      {board.map((val, i) => (
        <Square key={i} value={val} onClick={() => onClick(i)} />
      ))}
    </div>
  );
}

export default Board;