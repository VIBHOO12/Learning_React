import React,{Component} from 'react'

export default function Footer() {
  return (
    <div>
      <footer className="bg-dark text-white text-center mt-5 fixed-bottom">
      <div className="container">
        <p className="mb-1">© 2025 Top Trend. All Rights Reserved.</p>

        {/* Social Media Icons */}
        <div>
          <a href="#" className="text-white me-3">
            <i className="fab fa-facebook fa-lg"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="fab fa-twitter fa-lg"></i>
          </a>
          <a href="#" className="text-white me-3">
            <i className="fab fa-instagram fa-lg"></i>
          </a>
          <a href="#" className="text-white">
            <i className="fab fa-youtube fa-lg"></i>
          </a>
        </div>
      </div>
    </footer>
    </div>
  );
}
