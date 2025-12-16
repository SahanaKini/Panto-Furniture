import "../styles/experience.css";
import experienceImg from "../assets/images/experience-room.jpg";

export default function Experience() {
  return (
    <section className="experience-section">
      <div className="experience-container">

        {/* IMAGE SIDE */}
        <div className="experience-image-wrapper">
          {/* LEFT BACK CARD */}
          <div className="image-bg-left"></div>

          {/* RIGHT BACK CARD */}
          <div className="image-bg-right"></div>

          {/* MAIN IMAGE */}
          <img src={experienceImg} alt="Experience room" />
        </div>

        {/* TEXT SIDE */}
        <div className="experience-content" id="experiences">
          <span className="label">EXPERIENCES</span>

          <h2>
            We Provide You The <br />
            Best Experience
          </h2>

          <p>
            You don’t have to worry about the result because all of these
            interiors are made by people who are professionals in their fields
            with an elegant and luxurious style and with premium quality
            materials.
          </p>

          <div className="more">
            More Info <span>→</span>
          </div>
        </div>

      </div>
    </section>
  );
}
