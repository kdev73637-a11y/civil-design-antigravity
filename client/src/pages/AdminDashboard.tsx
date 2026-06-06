// pages/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { 
  BarChart3, 
  Users, 
  Layers, 
  MessageSquare, 
  FolderHeart, 
  BookOpen, 
  LogOut, 
  Plus, 
  Trash2, 
  X, 
  TrendingUp, 
  Loader2,
  PhoneCall
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'crm' | 'projects' | 'testimonials' | 'blogs' | 'messages'>('overview');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Data states
  const [analytics, setAnalytics] = useState<any>({
    metrics: { totalLeads: 0, totalProjects: 0, totalReviews: 0, totalContacts: 0, conversionRate: '0%' },
    pipeline: {},
    chartData: []
  });
  const [leads, setLeads] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [blogs, setBlogs] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);

  // Form states for creating new content
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '', description: '', category: 'Residential', area: '', timeline: '', budgetRange: '', featured: false
  });
  const [projFiles, setProjFiles] = useState<{ images?: FileList, beforeImage?: File, afterImage?: File }>({});

  const [showAddBlog, setShowAddBlog] = useState(false);
  const [newBlog, setNewBlog] = useState({ title: '', excerpt: '', content: '', coverImage: '', author: '' });

  const [showAddTestimonial, setShowAddTestimonial] = useState(false);
  const [newTestimonial, setNewTestimonial] = useState({
    clientName: '', companyName: '', review: '', rating: 5, beforeAfterStory: '', videoUrl: '', imageUrl: ''
  });

  // crmLoading state removed since it was unused
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Authentication check & initial load
  useEffect(() => {
    const token = localStorage.getItem('ujjwal_admin_token');
    const storedUser = localStorage.getItem('ujjwal_admin_user');
    
    if (!token || !storedUser) {
      window.location.href = '/login';
      return;
    }
    
    setUser(JSON.parse(storedUser));
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [analData, leadsData, projData, testData, blogData, contactsData] = await Promise.all([
        api.getAnalytics(),
        api.getLeads(),
        api.getProjects(),
        api.getTestimonials(),
        api.getBlogs(),
        api.getContacts()
      ]);

      setAnalytics(analData);
      setLeads(leadsData);
      setProjects(projData);
      setTestimonials(testData);
      setBlogs(blogData);
      setContacts(contactsData);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      setErrorMsg('Failed to load data. Please make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ujjwal_admin_token');
    localStorage.removeItem('ujjwal_admin_user');
    window.location.href = '/';
  };

  // Lead Actions
  const handleUpdateLeadStatus = async (id: number, _currentLead: any, newStatus: string) => {
    try {
      const updated = await api.updateLead(id, { status: newStatus });
      setLeads(leads.map(l => l.id === id ? updated : l));
      
      // Refresh analytics to update pipeline graph
      const analData = await api.getAnalytics();
      setAnalytics(analData);
    } catch (err) {
      alert('Failed to update lead status');
    }
  };

  const handleLeadNotesChange = async (id: number, notesText: string) => {
    try {
      const updated = await api.updateLead(id, { notes: notesText });
      setLeads(leads.map(l => l.id === id ? updated : l));
    } catch (err) {
      alert('Failed to update notes');
    }
  };

  const handleDeleteLead = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await api.deleteLead(id);
      setLeads(leads.filter(l => l.id !== id));
      loadAllData();
    } catch (err) {
      alert('Failed to delete lead');
    }
  };

  // Project Creation with Multipart Upload
  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('title', newProject.title);
      formData.append('description', newProject.description);
      formData.append('category', newProject.category);
      formData.append('area', newProject.area);
      formData.append('timeline', newProject.timeline);
      formData.append('budgetRange', newProject.budgetRange);
      formData.append('featured', String(newProject.featured));

      if (projFiles.images) {
        Array.from(projFiles.images).forEach((file) => {
          formData.append('images', file);
        });
      }
      if (projFiles.beforeImage) {
        formData.append('beforeImage', projFiles.beforeImage);
      }
      if (projFiles.afterImage) {
        formData.append('afterImage', projFiles.afterImage);
      }

      await api.createProject(formData);
      
      setShowAddProject(false);
      setNewProject({
        title: '', description: '', category: 'Residential', area: '', timeline: '', budgetRange: '', featured: false
      });
      setProjFiles({});
      loadAllData();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to create project');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!window.confirm('Delete this project portfolio item?')) return;
    try {
      await api.deleteProject(id);
      loadAllData();
    } catch (err) {
      alert('Failed to delete project');
    }
  };

  // Blog Creation
  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.createBlog({
        ...newBlog,
        author: newBlog.author || user?.name || 'Ujjwal Admin'
      });
      setShowAddBlog(false);
      setNewBlog({ title: '', excerpt: '', content: '', coverImage: '', author: '' });
      loadAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to publish blog');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteBlog = async (id: number) => {
    if (!window.confirm('Delete this blog post?')) return;
    try {
      await api.deleteBlog(id);
      loadAllData();
    } catch (err) {
      alert('Failed to delete blog');
    }
  };

  // Testimonial Creation
  const handleTestimonialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.createTestimonial(newTestimonial);
      setShowAddTestimonial(false);
      setNewTestimonial({
        clientName: '', companyName: '', review: '', rating: 5, beforeAfterStory: '', videoUrl: '', imageUrl: ''
      });
      loadAllData();
    } catch (err: any) {
      alert(err.message || 'Failed to save testimonial');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    if (!window.confirm('Delete this client review?')) return;
    try {
      await api.deleteTestimonial(id);
      loadAllData();
    } catch (err) {
      alert('Failed to delete review');
    }
  };

  // Contact inbox actions
  const handleContactStatus = async (id: number, status: string) => {
    try {
      await api.updateContact(id, { status });
      loadAllData();
    } catch (err) {
      alert('Failed to update message status');
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--background)', flexDirection: 'column', gap: '1rem' }}>
        <Loader2 size={40} className="animate-spin" style={{ color: 'var(--secondary)' }} />
        <p>Loading Ujjwal CRM Analytics...</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--background)', fontFamily: 'var(--font-body)' }}>
      {/* Sidebar navigation */}
      <aside 
        style={{
          width: 'var(--sidebar-width)',
          background: '#070C16', // Dark luxury sidebar
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '2rem 1.5rem',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {/* Logo brand */}
          <a href="/" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'var(--font-headings)', fontWeight: 700, fontSize: '1.3rem', letterSpacing: '0.12em', color: '#FAFAFA' }}>
              UJJWAL
            </span>
            <span style={{ fontSize: '0.6rem', letterSpacing: '0.45em', color: 'var(--secondary)', fontWeight: 600, marginTop: '2px' }}>
              CRM PORTAL
            </span>
          </a>

          {/* Nav List */}
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>
              <button 
                onClick={() => setActiveTab('overview')}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500,
                  background: activeTab === 'overview' ? 'rgba(201, 166, 107, 0.15)' : 'transparent',
                  color: activeTab === 'overview' ? 'var(--secondary)' : '#94A3B8',
                  textAlign: 'left'
                }}
              >
                <BarChart3 size={18} /> Overview
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('crm')}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500,
                  background: activeTab === 'crm' ? 'rgba(201, 166, 107, 0.15)' : 'transparent',
                  color: activeTab === 'crm' ? 'var(--secondary)' : '#94A3B8',
                  textAlign: 'left'
                }}
              >
                <Users size={18} /> Leads Pipeline
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('projects')}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500,
                  background: activeTab === 'projects' ? 'rgba(201, 166, 107, 0.15)' : 'transparent',
                  color: activeTab === 'projects' ? 'var(--secondary)' : '#94A3B8',
                  textAlign: 'left'
                }}
              >
                <Layers size={18} /> Projects Manager
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('blogs')}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500,
                  background: activeTab === 'blogs' ? 'rgba(201, 166, 107, 0.15)' : 'transparent',
                  color: activeTab === 'blogs' ? 'var(--secondary)' : '#94A3B8',
                  textAlign: 'left'
                }}
              >
                <BookOpen size={18} /> Blog Publisher
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('testimonials')}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500,
                  background: activeTab === 'testimonials' ? 'rgba(201, 166, 107, 0.15)' : 'transparent',
                  color: activeTab === 'testimonials' ? 'var(--secondary)' : '#94A3B8',
                  textAlign: 'left'
                }}
              >
                <FolderHeart size={18} /> Reviews
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActiveTab('messages')}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500,
                  background: activeTab === 'messages' ? 'rgba(201, 166, 107, 0.15)' : 'transparent',
                  color: activeTab === 'messages' ? 'var(--secondary)' : '#94A3B8',
                  textAlign: 'left'
                }}
              >
                <MessageSquare size={18} /> Contact Inbox
                {contacts.filter(c => c.status === 'Unread').length > 0 && (
                  <span style={{ background: 'var(--danger)', color: '#fff', fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '10px', marginLeft: 'auto' }}>
                    {contacts.filter(c => c.status === 'Unread').length}
                  </span>
                )}
              </button>
            </li>
          </ul>
        </div>

        {/* User profile lower card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--secondary)', color: '#0F172A', display: 'flex', alignItems: 'center', fontWeight: 600, justifyContent: 'center' }}>
              {user?.name ? user.name[0] : 'A'}
            </div>
            <div>
              <h5 style={{ color: '#FAFAFA', fontSize: '0.85rem' }}>{user?.name}</h5>
              <p style={{ color: '#64748B', fontSize: '0.75rem' }}>{user?.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem', background: 'rgba(239, 68, 68, 0.1)', border: 'none', color: '#EF4444', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}
          >
            <LogOut size={14} /> Log Out
          </button>
        </div>
      </aside>

      {/* Main dashboard content */}
      <main style={{ flexGrow: 1, padding: '3rem', overflowY: 'auto' }}>
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text)' }}>Welcome Back, {user?.name}</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Here are your real-time analytics for Ujjwal Interior.</p>

            {/* Metrics cards */}
            <div className="grid-4" style={{ marginBottom: '3rem' }}>
              <div className="glass-card" style={{ padding: '1.8rem', position: 'relative' }}>
                <Users style={{ color: 'var(--secondary)', marginBottom: '1rem' }} size={24} />
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Total Leads</h4>
                <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text)' }}>{analytics.metrics.totalLeads}</p>
              </div>

              <div className="glass-card" style={{ padding: '1.8rem' }}>
                <TrendingUp style={{ color: 'var(--secondary)', marginBottom: '1rem' }} size={24} />
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Conversion Rate</h4>
                <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text)' }}>{analytics.metrics.conversionRate}</p>
              </div>

              <div className="glass-card" style={{ padding: '1.8rem' }}>
                <Layers style={{ color: 'var(--secondary)', marginBottom: '1rem' }} size={24} />
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Portfolio Projects</h4>
                <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text)' }}>{analytics.metrics.totalProjects}</p>
              </div>

              <div className="glass-card" style={{ padding: '1.8rem' }}>
                <MessageSquare style={{ color: 'var(--secondary)', marginBottom: '1rem' }} size={24} />
                <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Contact Messages</h4>
                <p style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text)' }}>{analytics.metrics.totalContacts}</p>
              </div>
            </div>

            {/* Visualization graphs */}
            <div className="grid-2" style={{ gap: '2rem' }}>
              {/* Traffic/Lead chart using raw SVG */}
              <div className="glass-card" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Lead Generation Pipeline (6 Months)</h3>
                
                <div style={{ position: 'relative', height: '240px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 1rem' }}>
                  {analytics.chartData.map((data: any, idx: number) => {
                    const barHeight = (data.leads / 150) * 180; // normalized to 180px max height
                    return (
                      <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
                        <div style={{ position: 'relative', width: '35px', background: 'rgba(201,166,107,0.1)', height: '180px', borderRadius: '4px', overflow: 'hidden', display: 'flex', alignItems: 'flex-end' }}>
                          {/* Inner filled bar */}
                          <div 
                            style={{ 
                              width: '100%', 
                              height: `${barHeight}px`, 
                              background: 'linear-gradient(to top, var(--secondary), var(--accent))',
                              borderRadius: '2px',
                              animation: 'slideUp 0.8s ease forwards'
                            }} 
                          />
                          <span style={{ position: 'absolute', bottom: `${barHeight + 5}px`, left: 0, right: 0, textAlign: 'center', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text)' }}>
                            {data.leads}
                          </span>
                        </div>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>{data.month}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Lead Stage Aggregations */}
              <div className="glass-card" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Leads Status Breakdown</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  {Object.entries(analytics.pipeline).map(([stage, count]: any) => {
                    const pct = analytics.metrics.totalLeads > 0 ? ((count / analytics.metrics.totalLeads) * 100) : 0;
                    return (
                      <div key={stage}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem', fontWeight: 500 }}>
                          <span style={{ color: 'var(--text)' }}>{stage}</span>
                          <span style={{ color: 'var(--text-muted)' }}>{count} ({pct.toFixed(0)}%)</span>
                        </div>
                        <div style={{ width: '100%', height: '6px', background: 'rgba(15, 23, 42, 0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: 'var(--secondary)', borderRadius: '3px' }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CRM PIPELINE TAB */}
        {activeTab === 'crm' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--text)' }}>Leads Management</h2>
                <p style={{ color: 'var(--text-muted)' }}>Drag leads or select status dropdowns to advance projects.</p>
              </div>
            </div>

            {/* Kanban Columns */}
            <div className="pipeline-stages">
              {['New', 'Contacted', 'Proposal', 'In Progress', 'Closed Won', 'Closed Lost'].map((stage) => {
                const stageLeads = leads.filter(l => l.status === stage);
                return (
                  <div key={stage} className="pipeline-stage-column">
                    <div className="pipeline-column-header">
                      <span className="pipeline-column-title" style={{
                        color: stage === 'Closed Won' ? 'var(--success)' : stage === 'Closed Lost' ? 'var(--danger)' : 'var(--text)'
                      }}>{stage}</span>
                      <span className="pipeline-column-count">{stageLeads.length}</span>
                    </div>

                    <div className="pipeline-cards-container">
                      {stageLeads.length === 0 ? (
                        <div style={{ border: '1px dashed var(--border)', borderRadius: '6px', padding: '2rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                          No leads in stage
                        </div>
                      ) : (
                        stageLeads.map((lead) => (
                          <div key={lead.id} className="pipeline-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                              <h5 style={{ fontWeight: 600, fontSize: '0.95rem' }}>{lead.name}</h5>
                              <button 
                                onClick={() => handleDeleteLead(lead.id)}
                                style={{ background: 'none', border: 'none', color: '#64748B', cursor: 'pointer', padding: '2px' }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#EF4444'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}
                              >
                                <X size={14} />
                              </button>
                            </div>

                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <PhoneCall size={12} /> {lead.phone}
                            </p>

                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', background: 'rgba(201,166,107,0.06)', padding: '0.4rem', borderRadius: '4px', marginBottom: '0.8rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>{lead.projectType}</span>
                              <span style={{ fontWeight: 600, color: 'var(--text)' }}>₹{lead.estimatedCost?.toLocaleString('en-IN') || 0}</span>
                            </div>

                            {/* Quick status selector */}
                            <div style={{ marginBottom: '0.8rem' }}>
                              <select 
                                value={lead.status}
                                onChange={(e) => handleUpdateLeadStatus(lead.id, lead, e.target.value)}
                                style={{
                                  width: '100%',
                                  padding: '0.25rem 0.5rem',
                                  fontSize: '0.75rem',
                                  borderRadius: '4px',
                                  background: 'var(--card-bg)',
                                  border: '1px solid var(--border)',
                                  color: 'var(--text)'
                                }}
                              >
                                {['New', 'Contacted', 'Proposal', 'In Progress', 'Closed Won', 'Closed Lost'].map(st => (
                                  <option key={st} value={st}>{st}</option>
                                ))}
                              </select>
                            </div>

                            {/* Notes box */}
                            <div>
                              <textarea
                                defaultValue={lead.notes}
                                onBlur={(e) => handleLeadNotesChange(lead.id, e.target.value)}
                                placeholder="Add notes..."
                                style={{
                                  width: '100%',
                                  height: '45px',
                                  fontSize: '0.75rem',
                                  padding: '0.3rem',
                                  borderRadius: '4px',
                                  background: 'var(--background)',
                                  border: '1px solid var(--border)',
                                  color: 'var(--text)',
                                  resize: 'none'
                                }}
                              />
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', fontSize: '0.7rem', color: '#64748B' }}>
                              <span>Owner: {lead.assignedTo || 'Auto'}</span>
                              <span>{new Date(lead.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--text)' }}>Bespoke Portfolio</h2>
                <p style={{ color: 'var(--text-muted)' }}>Publish or remove high-end design works from public showcases.</p>
              </div>
              <button className="btn btn-gold" onClick={() => setShowAddProject(true)} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', padding: '0.7rem 1.4rem' }}>
                <Plus size={16} /> Add Design Project
              </button>
            </div>

            {/* Existing Projects List */}
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ background: 'rgba(15, 23, 42, 0.03)', borderBottom: '1px solid var(--border)', color: 'var(--text)' }}>
                    <th style={{ padding: '1.2rem' }}>Project Title</th>
                    <th style={{ padding: '1.2rem' }}>Category</th>
                    <th style={{ padding: '1.2rem' }}>Area Dimensions</th>
                    <th style={{ padding: '1.2rem' }}>Budget Range</th>
                    <th style={{ padding: '1.2rem' }}>Timeline</th>
                    <th style={{ padding: '1.2rem' }}>Featured</th>
                    <th style={{ padding: '1.2rem', textAlign: 'center' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((proj) => (
                    <tr key={proj.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '1.2rem', fontWeight: 600, color: 'var(--text)' }}>{proj.title}</td>
                      <td style={{ padding: '1.2rem' }}>{proj.category}</td>
                      <td style={{ padding: '1.2rem' }}>{proj.area}</td>
                      <td style={{ padding: '1.2rem', color: 'var(--secondary)', fontWeight: 500 }}>{proj.budgetRange}</td>
                      <td style={{ padding: '1.2rem' }}>{proj.timeline}</td>
                      <td style={{ padding: '1.2rem' }}>{proj.featured ? '★ Yes' : 'No'}</td>
                      <td style={{ padding: '1.2rem', textAlign: 'center' }}>
                        <button 
                          onClick={() => handleDeleteProject(proj.id)}
                          style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add Project Modal */}
            {showAddProject && (
              <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.8)', backdropFilter: 'blur(4px)' }} onClick={() => setShowAddProject(false)} />
                <div className="glass-card animate-scale-in" style={{ position: 'relative', width: '100%', maxWidth: '600px', background: 'var(--card-bg)', border: '1px solid var(--secondary)', borderRadius: '8px', padding: '2.5rem', maxHeight: '90vh', overflowY: 'auto', zIndex: 3001 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h3 style={{ fontSize: '1.5rem' }}>Create Duplex/Kitchen Project</h3>
                    <button onClick={() => setShowAddProject(false)} style={{ background: 'none', border: 'none', color: 'var(--text)', cursor: 'pointer' }}><X size={20} /></button>
                  </div>

                  <form onSubmit={handleProjectSubmit}>
                    <div className="form-group">
                      <label className="form-label">Project Title *</label>
                      <input type="text" required className="form-control" placeholder="e.g. Elegant Duplex Exterior" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} />
                    </div>

                    <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Category *</label>
                        <select className="form-control" value={newProject.category} onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}>
                          {['Residential', 'Commercial', 'Modular Kitchen', 'Office', 'Architecture'].map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Floor Area *</label>
                        <input type="text" required className="form-control" placeholder="e.g. 1500 Sq Ft" value={newProject.area} onChange={(e) => setNewProject({ ...newProject, area: e.target.value })} />
                      </div>
                    </div>

                    <div className="grid-2" style={{ gap: '1rem', marginBottom: '1rem' }}>
                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Execution Timeline *</label>
                        <input type="text" required className="form-control" placeholder="e.g. 45 Days" value={newProject.timeline} onChange={(e) => setNewProject({ ...newProject, timeline: e.target.value })} />
                      </div>

                      <div className="form-group" style={{ marginBottom: 0 }}>
                        <label className="form-label">Budget Range *</label>
                        <input type="text" required className="form-control" placeholder="e.g. ₹8L - ₹12L" value={newProject.budgetRange} onChange={(e) => setNewProject({ ...newProject, budgetRange: e.target.value })} />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Description Story *</label>
                      <textarea required className="form-control" placeholder="Describe the materials and style used..." value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} />
                    </div>

                    {/* Image uploads */}
                    <div className="form-group">
                      <label className="form-label">Gallery Images (Multiple) *</label>
                      <input type="file" multiple required className="form-control" onChange={(e) => setProjFiles({ ...projFiles, images: e.target.files || undefined })} />
                    </div>

                    <div className="grid-2" style={{ gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Before Photo (Optional)</label>
                        <input type="file" className="form-control" onChange={(e) => setProjFiles({ ...projFiles, beforeImage: e.target.files?.[0] })} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">After Photo (Optional)</label>
                        <input type="file" className="form-control" onChange={(e) => setProjFiles({ ...projFiles, afterImage: e.target.files?.[0] })} />
                      </div>
                    </div>

                    <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '1.5rem 0' }}>
                      <input type="checkbox" id="featured" checked={newProject.featured} onChange={(e) => setNewProject({ ...newProject, featured: e.target.checked })} />
                      <label htmlFor="featured" className="form-label" style={{ marginBottom: 0 }}>Feature on Landing Page Hero</label>
                    </div>

                    {errorMsg && <p style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: '1rem' }}>{errorMsg}</p>}

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                      <button type="button" className="btn btn-secondary" onClick={() => setShowAddProject(false)}>Cancel</button>
                      <button type="submit" className="btn btn-gold" disabled={submitting}>
                        {submitting ? 'Uploading to Server...' : 'Save Project'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BLOG PUBLISHER TAB */}
        {activeTab === 'blogs' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--text)' }}>Blog Articles</h2>
                <p style={{ color: 'var(--text-muted)' }}>Publish educational design content for SEO visibility.</p>
              </div>
              <button className="btn btn-gold" onClick={() => setShowAddBlog(true)}>
                <Plus size={16} /> Publish Post
              </button>
            </div>

            <div className="grid-3">
              {blogs.map((b) => (
                <div key={b.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  <img src={b.coverImage} alt={b.title} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
                  <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                    <div>
                      <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{b.title}</h4>
                      <p style={{ fontSize: '0.85rem', marginBottom: '1.5rem' }}>{b.excerpt}</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                      <span style={{ fontSize: '0.75rem' }}>By {b.author}</span>
                      <button onClick={() => handleDeleteBlog(b.id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {showAddBlog && (
              <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.8)' }} onClick={() => setShowAddBlog(false)} />
                <div className="glass-card" style={{ position: 'relative', width: '100%', maxWidth: '500px', padding: '2rem', zIndex: 3001 }}>
                  <h3>Publish Design Article</h3>
                  <form onSubmit={handleBlogSubmit} style={{ marginTop: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Article Title</label>
                      <input type="text" required className="form-control" placeholder="e.g. Modern false ceiling guide" value={newBlog.title} onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Short Excerpt</label>
                      <input type="text" required className="form-control" placeholder="e.g. Learn how gypsum ceilings elevate rooms..." value={newBlog.excerpt} onChange={(e) => setNewBlog({ ...newBlog, excerpt: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Cover Image URL</label>
                      <input type="url" required className="form-control" placeholder="Unsplash URL" value={newBlog.coverImage} onChange={(e) => setNewBlog({ ...newBlog, coverImage: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Body Content</label>
                      <textarea required className="form-control" style={{ minHeight: '150px' }} placeholder="Write full text here..." value={newBlog.content} onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })} />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                      <button type="button" className="btn btn-secondary" onClick={() => setShowAddBlog(false)}>Cancel</button>
                      <button type="submit" className="btn btn-gold">Publish</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {activeTab === 'testimonials' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--text)' }}>Client Testimonials</h2>
                <p style={{ color: 'var(--text-muted)' }}>Moderate and add client testimonials and ratings.</p>
              </div>
              <button className="btn btn-gold" onClick={() => setShowAddTestimonial(true)}>
                <Plus size={16} /> Add Testimonial
              </button>
            </div>

            <div className="grid-3">
              {testimonials.map((t) => (
                <div key={t.id} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{'★'.repeat(t.rating)}</span>
                    <p style={{ fontStyle: 'italic', margin: '1rem 0', fontSize: '0.9rem' }}>"{t.review}"</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                    <div>
                      <h5 style={{ fontWeight: 600 }}>{t.clientName}</h5>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.companyName}</span>
                    </div>
                    <button onClick={() => handleDeleteTestimonial(t.id)} style={{ background: 'none', border: 'none', color: '#EF4444', cursor: 'pointer' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {showAddTestimonial && (
              <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(15, 23, 42, 0.8)' }} onClick={() => setShowAddTestimonial(false)} />
                <div className="glass-card" style={{ position: 'relative', width: '100%', maxWidth: '500px', padding: '2rem', zIndex: 3001 }}>
                  <h3>Add Testimonial</h3>
                  <form onSubmit={handleTestimonialSubmit} style={{ marginTop: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Client Name</label>
                      <input type="text" required className="form-control" placeholder="e.g. Ramesh Kumar" value={newTestimonial.clientName} onChange={(e) => setNewTestimonial({ ...newTestimonial, clientName: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Designation / Company</label>
                      <input type="text" className="form-control" placeholder="e.g. Duplex Owner, Saraidhela" value={newTestimonial.companyName} onChange={(e) => setNewTestimonial({ ...newTestimonial, companyName: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Review text</label>
                      <textarea required className="form-control" placeholder="Enter review content..." value={newTestimonial.review} onChange={(e) => setNewTestimonial({ ...newTestimonial, review: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Rating (1 to 5 Stars)</label>
                      <input type="number" min="1" max="5" required className="form-control" value={newTestimonial.rating} onChange={(e) => setNewTestimonial({ ...newTestimonial, rating: Number(e.target.value) })} />
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                      <button type="button" className="btn btn-secondary" onClick={() => setShowAddTestimonial(false)}>Cancel</button>
                      <button type="submit" className="btn btn-gold">Save Review</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MESSAGES TAB */}
        {activeTab === 'messages' && (
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text)' }}>Contact Requests Box</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Respond to general customer queries received from the website contact form.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {contacts.length === 0 ? (
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No messages in your inbox.
                </div>
              ) : (
                contacts.map((m) => (
                  <div key={m.id} className="glass-card" style={{ padding: '2rem', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                      <div>
                        <h4 style={{ fontSize: '1.1rem' }}>{m.name}</h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Email: {m.email} | Phone: {m.phone || 'None'}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', background: m.status === 'Unread' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)', color: m.status === 'Unread' ? '#EF4444' : '#10B981', padding: '0.2rem 0.6rem', borderRadius: '12px', fontWeight: 600 }}>
                          {m.status}
                        </span>
                        {m.status === 'Unread' && (
                          <button 
                            onClick={() => handleContactStatus(m.id, 'Replied')}
                            className="btn btn-gold"
                            style={{ padding: '0.3rem 0.6rem', fontSize: '0.75rem', textTransform: 'none' }}
                          >
                            Mark Replied
                          </button>
                        )}
                      </div>
                    </div>
                    <p style={{ fontStyle: 'italic', color: 'var(--text)', fontSize: '0.95rem' }}>"{m.message}"</p>
                    <span style={{ position: 'absolute', bottom: '1rem', right: '2rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Received: {new Date(m.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
export default AdminDashboard;
