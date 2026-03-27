import React from 'react'
import './Header.css'


const Header = () => {
  return (
    <div className='header'
     style={{ backgroundImage: `url(/image.png)` }}
    >
       <div className="header-content">
        <h2>Order your favourite food here</h2>
        <h4>Hungry? Tuko hapa — get your food delivered to your hostel in minutes</h4>
        <button>View menu</button>
       </div>
    </div>
  )
}

export default Header
