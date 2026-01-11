import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
      <Link to="/smile">Smile</Link>
      <Link to="/disney">Disney</Link>
      <Link to="/fox">Fox</Link>
    </div>
  )
}

export default Header