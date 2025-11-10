import React from 'react'
import './skills.css'
import { IoLogoHtml5 } from "react-icons/io";
import { FaCss3Alt } from "react-icons/fa";
import { FaBootstrap } from "react-icons/fa6";
import { DiJavascript } from "react-icons/di";
import { RiReactjsLine } from "react-icons/ri";
import { FaPython } from "react-icons/fa6";

import { FaNodeJs } from "react-icons/fa";
import { FaJava } from "react-icons/fa6";

import { AiOutlineConsoleSql } from "react-icons/ai";
import { DiMongodb } from "react-icons/di";


function Skills() {
  return (
    <section id="skills">
        <span className='skillsTitle'>What I Know</span> <br/>
        <span className='skillsDescription'>I am a skilled and passinoate web desinger with experience in creating visually appealing and user-friendly website.I have a strong understanding of design and a keen eye for details. I am proficient in HTML, CSS and JavaScript.</span>
       <div className='frontEndSkills'>
        <h1>Front End </h1>
        <ul className='skillsList'>
            <li className='skillsNames'>
               <IoLogoHtml5 className='html' />  <FaCss3Alt className='css' />  <FaBootstrap  className='bootstrap' />  <DiJavascript  className='javascriot'/>  <RiReactjsLine  className='html'/>
            </li>
        </ul>
       </div>
       <div className='frontEndSkills'>
        <h1>Back End </h1>
        <ul className='skillsList'>
            <li className='skillsNames'>
               < FaPython/>  <FaNodeJs /> <FaJava />
            </li>
        </ul>
       </div>
       <div className='frontEndSkills'>
        <h1>DataBases</h1>
        <ul className='skillsList'>
            <li className='skillsNames'>
              <AiOutlineConsoleSql /> <DiMongodb />
            </li>
        </ul>
       </div>
       
       
       
    </section>
  )
}

export default Skills
