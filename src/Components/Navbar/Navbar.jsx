import React, { useEffect, useState } from 'react'
import { FiMenu } from "react-icons/fi";
import {Link} from "react-scroll"
import "./Navbar.css"

const Navbar = () => {
  const[sticky,setSticky]=useState(false);
  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      window.scrollY >500 ? setSticky(true): setSticky(false);
    })
  },[])

  const [isOpen,setIsOpen]=useState(false);

  const toggle=()=>{

    isOpen ? setIsOpen(false):setIsOpen(true)

  }

  return (
    <nav className={`container ${sticky? 'dark':" "}`}>
        <img className='logo' src="https://files.cults3d.com/uploaders/24900679/illustration-file/f1c700d2-f281-4649-aae3-9700a703baf9/Screenshot-2023-10-30-15-13-44.png" alt="" />
        <ul className={isOpen? '':" hide"}>
            <li>  <Link to="hero" smooth={true} offset={0} duration={500}>Home</Link></li>
            <li><Link to="about" smooth={true} offset={-260} duration={500}>About</Link> </li>
            <li><Link to="program" smooth={true} offset={-250} duration={500}>program</Link></li>
            <li><Link to="test" smooth={true} offset={-260} duration={500}>testdrive</Link></li>
          
            <li><Link to="campus" smooth={true} offset={-260} duration={500}>Campus</Link></li>

            <li> <Link to="btn" smooth={true} offset={-260} duration={500} className='btn'>Contact US</Link> </li>

        </ul>

        <FiMenu  className='menu' onClick={toggle} />
        
    </nav>
  )
}

export default Navbar
