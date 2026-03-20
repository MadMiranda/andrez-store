import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { carrito } = useContext(CartContext);

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 60px",
      backgroundColor: "#020617",
      borderBottom: "1px solid #1e293b",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>

      {/* LOGO */}
      <h2 
        onClick={() => navigate("/")}
        style={{
          cursor: "pointer",
          fontWeight: "600",
          letterSpacing: "2px",
          fontSize: "20px"
        }}
      >
        ANDREZ
      </h2>

      {/* MENU */}
      <div style={{
        display: "flex",
        gap: "30px",
        fontSize: "14px",
        color: "#ccc"
      }}>
        <span style={{ cursor: "pointer" }}>HOMBRE</span>
        <span style={{ cursor: "pointer" }}>MUJER</span>
        <span style={{ cursor: "pointer" }}>COLECCIÓN</span>
      </div>

      {/* CARRITO */}
      <div 
        onClick={() => navigate("/carrito")}
        style={{
          position: "relative",
          cursor: "pointer",
          fontSize: "20px"
        }}
      >
        🛒

        {carrito.length > 0 && (
          <span style={{
            position: "absolute",
            top: "-8px",
            right: "-10px",
            backgroundColor: "white",
            color: "black",
            borderRadius: "50%",
            fontSize: "11px",
            padding: "3px 6px",
            fontWeight: "bold"
          }}>
            {carrito.length}
          </span>
        )}
      </div>

    </div>
  );
}

export default Navbar;