import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <div style={{ height: "auto" }} className=' p-0 bg text-white d-flex flex-column align-items-center pt-5 pb-5'>
        <h1>Contact Us</h1>
        <p className=' m-0 mt-3'><MdEmail />contact@gmail.com</p>
        <p>1234567898</p>
        <h4 className=' mt-4'>Contact With Us</h4>
        <div className=' mb-5'>
          <FaWhatsapp  className=' fs-4 me-3'/>
          <FaInstagram className=' fs-4 me-3'/>
          <FaLinkedinIn className=' fs-4 me-3' />
        </div>
        <p>Designed and built with ❤️ using REACT</p>
      </div>
    </div>
  )
}

export default Footer