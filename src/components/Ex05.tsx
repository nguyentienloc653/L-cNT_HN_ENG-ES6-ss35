import { useDispatch } from "react-redux";
import { toggleMenu } from "../redux/slices/menuSlice";
import { useAppSelector } from "../hooks/useRedux";

export default function Ex05() {
  const { isExpanded } = useAppSelector((store) => store.menu);
  const dispatch = useDispatch();

  const handleToggleMenu = () => {
    dispatch(toggleMenu());
  };

  const menuItems = [
    { icon: "A", text: "Menu A" },
    { icon: "B", text: "Menu B" },
    { icon: "C", text: "Menu C" },
    { icon: "D", text: "Menu D" },
    { icon: "E", text: "Menu E" }
  ];

  return (
    <div style={{ padding: "20px", display: "flex", justifyContent: "center" }}>
      <div style={{
        backgroundColor: "#2c3e50",
        color: "white",
        borderRadius: "8px",
        overflow: "hidden",
        width: isExpanded ? "250px" : "60px",
        transition: "width 0.3s ease"
      }}>
        <div style={{ padding: "10px 0" }}>
          {menuItems.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 15px",
                cursor: "pointer",
                transition: "background-color 0.2s",
                whiteSpace: "nowrap"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#34495e";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <span style={{ 
                fontSize: "18px", 
                minWidth: "20px", 
                marginRight: isExpanded ? "12px" : "0" 
              }}>
                {item.icon}
              </span>
              {isExpanded && (
                <span style={{ 
                  fontSize: "14px",
                  opacity: isExpanded ? 1 : 0,
                  transition: "opacity 0.3s ease"
                }}>
                  {item.text}
                </span>
              )}
            </div>
          ))}
          
          <div
            onClick={handleToggleMenu}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px 15px",
              cursor: "pointer",
              transition: "background-color 0.2s",
              whiteSpace: "nowrap",
              borderTop: "1px solid #34495e",
              marginTop: "10px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#34495e";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
            }}
          >
            <span style={{ 
              fontSize: "18px", 
              minWidth: "20px", 
              marginRight: isExpanded ? "12px" : "0" 
            }}>
              {isExpanded ? "◀" : "▶"}
            </span>
            {isExpanded && (
              <span style={{ 
                fontSize: "14px",
                opacity: isExpanded ? 1 : 0,
                transition: "opacity 0.3s ease"
              }}>
                Thu gọn
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}