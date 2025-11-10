import React from 'react'
import './introduction.css'
import {Link } from 'react-scroll'
import { IoBag } from "react-icons/io5";

function Introduction() {
  return (
   <section id="intro">
    <div className='introContent'>
        <span className='hello'>Hello,</span>
        <span className='introtext'>I'm <span className='introName'>Avinash</span> <br/> Website Designer</span>
        <p className='introPara'>I am a skilled web designer with experience in creating visually <br/> appealing and user friendly websites.</p> 
      <Link><button className='btn'> <IoBag /> Hire me</button>
      </Link> 
    </div>
    <img src='https://res.cloudinary.com/dnbzit1sf/image/upload/v1762754531/profile.image_pt3xby.jpg' alt='Porfile' className='porfile-image'/>
   </section>
  )
}

export default Introduction
