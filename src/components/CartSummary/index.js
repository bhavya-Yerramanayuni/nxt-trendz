import {Component} from 'react'
import Popup from 'reactjs-popup'
import CartContext from '../../context/CartContext'

class CartSummary extends Component {
  state = {
    paymentMethod: '',
    orderPlaced: false,
  }

  onChangePaymentMethod = event => {
    this.setState({paymentMethod: event.target.value})
  }

  onConfirmOrder = () => {
    this.setState({orderPlaced: true})
  }

  render() {
    const {paymentMethod, orderPlaced} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {cartList, removeAllCartItems} = value

          let total = 0

          cartList.forEach(each => {
            total += each.price * each.quantity
          })

          return (
            <div>
              <h1>Order Total: Rs {total}/-</h1>

              <p>{cartList.length} Items in cart</p>

              <Popup modal trigger={<button type="button">Checkout</button>}>
                {close => (
                  <div>
                    {orderPlaced ? (
                      <p>Your order has been placed successfully</p>
                    ) : (
                      <>
                        <h1>Payment Method</h1>

                        <div>
                          <input
                            type="radio"
                            id="card"
                            name="payment"
                            disabled
                          />
                          <label htmlFor="card">Card</label>
                        </div>

                        <div>
                          <input
                            type="radio"
                            id="netBanking"
                            name="payment"
                            disabled
                          />
                          <label htmlFor="netBanking">Net Banking</label>
                        </div>

                        <div>
                          <input
                            type="radio"
                            id="upi"
                            name="payment"
                            disabled
                          />
                          <label htmlFor="upi">UPI</label>
                        </div>

                        <div>
                          <input
                            type="radio"
                            id="wallet"
                            name="payment"
                            disabled
                          />
                          <label htmlFor="wallet">Wallet</label>
                        </div>

                        <div>
                          <input
                            type="radio"
                            id="cod"
                            name="payment"
                            value="COD"
                            onChange={this.onChangePaymentMethod}
                          />
                          <label htmlFor="cod">Cash on Delivery</label>
                        </div>

                        <p>Total Items: {cartList.length}</p>

                        <p>Total Cost: Rs {total}/-</p>

                        <button
                          type="button"
                          disabled={paymentMethod !== 'COD'}
                          onClick={this.onConfirmOrder}
                        >
                          Confirm Order
                        </button>
                      </>
                    )}
                  </div>
                )}
              </Popup>

              <button type="button" onClick={removeAllCartItems}>
                Remove All
              </button>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
