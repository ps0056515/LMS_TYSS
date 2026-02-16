import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from '../components/Logo';
import Footer from '../components/Footer';
import './Help.css';

function Terms() {
  const { pathname } = useLocation();
  const isPrivacy = pathname === '/privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';

  return (
    <div className="help-page">
      <header className="help-header">
        <Link to="/" className="help-logo">
          <Logo size="small" />
        </Link>
        <Link to="/" className="help-back">Home</Link>
      </header>
      <main className="help-main">
        <h1>{title}</h1>
        <section>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
        </section>
        <section>
          <h2>General</h2>
          <p>
            SkillForge is an educational platform. By using our service, you agree to use it for learning purposes and to comply with our guidelines.
          </p>
        </section>
        {isPrivacy && (
          <section>
            <h2>Data we collect</h2>
            <p>We store your account information (email, display name), progress, notes, and bookmarks to provide the learning experience.</p>
          </section>
        )}
        <section>
          <h2>Contact</h2>
          <p>Questions? Contact us at support@skillforge.example.com</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Terms;
