<<<<<<< HEAD
=======
// FeaturedWork.jsx
>>>>>>> 4558a338d5743e7961bc6332b208d97dac5f5c0c
import React from 'react';
import { motion } from 'framer-motion';
import './Featuredwork.css';

const items = [
<<<<<<< HEAD
  { src: './f1.jpg', },
  { src: './f2.jpg', },
  { src: './f3.jpg', },
  { src: './f4.jpg', },
  { src: './f5.jpg', },
  { src: './f6.jpg', },
  { src: './f7.jpg', },
  { src: './f8.jpg', },
  { src: './f9.jpg', },

  


=======
  {
    src: './f1.jpg',
    title: 'Corporate Branding Reel',
    category: 'Brand Identity',
    alt: 'Still frame from our Corporate Branding video reel'
  },
  {
    src: './f2.jpg',
    title: 'Product Launch Promo',
    category: 'Promotional Video',
    alt: 'Key visual for a Product Launch promotional video'
  },
  {
    src: './f3.jpg',
    title: 'Event Highlights',
    category: 'Event Coverage',
    alt: 'Highlights montage from a recent client event'
  },
  {
    src: './f4.jpg',
    title: 'Social Media Teaser',
    category: 'Social Media',
    alt: 'Teaser clip screenshot intended for social media distribution'
  },
  {
    src: './f5.jpg',
    title: 'Documentary Snippet',
    category: 'Documentary',
    alt: 'Documentary snippet showcasing storytelling footage'
  },
  {
    src: './f6.jpg',
    title: 'Testimonial Compilation',
    category: 'Testimonials',
    alt: 'Compilation of client testimonial videos'
  },
  {
    src: './f7.jpg',
    title: 'Animated Explainer',
    category: 'Animation',
    alt: 'Frame from an animated explainer video'
  },
  {
    src: './f8.jpg',
    title: 'Drone Aerial Footage',
    category: 'Cinematography',
    alt: 'Aerial shot captured by drone'
  },
  {
    src: './f9.jpg',
    title: 'Creative Montage',
    category: 'Creative Edit',
    alt: 'Artistic montage sequence still'
  },
>>>>>>> 4558a338d5743e7961bc6332b208d97dac5f5c0c
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1]
    }
  },
  hover: {
    y: -5,
    transition: {
      duration: 0.3
    }
  }
};

const FeaturedWork = () => (
  <section className="featured-work">
    <div className="fw-container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="fw-title"
      >
        CHECK OUT OUR FEATURED WORK
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="fw-subtitle"
      >
        Selected projects that showcase our creativity and expertise
      </motion.p>

      <motion.div
        className="fw-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {items.map((item, i) => (
          <motion.figure
            key={i}
            className="fw-item"
            variants={itemVariants}
            whileHover="hover"
          >
            <div className="fw-image-container">
              <img
                src={item.src}
<<<<<<< HEAD
                alt={item.title}
=======
                alt={item.alt}
>>>>>>> 4558a338d5743e7961bc6332b208d97dac5f5c0c
                loading="lazy"
                className="fw-image"
              />
              <div className="fw-overlay">
                <div className="fw-overlay-content">
                  <h3 className="fw-item-title">{item.title}</h3>
                  <p className="fw-item-category">{item.category}</p>
                  <button className="fw-view-button">View Project</button>
                </div>
              </div>
            </div>
          </motion.figure>
        ))}
      </motion.div>
<<<<<<< HEAD


=======
>>>>>>> 4558a338d5743e7961bc6332b208d97dac5f5c0c
    </div>
  </section>
);

<<<<<<< HEAD
export default FeaturedWork;
=======
export default FeaturedWork;
>>>>>>> 4558a338d5743e7961bc6332b208d97dac5f5c0c
