import React from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/heroImage.jpg';

export default function Home() {
  return (
    <div className="hero-section text-center text-white position-relative w-100"
         style={{
           background: `url(${heroBg}) center center/cover no-repeat`,
           minHeight: '100vh'
         }}>
      <div className="position-absolute top-0 start-0 w-100 h-100"
           style={{ background: 'rgba(0,0,0,0.5)' }}></div>
      <div className="container position-relative d-flex flex-column align-items-center justify-content-center h-100">
        <section className="hero-text">
          <h1 className="display-4 fw-bold">Welcome to LearnIt</h1>
          <p className="lead">Your Gateway to High-Quality Online Courses</p>
          <Link to="/courses" className="btn btn-primary btn-lg">Explore Courses</Link>
        </section>
      </div>
    </div>
  );
}
