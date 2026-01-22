import { useState, useEffect, useMemo } from "react";
import { db } from "../data/db";
import type { Guitar, CartItem, GuitarID } from '../types/index'


export const useCart = () => { 

	const initialCart = () : CartItem[] => { 
		const localStorageCart = localStorage.getItem('cart')
		return localStorageCart ? JSON.parse(localStorageCart) : []
	}

  const [data] = useState(db);
  const [cart, setCart] = useState(initialCart);

	
  //verificar
  function addToCart(item: Guitar) {
    const itemExists = cart.findIndex((guitar) => guitar.id === item.id);
    if (itemExists >= 0) {
      const updateCart = [...cart];
      updateCart[itemExists].quantity++;
      setCart(updateCart);
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
		};
		
		
  }

  function removeFromCart(id : GuitarID) {
    setCart((prevCart) => prevCart.filter((guitar) => guitar.id !== id));
  }

  function increaseQuantity(id : GuitarID) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity < 5
          ? //...item = “todo igual, excepto lo que cambie después”.
            { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  function clearCart() {
    setCart([]);
	}
	
	useEffect(() => {
		localStorage.setItem('cart', JSON.stringify(cart))
	}, [cart])
	
	

  function decreaseQuantity(id : GuitarID) {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
	}
	
	const isEmpty = useMemo (() => cart.length === 0, [cart])
	const cartTotal = useMemo(() => cart.reduce((total, item) => total + (item.quantity * item.price), 0), [cart])

	return {
		data,
		cart,
		decreaseQuantity,
		clearCart,
		addToCart,
		removeFromCart,
		increaseQuantity, 
		isEmpty, 
		cartTotal
	}
}

