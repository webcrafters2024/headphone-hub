import React from "react";
import "./navigation.css";

const Footer = () => {
  return (
    <>
      <footer>
        <div className="container">
          <div className="row">
            <div className="col-md-3">
              <h1 className="logo"> Web Crafters</h1>
            </div>
            <div className=" col-lg-2">
              <h1 className="footer-title"> Visit Link</h1>
              <ul className="list">
                <li>Shop</li>
                <li>Privacy</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>

            <div className=" col-lg-2">
              <h1 className="footer-title"> Company</h1>
              <ul className="list">
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
              </ul>
            </div>
            <div className=" col-lg-2">
              <h1 className="footer-title"> Contact</h1>
              <ul className="list">
                <li>+91 987654321</li>
                 <li>Info@yourdomain.com</li>
               
              </ul>


            </div>

            <div className="col-lg-3">
              <h1 className="footer-title"> Contact</h1>
              <p>

                is simply dummy text of the printing and typesetting
              </p>
            </div>
          </div>
          <div className="row border-top mt-3">
            <div className="col-12 my-4">
              <p className="text-muted"> @ 2026 By Web Crafters. All rights reserved</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
