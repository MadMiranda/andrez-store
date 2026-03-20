import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {

  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const añadirAlCarrito = (producto) => {
  const existe = carrito.find(
    (item) =>
      item.id === producto.id &&
      item.talla === producto.talla &&
      item.color === producto.color
  );

  if (existe) {
    const nuevoCarrito = carrito.map((item) =>
      item.id === producto.id &&
      item.talla === producto.talla &&
      item.color === producto.color
        ? { ...item, cantidad: (item.cantidad || 1) + 1 }
        : item
    );

    setCarrito(nuevoCarrito);
  } else {
    setCarrito([...carrito, { ...producto, cantidad: 1 }]);
  }
};
const aumentarCantidad = (index) => {
  const nuevoCarrito = [...carrito];
  nuevoCarrito[index].cantidad += 1;
  setCarrito(nuevoCarrito);
};

const disminuirCantidad = (index) => {
  const nuevoCarrito = [...carrito];

  if (nuevoCarrito[index].cantidad > 1) {
    nuevoCarrito[index].cantidad -= 1;
  } else {
    nuevoCarrito.splice(index, 1);
  }

  setCarrito(nuevoCarrito);
};

  const eliminarDelCarrito = (index) => {
    const nuevoCarrito = carrito.filter((_, i) => i !== index);
    setCarrito(nuevoCarrito);
  };
  const vaciarCarrito = () => {
  setCarrito([]);
};

  return (
    <CartContext.Provider value={{ carrito, añadirAlCarrito, eliminarDelCarrito,aumentarCantidad,disminuirCantidad,vaciarCarrito }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;