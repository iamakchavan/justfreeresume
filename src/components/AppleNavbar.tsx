import React from 'react';
import { Sun, Moon, FileText } from 'lucide-react';

interface AppleNavbarProps {
  currentView: string;
  setView: (view: string) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const AppleNavbar: React.FC<AppleNavbarProps> = ({
  currentView,
  setView,
  theme,
  toggleTheme,
}) => {
  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand" style={{ cursor: 'pointer' }} onClick={() => setView('home')}>
        <FileText size={22} className="text-accent" style={{ color: 'var(--accent-color)' }} />
        <span>JustFreeResume</span>
      </div>
      
      <div className="nav-links">
        <a
          href="#features"
          className="nav-link"
          onClick={(e) => {
            e.preventDefault();
            setView('home');
            setTimeout(() => {
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
        >
          Features
        </a>
        <a
          href="#templates"
          className="nav-link"
          onClick={(e) => {
            e.preventDefault();
            setView('home');
            setTimeout(() => {
              document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
        >
          Templates
        </a>
        <a
          href="#blog"
          className="nav-link"
          onClick={(e) => {
            e.preventDefault();
            setView('home');
            setTimeout(() => {
              document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
        >
          Guides
        </a>
      </div>

      <div className="nav-actions">
        <button
          className="theme-btn"
          onClick={toggleTheme}
          aria-label="Toggle light/dark theme"
          title="Toggle light/dark theme"
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        {currentView !== 'builder' && (
          <button
            className="apple-btn apple-btn-primary"
            onClick={() => setView('builder')}
            style={{ fontSize: '13px', padding: '8px 16px' }}
          >
            Get Started
          </button>
        )}
        {currentView === 'builder' && (
          <button
            className="apple-btn apple-btn-secondary"
            onClick={() => setView('home')}
            style={{ fontSize: '13px', padding: '8px 16px' }}
          >
            Home
          </button>
        )}
      </div>
    </nav>
  );
};
