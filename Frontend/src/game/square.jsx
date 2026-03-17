function Square({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "100px",
        height: "100px",
        fontSize: "30px"
      }}
    >
      {value}
    </button>
  );
}

export default Square;