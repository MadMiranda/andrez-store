import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Carrito() {
  const { carrito, eliminarDelCarrito, aumentarCantidad, disminuirCantidad, vaciarCarrito } = useContext(CartContext);
  const navigate = useNavigate();

  const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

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

      <h1 style={{ marginBottom: "40px" }}>Carrito</h1>

      {carrito.length === 0 ? (
        <p style={{ textAlign: "center", color: "#aaa" }}>
          Tu carrito está vacío
        </p>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "40px"
        }}>

          {/* PRODUCTOS */}
          <div>
            {carrito.map((item, index) => (
              <div 
                key={index}
                style={{
                  display: "flex",
                  gap: "20px",
                  marginBottom: "25px",
                  borderBottom: "1px solid #222",
                  paddingBottom: "20px"
                }}
              >

                <img 
                  src={item.images} 
                  alt={item.nombre}
                  style={{ width: "120px", borderRadius: "8px" }}
                />

                <div style={{ flex: 1 }}>

                  <h3>{item.nombre}</h3>
                  <p style={{ color: "#aaa" }}>
                    {item.precio.toFixed(2)}€
                  </p>

                  <p style={{ fontSize: "14px", color: "#777" }}>
                    Talla: {item.talla} | Color: {item.color}
                  </p>

                  {/* CANTIDAD */}
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "10px"
                  }}>
                    <button
                      onClick={() => disminuirCantidad(index)}
                      style={{
                        width: "30px",
                        height: "30px",
                        background: "transparent",
                        border: "1px solid #444",
                        color: "white",
                        cursor: "pointer"
                      }}
                    >
                      -
                    </button>

                    <span>{item.cantidad}</span>

                    <button
                      onClick={() => aumentarCantidad(index)}
                      style={{
                        width: "30px",
                        height: "30px",
                        background: "transparent",
                        border: "1px solid #444",
                        color: "white",
                        cursor: "pointer"
                      }}
                    >
                      +
                    </button>
                  </div>

                </div>

                {/* ELIMINAR */}
                <button 
                  onClick={() => eliminarDelCarrito(index)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#aaa",
                    cursor: "pointer"
                  }}
                >
                  ✕
                </button>

              </div>
            ))}
          </div>

          {/* RESUMEN */}
          <div style={{
            border: "1px solid #222",
            padding: "20px",
            borderRadius: "10px",
            height: "fit-content"
          }}>

            <h3 style={{ marginBottom: "20px" }}>Resumen</h3>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px"
            }}>
              <span>Total</span>
              <span>{total.toFixed(2)}€</span>
            </div>

            <button
              onClick={() => {
                vaciarCarrito();
                alert("Compra realizada con éxito");
              }}
              style={{
                marginTop: "20px",
                width: "100%",
                padding: "14px",
                backgroundColor: "white",
                color: "black",
                border: "none",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Finalizar compra
            </button>

          </div>

        </div>
      )}
    </div>
  );
}

export default Carrito;