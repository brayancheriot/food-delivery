import React from 'react'
import './AppDownload.css'
import { assets } from '../../assets/assets'

const AppDownload = () => {
  return (
    <div className='app-download' id='app-download'>
      <p>For Better Experience Download <br /> KaratinaBites App </p>
      <div className="app-download-platforms">
        <img className='img1' src={assets.googlePlay} alt="" />
        <img src={assets.appStore} alt="" />
      </div>
    </div>
  )
}

export default AppDownload
