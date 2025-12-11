"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const fullText = "Fullstack Web Developer";
  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 150;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(fullText.slice(0, index + 1));
        if (index + 1 === fullText.length) {
          setIsDeleting(true);
        } else {
          setIndex(index + 1);
        }
      } else {
        setDisplayedText(fullText.slice(0, index - 1));
        if (index - 1 === 0) {
          setIsDeleting(false);
          setIndex(0);
        } else {
          setIndex(index - 1);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [index, isDeleting]);

  const [showCVPopup, setShowCVPopup] = useState(false);
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const handleCVClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowCVPopup(true);
    setTimeout(() => setShowCVPopup(false), 3000);
  };

  const handleSend = () => {
    setShowContactPopup(true);
    setName("");
    setEmail("");
    setMessage("");
    setTimeout(() => setShowContactPopup(false), 3000);
  };
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>My Portfolio</title>
      <link rel="stylesheet" href="style.css" />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <nav>
        <h1>My Portfolio.</h1>
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <section id="home" className="home">
        <div className="content">
          <h2>Hello! It's Me</h2>
          <h1>Aljay R. Sebuguero</h1>
          <h3>
            And I'm a <span className="typewriter">{displayedText}</span>
          </h3>
          <p>
            I’m an aspiring Fullstack Developer who enjoys building responsive
            and user-friendly web applications. I love working with Laravel,
            Vue.js, and modern web tools to turn creative ideas into real-world
            solutions. I’m continuously learning to improve both design and
            backend development skills.
          </p>

          <div className="social-icons">
            <a href="#">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#">
              <i className="fa-brands fa-discord"></i>
            </a>
          </div>

          <div className="buttons">
            <a href="#" className="btn-outline" onClick={handleCVClick}>
              Download CV
            </a>
          </div>

          {showCVPopup && (
            <div className="popup red-popup">
              <p>Under Maintenance</p>
            </div>
          )}
        </div>

        <div className="image">
          <img
            src="profile.png"
            alt="Profile Picture"
            className="profile-pic"
          />
        </div>
      </section>

      <section id="about">
        <h2>About Me</h2>
        <div className="about-container">
          <div className="about-image">
            <img
              src="profile.png"
              alt="Profile Picture"
              className="profile-pic"
            />
          </div>
          <div className="about-text">
            <p>
              I'm Aljay R. Sebuguero, an aspiring Fullstack Web Developer who
              loves creating responsive and user-friendly web applications. I
              enjoy working with both frontend and backend technologies,
              especially Laravel, Vue.js, and MySQL, to bring ideas to life
              through code.
            </p>
            <p>
              I'm passionate about learning new tools, improving my development
              skills, and building projects that are both creative and
              functional. My goal is to grow as a developer who can design,
              develop, and deploy complete web solutions that make a real
              impact.
            </p>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2>My Skills</h2>

        <div className="infinite-slider">
          <div className="slide-track">
            <img src="vue.png" alt="Vue.js" />
            <img src="laravel.png" alt="Laravel" />
            <img src="inertia.png" alt="Inertia" />
            <img src="php.png" alt="PHP" />
            <img src="vue.png" alt="Vue.js" />
            <img src="laravel.png" alt="Laravel" />
            <img src="inertia.png" alt="Inertia" />
            <img src="php.png" alt="PHP" />
            <img src="vue.png" alt="Vue.js" />
            <img src="laravel.png" alt="Laravel" />
            <img src="inertia.png" alt="Inertia" />
            <img src="php.png" alt="PHP" />
          </div>
        </div>
      </section>

      <section id="projects">
        <h2>My Projects</h2>
        <div className="projects-container">
          <img src="project1.png" alt="Project 1" />
          <img src="project2.png" alt="Project 2" />
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <form>
          <div className="form-group">
            <label htmlFor="name">Your Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Your Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              placeholder="Type your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>

          <button type="button" onClick={handleSend}>
            Send
          </button>
        </form>

        {showContactPopup && (
          <div className="popup green-popup">
            <p>Successfully submitted!</p>
          </div>
        )}
      </section>

      <footer>
        <p>© 2025 ARS. All rights reserved.</p>
      </footer>
    </>
  );
}
