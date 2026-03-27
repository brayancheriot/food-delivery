import React, { useContext, useState } from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import {Link} from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';

const Navbar = ({setShowLogin}) => {

  const [menu, setMenu] = useState("Home")
  const [isOpen, setIsOpen] = useState(false) // 🔥 NEW
  const {getTotalAmount} = useContext(StoreContext);

  return (
    <div className='navbar'>

      {/* LOGO */}
      <Link to='/'><img src={assets.logo} alt="Logo" className='logo' /> </Link>

      {/* MENU */}
      <ul className={`navbar-menu ${isOpen ? "active" : ""}`}>
        <Link to='/' onClick={()=>setMenu("Home")} className={menu==="Home"?"active":""}>Home</Link>
      <a href="#explore-menu"> <li onClick={()=>setMenu("Menu")} className={menu==="Menu"?"active":""}>Menu</li> </a> 
      <a href="#app-download"> <li onClick={()=>setMenu("Mobile-app")} className={menu==="Mobile-app"?"active":""}>Mobile App</li> </a> 
      <a href="#footer"> <li onClick={()=>setMenu("Contact-us")} className={menu==="Contact-us"?"active":""}>Contact us</li> </a> 
      </ul>

      {/* RIGHT SIDE */}
      <div className="navbar-right">
        <img src={assets.search} alt="Search" className='icon' />
        
        <div className="navbar-search-icon">
         <Link to='/cart'> <img src={assets.basket} alt="Cart" className='icon' /></Link>
          <div className={getTotalAmount===0?"":"dot"} ></div>
        </div>

        <button onClick={()=>setShowLogin(true)}>Sign In</button>

        {/* 🔥 HAMBURGER */}
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

    </div>
  )
}

export default Navbar

// import React,{useState} from 'react'
// import './Navbar.css'
// import { assets } from '../../assets/assets'

// const Navbar = () => {

//   const [menu,setMenu] = useState("Home");

//   return (
//     <div className='navbar'>
//       <img src={assets.logo} alt="" className='logo' />
//       <ul className="navnar-manu">
//         <li onClick={()=>setMenu("Home")} className={menu==="Home"?"active":""}>Home</li>
//         <li onClick={()=>setMenu("Menu")} className={menu==="Menu"?"active":""}>Menu</li>
//         <li onClick={()=>setMenu("Mobile-app")} className={menu==="Mobile-app"?"active":""}>Mobile-app</li>
//         <li onClick={()=>setMenu("Contact-us")} className={menu==="Contact-us"?"active":""}>Contact us</li>
//       </ul>
//       <div className="navbar-right">
//         <img src={assets.search} alt="" className='icon' />
//         <div className="navbar-search-icon">
//           <img src={assets.basket} alt="" className='icon' />
//           <div className="dot"></div>
//         </div>
//         <button>Sign in</button>
//       </div>
//     </div>
//   )
// }

// export default Navbar
