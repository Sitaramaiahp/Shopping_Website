
import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
      <div className="header-title">
        <h2>Shopping</h2>
      </div>
      <div className="menu">
        <ul>
          <li>Woman</li>
          <li>Men</li>
          <li>Kids</li>
          <li>Beauty</li>
        </ul>
      </div>
      <div className="search">
          <input type="search" placeholder='search...' />
        </div>
      <div className="header-right">
        <div className='user'>
          SignIn / SignUp
        </div>
        <div className="cart">
          <h4>Cart</h4>
        </div>
      </div>
    </div>
  )
}

export default Header