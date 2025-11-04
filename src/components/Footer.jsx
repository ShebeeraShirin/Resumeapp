import React from 'react'
import { IoIosMail } from "react-icons/io";
import { IoIosPhonePortrait } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <div style={{backgroundColor:"purple",color:"white",textAlign:"center",padding:"15px",width:"100%"}}>
      <h3><b>Contact Us</b></h3>
      <p style={{cursor:'pointer'}}><IoIosMail />rbuilder@gmail.com</p>
      <p><IoIosPhonePortrait />987543560</p>
      <h5><b>Connect with Us</b></h5>
      
      <FaWhatsapp /><FaInstagram /><FaFacebook /><FaLinkedin />
      

      
    </div>
  )
}

export default Footer
