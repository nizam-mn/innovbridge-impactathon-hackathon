import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext';
import imageGirl from '../assets/imageGirl.png'
import logo from "../assets/logo.png";

export default function Home () {
      const { user } = useAuth();
    
  return (
    <div>
      <Hero/>
      <Features/>
      <Footer/>
    </div>
  )
}



function Hero(){
    return(
        <section className="hero">
            <div className="hero-inner">
                <div className="hero-image-div">
                    <img src={imageGirl} />
                </div>
                <div className="hero-content-div">
                    <h1>Learn What Matters. Do What Counts..</h1>
                    <p>InnovBridge helps you learn, build, and showcase skills through real startup challenges.</p><br />
                    <a className="cta" href="#">Get Started <i class="fa-solid fa-circle-arrow-right"></i></a>
                </div>

                
            </div>
        </section>
    )
}

import { useEffect } from "react";

function Features() {

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll(".fade-up").forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="features-section">
      <h2 className="section-title fade-up">What we provide</h2>

      <p className="section-subtitle fade-up">
        Learn the right skills, follow a clear roadmap, and grow with real opportunities.
      </p>

      <div className="features">

        <div className="feature-item fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="feature-icon">
            <i className="fa-solid fa-sitemap"></i>
          </div>
          <h3 className="feature-title">Road Map</h3>
          <p className="feature-description">
            Get a personalized career roadmap based on your skill level and target role, so you always know what to learn next.
          </p>
        </div>

        <div className="feature-item fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="feature-icon">
            <i className="fa-solid fa-graduation-cap"></i>
          </div>
          <h3 className="feature-title">Courses</h3>
          <p className="feature-description">
            Discover curated course recommendations that help you close your skill gaps faster and more effectively.
          </p>
        </div>

        <div className="feature-item fade-up" style={{ animationDelay: "0.3s" }}>
          <div className="feature-icon">
            <i className="fa-solid fa-users"></i>
          </div>
          <h3 className="feature-title">Community</h3>
          <p className="feature-description">
            Connect and learn with like-minded learners, mentors, and builders on the same career journey.
          </p>
        </div>

        <div className="feature-item fade-up" style={{ animationDelay: "0.4s" }}>
          <div className="feature-icon">
            <i className="fa-solid fa-briefcase"></i>
          </div>
          <h3 className="feature-title">Opportunities</h3>
          <p className="feature-description">
            Work on real startup challenges and connect directly with companies looking for skilled talent.
          </p>
        </div>

      </div>
    </section>
  );
}

function Footer(){
    return(
        <footer className="footer">
            <div className="footer-container">
                
                <div className="footer-section">
                <div className="footer-logo">
                    <img src={logo} alt="InnovBridge Logo" className="logo-img" />
                    <h2>InnovBridge</h2>
                </div>
                <p className="footer-tagline">
                    Building skills, guiding learning, and connecting talent with real opportunities.
                </p>
                </div>

                <div className="footer-section">
                <h3>Quick Links</h3>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#how-it-works">How It Works</a></li>
                    <li><a href="/signup">Get Started</a></li>
                </ul>
                </div>

                <div className="footer-section">
                <h3>Platform</h3>
                <ul>
                    <li><a href="/roadmap">Career Roadmaps</a></li>
                    <li><a href="/challenges">Startup Challenges</a></li>
                    <li><a href="/mentors">Mentors & Courses</a></li>
                    <li><a href="/community">Community</a></li>
                </ul>
                </div>

                <div className="footer-section">
                <h3>Connect With Us</h3>
                <div className="social-icons">
                    <a href="#" aria-label="LinkedIn">
                    <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                    </a>
                </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 InnovBridge. All rights reserved. | Learn • Build • Get Opportunities</p>
            </div>
        </footer>

    )
}
