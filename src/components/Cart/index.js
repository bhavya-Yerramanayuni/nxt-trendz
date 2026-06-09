import Header from '../Header'
import CartContext from '../../context/CartContext'

import CartListView from '../CartListView'
import EmptyCartView from '../EmptyCartView'
import CartSummary from '../CartSummary'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value

      const showEmptyView = cartList.length === 0

      return (
        <>
          <Header />

          {showEmptyView ? (
            <EmptyCartView />
          ) : (
            <div className="cart-container">
              <h1>My Cart</h1>

              <CartListView />

              <CartSummary />
            </div>
          )}
        </>
      )
    }}
  </CartContext.Consumer>
)

export default Cart