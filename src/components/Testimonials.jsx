import "../styles/testimonials.css";

import bg1 from "../assets/images/testimonial-1.jpg";
import bg2 from "../assets/images/testimonial-2.jpg";
import bg3 from "../assets/images/testimonial-3.jpg";

import c1 from "../assets/images/client-1.png";
import c2 from "../assets/images/client-2.png";
import c3 from "../assets/images/client-3.png";

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <span className="label">TESTIMONIALS</span>
      <h2>Our Client Reviews</h2>

      <div className="testimonial-wrapper">

        <button className="arrow left">‹</button>

        <TestimonialCard
          bg={bg1}
          avatar={c1}
          name="Bang Upin"
          role="Pedagang Asongan"
          text="Terimakasih banyak, kini rumahku menjadi lebih mewah dan terlihat mahal."
        />

        <TestimonialCard
          bg={bg2}
          avatar={c2}
          name="Ibuk Sukiijan"
          role="Ibu Rumah Tangga"
          text="Makasih Panto, aku sekarang berasa tinggal di apartment karena barang yang terlihat mewah."
        />

        <TestimonialCard
          bg={bg3}
          avatar={c3}
          name="Mpok Ina"
          role="Karyawan Swasta"
          text="Sangat terjangkau untuk kantong saya yang tidak terlalu banyak."
        />

        <button className="arrow right">›</button>

      </div>
    </section>
  );
}

function TestimonialCard({ bg, avatar, name, role, text }) {
  return (
    <div
      className="testimonial-card"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="testimonial-content">
        <img src={avatar} alt={name} className="avatar" />
        <h4>{name}</h4>
        <span className="role">{role}</span>

        <p>{text}</p>

        <div className="rating">★★★★★</div>
      </div>
    </div>
  );
}
