import React from 'react';
import webdev from '../assets/webdev.jpg';
import datascience from '../assets/datascience.png';
import graphicDesign from '../assets/graphicdesign.jpg';

export default function Courses() {
  const courses = [
    {
      img: webdev,
      title: 'Web Development Bootcamp',
      desc: 'Learn the fundamentals of web development and build modern, responsive websites.',
      fee: '$299',
      duration: '12 weeks',
      start: 'May 15, 2025'
    },
    {
      img: datascience,
      title: 'Data Science 101',
      desc: 'Discover the essentials of data science with hands-on projects and real-world challenges.',
      fee: '$349',
      duration: '10 weeks',
      start: 'June 1, 2025'
    },
    {
      img: graphicDesign,
      title: 'Graphic Design Mastery',
      desc: 'Master the art of visual communication, typography, and branding with our expert-led course.',
      fee: '$199',
      duration: '8 weeks',
      start: 'May 30, 2025'
    }
  ];

  return (
    <section className="py-5">
      <div className="container">
        <h2 className="text-center mb-5">Our Courses</h2>
        <div className="row g-4">
          {courses.map((course, index) => (
            <div className="col-sm-12 col-md-6 col-lg-4" key={index}>
              <div className="card h-100">
                <img src={course.img} className="card-img-top" alt={course.title} />
                <div className="card-body">
                  <h5 className="card-title">{course.title}</h5>
                  <p className="card-text">{course.desc}</p>
                </div>
                <ul className="list-group list-group-flush">
                  <li className="list-group-item">Fee: {course.fee}</li>
                  <li className="list-group-item">Duration: {course.duration}</li>
                  <li className="list-group-item">Start Date: {course.start}</li>
                </ul>
                <div className="card-body">
                  <a href="#" className="btn btn-outline-primary w-100">Enroll Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
