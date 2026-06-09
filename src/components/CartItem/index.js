import {
  BsPlusSquare,
  BsDashSquare,
} from 'react-icons/bs'

import {AiFillCloseCircle} from 'react-icons/ai'

import CartContext from '../../context/CartContext'

import './index.css'

const CartItem = props => {
  const {cartItemDetails} = props

  const {
    id,
    title,
    price,
    brand,
    imageUrl,
    quantity,
  } = cartItemDetails

  return (
    <CartContext.Consumer>
      {value => {
        const {
          incrementCartItemQuantity,
          decrementCartItemQuantity,
          removeCartItem,
        } = value

        return (
          <li className="cart-item">
            <img
              src={imageUrl}
              alt={title}
            />

            <div>

              <p>{title}</p>

              <p>by {brand}</p>

              <p>Rs {price * quantity}/-</p>

              <div>

                <button
                  type="button"
                  data-testid="minus"
                  onClick={() =>
                    decrementCartItemQuantity(id)
                  }
                >
                  <BsDashSquare />
                </button>

                <p>{quantity}</p>

                <button
                  type="button"
                  data-testid="plus"
                  onClick={() =>
                    incrementCartItemQuantity(id)
                  }
                >
                  <BsPlusSquare />
                </button>

              </div>

              <button
                type="button"
                data-testid="remove"
                onClick={() =>
                  removeCartItem(id)
                }
              >
                <AiFillCloseCircle />
              </button>

            </div>
          </li>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartItem