function Square({
  piece,
  isDark,
  onClick,
  selected
}) {

  const style = {
    width: "70px",
    height: "70px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "40px",
    cursor: "pointer",
    backgroundColor: selected
      ? "#f6f669"
      : isDark
      ? "#769656"
      : "#eeeed2"
  };

  return (
    <div
      style={style}
      onClick={onClick}
    >
      {piece}
    </div>
  );
}

export default Square;