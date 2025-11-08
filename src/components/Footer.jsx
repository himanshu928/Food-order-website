import React from 'react';
// import { Container, Row, Col } from 'react-bootstrap'; <-- Ise hata diya gaya hai

// Icons: Using simple text/emoji as fallback. Replace with Lucide React or Font Awesome if available.
const Facebook = () => <span role="img" aria-label="facebook" style={{ color: '#1877F2' }}>&#x1F4DC;</span>; // Blue book/document for professional look
const Instagram = () => <span role="img" aria-label="instagram" style={{ color: '#C13584' }}>&#x1F4F8;</span>; // Camera
const Mail = () => <span role="img" aria-label="mail">&#x2709;&#xFE0F;</span>; // Envelope
const Phone = () => <span role="img" aria-label="phone">&#x1F4DE;</span>; // Phone receiver

// --- Custom Styling (Inline for demonstration) ---
const footerStyle = {
  backgroundColor: '#485609ff', // Deep dark background
  color: '#e2e1e1ff',
  paddingTop: '3.5rem',
  paddingBottom: '1rem',
  fontFamily: 'Poppins, Inter, sans-serif', // Using Poppins for a modern feel
};

// Style for the 'boxed' content sections
const cardStyle = {
  backgroundColor: '#373f47ff', // Slightly lighter dark background for the box
  borderRadius: '12px',
  padding: '1.5rem',
  marginBottom: '1.5rem',
  boxShadow: '0 4px 8px rgba(188, 185, 185, 0.4)', // Subtle shadow
  height: '100%', // Ensure all cards have the same height
};

const linkStyle = {
  color: '#FFD700', // Gold color for better visibility
  textDecoration: 'none',
  transition: 'color 0.3s',
  display: 'block',
  marginBottom: '0.6rem',
};

const logoTextStyle = {
  fontSize: '2rem', // Logo size increased
  fontWeight: '800',
  color: '#FF6347', // Primary food brand color
  marginBottom: '1.5rem',
  letterSpacing: '1px',
};

const socialIconStyle = {
  fontSize: '1.8rem', // Larger social icons
  marginRight: '1rem',
  color: '#ffffff',
  transition: 'transform 0.2s',
};

const Footer = () => {
  return (
    // Footer container
    // <Container> ko <footer> tag se replace kiya aur className="container" add kiya
    <footer style={footerStyle} className="shadow-lg">
      <div className="container"> {/* <-- Yahan <Container> ki jagah <div> use kiya */}
        
        {/* <Row> ko <div> className="row" se replace kiya */}
        <div className="row text-center text-md-start">
          
          {/* Column 1: Brand Info and Mission (Base Column - No Card Style) */}
          {/* <Col> ko <div> className="col..." se replace kiya */}
          <div className="col-md-4 col-lg-3 mb-4">
            <div style={logoTextStyle}>Foodie's Hub</div>
            <p className="text-light-subtle small pe-md-3">
              Hum taaza aur swadisht khana aapke darwaze tak pahunchate hain, jo quality aur speed par focus karta hai. Aaj hi farak mehsoos karein!
            </p>
            <h5 className="mt-4 text-white">Follow Us</h5>
            <div className="mt-3">
              <a href="#" style={socialIconStyle} className="hover:scale-110"><Facebook /></a>
              <a href="#" style={socialIconStyle} className="hover:scale-110"><Instagram /></a>
            </div>
          </div>

          {/* Column 2: Quick Links (Inside a Colorful Box) */}
          <div className="col-md-4 col-lg-3 mb-4">
            <div style={cardStyle}>
              <h5 className="mb-3" style={{ color: '#FF6347', borderBottom: '2px solid #FFD700', paddingBottom: '0.5rem' }}>Quick Links</h5>
              <ul className="list-unstyled">
                <li><a href="#menu" style={linkStyle} className="hover:text-white">Poora Menu</a></li>
                <li><a href="#offers" style={linkStyle} className="hover:text-white">Khaas Offers</a></li>
                <li><a href="#about" style={linkStyle} className="hover:text-white">Humare Baare Mein</a></li>
                <li><a href="#faq" style={linkStyle} className="hover:text-white">FAQ & Support</a></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Legal & Policy (Inside a Colorful Box) */}
          <div className="col-md-4 col-lg-3 mb-4">
            <div style={cardStyle}>
              <h5 className="mb-3" style={{ color: '#FF6347', borderBottom: '2px solid #FFD700', paddingBottom: '0.5rem' }}>Legal</h5>
              <ul className="list-unstyled">
                <li><a href="#privacy" style={linkStyle} className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#terms" style={linkStyle} className="hover:text-white">Terms of Service</a></li>
                <li><a href="#refund" style={linkStyle} className="hover:text-white">Refund Policy</a></li>
                <li><a href="#sitemap" style={linkStyle} className="hover:text-white">Sitemap</a></li>
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Info (Inside a Colorful Box) */}
          <div className="col-md-4 col-lg-3 mb-4 d-none d-lg-block">
            {/* Hiding on medium screens to keep 3 columns clean, showing on large screens */}
            <div style={cardStyle}>
              <h5 className="mb-3" style={{ color: '#FF6347', borderBottom: '2px solid #FFD700', paddingBottom: '0.5rem' }}>Contact Us</h5>
              <p className="small" style={{ color: '#FFD700' }}>
                <span className="me-2" style={{ color: '#FF6347' }}><Mail /></span> support@foodieshub.com
              </p>
              <p className="small" style={{ color: '#FFD700' }}>
                <span className="me-2" style={{ color: '#FF6347' }}><Phone /></span> +91 98765 43210
              </p>
              <p className="text-light-subtle small">
                Address: 123 Food Street, Delicious City, 110001
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Line (Separator) */}
        <hr className="my-4 border-light-subtle opacity-25" />

        {/* Copyright Section */}
        <div className="row"> {/* <-- <Row> ko <div> se replace kiya */}
          <div className="col text-center"> {/* <-- <Col> ko <div> se replace kiya */}
            <p className="text-light-subtle small mb-0">
              &copy; {new Date().getFullYear()} Foodie's Hub. All Rights Reserved.
            </p> {/* <-- Yahan 'Upar' ki jagah 'p' kar diya gaya hai */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;