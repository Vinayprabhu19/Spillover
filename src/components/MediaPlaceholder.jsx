export default function MediaPlaceholder({ label, height = 360 }) {
  return (
    <div
    className="media-placeholder"
      style={{
        height,
        background: "#0d0d0d",
        border: "1px dashed #333",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#777",
        fontSize: "13px",
        letterSpacing: "1px",
        textTransform: "uppercase",
      }}
    >
      {label}
    </div>
  );
}
