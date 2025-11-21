import React from 'react';
import './App.css';

// 1. DATA (Dummy Data zay ma talab)
const courses = [
  { id: 1, title: "The AI Engineer Course 2025", instructor: "365 Careers", rating: 4.6, price: "E£349.99", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&q=80" },
  { id: 2, title: "Intro to AI Agents", instructor: "365 Careers", rating: 4.4, price: "E£349.99", image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&q=80" },
  { id: 3, title: "AI Foundations", instructor: "Rahul Singh", rating: 5.0, price: "E£349.99", image: "https://images.unsplash.com/photo-1655720357761-f18ea9e5e7e6?w=500&q=80" },
  { id: 4, title: "Salesforce AI Guide", instructor: "Matt Gerry", rating: 4.8, price: "E£349.99", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80" }
];

const partners = ["Volkswagen", "Samsung", "Cisco", "Vimeo", "P&G", "Hewlett Packard", "Citi", "Ericsson"];

// 2. COMPONENTS
function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Udemy</div>
      <input type="text" placeholder="Search for anything" className="search-bar" />
      <div className="nav-links">
        <span>Plans & Pricing</span>
        <span>Udemy Business</span>
        <span>Teach on Udemy</span>
      </div>
      <div className="auth-buttons">
        <button className="btn login">Log in</button>
        <button className="btn signup">Sign up</button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <h1>Jump into learning for less</h1>
        <p>If you're new to Udemy, we've got good news: For a limited time, courses start at just E£259.99 for new learners!</p>
      </div>
    </header>
  );
}

function CourseList() {
  return (
    <section className="courses-section">
      <h2>Expand your career opportunities with Python</h2>
      <p>Take one of Udemy’s range of Python courses and learn how to code using this incredibly useful language.</p>
      <button className="explore-btn">Explore Python</button>
      
      <div className="course-container">
        {courses.map(course => (
          <div key={course.id} className="course-card">
            <img src={course.image} alt={course.title} />
            <h3>{course.title}</h3>
            <p className="instructor">{course.instructor}</p>
            <div className="rating">⭐ {course.rating}</div>
            <div className="price">{course.price}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="partners-section">
      <p>Trusted by over 15,000 companies and millions of learners around the world</p>
      <div className="logos">
        {partners.map((p, index) => <span key={index} className="partner-logo">{p}</span>)}
      </div>
    </section>
  );
}

// 3. MAIN APP
function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <CourseList />
      <Partners />
    </div>
  );
}

export default App;