import React, { useState } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="section home fade-in">
            <img
              src="/shashank.jpeg"
              alt="Shashank Ganesh Fulpagar"
              className="profile-photo"
            />
            <h1>Hello, I'm <span className="highlight">Shashank Ganesh Fulpagar</span></h1>
            <p className="subtitle">Full Stack Developer 🚀 | Tech Enthusiast 💡 | Problem Solver 🧠</p>
          </div>
        );

      case 'projects':
        return (
          <div className="section fade-in">
            <h2>💼 Projects</h2>
            <ul className="custom-list">
              <li>
                <strong>Portfolio Website:</strong> Responsive React portfolio with dark mode toggle.
              </li>
              <li>
                <strong>Smart Expense Tracker:</strong> MERN app with chart visualizations & voice commands.
              </li>
              <li>
                <strong>AI Blog Generator:</strong> Uses OpenAI API to generate blog posts from prompts.
              </li>
            </ul>
          </div>
        );

      case 'hobbies':
        return (
          <div className="section fade-in">
            <h2>🎯 Hobbies & Interests</h2>
            <ul className="custom-list">
              <li>🏊‍♂️ Swimming — My go-to stress reliever</li>
              <li>♟ Chess — I love strategic thinking</li>
              <li>💻 Building Side Projects — Always learning</li>
              <li>📚 Reading Tech Blogs — Stay updated</li>
              <li>🎮 Gaming — Competitive & story-driven games</li>
            </ul>
          </div>
        );

      case 'certificates':
        return (
          <div className="section fade-in">
            <h2>📜 Certificates</h2>
            <ul className="custom-list">
              <li>
                <a href="https://coursera.org/verify/specialization/1QAAEZKALDHK" target="_blank" rel="noopener noreferrer">
                  Blockchain Specialization – Coursera
                </a>
              </li>
              <li>
                <a href="https://www.credly.com/badges/997790e8-44ec-4b52-8fb0-49d1b9301638" target="_blank" rel="noopener noreferrer">
                  Red Hat Application Development I (Java EE)
                </a>
              </li>
              <li>
                <a href="https://coursera.org/verify/specialization/OWS75VTSCTAD" target="_blank" rel="noopener noreferrer">
                  Software Engineering – Coursera
                </a>
              </li>
            </ul>
          </div>
        );

      case 'contact':
        return (
          <div className="section fade-in">
            <h2>📬 Contact Me</h2>
            <p>Email: <a href="mailto:shashank@gmail.com">shashank@gmail.com</a></p>
            <p>
              LinkedIn:{' '}
              <a href="https://linkedin.com/in/rohanbharatdhope" target="_blank" rel="noopener noreferrer">
                linkedin.com/in/rohanbharatdhope
              </a>
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`App ${darkMode ? 'dark-mode' : ''}`}>
      <nav className="navbar">
        <div className="nav-container">
          <ul className="nav-links">
            <li onClick={() => setActiveSection('home')}>🏠 Home</li>
            <li onClick={() => setActiveSection('projects')}>💼 Projects</li>
            <li onClick={() => setActiveSection('hobbies')}>🎮 Hobbies</li>
            <li onClick={() => setActiveSection('certificates')}>📄 Certificates</li>
            <li onClick={() => setActiveSection('contact')}>📧 Contact</li>
          </ul>
          <button onClick={toggleDarkMode} className="toggle-btn" aria-label="Toggle Dark Mode">
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </nav>

      {renderSection()}

      <footer className="footer">
        <p>&copy; 2025 Shashank Ganesh Fulpagar. Built with 💙 and React.</p>
      </footer>
    </div>
  );
}

export default App;
