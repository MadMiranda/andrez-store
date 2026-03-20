import { useParams, useNavigate } from "react-router-dom";
import productos from "../data/productos";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductoDetalle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { añadirAlCarrito } = useContext(CartContext);

  const [talla, setTalla] = useState("");
  const [color, setColor] = useState("");
  const [mensaje, setMensaje] = useState("");

  const producto = productos.find(p => p.id == id);

  const tallas = ["XS", "S", "M", "L", "XL"];
  const colores = ["Negro", "Blanco", "Rojo"];

  if (!producto) {
    return <h1 style={{ color: "white" }}>Producto no encontrado</h1>;
  }

  return (
    <div style={{ color: "white", padding: "60px" }}>

      {/* VOLVER */}
      <button 
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "30px",
          background: "transparent",
          border: "none",
          color: "#aaa",
          cursor: "pointer"
        }}
      >
        ← Volver
      </button>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "60px",
        alignItems: "center"
      }}>

        {/* IMAGEN */}
        <img 
          src={producto.images} 
          alt={producto.nombre} 
          style={{
            width: "100%",
            borderRadius: "10px"
          }}
        />

        {/* INFO */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>

          <h1 style={{ fontSize: "32px", fontWeight: "500" }}>
            {producto.nombre}
          </h1>

          <p style={{ color: "#aaa", lineHeight: "1.6" }}>
            {producto.descripcion}
          </p>

          <p style={{ fontSize: "24px", fontWeight: "bold" }}>
            {producto.precio.toFixed(2)}€
          </p>

          {/* TALLAS */}
          <div>
            <p style={{ marginBottom: "10px" }}>Talla</p>
            <div style={{ display: "flex", gap: "10px" }}>
              {tallas.map((t) => (
                <button
                  key={t}
                  onClick={() => setTalla(t)}
                  style={{
                    padding: "8px 12px",
                    border: talla === t ? "1px solid white" : "1px solid #444",
                    background: "transparent",
                    color: "white",
                    cursor: "pointer"
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* COLORES */}
          <div>
            <p style={{ marginBottom: "10px" }}>Color</p>
            <div style={{ display: "flex", gap: "10px" }}>
              {colores.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  style={{
                    padding: "8px 12px",
                    border: color === c ? "1px solid white" : "1px solid #444",
                    background: "transparent",
                    color: "white",
                    cursor: "pointer"
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* MENSAJE */}
          {mensaje && (
            <p style={{ color: "#f87171", fontSize: "14px" }}>
              {mensaje}
            </p>
          )}

          {/* BOTÓN */}
          <button
            onClick={() => {
              if (!talla || !color) {
                setMensaje("Selecciona talla y color");
                return;
              }

              añadirAlCarrito({
                ...producto,
                talla,
                color
              });

              setMensaje("Añadido al carrito");
            }}
            style={{
              marginTop: "10px",
              padding: "14px",
              backgroundColor: "white",
              color: "black",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            Añadir al carrito
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductoDetalle;