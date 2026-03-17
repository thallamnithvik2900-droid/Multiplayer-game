// import { useEffect, useState } from "react";
// import { io } from "socket.io-client";
// const socket = io("http://localhost:5000", {
//   transports: ["websocket"]
// });

// function Game() {

//   const [board, setBoard] = useState(Array(9).fill(null));
//   const [player, setPlayer] = useState(null);
//   const [turn, setTurn] = useState("X");



 
//   useEffect(() => {

//   socket.on("connect", () => {
//     console.log("Connected:", socket.id);
//   });

//   socket.on("player", (symbol) => {
//     console.log("Assigned symbol:", symbol);
//     setPlayer(symbol);
//   });

//   socket.on("updateBoard", (data) => {
//     console.log("Board update:", data);
//     setBoard(data.board);
//     setTurn(data.turn);
//   });

//   socket.on("reset", () => {
//     console.log("Game reset");
//     setBoard(Array(9).fill(null));
//     setTurn("X");
//   });

//   return () => {
//     socket.off("player");
//     socket.off("updateBoard");
//     socket.off("reset");
//   };

// }, []);

//   const handleClick = (index) => {
//          console.log(index)
//     if (!player) return;

//     if (board[index] !== null) return;

//     if (player !== turn) return;

//     socket.emit("move", {
//       index,
//       player
//     });

//   };

// return (
//   <div style={{ textAlign: "center", marginTop: "50px" }}>

//     <h2>Multiplayer Tic Tac Toe</h2>

//     <h3>Your Symbol: {player ? player : "Waiting for player..."}</h3>
//     <h3>Current Turn: {turn}</h3>

//     <div
//       style={{
//         display: "grid",
//         gridTemplateColumns: "repeat(3,100px)",
//         gap: "5px",
//         justifyContent: "center"
//       }}
//     >
//       {board.map((cell, i) => (
//         <button
//           key={i}
//           onClick={() => handleClick(i)}
//           style={{
//             width: "100px",
//             height: "100px",
//             fontSize: "32px",
//             cursor: "pointer"
//           }}
//         >
//           {cell}
//         </button>
//       ))}
//     </div>

//   </div>
// );}

// export default Game;