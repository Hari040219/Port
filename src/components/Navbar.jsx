import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className="navbar">
      <h2 className="logo">HariFolio</h2>
      <ul className="nav-links">
        <li>
          <a
            href="https://github.com/Hari040219"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </li>

        <li>
          <a
            href="https://www.linkedin.com/in/hari-prasad1904/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </li>

        <li>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=mr.sjhyms2003@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Email
          </a>
        </li>

        <li>
          <a
            href="https://leetcode.com/profile/account/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LeetCode
          </a>
        </li>
      </ul>
    </div>
  )
}

export default Navbar
