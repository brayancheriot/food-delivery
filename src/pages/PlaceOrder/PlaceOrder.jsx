// import React from 'react'
// import './PlaceOrder.css'

// const PlaceOrder = () => {
//   return (
//     <form className='place-order'>
//       <div className="place-order-left">
//         <p className="title">Delivery Information</p>
//         <div className="multi-fields">
//           <input type="text" placeholder='First name' />
//           <input type="text" placeholder='Last name' />
//         </div>
//         <input type="email" placeholder='Email adress' />
//         <input type="text" placeholder='Street' />
//         <div className="multi-fields">
//           <input type="text" placeholder='First name' />
//           <input type="text" placeholder='Last name' />
//         </div>
//       </div>
//       <div className="place-order-right">

//       </div>
//     </form>
//   )
// }

// export default PlaceOrder


import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {

  const { getTotalCartAmount, food_list, cartItems } = useContext(StoreContext)
  const navigate = useNavigate()

  const DELIVERY_FEE = 5
  const subtotal = getTotalCartAmount()
  const total = subtotal === 0 ? 0 : subtotal + DELIVERY_FEE

  const [paymentMethod, setPaymentMethod] = useState('mpesa')
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  const [deliveryData, setDeliveryData] = useState({
    firstName: '', lastName: '', email: '',
    street: '', hostel: '', phone: ''
  })

  const [mpesaPhone, setMpesaPhone] = useState('')
  const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '', name: '' })

  const handleDeliveryChange = (e) => {
    setDeliveryData({ ...deliveryData, [e.target.name]: e.target.value })
  }

  const handleCardChange = (e) => {
    setCardData({ ...cardData, [e.target.name]: e.target.value })
  }

  const handlePromo = () => {
    if (promoCode.trim().toUpperCase() === 'CAMPUS10') {
      setPromoApplied(true)
    } else {
      alert('Invalid promo code')
    }
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    // TODO: connect to your backend order API here
    console.log({ deliveryData, paymentMethod, mpesaPhone, cardData })
    navigate('/verify')
  }

  return (
    <form className='place-order' onSubmit={handlePlaceOrder}>

      {/* ── LEFT: Delivery + Payment ──────────────────── */}
      <div className='place-order-left'>

        {/* Delivery Address */}
        <div className='place-order-section'>
          <h2 className='place-order-title'>Delivery Information</h2>
          <div className='place-order-fields'>
            <div className='place-order-row'>
              <input type='text' name='firstName' placeholder='First name' value={deliveryData.firstName} onChange={handleDeliveryChange} required />
              <input type='text' name='lastName' placeholder='Last name' value={deliveryData.lastName} onChange={handleDeliveryChange} required />
            </div>
            <input type='email' name='email' placeholder='Email address' value={deliveryData.email} onChange={handleDeliveryChange} required />
            <input type='text' name='street' placeholder='Street / Area' value={deliveryData.street} onChange={handleDeliveryChange} required />
            <input type='text' name='hostel' placeholder='Hostel / Room number' value={deliveryData.hostel} onChange={handleDeliveryChange} required />
            <input type='tel' name='phone' placeholder='Phone number (e.g. 0712 345 678)' value={deliveryData.phone} onChange={handleDeliveryChange} required />
          </div>
        </div>

        {/* Payment Method Toggle */}
        <div className='place-order-section'>
          <h2 className='place-order-title'>Payment Method</h2>
          <div className='place-order-payment-tabs'>
            <button
              type='button'
              className={`payment-tab ${paymentMethod === 'mpesa' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('mpesa')}
            >
              📱 M-Pesa
            </button>
            <button
              type='button'
              className={`payment-tab ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              💳 Card
            </button>
          </div>

          {/* M-Pesa */}
          {paymentMethod === 'mpesa' && (
            <div className='place-order-fields place-order-mpesa'>
              <p className='payment-hint'>Enter your Safaricom M-Pesa number. You will receive an STK push prompt.</p>
              <input
                type='tel'
                placeholder='M-Pesa number (e.g. 0712 345 678)'
                value={mpesaPhone}
                onChange={(e) => setMpesaPhone(e.target.value)}
                required
              />
            </div>
          )}

          {/* Card */}
          {paymentMethod === 'card' && (
            <div className='place-order-fields'>
              <p className='payment-hint'>Enter your debit or credit card details below.</p>
              <input type='text' name='name' placeholder='Cardholder name' value={cardData.name} onChange={handleCardChange} required />
              <input type='text' name='number' placeholder='Card number' maxLength={19} value={cardData.number} onChange={handleCardChange} required />
              <div className='place-order-row'>
                <input type='text' name='expiry' placeholder='MM / YY' maxLength={5} value={cardData.expiry} onChange={handleCardChange} required />
                <input type='text' name='cvv' placeholder='CVV' maxLength={3} value={cardData.cvv} onChange={handleCardChange} required />
              </div>
            </div>
          )}
        </div>

      </div>

      {/* ── RIGHT: Order Summary ──────────────────────── */}
      <div className='place-order-right'>
        <div className='place-order-summary'>
          <h2 className='place-order-title'>Order Summary</h2>

          {/* Items list */}
          <div className='place-order-summary-items'>
            {food_list.map((item) => {
              if (cartItems[item._id] > 0) {
                return (
                  <div key={item._id} className='place-order-summary-item'>
                    <img src={item.image} alt={item.name} />
                    <span className='summary-item-name'>{item.name} × {cartItems[item._id]}</span>
                    <span>KSh {item.price * cartItems[item._id]}</span>
                  </div>
                )
              }
              return null
            })}
          </div>

          <hr />

          {/* Totals */}
          <div className='place-order-summary-totals'>
            <div className='summary-row'>
              <p>Subtotal</p>
              <p>KSh {subtotal}</p>
            </div>
            <div className='summary-row'>
              <p>Delivery Fee</p>
              <p>KSh {subtotal === 0 ? 0 : DELIVERY_FEE}</p>
            </div>
            {promoApplied && (
              <div className='summary-row summary-promo-row'>
                <p>Promo (CAMPUS10)</p>
                <p>- KSh {Math.round(subtotal * 0.1)}</p>
              </div>
            )}
            <hr />
            <div className='summary-row summary-total'>
              <b>Total</b>
              <b>KSh {promoApplied ? Math.round(total * 0.9) : total}</b>
            </div>
          </div>

          {/* Promo code */}
          <div className='place-order-promo'>
            <p>Have a promo code?</p>
            <div className='place-order-promo-input'>
              <input
                type='text'
                placeholder='Enter code'
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                disabled={promoApplied}
              />
              <button type='button' onClick={handlePromo} disabled={promoApplied}>
                {promoApplied ? '✓ Applied' : 'Apply'}
              </button>
            </div>
          </div>

          <button type='submit' className='place-order-submit'>
            PLACE ORDER →
          </button>
        </div>
      </div>

    </form>
  )
}

export default PlaceOrder
