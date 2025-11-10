import React, { use, useState } from 'react'
import './navbar.css'
import {Link } from 'react-scroll'
import { IoMdContact } from "react-icons/io";
import { IoMdMenu } from "react-icons/io";


function Navbar() {
  const [showMenu, setShowMenu] = useState(false)
  
  return (
    <nav className='navbar'>
        <img src='https://as2.ftcdn.net/v2/jpg/10/64/04/87/1000_F_1064048729_DOXSp2z7jEipSnZRQYmTuRONLwSxkHG0.jpg' alt='AG' className='icon-image' />
        <div className="disktopMenu">
      <Link activeClass='active' to='intro' spy={true} smooth={true} offset={-100} duration={500} className='desktopMenuList' >Home</Link>
       <Link  activeClass='active' to='skills' spy={true} smooth={true} offset={-30} duration={500} className='desktopMenuList'>Skills</Link>
        <Link activeClass='active' to='projects' spy={true} smooth={true} offset={-30} duration={500}  className='desktopMenuList'>Projects</Link>
         <Link activeClass='active' to='certificate' spy={true} smooth={true} offset={-20} duration={500}  className='desktopMenuList'>certificates</Link>
        </div>
        
        <button className='desktopMenuButton' onClick={()=>{
          document.getElementById('contactPage').scrollIntoView({behavior: 'smooth'});
        }}>
           <IoMdContact  className='desktopContactIcon'/>
            Contact Me
        </button>
        <IoMdMenu className='MobMenu' onClick={()=> setShowMenu(!showMenu)}  />
        <div className="navMenu" style={{display: showMenu ? 'flex' : 'none'}}>
      <Link activeClass='active' to='intro' spy={true} smooth={true} offset={-100} duration={500} className='MenuList' onClick={()=>setShowMenu(false)}>Home</Link>
       <Link  activeClass='active' to='skills' spy={true} smooth={true} offset={-30} duration={500} className='MenuList' onClick={()=>setShowMenu(false)}>Skills</Link>
        <Link activeClass='active' to='projects' spy={true} smooth={true} offset={-30} duration={500}  className='MenuList' onClick={()=>setShowMenu(false)}>Projects</Link>
         <Link activeClass='active' to='certificate' spy={true} smooth={true} offset={-20} duration={500}  className='MenuList' onClick={()=>setShowMenu(false)}>Certificates</Link>
         <Link activeClass='active' to='contactPage' spy={true} smooth={true} offset={-20} duration={500}  className='MenuList' onClick={()=>setShowMenu(false)}>Contact</Link>
        </div>
    </nav>

  )
}

export default Navbar
