import React from 'react'
import { FaEnvelope, FaLinkedinIn } from 'react-icons/fa';
import { SiGithub } from 'react-icons/si';

function Footer() {
  return (
    <footer className='w-full bg-[#242125] flex gap-2 justify-center items-center text-sm md:text-base text-gray-400 py-4 border-t border-t-[#ffffff14]'>
        <p>&#169; {new Date().getFullYear()} Paniz.dev</p>
        <div className='flex gap-2'>
            <a className="transition-color duration-300 hover:text-violet-400" href='https://github.com/zahra-bn75' target='_blank' rel='noopener noreferrer'>
                <SiGithub/>
            </a>
            <a className="transition-color duration-300 hover:text-violet-400" href='https://www.linkedin.com/in/zahra-baniasadi' target='_blank' rel='noopener noreferrer'>
                <FaLinkedinIn/>
            </a>
            <a className="transition-color duration-300 hover:text-violet-400" href='mailto:zahrabaniasadi75@gmail.com' target='_blank' rel='noopener noreferrer'>
                <FaEnvelope/>
            </a>
        </div>
    </footer>
  )
}

export default Footer;