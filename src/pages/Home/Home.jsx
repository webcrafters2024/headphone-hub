import React from "react";
import HeroSlider from "../../components/layout/Hero/HeroSlider";
import {
  categories,
  features,
  bannerDes,
  products,
  bannerDes1,
} from "../../constants/data";
import CategoryCard from "../../components/layout/cards/CategoryCard";
import Banner from "../../components/layout/banner/Banner";
import ProductCard from "../../components/layout/cards/ProductCard";
const Home = () => {
  return (
    <>
      <HeroSlider />
      <section className="category-section section-spacing">
        <div className="container">
          <div className="row">
            {/* Loop through all categories */}
            {categories.map((cat, index) => {
              return (
                <div
                  className={
                    index === 2 || index === 3
                      ? "col-lg-6 col-md-12 mb-4" // Large cards
                      : "col-lg-3 col-md-6 mb-4" // small cards
                  }
                  key={index}
                >
                  <CategoryCard cat={cat} index={index} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="feature-section section-spacing ">
        <div className="container">
          <div className="row">
            {features.map((val, index) => {
              return (
                <div
                  className="col-lg-3 col-md-6 col-sm-6 col-12 mb-3 mb-md-0"
                  key={index}
                >
                  <div className="feature-item d-flex align-items-center flex-column flex-sm-row">
                    <div className="feature-icon me-sm-3 me-0 mb-2 mb-sm-0">
                      <i className={val.icon}></i>
                    </div>
                    <div className="feature-text text-center text-sm-start">
                      <h5 className="fw-bold mb-0">{val.title}</h5>
                      <p className="mb-0 text-muted">{val.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Banner bannerInfo={bannerDes} />

      <section className="product-section">
        <div className="container">
          <h2 className="section-title text-center fw-bold mb-5">
            Best Seller Products
          </h2>
          <div className="row">
            {products.map((product, index) => {
              return (
                <div className="col-lg-3 col-md-6 col-12"  key={index}>
                  <ProductCard product={product} key={index} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Banner bannerInfo={bannerDes1} />
    </>
  );
};

export default Home;
