import React from 'react';
import { 
  ArrowRight, Lock, Database, Download, FileText,
  Shield, Zap, Layers, ArrowUpRight
} from 'lucide-react';
import type { TemplateType } from '../types/resume';

interface LandingPageProps {
  setView: (view: string) => void;
  setSelectedTemplate: (template: TemplateType) => void;
  setSelectedBlog: (blogId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  setView,
  setSelectedTemplate,
  setSelectedBlog,
}) => {
  const templates: { id: TemplateType; name: string; tag: string }[] = [
    { id: 'minimal', name: 'Minimal ATS', tag: 'Standard corporate, high readability' },
    { id: 'sidebar', name: 'Sidebar Modern', tag: 'Double column, split profile layout' },
    { id: 'executive', name: 'Executive Corporate', tag: 'Elegant traditional, serif header lines' },
    { id: 'compact', name: 'Compact ATS', tag: 'High-density layout for dense experience' },
    { id: 'creative', name: 'Creative Clean', tag: 'Monochrome accent sidebar layout' },
  ];

  const handleSelectTemplate = (templateId: TemplateType) => {
    setSelectedTemplate(templateId);
    setView('builder');
  };

  const blogPosts = [
    {
      id: 'ats-guide',
      category: 'ATS Resume',
      title: 'How To Create An ATS Friendly Resume',
      desc: 'Understand how Applicant Tracking Systems parse resume formats, and learn design practices to ensure your resume passes screening filters.',
    },
    {
      id: 'tips-freshers',
      category: 'Freshers',
      title: 'Best Resume Tips For Freshers',
      desc: 'Writing a resume without professional experience can be challenging. Learn how to highlight academic projects, skills, and certifications.',
    },
    {
      id: 'resume-mistakes',
      category: 'Career',
      title: 'Resume Mistakes That Reduce Interview Chances',
      desc: 'From confusing layouts to grammar errors, discover common pitfalls to avoid when structuring your resume document.',
    },
  ];

  return (
    <div>
      {/* ================================================================ */}
      {/* HERO SECTION */}
      {/* ================================================================ */}
      <header className="hero-section container">
        <div className="hero-badge">
          Free Forever &middot; No Signup &middot; Privacy First
        </div>
        <h1 className="hero-title">
          Your next resume,
          <span>ready in minutes.</span>
        </h1>
        <p className="hero-subtitle">
          ATS-optimized templates, vector PDF export, and zero data collection. Build, preview, and download — all in your browser.
        </p>
        <div className="hero-btns">
          <button className="apple-btn apple-btn-primary" onClick={() => setView('builder')}>
            Start Building <ArrowRight size={16} />
          </button>
          <button
            className="apple-btn apple-btn-secondary"
            onClick={() => document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Templates
          </button>
        </div>

        {/* APP MOCKUP */}
        <div className="app-mockup" onClick={() => setView('builder')} style={{ cursor: 'pointer' }}>
          <div className="mockup-header">
            <div className="mockup-dots">
              <span className="mockup-dot red"></span>
              <span className="mockup-dot yellow"></span>
              <span className="mockup-dot green"></span>
            </div>
            <div className="mockup-address">
              justfreeresume.com/builder
            </div>
          </div>
          <div className="mockup-body">
            <div className="mockup-sidebar-demo">
              <div className="mockup-line title" style={{ width: '80%' }}></div>
              <div className="mockup-line subtitle" style={{ width: '40%' }}></div>
              <div className="mockup-input-field"></div>
              <div className="mockup-input-field"></div>
              <div className="mockup-input-field" style={{ height: '52px' }}></div>
              <div className="mockup-line" style={{ width: '90%' }}></div>
              <div className="mockup-line" style={{ width: '60%' }}></div>
            </div>
            <div className="mockup-preview-demo">
              <div className="mockup-paper-demo">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div className="mockup-line title" style={{ width: '130px', height: '14px', background: '#1d1d1f' }}></div>
                    <div className="mockup-line" style={{ width: '180px', marginTop: '6px', background: '#86868b' }}></div>
                  </div>
                  <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--bg-primary)' }}></div>
                </div>
                <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-color)', margin: '4px 0' }}></div>
                <div className="mockup-line title" style={{ width: '70px', height: '10px', background: '#1d1d1f' }}></div>
                <div className="mockup-line" style={{ width: '100%', background: '#86868b' }}></div>
                <div className="mockup-line" style={{ width: '90%', background: '#86868b' }}></div>
                <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-color)', margin: '4px 0' }}></div>
                <div className="mockup-line title" style={{ width: '90px', height: '10px', background: '#1d1d1f' }}></div>
                <div className="mockup-line" style={{ width: '85%', background: '#86868b' }}></div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ================================================================ */}
      {/* SOCIAL PROOF / STATS STRIP */}
      {/* ================================================================ */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">5</span>
              <span className="stat-label">Premium Templates</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Free Forever</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Data Collected</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-number">&lt;2min</span>
              <span className="stat-label">Average Build Time</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* HOW IT WORKS — 3 STEPS */}
      {/* ================================================================ */}
      <section className="steps-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">How It Works</span>
            <h2 className="section-title">Three steps to your next interview.</h2>
            <p className="section-desc">No account needed. No learning curve. Just open, fill, and download.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-icon-wrap"><Layers size={24} /></div>
              <h3 className="step-title">Pick a template</h3>
              <p className="step-desc">Choose from five ATS-optimized layouts — minimal, sidebar, executive, compact, or creative.</p>
            </div>
            <div className="step-card">
              <div className="step-icon-wrap"><Zap size={24} /></div>
              <h3 className="step-title">Fill your details</h3>
              <p className="step-desc">Type in your experience, education, skills, and projects. See a live preview update in real time.</p>
            </div>
            <div className="step-card">
              <div className="step-icon-wrap"><Download size={24} /></div>
              <h3 className="step-title">Download vector PDF</h3>
              <p className="step-desc">Export a crisp, ATS-readable PDF with selectable text and scalable fonts — instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* BENTO FEATURE GRID */}
      {/* ================================================================ */}
      <section className="container" style={{ padding: '100px 24px' }}>
        <div className="section-header">
          <span className="section-eyebrow">Features</span>
          <h2 className="section-title">Engineered for recruiters.</h2>
          <p className="section-desc">Every detail is designed to help you pass ATS filters and impress hiring managers.</p>
        </div>

        <div className="bento-grid">
          {/* Card 1: ATS (2 Cols) */}
          <div className="bento-card bento-card-col-2">
            <div className="scanner-container">
              <div className="scanner-line"></div>
              <div className="scanner-paper-mini">
                <div className="mockup-line title" style={{ width: '40%', height: '8px' }}></div>
                <div className="mockup-line" style={{ width: '70%' }}></div>
                <div className="mockup-line" style={{ width: '90%' }}></div>
                <div className="mockup-line" style={{ width: '50%' }}></div>
              </div>
            </div>
            <div className="bento-info">
              <span className="bento-tag">Algorithm Optimized</span>
              <h3 className="bento-title">ATS Screen Ready</h3>
              <p className="bento-desc">
                Templates are designed with linear text parsing paths, standard headings, and clean tables. Applicant Tracking Systems index your content with full accuracy.
              </p>
            </div>
          </div>

          {/* Card 2: Privacy (1 Col) */}
          <div className="bento-card">
            <div className="privacy-container">
              <div className="privacy-node">
                <Lock size={28} />
                <span>Device</span>
              </div>
              <div className="privacy-line-path active"></div>
              <div className="privacy-node">
                <Database size={28} />
                <span>Local DB</span>
              </div>
            </div>
            <div className="bento-info">
              <span className="bento-tag">100% Offline First</span>
              <h3 className="bento-title">Privacy Centric</h3>
              <p className="bento-desc">
                Your resume details are stored inside your browser's IndexedDB. No tracking, no accounts, no external cloud services.
              </p>
            </div>
          </div>

          {/* Card 3: Vector PDF (1 Col) */}
          <div className="bento-card">
            <div className="vector-container">
              <div className="vector-layer vector-layer-1">
                <div className="mockup-line title" style={{ width: '30%', height: '6px' }}></div>
                <div className="mockup-line" style={{ width: '60%' }}></div>
              </div>
              <div className="vector-layer vector-layer-2">
                <div className="mockup-line title" style={{ width: '30%', height: '6px' }}></div>
                <div className="mockup-line" style={{ width: '70%' }}></div>
              </div>
              <div className="vector-layer vector-layer-3">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="mockup-line title" style={{ width: '40%', height: '6px' }}></div>
                  <Download size={10} style={{ color: 'var(--text-primary)' }} />
                </div>
                <div className="mockup-line" style={{ width: '80%' }}></div>
              </div>
            </div>
            <div className="bento-info">
              <span className="bento-tag">Premium Exporter</span>
              <h3 className="bento-title">Vector PDF Output</h3>
              <p className="bento-desc">
                Builds documents using vector fonts and layers. Text remains fully selectable, searchable, and ATS-parseable.
              </p>
            </div>
          </div>

          {/* Card 4: Design System (2 Cols) */}
          <div className="bento-card bento-card-col-2">
            <div style={{ display: 'flex', gap: '16px', overflow: 'hidden', height: '140px', alignItems: 'center', justifyContent: 'center' }}>
              <div className="mockup-paper-demo" style={{ width: '180px', transform: 'scale(0.85)', flexShrink: 0, padding: '16px' }}>
                <div className="mockup-line title" style={{ width: '60%' }}></div>
                <div className="mockup-line" style={{ width: '100%' }}></div>
                <div className="mockup-line" style={{ width: '80%' }}></div>
              </div>
              <div className="mockup-paper-demo" style={{ width: '180px', transform: 'scale(0.85)', flexShrink: 0, padding: '16px', display: 'grid', gridTemplateColumns: '30% 1fr', gap: '8px' }}>
                <div style={{ borderRight: '1px solid var(--border-color)', paddingRight: '4px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ width: '14px', height: '14px', borderRadius: '50%', background: 'var(--bg-primary)' }}></div>
                  <div className="mockup-line" style={{ width: '100%', height: '4px' }}></div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div className="mockup-line title" style={{ width: '80%' }}></div>
                  <div className="mockup-line" style={{ width: '90%' }}></div>
                  <div className="mockup-line" style={{ width: '70%' }}></div>
                </div>
              </div>
            </div>
            <div className="bento-info">
              <span className="bento-tag">Aesthetic Quality</span>
              <h3 className="bento-title">Minimalist Design System</h3>
              <p className="bento-desc">
                Focused on clean typography, consistent grid layouts, high contrast ratios, and generous whitespace. Monochromatic and professional.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* TEMPLATE GALLERY */}
      {/* ================================================================ */}
      <section id="templates" className="templates-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Gallery</span>
            <h2 className="section-title">Design Templates</h2>
            <p className="section-desc">Choose a layout. You can switch templates anytime in the builder.</p>
          </div>

          <div className="template-grid">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className="template-card"
                onClick={() => handleSelectTemplate(tpl.id)}
              >
                <div className="template-visual">
                  {tpl.id === 'minimal' && (
                    <div className="wf-doc">
                      <div className="wf-bar thick" style={{ width: '40%', margin: '0 auto', background: 'var(--text-primary)' }}></div>
                      <div className="wf-bar short" style={{ width: '60%', margin: '0 auto 8px auto' }}></div>
                      <div className="wf-bar"></div>
                      <div className="wf-bar medium"></div>
                      <div className="wf-bar"></div>
                      <div className="wf-bar medium"></div>
                    </div>
                  )}
                  {tpl.id === 'sidebar' && (
                    <div className="wf-doc" style={{ padding: '8px' }}>
                      <div className="wf-sidebar-grid">
                        <div className="wf-col-left">
                          <div className="wf-bar thick" style={{ height: '8px', background: 'var(--text-primary)' }}></div>
                          <div className="wf-bar short"></div>
                          <div className="wf-bar short"></div>
                        </div>
                        <div className="wf-col-right">
                          <div className="wf-bar thick" style={{ height: '8px', width: '60%', background: 'var(--text-primary)' }}></div>
                          <div className="wf-bar"></div>
                          <div className="wf-bar medium"></div>
                          <div className="wf-bar"></div>
                        </div>
                      </div>
                    </div>
                  )}
                  {tpl.id === 'executive' && (
                    <div className="wf-doc" style={{ fontFamily: 'Georgia, serif' }}>
                      <div className="wf-bar thick" style={{ height: '14px', borderRadius: '4px', background: 'var(--text-primary)' }}></div>
                      <div className="wf-bar" style={{ marginTop: '8px' }}></div>
                      <div className="wf-bar medium"></div>
                      <div className="wf-bar"></div>
                      <div className="wf-bar medium"></div>
                    </div>
                  )}
                  {tpl.id === 'compact' && (
                    <div className="wf-doc" style={{ gap: '8px' }}>
                      <div className="wf-bar thick" style={{ width: '30%', background: 'var(--text-primary)' }}></div>
                      <div className="wf-compact-grid">
                        <div className="wf-bar"></div>
                        <div className="wf-bar"></div>
                        <div className="wf-bar medium"></div>
                        <div className="wf-bar medium"></div>
                      </div>
                      <div className="wf-bar"></div>
                      <div className="wf-bar medium"></div>
                    </div>
                  )}
                  {tpl.id === 'creative' && (
                    <div className="wf-doc" style={{ padding: '0', position: 'relative' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          width: '6px',
                          bottom: 0,
                          background: 'var(--accent-color)',
                        }}
                      ></div>
                      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        <div className="wf-bar thick" style={{ width: '50%', background: 'var(--text-primary)' }}></div>
                        <div className="wf-bar"></div>
                        <div className="wf-bar medium"></div>
                        <div className="wf-bar"></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="template-info">
                  <h3 className="template-name">{tpl.name}</h3>
                  <span className="template-tag">{tpl.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* BLOG GUIDES SECTION */}
      {/* ================================================================ */}
      <section id="blog" className="templates-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Resources</span>
            <h2 className="section-title">Resume Guides</h2>
            <p className="section-desc">Expert strategies to structure and style resumes that get callbacks.</p>
          </div>

          <div className="blog-grid">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="blog-card"
                onClick={() => setSelectedBlog(post.id)}
              >
                <div className="blog-card-body">
                  <span className="blog-card-category">{post.category}</span>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-desc">{post.desc}</p>
                </div>
                <div className="blog-card-footer">
                  <span>Read Article</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* CTA BANNER */}
      {/* ================================================================ */}
      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner-content">
              <h2 className="cta-banner-title">Ready to build your resume?</h2>
              <p className="cta-banner-desc">Join thousands who landed interviews with resumes built here. Zero signup, zero cost.</p>
            </div>
            <button className="apple-btn apple-btn-primary cta-banner-btn" onClick={() => setView('builder')}>
              Get Started <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/* FOOTER — REDESIGNED */}
      {/* ================================================================ */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand-col">
              <div className="footer-logo-mark">
                <FileText size={20} />
                <span>JustFreeResume</span>
              </div>
              <p className="footer-tagline">
                Free, offline-first resume builder. No accounts, no tracking, no limits.
              </p>
              <div className="footer-badges">
                <span className="footer-badge"><Shield size={12} /> Privacy First</span>
                <span className="footer-badge"><Zap size={12} /> Open Source</span>
              </div>
            </div>

            <div className="footer-links-group">
              <div className="footer-links-col">
                <h4 className="footer-col-title">Product</h4>
                <ul>
                  <li><a href="#builder" onClick={(e) => { e.preventDefault(); setView('builder'); }}>Resume Builder</a></li>
                  <li><a href="#templates" onClick={(e) => { e.preventDefault(); document.getElementById('templates')?.scrollIntoView({ behavior: 'smooth' }); }}>Templates</a></li>
                  <li><a href="#blog" onClick={(e) => { e.preventDefault(); document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' }); }}>Guides</a></li>
                </ul>
              </div>

              <div className="footer-links-col">
                <h4 className="footer-col-title">Legal</h4>
                <ul>
                  <li><a href="#privacy" onClick={(e) => { e.preventDefault(); setSelectedBlog('privacy-policy'); }}>Privacy Policy</a></li>
                  <li><a href="#terms" onClick={(e) => { e.preventDefault(); setSelectedBlog('legal-terms'); }}>Terms of Service</a></li>
                </ul>
              </div>

              <div className="footer-links-col">
                <h4 className="footer-col-title">Connect</h4>
                <ul>
                  <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-divider"></div>

          <div className="footer-bottom-row">
            <p>&copy; {new Date().getFullYear()} JustFreeResume. All rights reserved.</p>
            <p className="footer-bottom-links">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); setSelectedBlog('privacy-policy'); }}>Privacy</a>
              <span className="footer-dot">&middot;</span>
              <a href="#terms" onClick={(e) => { e.preventDefault(); setSelectedBlog('legal-terms'); }}>Terms</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
