import productos from "../data/productos";
import Producto from "../components/Producto";

function Productos() {
  return (
    <div style={{ padding: "60px", color: "white" }}>
      
      <h1 style={{ marginBottom: "40px" }}>
        Colección
      </h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "40px"
      }}>
        {productos.map((p) => (
          <Producto key={p.id} {...p} />
        ))}
      </div>

    </div>
  );
}

export default Productos;