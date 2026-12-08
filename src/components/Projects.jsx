import React, { useState } from 'react';
import { ExternalLink, Check, ArrowRight, Layers, BarChart, X, Linkedin, Code } from './Icons';
import { projects } from '../data/portfolioData';

const getActionLabel = (demoLink) => {
  if (!demoLink) return 'View Project';
  if (demoLink.includes('railway')) return 'Open Live App';
  if (demoLink.includes('whitelily')) return 'Visit Website';
  return 'View on GitHub';
};

const getShortActionLabel = (demoLink) => {
  if (!demoLink) return 'Open';
  if (demoLink.includes('railway') || demoLink.includes('whitelily')) return 'Live';
  return 'Code';
};

export default function Projects() {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const filteredProjects = activeTab === 'All'
    ? projects
    : activeTab === 'Data'
    ? projects.filter(p => p.tags.includes('Python') || p.tags.includes('EDA') || p.tags.includes('ETL') || p.tags.includes('Data Pipeline'))
    : projects.filter(p => p.tags.includes('React.js') || p.tags.includes('Node.js') || p.tags.includes('Next.js') || p.tags.includes('React') || p.tags.includes('Frontend'));

  return (
    <section id="projects" className="projects-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-header">
          <span className="section-pill">Featured Work</span>
          <h2 className="section-title">Production & Analytics Projects</h2>
          <p className="section-subtitle">
            Engineered software systems, brand web applications, and exploratory data analytics pipelines. Click any project card to inspect visuals and architecture.
          </p>
          <div className="section-divider"></div>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '36px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '12px', border: '1px solid var(--border-subtle)', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('All')}
              className={`cat-tab-btn ${activeTab === 'All' ? 'active' : ''}`}
            >
              All Projects ({projects.length})
            </button>
            <button
              onClick={() => setActiveTab('Data')}
              className={`cat-tab-btn ${activeTab === 'Data' ? 'active' : ''}`}
            >
              Python & Data Analytics
            </button>
            <button
              onClick={() => setActiveTab('Web')}
              className={`cat-tab-btn ${activeTab === 'Web' ? 'active' : ''}`}
            >
              Web Applications & Next.js
            </button>
          </div>
        </div>

        {/* Projects Single-Row Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const hasViz = project.visualizations && project.visualizations.length > 0;
            const isLive = project.demoLink?.includes('railway') || project.demoLink?.includes('whitelily');

            return (
              <div
                key={project.id}
                className="card-glass project-card"
                onClick={() => setSelectedProject(project)}
                style={{ borderColor: 'rgba(6,182,212,0.28)' }}
              >
                {/* Top Preview Thumbnail */}
                <div>
                  <div className="project-thumb-wrap">
                    {hasViz ? (
                      <>
                        <img
                          src={project.visualizations[0].image}
                          alt={project.title}
                          className="project-thumb-img"
                          style={{
                            objectFit: project.visualizations.length === 1 ? 'cover' : 'contain',
                            background: project.visualizations.length === 1 ? '#090d16' : '#0b1120'
                          }}
                        />
                        {project.visualizations.length > 1 && (
                          <span
                            style={{
                              position: 'absolute',
                              top: '8px',
                              right: '8px',
                              fontSize: '10px',
                              fontFamily: 'var(--font-mono)',
                              padding: '3px 8px',
                              borderRadius: '9999px',
                              background: 'rgba(4, 8, 18, 0.88)',
                              color: 'var(--color-cyan)',
                              border: '1px solid rgba(6, 182, 212, 0.35)'
                            }}
                          >
                            {project.visualizations.length} visuals
                          </span>
                        )}
                      </>
                    ) : (
                      <div
                        className="bg-grid"
                        style={{
                          width: '100%',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '16px',
                          background: 'linear-gradient(135deg, rgba(6,182,212,0.12) 0%, rgba(37,99,235,0.14) 100%)',
                          textAlign: 'center',
                          gap: '8px'
                        }}
                      >
                        <div
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '10px',
                            background: 'rgba(6,182,212,0.15)',
                            border: '1px solid rgba(6,182,212,0.35)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--color-cyan)'
                          }}
                        >
                          <Code size={20} />
                        </div>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-emerald)' }}>
                          ● {project.metrics || 'Production App'}
                        </span>
                      </div>
                    )}

                    {/* Status Dot Pill */}
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '8px',
                        left: '8px',
                        fontSize: '10px',
                        fontFamily: 'var(--font-mono)',
                        padding: '3px 8px',
                        borderRadius: '9999px',
                        background: 'rgba(4, 8, 18, 0.88)',
                        color: isLive ? 'var(--color-emerald)' : 'var(--color-cyan)',
                        border: `1px solid ${isLive ? 'rgba(16,185,129,0.4)' : 'rgba(6,182,212,0.35)'}`,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      <span className="status-dot" style={{ width: '6px', height: '6px' }}></span>
                      <span>{isLive ? 'Live' : 'GitHub'}</span>
                    </span>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '16px 16px 12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
                      <span className="section-pill" style={{ margin: 0, padding: '2px 8px', fontSize: '10px' }}>
                        {project.tag}
                      </span>
                      {project.company && (
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '10px',
                            background: 'rgba(59,130,246,0.15)',
                            color: 'var(--color-blue)',
                            border: '1px solid rgba(59,130,246,0.3)',
                            padding: '2px 7px',
                            borderRadius: '9999px',
                            fontWeight: 600
                          }}
                        >
                          {project.company}
                        </span>
                      )}
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc-clamp">{project.description}</p>

                    {/* Compact Tech Stack Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '4px' }}>
                      {project.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="tag-badge"
                          style={{
                            fontSize: '10px',
                            padding: '2px 7px',
                            color: 'var(--color-cyan)',
                            background: 'rgba(6,182,212,0.08)',
                            borderColor: 'rgba(6,182,212,0.22)'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span
                          className="tag-badge"
                          style={{ fontSize: '10px', padding: '2px 7px', color: 'var(--text-muted)' }}
                        >
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Compact Footer */}
                <div style={{ padding: '0 16px 14px 16px' }}>
                  <div className="project-footer">
                    <span
                      style={{
                        color: 'var(--color-cyan)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11.5px',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <span>Details</span>
                      <ArrowRight size={12} />
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} onClick={(e) => e.stopPropagation()}>
                      {project.linkedinLink && (
                        <a
                          href={project.linkedinLink}
                          target="_blank"
                          rel="noreferrer"
                          title="View LinkedIn Post"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '5px 8px',
                            borderRadius: '7px',
                            background: 'rgba(56,189,248,0.1)',
                            border: '1px solid rgba(56,189,248,0.3)',
                            color: '#38bdf8'
                          }}
                        >
                          <Linkedin size={12} />
                        </a>
                      )}
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-primary"
                          style={{ fontSize: '11px', padding: '5px 10px', borderRadius: '7px', gap: '4px' }}
                        >
                          <span>{getShortActionLabel(project.demoLink)}</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Project Details Modal */}
        {selectedProject && (
          <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
            <div
              className="modal-content"
              style={{ maxWidth: '900px', padding: '32px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="modal-close-btn"
                aria-label="Close project details"
              >
                <X size={18} />
              </button>

              {/* Header Badges */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '12px', paddingRight: '40px' }}>
                <span className="section-pill" style={{ margin: 0, padding: '4px 12px', fontSize: '11px' }}>
                  {selectedProject.tag}
                </span>
                {selectedProject.company && (
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      background: 'rgba(59,130,246,0.15)',
                      color: 'var(--color-blue)',
                      border: '1px solid rgba(59,130,246,0.3)',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      fontWeight: 600
                    }}
                  >
                    {selectedProject.company}
                  </span>
                )}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: (selectedProject.demoLink?.includes('railway') || selectedProject.demoLink?.includes('whitelily')) ? 'var(--color-emerald)' : 'var(--color-cyan)',
                    background: (selectedProject.demoLink?.includes('railway') || selectedProject.demoLink?.includes('whitelily')) ? 'rgba(16,185,129,0.1)' : 'rgba(6,182,212,0.1)',
                    border: `1px solid ${(selectedProject.demoLink?.includes('railway') || selectedProject.demoLink?.includes('whitelily')) ? 'rgba(16,185,129,0.3)' : 'rgba(6,182,212,0.3)'}`,
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span className="status-dot"></span>
                  <span>{selectedProject.metrics}</span>
                </span>
              </div>

              <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>
                {selectedProject.title}
              </h3>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--color-cyan)', marginBottom: '16px' }}>
                {selectedProject.subtitle}
              </p>

              <p style={{ color: 'var(--text-gray)', fontSize: '14px', lineHeight: '1.7', marginBottom: '22px' }}>
                {selectedProject.description}
              </p>

              {/* Visualizations / Preview Gallery */}
              {selectedProject.visualizations && selectedProject.visualizations.length > 0 && (
                <div style={{ marginBottom: '22px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <BarChart size={15} color="var(--color-cyan)" />
                    <span style={{ fontSize: '12px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-white)', textTransform: 'uppercase' }}>
                      Visuals & Screenshots (Click to zoom)
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                    {selectedProject.visualizations.map((viz, vIdx) => (
                      <div
                        key={vIdx}
                        onClick={() => setPreviewImage(viz)}
                        style={{
                          background: '#040812',
                          borderRadius: '10px',
                          border: '1px solid rgba(6,182,212,0.25)',
                          overflow: 'hidden',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ height: '150px', background: '#0b1120', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                          <img
                            src={viz.image}
                            alt={viz.title}
                            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                          />
                        </div>
                        <div style={{ padding: '10px' }}>
                          <div style={{ fontSize: '12px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>{viz.title}</div>
                          <p style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.35' }}>{viz.caption}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-subtle)', marginBottom: '20px' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--text-white)', textTransform: 'uppercase', marginBottom: '10px' }}>
                  Key Highlights & Technical Achievements
                </div>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {selectedProject.highlights.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: 'var(--text-gray)' }}>
                      <Check size={14} color="#10b981" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Architecture */}
              {selectedProject.architecture && (
                <div style={{ marginBottom: '20px', padding: '14px 16px', borderRadius: '12px', background: 'rgba(6,182,212,0.05)', border: '1px dashed rgba(6,182,212,0.3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-cyan)', fontWeight: 700, fontSize: '12px', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                    <Layers size={14} />
                    <span>SYSTEM ARCHITECTURE & METHODOLOGY</span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-gray)', lineHeight: '1.65' }}>
                    {selectedProject.architecture}
                  </p>
                </div>
              )}

              {/* All Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '22px' }}>
                {selectedProject.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="tag-badge"
                    style={{ fontSize: '11.5px', padding: '4px 10px', color: 'var(--color-cyan)', background: 'rgba(6,182,212,0.08)', borderColor: 'rgba(6,182,212,0.22)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Modal Actions */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', flexWrap: 'wrap', borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
                {selectedProject.linkedinLink && (
                  <a
                    href={selectedProject.linkedinLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                    style={{ fontSize: '13px', padding: '10px 18px', color: '#38bdf8', borderColor: 'rgba(56, 189, 248, 0.35)' }}
                  >
                    <Linkedin size={14} color="#38bdf8" />
                    <span>LinkedIn Post</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                {selectedProject.demoLink && (
                  <a
                    href={selectedProject.demoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary"
                    style={{ fontSize: '13px', padding: '10px 20px' }}
                  >
                    <span>{getActionLabel(selectedProject.demoLink)}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="btn-secondary"
                  style={{ fontSize: '13px', padding: '10px 18px' }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lightbox / Image Preview Modal */}
        {previewImage && (
          <div
            onClick={() => setPreviewImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(4, 8, 18, 0.94)',
              zIndex: 2100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '24px',
              backdropFilter: 'blur(8px)'
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '960px',
                width: '100%',
                background: '#090d16',
                borderRadius: '16px',
                border: '1px solid rgba(6,182,212,0.4)',
                overflow: 'hidden',
                boxShadow: '0 25px 60px rgba(0,0,0,0.8)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#fff' }}>{previewImage.title}</h4>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--color-cyan)' }}>{previewImage.type}</span>
                </div>
                <button
                  onClick={() => setPreviewImage(null)}
                  style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px' }}
                >
                  <X size={20} />
                </button>
              </div>

              <div style={{ padding: '16px', background: '#020611', textAlign: 'center', maxHeight: '75vh', overflow: 'auto' }}>
                <img
                  src={previewImage.image}
                  alt={previewImage.title}
                  style={{ maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: '8px' }}
                />
              </div>

              <div style={{ padding: '14px 20px', background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--border-subtle)' }}>
                <p style={{ fontSize: '13px', color: 'var(--text-gray)' }}>{previewImage.caption}</p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
