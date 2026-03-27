import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const FoodItem = ({ id, name, price, description, image }) => {

  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext)

  if (!id) return null;

  return (
    <div className='food-item'>
      <div className="food-item-image-container">
        <img className='food-item-image' src={image || assets.image} alt={name} />

        {!cartItems[id] ? (
          <img
            className='add'
            onClick={() => addToCart(id)}
            src={assets.add}
            alt="add"
          />
        ) : (
          <div className="food-item-counter">
            <img
              className='addin'
              onClick={() => removeFromCart(id)}
              src={assets.remove}
              alt="remove"
            />
            <p>{cartItems[id]}</p>
            <img
              className='addin'
              onClick={() => addToCart(id)}
              src={assets.add_green}
              alt="add more"
            />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img width={100} height={70} src={assets.rating} alt="rating" />
        </div>

        <p className='food-item-desc'>{description}</p>
        <p className="food-item-price">Ksh {price}</p>
      </div>
    </div>
  )
}

export default FoodItem