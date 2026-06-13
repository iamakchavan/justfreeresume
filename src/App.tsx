import React, { useState, useEffect } from 'react';
import { AppleNavbar } from './components/AppleNavbar';
import { LandingPage } from './components/LandingPage';
import { ResumeBuilder } from './components/ResumeBuilder';
import type { TemplateType } from './types/resume';
import { ArrowLeft, BookOpen, Clock } from 'lucide-react';
import { getVal, setVal } from './utils/indexedDb';

export const App: React.FC = () => {
  const [view, setView] = useState<string>('home');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('minimal');
  const [selectedBlog, setSelectedBlog] = useState<string>('');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize theme from IndexedDB
  useEffect(() => {
    const initApp = async () => {
      const savedTheme = await getVal<'light' | 'dark'>('theme');
      if (savedTheme) {
        setTheme(savedTheme);
      }
      setLoading(false);
    };
    initApp();
  }, []);

  // Hash Routing Logic
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#home';
      if (hash.startsWith('#blog/')) {
        const blogId = hash.replace('#blog/', '');
        setSelectedBlog(blogId);
        setView('blog-detail');
      } else if (hash === '#builder') {
        setView('builder');
        setSelectedBlog('');
      } else {
        setView('home');
        setSelectedBlog('');
      }
    };

    handleHashChange(); // run once on load
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Update hash helper
  const navigateTo = (path: string) => {
    window.location.hash = path;
  };

  // Toggle theme
  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    setVal('theme', nextTheme);
  };

  // Sync theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleBackToBlogList = () => {
    navigateTo('home');
    setTimeout(() => {
      document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // -------------------------------------------------------------------------------------------------------------------------
  // BLOG CONTENT DIRECTORY
  // -------------------------------------------------------------------------------------------------------------------------
  const renderBlogDetail = () => {
    switch (selectedBlog) {
      case 'ats-guide':
        return (
          <article className="blog-container">
            <header className="blog-header">
              <span className="blog-category">ATS Resume</span>
              <h1 className="blog-title">How To Create An ATS Friendly Resume</h1>
              <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: '13px', marginTop: '16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> 5 min read</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><BookOpen size={14} /> Resume Guides</span>
              </div>
            </header>
            <div className="blog-body">
              <p>Applicant Tracking Systems (ATS) are software applications used by employers to scan, filter, and rank job applications. If your resume isn't optimized for these algorithms, it might never reach a human recruiter.</p>
              
              <h2>1. Keep Layouts Simple</h2>
              <p>ATS algorithms read text from left to right and top to bottom. Multi-column templates or tables can cause the scanner to misread your details or merge columns into a jumbled mess. To ensure parsing accuracy, use clear linear section headers like "Experience", "Education", and "Skills".</p>
              
              <h2>2. Use Standard Fonts</h2>
              <p>Stick to web-safe sans-serif or serif fonts like Helvetica, Arial, or Times New Roman. Refrain from using complex decorative fonts, icons inside text, or vector drawings that can be parsed as gibberish by PDF extractors.</p>
              
              <h2>3. Focus on Keywords</h2>
              <p>Compare the job description to your experience. Incorporate primary keywords (like specific tools, methods, programming languages, or management terms) directly into your bullet points. However, avoid keyword stuffing — write details naturally so they are appealing when read by hiring managers.</p>

              <h2>4. Choose Vector PDFs</h2>
              <p>Many resume builders convert the resume layout into an image and package it as a PDF. This renders the text invisible to ATS. **JustFreeResume** exports vector PDFs, meaning all text remains highlights-capable, searchable, and fully readable by ATS systems.</p>
            </div>
            <button className="apple-btn apple-btn-secondary" style={{ marginTop: '40px' }} onClick={handleBackToBlogList}>
              <ArrowLeft size={16} /> Back to Guides
            </button>
          </article>
        );

      case 'tips-freshers':
        return (
          <article className="blog-container">
            <header className="blog-header">
              <span className="blog-category">Freshers</span>
              <h1 className="blog-title">Best Resume Tips For Freshers</h1>
              <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: '13px', marginTop: '16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> 4 min read</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><BookOpen size={14} /> Career Advice</span>
              </div>
            </header>
            <div className="blog-body">
              <p>Starting your career without professional work experience can feel daunting. However, your resume is about demonstrating *potential*. Here is how to construct a stellar fresher resume.</p>
              
              <h2>1. Feature Academic and Personal Projects</h2>
              <p>Projects are proof that you can apply what you studied. Describe academic capstone projects, coding repositories, or freelance tasks. Explicitly detail the technical stack used and the ultimate goal/result of the project.</p>
              
              <h2>2. Highlight Transferable Skills</h2>
              <p>Detail both technical skills (languages, frameworks, designer tools) and soft skills (collaboration, communication, problem-solving). Support your soft skills by showing how you applied them during student clubs, events, or volunteer work.</p>
              
              <h2>3. Showcase Certifications & Courses</h2>
              <p>Include credentials from platforms like AWS, Google, Coursera, or Udemy. It displays initiative, drive, and a commitment to continuous learning outside of university requirements.</p>

              <h2>4. Keep It Clean and Under 1 Page</h2>
              <p>For freshers, a single page is standard. Ensure your layout has generous white space, consistent margins, and bullet points beginning with action verbs.</p>
            </div>
            <button className="apple-btn apple-btn-secondary" style={{ marginTop: '40px' }} onClick={handleBackToBlogList}>
              <ArrowLeft size={16} /> Back to Guides
            </button>
          </article>
        );

      case 'resume-mistakes':
        return (
          <article className="blog-container">
            <header className="blog-header">
              <span className="blog-category">Career</span>
              <h1 className="blog-title">Resume Mistakes That Reduce Interview Chances</h1>
              <div style={{ display: 'flex', gap: '16px', color: 'var(--text-secondary)', fontSize: '13px', marginTop: '16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> 6 min read</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><BookOpen size={14} /> Tips</span>
              </div>
            </header>
            <div className="blog-body">
              <p>Even qualified candidates get rejected if their resume contains critical errors. Make sure your document is clean of these five common mistakes.</p>
              
              <h2>1. Spelling and Grammatical Errors</h2>
              <p>Typos suggest a lack of attention to detail. Always proofread your resume, read it backwards, or paste details into checking utilities before downloading the final copy.</p>
              
              <h2>2. Adding Personal Details & Photos</h2>
              <p>In the US, Canada, UK, and other regions, adding a headshot, marital status, age, or gender is discouraged. Companies often reject resumes containing these elements immediately to comply with strict anti-discrimination hiring regulations.</p>
              
              <h2>3. Vague Descriptions</h2>
              <p>Avoid bullet points that read like job descriptions. Instead of "Responsible for writing tests," write "Designed 50+ Jest unit tests increasing code coverage from 70% to 88%." Focus on quantifiable metrics.</p>

              <h2>4. Overcomplicating Visual Styles</h2>
              <p>Using multiple font styles, colorful graphical bars for skills (like "React: 80%"), or complex icons might look modern, but they confuse scanners and annoy human reviewers. Keep layouts clean, professional, and minimal.</p>
            </div>
            <button className="apple-btn apple-btn-secondary" style={{ marginTop: '40px' }} onClick={handleBackToBlogList}>
              <ArrowLeft size={16} /> Back to Guides
            </button>
          </article>
        );

      case 'privacy-policy':
        return (
          <article className="blog-container">
            <header className="blog-header">
              <span className="blog-category">Legal</span>
              <h1 className="blog-title">Privacy Policy</h1>
            </header>
            <div className="blog-body">
              <p>JustFreeResume is built on privacy-first foundations. Here is how we safeguard your details:</p>
              <h2>1. Local Processing Only</h2>
              <p>All input details, summaries, work histories, and layout selections stay entirely inside your browser's local storage database. They are never sent, stored, or processed on external cloud servers.</p>
              <h2>2. No Authentication</h2>
              <p>We do not require accounts, logins, or social authentications. You don't have to share email addresses or passwords to build and download resumes.</p>
              <h2>3. Zero Tracking</h2>
              <p>We do not use tracking pixels, analytics suites, or advertising cookies to profile your behavior.</p>
            </div>
            <button className="apple-btn apple-btn-secondary" style={{ marginTop: '40px' }} onClick={() => setView('home')}>
              <ArrowLeft size={16} /> Home
            </button>
          </article>
        );

      case 'legal-terms':
        return (
          <article className="blog-container">
            <header className="blog-header">
              <span className="blog-category">Legal</span>
              <h1 className="blog-title">Terms of Service</h1>
            </header>
            <div className="blog-body">
              <p>By using JustFreeResume, you agree to these simple terms:</p>
              <h2>1. License</h2>
              <p>The builder is free to use for personal and professional job application purposes. You can generate unlimited resumes without subscription or paywall barriers.</p>
              <h2>2. Disclaimer</h2>
              <p>The service is provided "as is" without warranty. We do not guarantee interview callback rates, job offers, or specific ATS compatibility metrics.</p>
            </div>
            <button className="apple-btn apple-btn-secondary" style={{ marginTop: '40px' }} onClick={() => navigateTo('home')}>
              <ArrowLeft size={16} /> Home
            </button>
          </article>
        );

      default:
        return <p>Article not found.</p>;
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid var(--border-color)', borderTopColor: 'var(--accent-color)', animation: 'spin 1s linear infinite' }}></div>
          <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-secondary)' }}>Loading JustFreeResume...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppleNavbar 
        currentView={view} 
        setView={navigateTo} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      <div style={{ flex: 1 }}>
        {view === 'home' && (
          <LandingPage 
            setView={navigateTo} 
            setSelectedTemplate={setSelectedTemplate} 
            setSelectedBlog={(id) => navigateTo('blog/' + id)} 
          />
        )}
        
        {view === 'builder' && (
          <ResumeBuilder 
            initialTemplate={selectedTemplate} 
          />
        )}

        {view === 'blog-detail' && renderBlogDetail()}
      </div>
    </div>
  );
};
export default App;
