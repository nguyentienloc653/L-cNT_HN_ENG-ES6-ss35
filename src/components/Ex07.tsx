import { useDispatch } from "react-redux";
import { toggleFavorite } from "../redux/slices/favoritesSlice";
import { useAppSelector } from "../hooks/useRedux";

export default function Ex07() {
  const { users } = useAppSelector((store) => store.favorites);
  const dispatch = useDispatch();

  const handleToggleFavorite = (userId: number) => {
    dispatch(toggleFavorite(userId));
  };

  return (
    <div style={{ 
      padding: "20px", 
      maxWidth: "500px",
      margin: "0 auto"
    }}>
      <h2 style={{
        textAlign: "center",
        marginBottom: "30px",
        fontSize: "24px",
        fontWeight: "bold",
        color: "#333"
      }}>
        List Favorites User
      </h2>

      <div style={{
        backgroundColor: "#f8f9fa",
        borderRadius: "8px",
        padding: "20px",
        border: "1px solid #dee2e6"
      }}>
        {users.map((user) => (
          <div
            key={user.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "15px 10px",
              borderBottom: user.id !== users[users.length - 1].id ? "1px solid #e9ecef" : "none",
              marginBottom: user.id !== users[users.length - 1].id ? "10px" : "0"
            }}
          >
            <div>
              <div style={{
                fontSize: "16px",
                fontWeight: "500",
                color: "#495057"
              }}>
                UserName: {user.userName}
              </div>
              <div style={{
                fontSize: "14px",
                color: "#6c757d",
                marginTop: "5px",
                display: "flex",
                alignItems: "center"
              }}>
                Favorites: 
                <span
                  onClick={() => handleToggleFavorite(user.id)}
                  style={{
                    marginLeft: "8px",
                    fontSize: "18px",
                    cursor: "pointer",
                    userSelect: "none",
                    transition: "transform 0.2s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  {user.isFavorite ? "❤️" : "🤍"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}