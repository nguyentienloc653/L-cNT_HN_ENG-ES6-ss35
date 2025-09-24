import { useDispatch } from "react-redux";
import { toggleView } from "../redux/slices/viewSlice";
import { useAppSelector } from "../hooks/useRedux";

export default function Ex04() {
  const { mode } = useAppSelector((store) => store.view);
  const dispatch = useDispatch();

  const handleToggleView = () => {
    dispatch(toggleView());
  };

  const items = [1, 2, 3, 4];

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button 
          onClick={handleToggleView}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginBottom: "10px"
          }}
        >
          {mode === "list" ? "List mode" : "Grid mode"}
        </button>
      </div>

      {mode === "list" ? (
        <div>
          <h3 style={{ textAlign: "center", marginBottom: "20px" }}>Hình 1.1. Giao diện dạng danh sách</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {items.map((item) => (
              <div
                key={item}
                style={{
                  backgroundColor: "#e74c3c",
                  color: "white",
                  padding: "20px",
                  textAlign: "center",
                  borderRadius: "4px",
                  fontSize: "18px",
                  fontWeight: "bold"
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(4, 1fr)", 
            gap: "10px" 
          }}>
            {items.map((item) => (
              <div
                key={item}
                style={{
                  backgroundColor: "#e74c3c",
                  color: "white",
                  padding: "30px 20px",
                  textAlign: "center",
                  borderRadius: "4px",
                  fontSize: "18px",
                  fontWeight: "bold",
                  aspectRatio: "1"
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}