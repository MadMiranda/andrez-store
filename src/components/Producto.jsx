import { useNavigate } from "react-router-dom";
import { useState } from "react";


function Producto({ id, nombre, precio, images }) {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/producto/${id}`)}
      style={{
        cursor: "pointer",
        textAlign: "center"
      }}
    >
      
      {/* IMAGEN */}
      <div style={{ overflow: "hidden" }}>
        <img 
          src={images} 
          alt={nombre} 
          style={{
            width: "100%",
            transition: "transform 0.4s ease"
          }}
          onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
        />
      </div>

      {/* NOMBRE */}
      <h3 style={{ 
        marginTop: "12px",
        fontWeight: "500"
      }}>
        {nombre}
      </h3>

      {/* PRECIO */}
      <p style={{ 
        color: "#aaa",
        marginTop: "5px"
      }}>
        {precio.toFixed(2)}€
      </p>

    </div>
  );
}

export default Producto;