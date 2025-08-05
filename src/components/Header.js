import React from 'react'
import '../styles.css'

const Header = () => {
  return (
    <div className='header'>
        <img className='logo' src='logo.png' alt='moviedux'></img>
        <h2 className='app-subtitle'>It's time for popcorn! find your next movie here.</h2>
    </div>
  )
}

export default Header
