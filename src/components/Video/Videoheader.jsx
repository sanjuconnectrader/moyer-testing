

import React from 'react';
import './Videoheader.css';

const Videoheader = () => {
  return (
    <section
      className="video-production"
      style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/video-prod.webp)` }}
    >
      <div className="overlay"></div>
      <div className="content">
        <h1>Video Production Packages</h1>
        <div className="underline"></div>
        <a href="/video-production-packages" className="video-production__btn">
          {/* Visible to sighted users: */}
          <span aria-hidden="true">Learn More</span>
          {/* Hidden visually but read by search engines & screen readers: */}
          <span className="sr-only">
            Explore our Video Production Packages for pricing, deliverables, and add-ons
          </span>
        </a>
      </div>
    </section>
  );
};

export default Videoheader;
