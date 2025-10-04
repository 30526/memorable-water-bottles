import React, { use, useEffect, useState } from 'react';
import Bottle from '../bottle/bottle';
import './bottles.css'
import { addToStoreCart, getStoreCart, removeFromCart } from '../../utils/localstorage';
import Cart from '../cart/Cart';

const Bottles = ({ bottlesPromise }) => {
    const bottles = use(bottlesPromise)

    const [cart, setCart] = useState([])

    // useEffect 
    useEffect(() => {
        const storeCartIds = getStoreCart()
        // console.log(bottles)
        const storedCart = [];
        for (const id of storeCartIds) {
            // console.log(id)
            const cartBottle = bottles.find(bottle => bottle.id === id)
            if (cartBottle) {
                storedCart.push(cartBottle)
            }
        }
        setCart(storedCart);
    }, [bottles])

    const handleRemoveFromCart = id => {
        // console.log('Remove item from the card', id)
        const remainingCart = cart.filter(bottle => bottle.id !== id)
        setCart(remainingCart)
        removeFromCart(id)
    }

    const handleAddToCart = (bottle) => {
        // console.log('Cart function clicked', bottle)
        const newCart = [...cart, bottle]
        setCart(newCart)

        // save the bottle id in the storage 
        addToStoreCart(bottle.id)
    }


    return (
        <div>
            <h3>Added to cart: {cart.length}</h3>
            <Cart
                handleRemoveFromCart={handleRemoveFromCart}
                cart={cart}></Cart>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle
                        handleAddToCart={handleAddToCart}
                        key={bottle.id}
                        bottle={bottle}></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;