let players = [];
let board = Array(9).fill(null);
let turn = "X";

// ✅ Winner logic
function checkWinner(board) {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let [a,b,c] of winPatterns) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

// ✅ Socket logic
module.exports = (io) => {

  io.on("connection", (socket) => {

    // 🔥 REQUIRED FOR ASSIGNMENT
    console.log("User connected:", socket.id);

    // assign players
    if (players.length < 2) {
      players.push(socket.id);

      const symbol = players.length === 1 ? "X" : "O";
      socket.emit("player", symbol);
    }

    // handle moves
    socket.on("playerMove", ({ index, player }) => {

      if (board[index] === null && player === turn) {

        board[index] = player;

        const winner = checkWinner(board);

        if (winner) {
          io.emit("winner", winner);
        }

        turn = player === "X" ? "O" : "X";

        io.emit("gameUpdate", { board, turn });
      }
    });

    // restart game
    socket.on("restartGame", () => {
      board = Array(9).fill(null);
      turn = "X";
      io.emit("gameReset");
    });

    // 🔥 REQUIRED FOR ASSIGNMENT
    socket.on("disconnect", (reason) => {
      console.log("User disconnected:", socket.id, reason);

      players = players.filter(id => id !== socket.id);
      board = Array(9).fill(null);
      turn = "X";

      io.emit("gameReset");
    });

  });

};