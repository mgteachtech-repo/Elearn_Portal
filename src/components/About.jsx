import React from 'react';
import aboutImg from '../assets/about-section.jpg';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-12 col-md-6 mb-4 mb-md-0">
            <img src={aboutImg} alt="About Us" className="img-fluid rounded shadow" />
          </div>
          <div className="col-12 col-md-6">
            <h2 className="mb-4">About LearnIt</h2>
            <p className="lead">
              LearnIt is an innovative online learning platform designed to empower learners of all ages with high-quality, accessible, and engaging educational content.
            </p>
            <ul className="list-unstyled">
              <li className="mb-2">✅ Courses from top instructors worldwide</li>
              <li className="mb-2">✅ Learn at your own pace, anywhere</li>
              <li className="mb-2">✅ Certifications to boost your career</li>
              <li className="mb-2">✅ Interactive community and mentorship</li>
            </ul>
            <Link to="/courses" className="btn btn-primary btn-sm mt-3">Explore Courses</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
