import React from 'react';
import { Document, Page, View, Text, StyleSheet } from '@react-pdf/renderer';
import type { ResumeData, TemplateType } from '../types/resume';

interface PdfExportProps {
  data: ResumeData;
  template: TemplateType;
}

// -------------------------------------------------------------------------------------------------------------------------
// PDF Styles (CSS-in-JS style objects using react-pdf specification)
// -------------------------------------------------------------------------------------------------------------------------
const styles = StyleSheet.create({
  // Global Page
  page: {
    padding: 40,
    backgroundColor: '#ffffff',
    fontSize: 10,
    lineHeight: 1.4,
  },
  
  // MINIMAL TEMPLATE
  minimalName: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 24,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: 4,
    color: '#1c1917',
  },
  minimalContactLine: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    fontSize: 9,
    color: '#57534e',
    borderBottomWidth: 1,
    borderBottomColor: '#e7e5e4',
    paddingBottom: 8,
    marginBottom: 16,
  },
  minimalSectionTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#e7e5e4',
    paddingBottom: 2,
    marginTop: 14,
    marginBottom: 8,
    color: '#1c1917',
  },
  minimalItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontFamily: 'Helvetica-Bold',
    fontSize: 10,
    color: '#1c1917',
    marginBottom: 1,
  },
  minimalItemSub: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 9,
    color: '#57534e',
    marginBottom: 4,
  },
  minimalItemDesc: {
    fontSize: 9,
    color: '#292524',
    marginBottom: 10,
  },
  minimalSkillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  minimalSkillTag: {
    backgroundColor: '#f5f5f4',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    fontSize: 8,
    color: '#44403c',
    fontFamily: 'Helvetica-Bold',
  },

  // SIDEBAR TEMPLATE
  sidebarContainer: {
    flexDirection: 'row',
    height: '100%',
  },
  sidebarLeft: {
    width: 160,
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
    paddingRight: 15,
  },
  sidebarRight: {
    flex: 1,
    paddingLeft: 20,
  },
  sidebarName: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 20,
    color: '#0f172a',
    lineHeight: 1.1,
    marginBottom: 10,
  },
  sidebarContactBlock: {
    fontSize: 8,
    color: '#475569',
    marginBottom: 16,
  },
  sidebarContactItem: {
    marginBottom: 3,
  },
  sidebarTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: '#cbd5e1',
    paddingBottom: 2,
    marginTop: 12,
    marginBottom: 6,
  },
  sidebarSkillTag: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    fontSize: 8,
    color: '#334155',
    fontFamily: 'Helvetica-Bold',
    marginBottom: 4,
    marginRight: 4,
  },
  sidebarMainTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: '#0f172a',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
    paddingBottom: 3,
    marginTop: 14,
    marginBottom: 8,
  },

  // EXECUTIVE TEMPLATE
  execHeader: {
    borderBottomWidth: 2,
    borderBottomColor: '#2d3748',
    paddingBottom: 8,
    marginBottom: 16,
    alignItems: 'center',
  },
  execName: {
    fontFamily: 'Times-Bold',
    fontSize: 26,
    color: '#1a202c',
    marginBottom: 4,
  },
  execContactLine: {
    fontFamily: 'Times-Roman',
    fontSize: 9,
    color: '#4a5568',
    flexDirection: 'row',
    gap: 12,
  },
  execTitle: {
    fontFamily: 'Times-Bold',
    fontSize: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#718096',
    paddingBottom: 2,
    marginTop: 14,
    marginBottom: 8,
    color: '#2d3748',
  },
  execItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontFamily: 'Times-Bold',
    fontSize: 10,
    color: '#1a202c',
  },
  execItemSub: {
    fontFamily: 'Times-Bold',
    fontSize: 9,
    color: '#4a5568',
    marginBottom: 3,
  },
  execItemDesc: {
    fontFamily: 'Times-Roman',
    fontSize: 9.5,
    color: '#2d3748',
    marginBottom: 8,
  },

  // COMPACT TEMPLATE
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: '#d1d5db',
    paddingBottom: 6,
    marginBottom: 10,
  },
  compactName: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 18,
    color: '#111827',
  },
  compactContact: {
    fontSize: 8,
    color: '#4b5563',
    textAlign: 'right',
  },
  compactTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    textTransform: 'uppercase',
    borderBottomWidth: 1,
    borderBottomColor: '#d1d5db',
    paddingBottom: 1,
    marginTop: 10,
    marginBottom: 5,
    color: '#111827',
  },
  compactItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
  },
  compactItemSub: {
    fontFamily: 'Helvetica-Oblique',
    fontSize: 8,
    color: '#4b5563',
    marginBottom: 2,
  },
  compactItemDesc: {
    fontSize: 8.5,
    color: '#374151',
    marginBottom: 6,
  },

  // CREATIVE TEMPLATE
  creativeAccentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 5,
    bottom: 0,
    backgroundColor: '#000000',
  },
  creativeMain: {
    paddingLeft: 15,
  },
  creativeName: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 24,
    color: '#000000',
    marginBottom: 2,
  },
  creativeContactLine: {
    flexDirection: 'row',
    gap: 12,
    fontSize: 8,
    color: '#1d1d1f',
    marginBottom: 12,
  },
  creativeTitle: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    color: '#000000',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    paddingBottom: 2,
    marginTop: 12,
    marginBottom: 6,
  },
  creativeItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    fontFamily: 'Helvetica-Bold',
    fontSize: 9,
    color: '#1e293b',
  },
  creativeItemSub: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 8,
    color: '#64748b',
    marginBottom: 2,
  },
  creativeItemDesc: {
    fontSize: 8.5,
    color: '#334155',
    marginBottom: 6,
  },
});

export const PdfExport: React.FC<PdfExportProps> = ({ data, template }) => {
  // Render based on selected template type
  switch (template) {
    case 'sidebar':
      return (
        <Document>
          <Page size="A4" style={styles.page}>
            <View style={styles.sidebarContainer}>
              {/* Left Column */}
              <View style={styles.sidebarLeft}>
                <Text style={styles.sidebarName}>{data.personal.fullName || 'Name'}</Text>
                
                <View style={styles.sidebarContactBlock}>
                  {data.personal.email ? <Text style={styles.sidebarContactItem}>{data.personal.email}</Text> : null}
                  {data.personal.phone ? <Text style={styles.sidebarContactItem}>{data.personal.phone}</Text> : null}
                  {data.personal.linkedin ? <Text style={styles.sidebarContactItem}>{data.personal.linkedin}</Text> : null}
                </View>

                {data.skills.length > 0 && (
                  <View>
                    <Text style={styles.sidebarTitle}>Skills</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                      {data.skills.map((skill, i) => (
                        <Text key={i} style={styles.sidebarSkillTag}>{skill}</Text>
                      ))}
                    </View>
                  </View>
                )}

                {data.languages.length > 0 && (
                  <View>
                    <Text style={styles.sidebarTitle}>Languages</Text>
                    {data.languages.map((lang, i) => (
                      <Text key={i} style={{ fontSize: 8, color: '#475569', marginBottom: 2 }}>{lang}</Text>
                    ))}
                  </View>
                )}

                {data.certifications.length > 0 && (
                  <View>
                    <Text style={styles.sidebarTitle}>Certifications</Text>
                    {data.certifications.map((cert, i) => (
                      <Text key={i} style={{ fontSize: 8, color: '#475569', marginBottom: 2 }}>{cert}</Text>
                    ))}
                  </View>
                )}
              </View>

              {/* Right Column */}
              <View style={styles.sidebarRight}>
                {data.personal.summary && (
                  <View>
                    <Text style={styles.sidebarMainTitle}>About Me</Text>
                    <Text style={{ fontSize: 9, color: '#334155', lineHeight: 1.4 }}>{data.personal.summary}</Text>
                  </View>
                )}

                {data.experience.length > 0 && (
                  <View>
                    <Text style={styles.sidebarMainTitle}>Experience</Text>
                    {data.experience.map((exp, i) => (
                      <View key={i} style={{ marginBottom: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', fontFamily: 'Helvetica-Bold' }}>
                          <Text style={{ fontSize: 9.5, color: '#0f172a', fontFamily: 'Helvetica-Bold' }}>{exp.role}</Text>
                          <Text style={{ fontSize: 8.5, color: '#64748b' }}>{exp.duration}</Text>
                        </View>
                        <Text style={{ fontSize: 8.5, color: '#475569', fontFamily: 'Helvetica-Oblique', marginBottom: 2 }}>{exp.company}</Text>
                        <Text style={{ fontSize: 8.5, color: '#334155' }}>{exp.description}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {data.projects.length > 0 && (
                  <View>
                    <Text style={styles.sidebarMainTitle}>Projects</Text>
                    {data.projects.map((proj, i) => (
                      <View key={i} style={{ marginBottom: 10 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', fontFamily: 'Helvetica-Bold' }}>
                          <Text style={{ fontSize: 9.5, color: '#0f172a', fontFamily: 'Helvetica-Bold' }}>{proj.title}</Text>
                          <Text style={{ fontSize: 8.5, color: '#64748b' }}>{proj.stack}</Text>
                        </View>
                        <Text style={{ fontSize: 8.5, color: '#334155', marginTop: 2 }}>{proj.description}</Text>
                      </View>
                    ))}
                  </View>
                )}

                {data.education.length > 0 && (
                  <View>
                    <Text style={styles.sidebarMainTitle}>Education</Text>
                    {data.education.map((edu, i) => (
                      <View key={i} style={{ marginBottom: 8 }}>
                        <Text style={{ fontSize: 9, color: '#0f172a', fontFamily: 'Helvetica-Bold' }}>{edu.degree}</Text>
                        <Text style={{ fontSize: 8, color: '#475569' }}>{edu.college} • {edu.year}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </Page>
        </Document>
      );

    case 'executive':
      return (
        <Document>
          <Page size="A4" style={[styles.page, { fontFamily: 'Times-Roman' }]}>
            <View style={styles.execHeader}>
              <Text style={styles.execName}>{data.personal.fullName || 'Name'}</Text>
              <View style={styles.execContactLine}>
                {data.personal.email ? <Text>{data.personal.email}</Text> : null}
                {data.personal.phone ? <Text>{data.personal.phone}</Text> : null}
                {data.personal.linkedin ? <Text>{data.personal.linkedin}</Text> : null}
              </View>
            </View>

            {data.personal.summary && (
              <View>
                <Text style={styles.execTitle}>Professional Summary</Text>
                <Text style={styles.execItemDesc}>{data.personal.summary}</Text>
              </View>
            )}

            {data.experience.length > 0 && (
              <View>
                <Text style={styles.execTitle}>Experience</Text>
                {data.experience.map((exp, i) => (
                  <View key={i} style={{ marginBottom: 6 }}>
                    <View style={styles.execItemHeader}>
                      <Text>{exp.role}</Text>
                      <Text style={{ fontFamily: 'Times-Roman', fontSize: 9 }}>{exp.duration}</Text>
                    </View>
                    <Text style={styles.execItemSub}>{exp.company}</Text>
                    <Text style={styles.execItemDesc}>{exp.description}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.projects.length > 0 && (
              <View>
                <Text style={styles.execTitle}>Projects</Text>
                {data.projects.map((proj, i) => (
                  <View key={i} style={{ marginBottom: 6 }}>
                    <View style={styles.execItemHeader}>
                      <Text>{proj.title}</Text>
                      <Text style={{ fontFamily: 'Times-Roman', fontSize: 8.5 }}>{proj.stack}</Text>
                    </View>
                    <Text style={styles.execItemDesc}>{proj.description}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.education.length > 0 && (
              <View>
                <Text style={styles.execTitle}>Education</Text>
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 4 }}>
                    <View style={styles.execItemHeader}>
                      <Text>{edu.degree}</Text>
                      <Text style={{ fontFamily: 'Times-Roman', fontSize: 9 }}>{edu.year}</Text>
                    </View>
                    <Text style={styles.execItemDesc}>{edu.college}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.skills.length > 0 && (
              <View>
                <Text style={styles.execTitle}>Skills</Text>
                <Text style={[styles.execItemDesc, { fontFamily: 'Times-Roman' }]}>{data.skills.join(' • ')}</Text>
              </View>
            )}

            {(data.certifications.length > 0 || data.languages.length > 0) && (
              <View>
                <Text style={styles.execTitle}>Additional Info</Text>
                {data.certifications.length > 0 && (
                  <Text style={styles.execItemDesc}>Certifications: {data.certifications.join(', ')}</Text>
                )}
                {data.languages.length > 0 && (
                  <Text style={styles.execItemDesc}>Languages: {data.languages.join(', ')}</Text>
                )}
              </View>
            )}
          </Page>
        </Document>
      );

    case 'compact':
      return (
        <Document>
          <Page size="A4" style={[styles.page, { padding: 30 }]}>
            <View style={styles.compactHeader}>
              <Text style={styles.compactName}>{data.personal.fullName || 'Name'}</Text>
              <View style={styles.compactContact}>
                {data.personal.email ? <Text>{data.personal.email}</Text> : null}
                {data.personal.phone ? <Text>{data.personal.phone}</Text> : null}
                {data.personal.linkedin ? <Text>{data.personal.linkedin}</Text> : null}
              </View>
            </View>

            {data.personal.summary && (
              <View>
                <Text style={styles.compactItemDesc}>{data.personal.summary}</Text>
              </View>
            )}

            {data.experience.length > 0 && (
              <View>
                <Text style={styles.compactTitle}>Experience</Text>
                {data.experience.map((exp, i) => (
                  <View key={i} style={{ marginBottom: 4 }}>
                    <View style={styles.compactItemHeader}>
                      <Text>{exp.role}</Text>
                      <Text style={{ fontSize: 8 }}>{exp.duration}</Text>
                    </View>
                    <Text style={styles.compactItemSub}>{exp.company}</Text>
                    <Text style={styles.compactItemDesc}>{exp.description}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.projects.length > 0 && (
              <View>
                <Text style={styles.compactTitle}>Projects</Text>
                {data.projects.map((proj, i) => (
                  <View key={i} style={{ marginBottom: 4 }}>
                    <View style={styles.compactItemHeader}>
                      <Text>{proj.title}</Text>
                      <Text style={{ fontSize: 8 }}>{proj.stack}</Text>
                    </View>
                    <Text style={styles.compactItemDesc}>{proj.description}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.education.length > 0 && (
              <View>
                <Text style={styles.compactTitle}>Education</Text>
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 2 }}>
                    <View style={styles.compactItemHeader}>
                      <Text>{edu.degree}</Text>
                      <Text style={{ fontSize: 8 }}>{edu.year}</Text>
                    </View>
                    <Text style={styles.compactItemDesc}>{edu.college}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.skills.length > 0 && (
              <View>
                <Text style={styles.compactTitle}>Skills</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
                  {data.skills.map((skill, i) => (
                    <Text key={i} style={{ backgroundColor: '#f3f4f6', paddingHorizontal: 5, paddingVertical: 1, borderRadius: 2, fontSize: 7.5, fontFamily: 'Helvetica-Bold' }}>{skill}</Text>
                  ))}
                </View>
              </View>
            )}

            {data.certifications.length > 0 && (
              <View>
                <Text style={styles.compactTitle}>Certifications</Text>
                <Text style={{ fontSize: 8 }}>{data.certifications.join(' • ')}</Text>
              </View>
            )}

            {data.languages.length > 0 && (
              <View>
                <Text style={styles.compactTitle}>Languages</Text>
                <Text style={{ fontSize: 8 }}>{data.languages.join(' • ')}</Text>
              </View>
            )}
          </Page>
        </Document>
      );

    case 'creative':
      return (
        <Document>
          <Page size="A4" style={styles.page}>
            <View style={styles.creativeAccentBar} />
            <View style={styles.creativeMain}>
              <Text style={styles.creativeName}>{data.personal.fullName || 'Name'}</Text>
              <View style={styles.creativeContactLine}>
                {data.personal.email ? <Text>{data.personal.email}</Text> : null}
                {data.personal.phone ? <Text>{data.personal.phone}</Text> : null}
                {data.personal.linkedin ? <Text>{data.personal.linkedin}</Text> : null}
              </View>

              {data.personal.summary && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.creativeTitle}>About Me</Text>
                  <Text style={{ fontSize: 9, color: '#334155' }}>{data.personal.summary}</Text>
                </View>
              )}

              {data.experience.length > 0 && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.creativeTitle}>Experience</Text>
                  {data.experience.map((exp, i) => (
                    <View key={i} style={{ marginBottom: 6 }}>
                      <View style={styles.creativeItemHeader}>
                        <Text>{exp.role}</Text>
                        <Text style={{ fontSize: 8 }}>{exp.duration}</Text>
                      </View>
                      <Text style={styles.creativeItemSub}>{exp.company}</Text>
                      <Text style={styles.creativeItemDesc}>{exp.description}</Text>
                    </View>
                  ))}
                </View>
              )}

              {data.projects.length > 0 && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.creativeTitle}>Projects</Text>
                  {data.projects.map((proj, i) => (
                    <View key={i} style={{ marginBottom: 6 }}>
                      <View style={styles.creativeItemHeader}>
                        <Text>{proj.title}</Text>
                        <Text style={{ fontSize: 8 }}>{proj.stack}</Text>
                      </View>
                      <Text style={styles.creativeItemDesc}>{proj.description}</Text>
                    </View>
                  ))}
                </View>
              )}

              {data.education.length > 0 && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.creativeTitle}>Education</Text>
                  {data.education.map((edu, i) => (
                    <View key={i} style={{ marginBottom: 4 }}>
                      <View style={styles.creativeItemHeader}>
                        <Text>{edu.degree}</Text>
                        <Text style={{ fontSize: 8 }}>{edu.year}</Text>
                      </View>
                      <Text style={styles.creativeItemDesc}>{edu.college}</Text>
                    </View>
                  ))}
                </View>
              )}

              {data.skills.length > 0 && (
                <View style={{ marginBottom: 10 }}>
                  <Text style={styles.creativeTitle}>Skills</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
                    {data.skills.map((skill, i) => (
                      <Text key={i} style={{ backgroundColor: '#f1f5f9', color: '#1e293b', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 3, fontSize: 8, fontFamily: 'Helvetica-Bold' }}>{skill}</Text>
                    ))}
                  </View>
                </View>
              )}

              {data.certifications.length > 0 && (
                <View style={{ marginBottom: 6 }}>
                  <Text style={styles.creativeTitle}>Certifications</Text>
                  <Text style={{ fontSize: 8.5 }}>{data.certifications.join(' • ')}</Text>
                </View>
              )}

              {data.languages.length > 0 && (
                <View style={{ marginBottom: 6 }}>
                  <Text style={styles.creativeTitle}>Languages</Text>
                  <Text style={{ fontSize: 8.5 }}>{data.languages.join(' • ')}</Text>
                </View>
              )}
            </View>
          </Page>
        </Document>
      );

    case 'minimal':
    default:
      return (
        <Document>
          <Page size="A4" style={styles.page}>
            <Text style={styles.minimalName}>{data.personal.fullName || 'Name'}</Text>
            
            <View style={styles.minimalContactLine}>
              {data.personal.email ? <Text>{data.personal.email}</Text> : null}
              {data.personal.phone ? <Text>{data.personal.phone}</Text> : null}
              {data.personal.linkedin ? <Text>{data.personal.linkedin}</Text> : null}
            </View>

            {data.personal.summary && (
              <View>
                <Text style={styles.minimalSectionTitle}>Professional Summary</Text>
                <Text style={styles.minimalItemDesc}>{data.personal.summary}</Text>
              </View>
            )}

            {data.experience.length > 0 && (
              <View>
                <Text style={styles.minimalSectionTitle}>Experience</Text>
                {data.experience.map((exp, i) => (
                  <View key={i} style={{ marginBottom: 8 }}>
                    <View style={styles.minimalItemHeader}>
                      <Text>{exp.role}</Text>
                      <Text style={{ fontSize: 9, fontFamily: 'Helvetica' }}>{exp.duration}</Text>
                    </View>
                    <Text style={styles.minimalItemSub}>{exp.company}</Text>
                    <Text style={styles.minimalItemDesc}>{exp.description}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.projects.length > 0 && (
              <View>
                <Text style={styles.minimalSectionTitle}>Projects</Text>
                {data.projects.map((proj, i) => (
                  <View key={i} style={{ marginBottom: 8 }}>
                    <View style={styles.minimalItemHeader}>
                      <Text>{proj.title}</Text>
                      <Text style={{ fontSize: 9, fontFamily: 'Helvetica' }}>{proj.stack}</Text>
                    </View>
                    <Text style={styles.minimalItemDesc}>{proj.description}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.education.length > 0 && (
              <View>
                <Text style={styles.minimalSectionTitle}>Education</Text>
                {data.education.map((edu, i) => (
                  <View key={i} style={{ marginBottom: 6 }}>
                    <View style={styles.minimalItemHeader}>
                      <Text>{edu.degree}</Text>
                      <Text style={{ fontSize: 9, fontFamily: 'Helvetica' }}>{edu.year}</Text>
                    </View>
                    <Text style={styles.minimalItemDesc}>{edu.college}</Text>
                  </View>
                ))}
              </View>
            )}

            {data.skills.length > 0 && (
              <View>
                <Text style={styles.minimalSectionTitle}>Skills</Text>
                <View style={styles.minimalSkillsGrid}>
                  {data.skills.map((skill, i) => (
                    <Text key={i} style={styles.minimalSkillTag}>{skill}</Text>
                  ))}
                </View>
              </View>
            )}

            {data.certifications.length > 0 && (
              <View>
                <Text style={styles.minimalSectionTitle}>Certifications</Text>
                <Text style={{ fontSize: 9 }}>{data.certifications.join(' • ')}</Text>
              </View>
            )}

            {data.languages.length > 0 && (
              <View>
                <Text style={styles.minimalSectionTitle}>Languages</Text>
                <Text style={{ fontSize: 9 }}>{data.languages.join(' • ')}</Text>
              </View>
            )}
          </Page>
        </Document>
      );
  }
};
