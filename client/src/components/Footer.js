import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="w-full pt-4 pb-4 mt-8 bg-gradient-to-br from-emerald-50 via-white to-green-50 border-t border-emerald-200">
      <div className="px-2 max-w-screen-xl mx-auto">
        <h2 className="text-3xl md:text-3xl font-medium tracking-wider text-center text-gray-800 mb-2">Let’s Build Together</h2>
        <div className="flex justify-center gap-8 text-3xl text-gray-700 mb-2">
          <a href="https://www.linkedin.com/in/mirali-jivani-26495b280/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors duration-200" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="https://github.com/mirali638" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors duration-200" aria-label="GitHub"><FaGithub /></a>
          <a href="https://leetcode.com/u/mirali638/" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors duration-200" aria-label="LeetCode"><SiLeetcode /></a>
        </div>
        <div className="text-center text-sm text-gray-500">Made with <span className="text-red-500">❤️</span> by Mirali</div>
      </div>
    </footer>
  );
};

export default Footer;