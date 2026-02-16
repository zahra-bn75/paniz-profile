import React from 'react'
import { FaLinkedinIn } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';

function Footer() {
  return (
    <footer className='w-full bg-[#242125] flex gap-4 justify-center items-center text-gray-400 py-4 border-t border-t-[#ffffff14]'>
        <p>&#169; {new Date().getFullYear()} Paniz.dev</p>
        <div className='flex gap-2'>
            <a href='https://github.com/' target='_blank' rel='noopener noferrer'>
                <SiGithub/>
            </a>
            <a href='https://www.linkedin.com/in/' target='_blank' rel='noopener noferrer'>
                <FaLinkedinIn/>
            </a>
        </div>
    </footer>
  )
}

export default Footer;