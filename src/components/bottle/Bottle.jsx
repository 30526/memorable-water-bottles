import React from 'react';
import './bottle.css'

const Bottle = ({ bottle, handleAddToCart }) => {
    const { category, id, img, name, price, ratings,
        seller, shipping, stock } = bottle;
    return (
        <div className='card'>
            <img src={img} alt="" />
            <h3>Name: {name}</h3>
            <p>${price}</p>
            <p>{stock} remaining</p>
            <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;