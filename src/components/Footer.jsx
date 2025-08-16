import React from 'react';

export default function Footer() {
  return (
    <footer className="text-light py-5" style={{ backgroundColor: 'rgb(33, 3, 168)' }}>
      <div className="container">
        <div className="row">
          <div className="col-12 col-md-6 mb-4 mb-md-0">
            <p className="fs-3">
              You can enquire about the <br />
              <span style={{ color: 'aqua', borderBottom: 'solid 5px rgb(163, 219, 243)' }}>course</span> here:
            </p>
            <h4 className="mb-3">Contact Details</h4>
            <p className="mb-1"><strong>Address:</strong> Pep Softwares, Thindal, Erode</p>
            <p className="mb-1"><strong>Email:</strong> contact@learnit.com</p>
            <p className="mb-1"><strong>Phone:</strong> 0424-4567890</p>
            <p className="mb-0"><strong>Office Hours:</strong> Mon - Fri, 9AM - 6PM</p>
          </div>
          <div className="col-12 col-md-6">
            <h4 className="mb-3">Feedback Form</h4>
            <form id="feedbackForm">
              <div className="mb-3">
                <label htmlFor="feedbackName" className="form-label">Name</label>
                <input type="text" className="form-control" id="feedbackName" placeholder="Enter your name" required />
              </div>
              <div className="mb-3">
                <label htmlFor="feedbackEmail" className="form-label">Email</label>
                <input type="email" className="form-control" id="feedbackEmail" placeholder="Enter your email" required />
              </div>
              <div className="mb-3">
                <label htmlFor="feedbackMessage" className="form-label">Feedback</label>
                <textarea className="form-control" id="feedbackMessage" rows="3" placeholder="Enter your feedback" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Submit Feedback</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
