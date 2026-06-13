import React, { useState, useEffect } from 'react';
import { 
  User, GraduationCap, Briefcase, Code, Folder, Award, Globe, 
  ChevronDown, ChevronRight, Plus, Trash2, Download, RefreshCw, Loader2
} from 'lucide-react';
import { pdf } from '@react-pdf/renderer';
import type { ResumeData, TemplateType } from '../types/resume';
import { PdfExport } from './PdfExport';

interface ResumeBuilderProps {
  initialTemplate: TemplateType;
}

const DEFAULT_RESUME: ResumeData = {
  personal: {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    linkedin: 'linkedin.com/in/johndoe',
    summary: 'A highly motivated Software Engineer with experience building responsive web applications and designing robust database systems. Proven track record of working collaboratively in fast-paced engineering environments.',
  },
  education: [
    { college: 'Stanford University', degree: 'B.S. Computer Science', year: '2020 - 2024' }
  ],
  experience: [
    { company: 'Tech Corp', role: 'Software Engineering Intern', duration: 'June 2023 - Present', description: 'Developed React dashboard components, optimized API response times by 20%, and integrated clean state management patterns.' }
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'Vite', 'Vanilla CSS', 'REST APIs', 'Git'],
  projects: [
    { title: 'Task Manager App', stack: 'Vite, React, TypeScript', description: 'A sleek, offline-first dashboard for personal task scheduling utilizing browser storage and CSS transitions.' }
  ],
  certifications: ['AWS Certified Cloud Practitioner'],
  languages: ['English (Native)', 'Spanish (Conversational)']
};

import { getVal, setVal } from '../utils/indexedDb';

export const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ initialTemplate }) => {
  const [data, setData] = useState<ResumeData>(DEFAULT_RESUME);
  const [template, setTemplate] = useState<TemplateType>(initialTemplate || 'minimal');
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');

  // Track accordion states
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    personal: true,
    education: false,
    experience: false,
    skills: false,
    projects: false,
    certifications: false,
    languages: false,
  });

  const [isDownloading, setIsDownloading] = useState(false);

  // Load from IndexedDB
  useEffect(() => {
    const loadResumeData = async () => {
      const savedData = await getVal<ResumeData>('resumeData');
      const savedTemplate = await getVal<TemplateType>('selectedTemplate');
      if (savedData) {
        setData(savedData);
      }
      if (savedTemplate) {
        setTemplate(savedTemplate);
      }
      setLoading(false);
    };
    loadResumeData();
  }, []);

  // Sync to IndexedDB
  useEffect(() => {
    if (!loading) {
      setVal('resumeData', data);
    }
  }, [data, loading]);

  useEffect(() => {
    if (!loading) {
      setVal('selectedTemplate', template);
    }
  }, [template, loading]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // -------------------------------------------------------------------------------------------------------------------------
  // FORM HANDLERS
  // -------------------------------------------------------------------------------------------------------------------------
  const handlePersonalChange = (field: keyof typeof data.personal, value: string) => {
    setData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value
      }
    }));
  };

  const handleArrayItemChange = <K extends 'education' | 'experience' | 'projects'>(
    section: K,
    index: number,
    field: string,
    value: string
  ) => {
    setData(prev => {
      const list = [...prev[section]];
      list[index] = { ...list[index], [field]: value } as any;
      return { ...prev, [section]: list };
    });
  };

  const addArrayItem = <K extends 'education' | 'experience' | 'projects'>(section: K, emptyObj: any) => {
    setData(prev => ({
      ...prev,
      [section]: [...prev[section], emptyObj]
    }));
    setExpandedSections(prev => ({ ...prev, [section]: true }));
  };

  const removeArrayItem = <K extends 'education' | 'experience' | 'projects'>(section: K, index: number) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  // Simple string arrays (Skills, Certifications, Languages)
  const handleStringArrayChange = (section: 'skills' | 'certifications' | 'languages', index: number, value: string) => {
    setData(prev => {
      const list = [...prev[section]];
      list[index] = value;
      return { ...prev, [section]: list };
    });
  };

  const addStringArrayItem = (section: 'skills' | 'certifications' | 'languages') => {
    setData(prev => ({
      ...prev,
      [section]: [...prev[section], '']
    }));
    setExpandedSections(prev => ({ ...prev, [section]: true }));
  };

  const removeStringArrayItem = (section: 'skills' | 'certifications' | 'languages', index: number) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const resetData = () => {
    if (window.confirm('Are you sure you want to reset all resume data?')) {
      setData(DEFAULT_RESUME);
    }
  };

  // -------------------------------------------------------------------------------------------------------------------------
  // VECTOR PDF EXPORT GENERATOR
  // -------------------------------------------------------------------------------------------------------------------------
  const handleDownloadPdf = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    try {
      const doc = <PdfExport data={data} template={template} />;
      const asPdf = pdf(doc);
      const blob = await asPdf.toBlob();
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = `${data.personal.fullName.replace(/\s+/g, '_') || 'resume'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to generate PDF:', error);
      alert('An error occurred while exporting the PDF.');
    } finally {
      setIsDownloading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flex: 1, backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)' }}>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid var(--border-color)', borderTopColor: 'var(--accent-color)', animation: 'spin 1s linear infinite' }}></div>
          <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-secondary)' }}>Loading Workspace...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Mobile navigation tabs */}
      <div className="mobile-tab-nav">
        <button 
          className={`mobile-tab-btn ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
        >
          Edit Form
        </button>
        <button 
          className={`mobile-tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
          onClick={() => setActiveTab('preview')}
        >
          Live Preview
        </button>
      </div>

      <div className={`builder-layout ${activeTab === 'form' ? 'show-form' : 'show-preview'}`}>
      {/* LEFT FORM COLUMN */}
      <aside className="builder-sidebar">
        <div className="builder-header">
          <h2>Resume Details</h2>
          <p>Fill in details to instantly compile your document.</p>
        </div>

        <div className="builder-sections">
          {/* PERSONAL DETAILS */}
          <div className="section-block">
            <div className="section-block-header" onClick={() => toggleSection('personal')}>
              <div className="section-block-title">
                <User size={18} />
                <span>Personal Details</span>
              </div>
              {expandedSections.personal ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
            {expandedSections.personal && (
              <div className="section-block-content">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    className="apple-input" 
                    value={data.personal.fullName}
                    onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                    placeholder="John Doe" 
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    className="apple-input" 
                    value={data.personal.email}
                    onChange={(e) => handlePersonalChange('email', e.target.value)}
                    placeholder="john@example.com" 
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="text" 
                    className="apple-input" 
                    value={data.personal.phone}
                    onChange={(e) => handlePersonalChange('phone', e.target.value)}
                    placeholder="+1 (555) 000-0000" 
                  />
                </div>
                <div className="form-group">
                  <label>LinkedIn Profile</label>
                  <input 
                    type="text" 
                    className="apple-input" 
                    value={data.personal.linkedin}
                    onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                    placeholder="linkedin.com/in/username" 
                  />
                </div>
                <div className="form-group">
                  <label>Professional Summary</label>
                  <textarea 
                    className="apple-input apple-textarea" 
                    value={data.personal.summary}
                    onChange={(e) => handlePersonalChange('summary', e.target.value)}
                    placeholder="Brief professional summary about yourself..."
                  />
                </div>
              </div>
            )}
          </div>

          {/* EXPERIENCE */}
          <div className="section-block">
            <div className="section-block-header" onClick={() => toggleSection('experience')}>
              <div className="section-block-title">
                <Briefcase size={18} />
                <span>Work Experience</span>
              </div>
              {expandedSections.experience ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
            {expandedSections.experience && (
              <div className="section-block-content">
                {data.experience.map((exp, idx) => (
                  <div key={idx} className="dynamic-item-card">
                    <div className="form-group">
                      <label>Company Name</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={exp.company}
                        onChange={(e) => handleArrayItemChange('experience', idx, 'company', e.target.value)}
                        placeholder="Company Ltd" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Role</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={exp.role}
                        onChange={(e) => handleArrayItemChange('experience', idx, 'role', e.target.value)}
                        placeholder="Software Engineer" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Duration</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={exp.duration}
                        onChange={(e) => handleArrayItemChange('experience', idx, 'duration', e.target.value)}
                        placeholder="Jan 2022 - Present" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Job Description</label>
                      <textarea 
                        className="apple-input apple-textarea" 
                        value={exp.description}
                        onChange={(e) => handleArrayItemChange('experience', idx, 'description', e.target.value)}
                        placeholder="Describe your achievements and tasks..." 
                      />
                    </div>
                    <div className="dynamic-card-actions">
                      <button className="apple-btn apple-btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => removeArrayItem('experience', idx)}>
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  className="apple-btn apple-btn-secondary" 
                  onClick={() => addArrayItem('experience', { company: '', role: '', duration: '', description: '' })}
                >
                  <Plus size={16} /> Add Experience
                </button>
              </div>
            )}
          </div>

          {/* EDUCATION */}
          <div className="section-block">
            <div className="section-block-header" onClick={() => toggleSection('education')}>
              <div className="section-block-title">
                <GraduationCap size={18} />
                <span>Education</span>
              </div>
              {expandedSections.education ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
            {expandedSections.education && (
              <div className="section-block-content">
                {data.education.map((edu, idx) => (
                  <div key={idx} className="dynamic-item-card">
                    <div className="form-group">
                      <label>College / University</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={edu.college}
                        onChange={(e) => handleArrayItemChange('education', idx, 'college', e.target.value)}
                        placeholder="Stanford University" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Degree</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={edu.degree}
                        onChange={(e) => handleArrayItemChange('education', idx, 'degree', e.target.value)}
                        placeholder="B.S. Computer Science" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Graduation Year / Range</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={edu.year}
                        onChange={(e) => handleArrayItemChange('education', idx, 'year', e.target.value)}
                        placeholder="2020 - 2024" 
                      />
                    </div>
                    <div className="dynamic-card-actions">
                      <button className="apple-btn apple-btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => removeArrayItem('education', idx)}>
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  className="apple-btn apple-btn-secondary" 
                  onClick={() => addArrayItem('education', { college: '', degree: '', year: '' })}
                >
                  <Plus size={16} /> Add Education
                </button>
              </div>
            )}
          </div>

          {/* PROJECTS */}
          <div className="section-block">
            <div className="section-block-header" onClick={() => toggleSection('projects')}>
              <div className="section-block-title">
                <Folder size={18} />
                <span>Projects</span>
              </div>
              {expandedSections.projects ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
            {expandedSections.projects && (
              <div className="section-block-content">
                {data.projects.map((proj, idx) => (
                  <div key={idx} className="dynamic-item-card">
                    <div className="form-group">
                      <label>Project Title</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={proj.title}
                        onChange={(e) => handleArrayItemChange('projects', idx, 'title', e.target.value)}
                        placeholder="Task Manager Dashboard" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Tech Stack</label>
                      <input 
                        type="text" 
                        className="apple-input" 
                        value={proj.stack}
                        onChange={(e) => handleArrayItemChange('projects', idx, 'stack', e.target.value)}
                        placeholder="React, TypeScript, CSS" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Project Description</label>
                      <textarea 
                        className="apple-input apple-textarea" 
                        value={proj.description}
                        onChange={(e) => handleArrayItemChange('projects', idx, 'description', e.target.value)}
                        placeholder="Describe what you built and optimization metrics..." 
                      />
                    </div>
                    <div className="dynamic-card-actions">
                      <button className="apple-btn apple-btn-danger" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => removeArrayItem('projects', idx)}>
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                ))}
                <button 
                  className="apple-btn apple-btn-secondary" 
                  onClick={() => addArrayItem('projects', { title: '', stack: '', description: '' })}
                >
                  <Plus size={16} /> Add Project
                </button>
              </div>
            )}
          </div>

          {/* SKILLS */}
          <div className="section-block">
            <div className="section-block-header" onClick={() => toggleSection('skills')}>
              <div className="section-block-title">
                <Code size={18} />
                <span>Skills</span>
              </div>
              {expandedSections.skills ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
            {expandedSections.skills && (
              <div className="section-block-content">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {data.skills.map((skill, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', padding: '4px 8px' }}>
                      <input 
                        type="text" 
                        value={skill} 
                        className="apple-input"
                        style={{ border: 'none', padding: '0', fontSize: '13px', width: '80px', backgroundColor: 'transparent' }}
                        onChange={(e) => handleStringArrayChange('skills', idx, e.target.value)} 
                      />
                      <Trash2 size={12} style={{ color: 'var(--danger-color)', cursor: 'pointer' }} onClick={() => removeStringArrayItem('skills', idx)} />
                    </div>
                  ))}
                </div>
                <button 
                  className="apple-btn apple-btn-secondary" 
                  style={{ marginTop: '8px' }}
                  onClick={() => addStringArrayItem('skills')}
                >
                  <Plus size={16} /> Add Skill
                </button>
              </div>
            )}
          </div>

          {/* CERTIFICATIONS */}
          <div className="section-block">
            <div className="section-block-header" onClick={() => toggleSection('certifications')}>
              <div className="section-block-title">
                <Award size={18} />
                <span>Certifications</span>
              </div>
              {expandedSections.certifications ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
            {expandedSections.certifications && (
              <div className="section-block-content">
                {data.certifications.map((cert, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="text" 
                      className="apple-input" 
                      value={cert}
                      onChange={(e) => handleStringArrayChange('certifications', idx, e.target.value)}
                      placeholder="AWS Certified Solutions Architect" 
                    />
                    <button className="apple-btn apple-btn-danger" style={{ padding: '8px' }} onClick={() => removeStringArrayItem('certifications', idx)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button 
                  className="apple-btn apple-btn-secondary" 
                  onClick={() => addStringArrayItem('certifications')}
                >
                  <Plus size={16} /> Add Certification
                </button>
              </div>
            )}
          </div>

          {/* LANGUAGES */}
          <div className="section-block">
            <div className="section-block-header" onClick={() => toggleSection('languages')}>
              <div className="section-block-title">
                <Globe size={18} />
                <span>Languages</span>
              </div>
              {expandedSections.languages ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </div>
            {expandedSections.languages && (
              <div className="section-block-content">
                {data.languages.map((lang, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="text" 
                      className="apple-input" 
                      value={lang}
                      onChange={(e) => handleStringArrayChange('languages', idx, e.target.value)}
                      placeholder="Spanish (Conversational)" 
                    />
                    <button className="apple-btn apple-btn-danger" style={{ padding: '8px' }} onClick={() => removeStringArrayItem('languages', idx)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
                <button 
                  className="apple-btn apple-btn-secondary" 
                  onClick={() => addStringArrayItem('languages')}
                >
                  <Plus size={16} /> Add Language
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* RIGHT PREVIEW COLUMN */}
      <main className="builder-preview">
        <div className="resume-paper">
          {/* RENDER HTML LIVE PREVIEW */}
          {template === 'minimal' && (
            <div className="tmpl-minimal">
              <h1>{data.personal.fullName || 'YOUR NAME'}</h1>
              <div className="contact-line">
                {data.personal.email ? <span>{data.personal.email}</span> : null}
                {data.personal.phone ? <span>{data.personal.phone}</span> : null}
                {data.personal.linkedin ? <span>{data.personal.linkedin}</span> : null}
              </div>

              {data.personal.summary && (
                <div>
                  <h3 className="section-title">Professional Summary</h3>
                  <p>{data.personal.summary}</p>
                </div>
              )}

              {data.experience.length > 0 && (
                <div>
                  <h3 className="section-title">Experience</h3>
                  {data.experience.map((exp, i) => (
                    <div key={i} className="resume-item">
                      <div className="item-header">
                        <span>{exp.role || 'Role'}</span>
                        <span>{exp.duration}</span>
                      </div>
                      <div className="item-sub">{exp.company || 'Company'}</div>
                      <p>{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {data.projects.length > 0 && (
                <div>
                  <h3 className="section-title">Projects</h3>
                  {data.projects.map((proj, i) => (
                    <div key={i} className="resume-item">
                      <div className="item-header">
                        <span>{proj.title || 'Project Title'}</span>
                        <span>{proj.stack}</span>
                      </div>
                      <p>{proj.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {data.education.length > 0 && (
                <div>
                  <h3 className="section-title">Education</h3>
                  {data.education.map((edu, i) => (
                    <div key={i} className="resume-item">
                      <div className="item-header">
                        <span>{edu.degree || 'Degree'}</span>
                        <span>{edu.year}</span>
                      </div>
                      <div className="item-sub" style={{ fontStyle: 'normal' }}>{edu.college || 'College'}</div>
                    </div>
                  ))}
                </div>
              )}

              {data.skills.length > 0 && (
                <div>
                  <h3 className="section-title">Skills</h3>
                  <div className="skills-flex">
                    {data.skills.filter(s => s.trim() !== '').map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>
              )}

              {data.certifications.length > 0 && (
                <div>
                  <h3 className="section-title">Certifications</h3>
                  <div className="skills-flex">
                    {data.certifications.filter(c => c.trim() !== '').map((cert, i) => (
                      <span key={i} className="skill-tag" style={{ backgroundColor: '#eff6ff', color: '#1e40af' }}>{cert}</span>
                    ))}
                  </div>
                </div>
              )}

              {data.languages.length > 0 && (
                <div>
                  <h3 className="section-title">Languages</h3>
                  <p>{data.languages.join(' • ')}</p>
                </div>
              )}
            </div>
          )}

          {template === 'sidebar' && (
            <div className="tmpl-sidebar">
              <div className="sidebar-col">
                <h1>{data.personal.fullName || 'YOUR NAME'}</h1>
                <div className="contact-block">
                  {data.personal.email ? <div className="sidebar-contact-item">{data.personal.email}</div> : null}
                  {data.personal.phone ? <div className="sidebar-contact-item">{data.personal.phone}</div> : null}
                  {data.personal.linkedin ? <div className="sidebar-contact-item">{data.personal.linkedin}</div> : null}
                </div>

                {data.skills.length > 0 && (
                  <div>
                    <h3 className="side-section-title">Skills</h3>
                    <div>
                      {data.skills.filter(s => s.trim() !== '').map((skill, i) => (
                        <span key={i} className="side-skill">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}

                {data.languages.length > 0 && (
                  <div>
                    <h3 className="side-section-title">Languages</h3>
                    {data.languages.map((lang, i) => (
                      <div key={i} style={{ fontSize: '11px', color: '#475569', marginBottom: '4px' }}>{lang}</div>
                    ))}
                  </div>
                )}

                {data.certifications.length > 0 && (
                  <div>
                    <h3 className="side-section-title">Certifications</h3>
                    {data.certifications.map((cert, i) => (
                      <div key={i} style={{ fontSize: '11px', color: '#475569', marginBottom: '4px' }}>{cert}</div>
                    ))}
                  </div>
                )}
              </div>

              <div className="main-col">
                {data.personal.summary && (
                  <div>
                    <h3 className="sidebar-main-title">About Me</h3>
                    <p style={{ fontSize: '13px', color: '#334155' }}>{data.personal.summary}</p>
                  </div>
                )}

                {data.experience.length > 0 && (
                  <div>
                    <h3 className="sidebar-main-title">Experience</h3>
                    {data.experience.map((exp, i) => (
                      <div key={i} className="resume-item">
                        <div className="item-header">
                          <span>{exp.role || 'Role'}</span>
                          <span style={{ fontWeight: 'normal', color: '#64748b', fontSize: '12px' }}>{exp.duration}</span>
                        </div>
                        <div className="item-sub" style={{ margin: '0' }}>{exp.company}</div>
                        <p style={{ fontSize: '12px', marginTop: '6px' }}>{exp.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {data.projects.length > 0 && (
                  <div>
                    <h3 className="sidebar-main-title">Projects</h3>
                    {data.projects.map((proj, i) => (
                      <div key={i} className="resume-item">
                        <div className="item-header">
                          <span>{proj.title || 'Project'}</span>
                          <span style={{ fontWeight: 'normal', color: '#64748b', fontSize: '12px' }}>{proj.stack}</span>
                        </div>
                        <p style={{ fontSize: '12px', marginTop: '6px' }}>{proj.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {data.education.length > 0 && (
                  <div>
                    <h3 className="sidebar-main-title">Education</h3>
                    {data.education.map((edu, i) => (
                      <div key={i} className="resume-item" style={{ marginBottom: '8px' }}>
                        <div style={{ fontWeight: '700', fontSize: '13px' }}>{edu.degree}</div>
                        <div style={{ fontSize: '12px', color: '#475569' }}>{edu.college} • {edu.year}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {template === 'executive' && (
            <div className="tmpl-executive">
              <div className="exec-header">
                <h1>{data.personal.fullName || 'YOUR NAME'}</h1>
                <div className="contact-line">
                  {data.personal.email ? <span>{data.personal.email}</span> : null}
                  {data.personal.phone ? <span>{data.personal.phone}</span> : null}
                  {data.personal.linkedin ? <span>{data.personal.linkedin}</span> : null}
                </div>
              </div>

              {data.personal.summary && (
                <div>
                  <h3 className="section-title">Professional Summary</h3>
                  <p className="exec-item-desc" style={{ fontFamily: 'serif', fontSize: '14px' }}>{data.personal.summary}</p>
                </div>
              )}

              {data.experience.length > 0 && (
                <div>
                  <h3 className="section-title">Experience</h3>
                  {data.experience.map((exp, i) => (
                    <div key={i} className="resume-item" style={{ marginBottom: '12px' }}>
                      <div className="item-header" style={{ fontFamily: 'serif' }}>
                        <span>{exp.role}</span>
                        <span style={{ fontWeight: 'normal', fontSize: '12px' }}>{exp.duration}</span>
                      </div>
                      <div style={{ fontWeight: '700', fontSize: '13px', color: '#4a5568', fontStyle: 'italic', marginBottom: '4px' }}>{exp.company}</div>
                      <p className="exec-item-desc" style={{ fontFamily: 'serif', fontSize: '13.5px' }}>{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {data.projects.length > 0 && (
                <div>
                  <h3 className="section-title">Projects</h3>
                  {data.projects.map((proj, i) => (
                    <div key={i} className="resume-item" style={{ marginBottom: '12px' }}>
                      <div className="item-header" style={{ fontFamily: 'serif' }}>
                        <span>{proj.title}</span>
                        <span style={{ fontWeight: 'normal', fontSize: '12px' }}>{proj.stack}</span>
                      </div>
                      <p className="exec-item-desc" style={{ fontFamily: 'serif', fontSize: '13.5px', marginTop: '4px' }}>{proj.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {data.education.length > 0 && (
                <div>
                  <h3 className="section-title">Education</h3>
                  {data.education.map((edu, i) => (
                    <div key={i} className="resume-item" style={{ marginBottom: '8px' }}>
                      <div className="item-header" style={{ fontFamily: 'serif' }}>
                        <span>{edu.degree}</span>
                        <span style={{ fontWeight: 'normal', fontSize: '12px' }}>{edu.year}</span>
                      </div>
                      <div style={{ fontFamily: 'serif', fontSize: '13px', color: '#4a5568' }}>{edu.college}</div>
                    </div>
                  ))}
                </div>
              )}

              {data.skills.length > 0 && (
                <div>
                  <h3 className="section-title">Skills</h3>
                  <p style={{ fontFamily: 'serif', fontSize: '13.5px' }}>{data.skills.join(' • ')}</p>
                </div>
              )}

              {data.certifications.length > 0 && (
                <div>
                  <h3 className="section-title">Certifications</h3>
                  <p style={{ fontFamily: 'serif', fontSize: '13.5px' }}>{data.certifications.join(' • ')}</p>
                </div>
              )}
            </div>
          )}

          {template === 'compact' && (
            <div className="tmpl-compact">
              <div className="compact-header">
                <h1>{data.personal.fullName || 'YOUR NAME'}</h1>
                <div className="compact-contact">
                  {data.personal.email ? <div>{data.personal.email}</div> : null}
                  {data.personal.phone ? <div>{data.personal.phone}</div> : null}
                  {data.personal.linkedin ? <div>{data.personal.linkedin}</div> : null}
                </div>
              </div>

              {data.personal.summary && (
                <p style={{ fontSize: '11px', marginBottom: '8px', color: '#374151' }}>{data.personal.summary}</p>
              )}

              {data.experience.length > 0 && (
                <div>
                  <h3 className="section-title">Experience</h3>
                  {data.experience.map((exp, i) => (
                    <div key={i} style={{ marginBottom: '6px' }}>
                      <div className="item-header">
                        <span>{exp.role}</span>
                        <span style={{ fontWeight: 'normal', fontSize: '11px' }}>{exp.duration}</span>
                      </div>
                      <div style={{ fontStyle: 'italic', color: '#4b5563', fontSize: '11px', marginBottom: '2px' }}>{exp.company}</div>
                      <p style={{ fontSize: '11px', color: '#374151' }}>{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {data.projects.length > 0 && (
                <div>
                  <h3 className="section-title">Projects</h3>
                  {data.projects.map((proj, i) => (
                    <div key={i} style={{ marginBottom: '6px' }}>
                      <div className="item-header">
                        <span>{proj.title}</span>
                        <span style={{ fontWeight: 'normal', fontSize: '11px' }}>{proj.stack}</span>
                      </div>
                      <p style={{ fontSize: '11px', color: '#374151', marginTop: '2px' }}>{proj.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {data.education.length > 0 && (
                <div>
                  <h3 className="section-title">Education</h3>
                  {data.education.map((edu, i) => (
                    <div key={i} style={{ marginBottom: '4px' }}>
                      <div className="item-header">
                        <span>{edu.degree}</span>
                        <span style={{ fontWeight: 'normal', fontSize: '11px' }}>{edu.year}</span>
                      </div>
                      <div style={{ color: '#4b5563', fontSize: '11px' }}>{edu.college}</div>
                    </div>
                  ))}
                </div>
              )}

              {data.skills.length > 0 && (
                <div>
                  <h3 className="section-title">Skills</h3>
                  <div className="skills-flex" style={{ gap: '4px' }}>
                    {data.skills.filter(s => s.trim() !== '').map((skill, i) => (
                      <span key={i} className="skill-tag" style={{ fontSize: '10px', padding: '2px 6px', backgroundColor: '#f3f4f6' }}>{skill}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {template === 'creative' && (
            <div className="tmpl-creative">
              <div className="creative-accent-bar"></div>
              <div className="main-content">
                <h1>{data.personal.fullName || 'YOUR NAME'}</h1>
                <div className="creative-contact" style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#64748b', marginBottom: '16px' }}>
                  {data.personal.email ? <span>{data.personal.email}</span> : null}
                  {data.personal.phone ? <span>{data.personal.phone}</span> : null}
                  {data.personal.linkedin ? <span>{data.personal.linkedin}</span> : null}
                </div>

                {data.personal.summary && (
                  <div>
                    <h3 className="section-title">About Me</h3>
                    <p style={{ fontSize: '13px', color: '#334155' }}>{data.personal.summary}</p>
                  </div>
                )}

                {data.experience.length > 0 && (
                  <div>
                    <h3 className="section-title">Experience</h3>
                    {data.experience.map((exp, i) => (
                      <div key={i} className="resume-item">
                        <div className="item-header">
                          <span style={{ color: '#1e293b' }}>{exp.role}</span>
                          <span style={{ fontWeight: 'normal', fontSize: '12px', color: '#64748b' }}>{exp.duration}</span>
                        </div>
                        <div style={{ fontWeight: '700', fontSize: '12px', color: '#64748b', marginBottom: '4px' }}>{exp.company}</div>
                        <p style={{ fontSize: '12px' }}>{exp.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {data.projects.length > 0 && (
                  <div>
                    <h3 className="section-title">Projects</h3>
                    {data.projects.map((proj, i) => (
                      <div key={i} className="resume-item">
                        <div className="item-header">
                          <span style={{ color: 'var(--text-primary)' }}>{proj.title}</span>
                          <span style={{ fontWeight: 'normal', fontSize: '12px', color: 'var(--text-secondary)' }}>{proj.stack}</span>
                        </div>
                        <p style={{ fontSize: '12px', marginTop: '4px' }}>{proj.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {data.education.length > 0 && (
                  <div>
                    <h3 className="section-title">Education</h3>
                    {data.education.map((edu, i) => (
                      <div key={i} className="resume-item" style={{ marginBottom: '8px' }}>
                        <div className="item-header">
                          <span style={{ color: 'var(--text-primary)' }}>{edu.degree}</span>
                          <span style={{ fontWeight: 'normal', fontSize: '12px', color: 'var(--text-secondary)' }}>{edu.year}</span>
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{edu.college}</div>
                      </div>
                    ))}
                  </div>
                )}

                {data.skills.length > 0 && (
                  <div>
                    <h3 className="section-title">Skills</h3>
                    <div className="skills-flex">
                      {data.skills.filter(s => s.trim() !== '').map((skill, i) => (
                        <span key={i} className="skill-tag" style={{ backgroundColor: 'var(--border-color)', color: 'var(--text-primary)' }}>{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>

    {/* FLAT STICKY BOTTOM TOOLBAR */}
    <div className="dock-bar glass-panel">
      <div className="dock-template-select">
        <span className="dock-label" style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)' }}>Template:</span>
        <div className="dock-select-wrapper">
          <select 
            value={template} 
            onChange={(e) => setTemplate(e.target.value as TemplateType)}
            className="apple-native-select"
          >
            <option value="minimal">Minimal ATS</option>
            <option value="sidebar">Sidebar Modern</option>
            <option value="executive">Executive</option>
            <option value="compact">Compact ATS</option>
            <option value="creative">Creative Clean</option>
          </select>
        </div>
      </div>

      <div className="dock-actions">
        <button 
          className="apple-btn apple-btn-secondary dock-btn" 
          onClick={resetData}
          title="Reset Data"
        >
          <RefreshCw size={14} />
          <span className="dock-btn-text reset-text">Reset Data</span>
        </button>
        
        <button 
          className="apple-btn apple-btn-primary dock-btn" 
          onClick={handleDownloadPdf}
          disabled={isDownloading}
        >
          {isDownloading ? (
            <>
              <Loader2 className="animate-spin" size={14} />
              <span className="dock-btn-text">Generating...</span>
            </>
          ) : (
            <>
              <Download size={14} />
              <span className="dock-btn-text">Download PDF</span>
            </>
          )}
        </button>
      </div>
    </div>
    </>
  );
};
