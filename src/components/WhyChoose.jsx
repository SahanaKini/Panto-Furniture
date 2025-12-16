import "../styles/whychoose.css";

export default function WhyChoose() {
  return (
    <section className="why-section">
      <div className="why-container">

        {/* LEFT TITLE */}
        <div className="why-title">
          <h2>
            Why <br />
            Choosing Us
          </h2>
        </div>

        {/* RIGHT CONTENT */}
        <div className="why-features">
          <div className="why-card">
            <h4>Luxury facilities</h4>
            <p>
              The advantage of hiring a workspace with us is that gives you
              comfortable service and all-around facilities.
            </p>
            <span className="more">
              More Info <span>→</span>
            </span>
          </div>

          <div className="why-card">
            <h4>Affordable Price</h4>
            <p>
              You can get a workspace of the highest quality at an affordable
              price and still enjoy the facilities that are only here.
            </p>
            <span className="more">
              More Info <span>→</span>
            </span>
          </div>

          <div className="why-card">
            <h4>Many Choices</h4>
            <p>
              We provide many unique workspace choices so that you can choose
              the workspace to your liking.
            </p>
            <span className="more">
              More Info <span>→</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
