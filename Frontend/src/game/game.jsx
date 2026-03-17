import { useEffect, useState } from "react";
import socket from "../socket/socket";
import Board from "./board";

function Game() {

  const [board, setBoard] = useState(Array(9).fill(null));
  const [player, setPlayer] = useState(null);
  const [turn, setTurn] = useState("X");

  // useEffect(() => {

  //   socket.on("player", setPlayer);

  //   socket.on("gameUpdate", ({ board, turn }) => {
  //     setBoard(board);
  //     setTurn(turn);
  //   });

  //   socket.on("gameReset", () => {
  //     setBoard(Array(9).fill(null));
  //     setTurn("X");
  //   });

  //   socket.on("winner", (winner) => {
  //     alert(`Winner is ${winner}`);
  //   });

  //   return () => socket.removeAllListeners();

  // }, []);

  useEffect(() => {

  socket.connect();

  socket.on("connect", () => {
    console.log("Connected:", socket.id);
  });

  socket.on("disconnect", (reason) => {
    console.log("Disconnected:", reason);
  });

  socket.on("connect_error", (err) => {
    console.log("Error:", err.message);
  });

  return () => {
    socket.off("connect");
    socket.off("disconnect");
    socket.off("connect_error");
    socket.disconnect();
  };

}, []);
  const handleClick = (index) => {


    if (!player) return;
    if (board[index]) return;
    if (player !== turn) return;

    socket.emit("playerMove", { index, player });
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Multiplayer Tic Tac Toe</h2>

      <h3>Your Symbol: {player || "Waiting..."}</h3>
      <h3>Turn: {turn}</h3>

      <Board board={board} onClick={handleClick} />

      <button onClick={() => socket.emit("restartGame")}>
        Restart
      </button>
    </div>
  );
}

export default Game;