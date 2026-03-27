import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className='footer' id='footer'>

      <div className="footer-content">

        {/* LEFT SECTION */}
        <div className="footer-content-left">
          <h2>KaratinaBites</h2>
          <p>
            KaratinaBites is your trusted campus food delivery service, bringing fresh,
            affordable, and delicious meals straight to your hostel.
          </p>

          <div className="footer-social-icons">
            <img src={assets.Facebook} alt="Facebook" />
            <img src={assets.instagram} alt="Instagram" />
            <img src={assets.whatsapp} alt="WhatsApp" />
          </div>
        </div>

        {/* CENTER SECTION */}
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* RIGHT SECTION */}
        <div className="footer-content-right">
          <h2>Get in Touch</h2>
          <ul>
            <li> 0794 225 592</li>
            <li>karatinabites@gmail.com</li>
            <li> Karatina University, Nyeri</li>
          </ul>
        </div>

      </div>

      <hr />

      <p className="footer-copy-right">
        © 2026 KaratinaBites. All rights reserved.
      </p>

    </footer>
  )
}

export default Footer