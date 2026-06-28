import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">© {new Date().getFullYear()} MERN Blog Platform</div>
    </footer>
  );
}

