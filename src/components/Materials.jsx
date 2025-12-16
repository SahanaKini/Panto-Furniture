import "../styles/materials.css";

import img1 from "../assets/images/material-chair.jpg";
import img2 from "../assets/images/material-sofa.jpg";
import img3 from "../assets/images/material-table.jpg";

export default function Materials() {
  return (
    <section className="materials-section">
      <div className="materials-container">

        {/* LEFT CONTENT */}
        <div className="materials-content">
          <span className="label">MATERIALS</span>

          <h2>
            Very Serious <br />
            Materials For Making <br />
            Furniture
          </h2>

          <p>
            Because panto was very serious about designing furniture for our
            environment, using a very expensive and famous capital but at a
            relatively low price.
          </p>

          <div className="more">
            More Info <span>→</span>
          </div>
        </div>

        {/* RIGHT IMAGES */}
        <div className="materials-images">
          <div className="left-images">
            <img src={img1} alt="Material 1" />
            <img src={img2} alt="Material 2" />
          </div>

          <div className="right-image">
            <img src={img3} alt="Material 3" />
          </div>
        </div>

      </div>
    </section>
  );
}
