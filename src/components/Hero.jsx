import "../styles/hero.css";
import heroBg from "../assets/images/hero-bg.jpg";
import searchIcon from "../assets/icons/search-white.png";

export default function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-content">
        <h1>
          Make Your Interior More <br />
          Minimalistic & Modern
        </h1>

        <p>
          Turn your room with panto into a lot more minimalist
          and modern with ease and speed
        </p>

        <div className="search-box">
          <input type="text" placeholder="Search furniture" />
          <div className="search-circle">
            <img src={searchIcon} alt="search" />
          </div>
        </div>
      </div>

      {/* WHITE BLUR AT BOTTOM */}
      <div className="hero-bottom-fade"></div>
    </section>
  );
}
