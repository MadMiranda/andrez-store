import { useNavigate } from "react-router-dom";
import productos from "../data/productos";
import Producto from "../components/Producto";

function Home() {
  const navigate = useNavigate();

  // 👉 coger solo 3 productos como destacados
  const destacados = productos.slice(0, 3);

  return (
    <div style={{ backgroundColor: "#020617", color: "white" }}>

      {/* HERO */}
      <div style={{
        height: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "48px", letterSpacing: "2px" }}>
          NEW COLLECTION
        </h1>

        <p style={{ color: "#aaa", marginTop: "10px" }}>
          SPRING / SUMMER 2026
        </p>

        <button 
          onClick={() => navigate("/productos")}
          style={{
            marginTop: "30px",
            padding: "12px 30px",
            border: "1px solid white",
            background: "transparent",
            color: "white",
            cursor: "pointer"
          }}
        >
          SHOP NOW
        </button>
      </div>

      {/* DESTACADOS REALES */}
      <div style={{
        padding: "60px"
      }}>
        <h2 style={{ marginBottom: "30px" }}>
          Destacados
        </h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "40px"
        }}>
          {destacados.map((p) => (
            <Producto key={p.id} {...p} />
          ))}
        </div>

        {/* VER TODO */}
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <button
            onClick={() => navigate("/productos")}
            style={{
              padding: "10px 25px",
              border: "1px solid white",
              background: "transparent",
              color: "white",
              cursor: "pointer"
            }}
          >
            Ver colección completa
          </button>
        </div>
      </div>

    </div>
  );
}

export default Home;