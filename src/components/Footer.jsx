import "../styles/footer.css";

import fb from "../assets/icons/facebook.png";
import tw from "../assets/icons/twitter.png";
import ig from "../assets/icons/instagram.png";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">

        <div className="footer-brand">
          <h3>Panto</h3>
          <p>
            The advantage of hiring a workspace with us is that gives you
            comfortable service and all-around facilities.
          </p>
        </div>

        <div className="footer-column">
          <h4>Services</h4>
          <ul>
            <li>Email Marketing</li>
            <li>Campaigns</li>
            <li>Branding</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Furniture</h4>
          <ul>
            <li>Beds</li>
            <li>Chair</li>
            <li>All</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Follow Us</h4>
          <ul className="social-list">
            <li><img src={fb} /> Facebook</li>
            <li><img src={tw} /> Twitter</li>
            <li><img src={ig} /> Instagram</li>
          </ul>
        </div>

      </div>

      <div className="footer-bottom">
        <span>Copyright © 2021</span>
        <div>
          <span>Terms & Conditions</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
