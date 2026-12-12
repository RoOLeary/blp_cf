const RED = "#dc2626";

export function BrandIconMark({ fontSize }: { fontSize: number }) {
  const line = {
    fontSize,
    fontWeight: 700 as const,
    lineHeight: 1,
    letterSpacing: "-0.04em",
    textTransform: "uppercase" as const,
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#000",
        color: "#fff",
        fontFamily: "Outfit",
      }}
    >
      <span style={line}>busy</span>
      <span style={{ ...line, color: RED }}>little</span>
      <span style={line}>pixels</span>
    </div>
  );
}