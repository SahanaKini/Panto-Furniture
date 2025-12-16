import "../styles/navbar.css";
import bagIcon from "../assets/icons/bag-white.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="logo">Panto</div>

      {/* CENTER */}
      <ul className="nav-links">
        <li className="dropdown">
          {/* MAIN CLICK → PRODUCTS PAGE */}
          <a href="#products" className="dropdown-title">
            Furniture ▾
          </a>

          {/* DROPDOWN */}
          <ul className="dropdown-menu">
            <li>
              <a href="/?category=Chair#products">Chair</a>
            </li>
            <li>
              <a href="/?category=Beds#products">Bed</a>
            </li>
            <li>
              <a href="/?category=Sofa#products">Sofa</a>
            </li>
            <li>
              <a href="/?category=Lamp#products">Lamp</a>
            </li>
          </ul>
        </li>

        <li>
          <a href="#products">Shop</a>
        </li>
        {/* About Us → Experiences */}
        <li>
          <a href="#experiences">About Us</a>
        </li>

        {/* Contact → Last page */}
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>

      {/* RIGHT */}
      <div className="cart-container">
        <img src={bagIcon} className="bag-icon" alt="Cart" />
        <span className="cart-badge">0</span>
      </div>
    </nav>
  );
}
