import { useState } from "react";
import "../styles/products.css";

/* Chair images */
import chair1 from "../assets/images/chair-sakarias.png";
import chair2 from "../assets/images/chair-baltsar.png";
import chair3 from "../assets/images/chair-anjay.png";
import chair4 from "../assets/images/chair-nyantuy.png";

/* Bed images */
import bed1 from "../assets/images/bed1.jpg";
import bed2 from "../assets/images/bed2.jpg";
import bed3 from "../assets/images/bed3.jpg";
import bed4 from "../assets/images/bed4.jpg";

/* Sofa images */
import sofa1 from "../assets/images/sofa1.jpg";
import sofa2 from "../assets/images/sofa2.jpg";
import sofa3 from "../assets/images/sofa3.jpg";
import sofa4 from "../assets/images/sofa4.jpg";

/* Lamp images */
import lamp1 from "../assets/images/lamp1.jpg";
import lamp2 from "../assets/images/lamp2.jpg";
import lamp3 from "../assets/images/lamp3.jpg";
import lamp4 from "../assets/images/lamp4.jpg";

export default function Products() {
  const [activeTab, setActiveTab] = useState("Chair");
  const [showAll, setShowAll] = useState(false);

  /* PRODUCTS BY CATEGORY */
  const productData = {
    Chair: [
      { img: chair1, name: "Sakarias Armchair", price: "$392" },
      { img: chair2, name: "Baltsar Chair", price: "$299" },
      { img: chair3, name: "Anjay Chair", price: "$519" },
      { img: chair4, name: "Nyantuy Chair", price: "$921" },
    ],

    Beds: [
      { img: bed1, name: "Modern King Bed", price: "$1299" },
      { img: bed2, name: "Luxury Queen Bed", price: "$1099" },
      { img: bed3, name: "Classic Wooden Bed", price: "$999" },
      { img: bed4, name: "Comfort Bed Pro", price: "$1399" },
    ],

    Sofa: [
      { img: sofa1, name: "Minimal Sofa", price: "$899" },
      { img: sofa2, name: "Modern Sofa Set", price: "$1199" },
      { img: sofa3, name: "Luxury Sofa", price: "$1499" },
      { img: sofa4, name: "Compact Sofa", price: "$799" },
    ],

    Lamp: [
      { img: lamp1, name: "Table Lamp", price: "$199" },
      { img: lamp2, name: "Floor Lamp", price: "$249" },
      { img: lamp3, name: "Desk Lamp", price: "$149" },
      { img: lamp4, name: "Modern Lamp", price: "$299" },
    ],
  };

  /* Duplicate items for View All */
  const repeatedProducts = productData[activeTab].map((item) => ({
    ...item,
    name: item.name + " Plus",
  }));

  const visibleProducts = showAll
    ? [...productData[activeTab], ...repeatedProducts]
    : productData[activeTab];

  return (
    <section className="products-section" id="products">
      <h2>Best Selling Product</h2>

      {/* CATEGORY TABS */}
      <div className="product-tabs">
        {["Chair", "Beds", "Sofa", "Lamp"].map((tab) => (
          <span
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => {
              setActiveTab(tab);
              setShowAll(false);
            }}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* PRODUCTS */}
      <div className="product-wrapper">
        <button className="arrow left">←</button>

        <div className="product-grid">
          {visibleProducts.map((item, index) => (
            <ProductCard
              key={index}
              img={item.img}
              name={item.name}
              price={item.price}
              flip={activeTab === "Chair" && index < 3}
            />
          ))}
        </div>

        <button className="arrow right">→</button>
      </div>

      {/* VIEW ALL / VIEW LESS */}
      <div className="view-all" onClick={() => setShowAll(!showAll)}>
        {showAll ? "View Less ←" : "View All →"}
      </div>
    </section>
  );
}

/* CARD COMPONENT */
function ProductCard({ img, name, price, flip }) {
  return (
    <div className="product-card">
      <img src={img} alt={name} className={flip ? "flip-img" : ""} />

      <div className="card-body">
        <span className="category">Category</span>
        <h4>{name}</h4>

        <div className="rating">★★★★★</div>

        <div className="price-row">
          <span className="price">{price}</span>
          <button className="add-btn">+</button>
        </div>
      </div>
    </div>
  );
}

