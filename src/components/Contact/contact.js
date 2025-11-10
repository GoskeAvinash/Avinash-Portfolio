import React, { useRef } from 'react'
import './contact.css'
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import emailjs from '@emailjs/browser';

function Contact() {
    const form = useRef();
    
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_utyqymj', 'template_0mqwwds', form.current, {
        publicKey: 'WbrJQblmA6disgXkLg1ZY',
      })
      .then(
        (result) => {
          console.log(result.text);
          e.target.reset();
          alert("Email sent !")
        },
        (error) => {
          console.log(error.text);
        },
      );
    }
  return (
    <section id='contactPage'>
        <div className='contact'>
            <h1 className='contactTitle'>Contact Me</h1>
            <span className='contactDescription'>Please fill out the form below to discuss any work oppourtunities</span>
            <form className='contactForm' ref={form} onSubmit={sendEmail}>
                <input type="text" className='name' placeholder='Your Name' name='your_name'>
                </input>
                <input type='email' className='email' placeholder='Your Email' name='your_email'></input>
               <textarea name='message' cols={30} rows={5} placeholder='Your Message' className='msg'></textarea>
               <button className='submitBtn' type='submit' value="send"> Submit</button>
            </form>
<div className='links'>
</div>
<FaFacebook className='link'/>
<FaLinkedin className='link'/>
<FaGithubSquare className='link' />
<FaTwitterSquare  className='link'/>
        </div>
    </section>
  )
}

export default Contact
