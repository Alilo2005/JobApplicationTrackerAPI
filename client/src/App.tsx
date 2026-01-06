import { useEffect, useState, useMemo, useRef } from 'react';
import './App.css';

// --- CONFIGURATION ---
// ⚠️ Ensure this matches your current Codespace URL exactly
const API_URL = 'https://stunning-palm-tree-7qgvwpj47gv2j5x-3000.app.github.dev/applications';

interface Application {
  id: number;
  companyName: string;
  position: string;
  status: 'applied' | 'interviewing' | 'rejected' | 'offer';
  dateApplied: string;
}

type SortOption = 'date' | 'company' | 'status';
type FilterStatus = 'all' | 'applied' | 'interviewing' | 'rejected' | 'offer';

function App() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Form States
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [status, setStatus] = useState<FilterStatus>('applied');

  // UI States
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('date');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [showForm, setShowForm] = useState(false);

  // Form validation
  const [errors, setErrors] = useState<{company?: string; position?: string}>({});

  // Refs for animations
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  // Particle system for background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      maxLife: number;
    }> = [];

    const colors = ['#ff77c6', '#78d4ff', '#ff6b9d', '#4ecdc4', '#45b7d1'];

    const createParticle = () => {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        maxLife: Math.random() * 200 + 100
      };
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(15, 15, 35, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life++;

        // Wrap around edges
        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        // Draw particle
        const alpha = 1 - (particle.life / particle.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Remove dead particles
        if (particle.life >= particle.maxLife) {
          particles.splice(i, 1);
        }
      }

      // Add new particles occasionally
      if (Math.random() < 0.1 && particles.length < 50) {
        particles.push(createParticle());
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);
  const fetchApplications = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setApplications(data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  // 2. Filtered and sorted applications
  const filteredAndSortedApplications = useMemo(() => {
    let filtered = applications.filter(app => {
      const matchesSearch = app.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           app.position.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime();
        case 'company':
          return a.companyName.localeCompare(b.companyName);
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

    return filtered;
  }, [applications, searchTerm, filterStatus, sortBy]);

  // 3. Form validation
  const validateForm = () => {
    const newErrors: {company?: string; position?: string} = {};
    if (!company.trim()) newErrors.company = 'Company name is required';
    if (!position.trim()) newErrors.position = 'Position is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 4. Handle Create
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    const newApp = {
      companyName: company.trim(),
      position: position.trim(),
      status: status,
      dateApplied: new Date().toISOString().split('T')[0]
    };

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newApp),
      });

      if (!res.ok) throw new Error('Failed to create application');

      // Clear form and refresh list
      setCompany('');
      setPosition('');
      setStatus('applied');
      setErrors({});
      setShowForm(false);
      await fetchApplications();
    } catch (err) {
      console.error('Failed to add:', err);
      alert('Failed to add application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // 5. Handle Delete
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this application?")) return;

    setDeletingId(id);
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');

      setApplications(applications.filter(app => app.id !== id));
    } catch (err) {
      console.error('Failed to delete:', err);
      alert('Failed to delete application. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  // 6. Status counts
  const statusCounts = useMemo(() => {
    const counts = { all: applications.length, applied: 0, interviewing: 0, rejected: 0, offer: 0 };
    applications.forEach(app => {
      counts[app.status]++;
    });
    return counts;
  }, [applications]);

  return (
    <div className="app">
      {/* Animated Background Canvas */}
      <canvas ref={canvasRef} className="background-canvas" />

      <div className="content">
        <header className="header">
          <h1 className="glitch-title" data-text="🚀 Job Application Tracker">
            🚀 Job Application Tracker
          </h1>
          <p className="subtitle">Track your job search progress</p>
          <div className="header-glow"></div>
        </header>

        <div className="container">
          {/* Stats Overview */}
          <div className="stats-grid">
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className={`stat-card ${status} ${status === 'all' ? 'primary' : ''}`}>
                <div className="stat-glow"></div>
                <div className="stat-number">{count}</div>
                <div className="stat-label">{status === 'all' ? 'Total' : status.charAt(0).toUpperCase() + status.slice(1)}</div>
                <div className="stat-particles">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="particle" style={{ animationDelay: `${i * 0.5}s` }}></div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        {/* Controls */}
        <div className="controls">
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search companies or positions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="applied">Applied</option>
              <option value="interviewing">Interviewing</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="sort-select"
            >
              <option value="date">Sort by Date</option>
              <option value="company">Sort by Company</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>
          <button
            className="add-job-btn"
            onClick={() => setShowForm(!showForm)}
          >
            <span className="btn-text">{showForm ? 'Cancel' : '+ Add Application'}</span>
            <div className="btn-glow"></div>
          </button>
        </div>

        {/* Add Form */}
        {showForm && (
          <form className="job-form" onSubmit={handleAdd}>
            <div className="form-header">
              <h3>Add New Application</h3>
              <div className="form-glow"></div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company">Company Name *</label>
                <input
                  id="company"
                  type="text"
                  placeholder="e.g. Google, Microsoft"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={errors.company ? 'error' : ''}
                />
                {errors.company && <span className="error-text">{errors.company}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="position">Position *</label>
                <input
                  id="position"
                  type="text"
                  placeholder="e.g. Frontend Developer"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className={errors.position ? 'error' : ''}
                />
                {errors.position && <span className="error-text">{errors.position}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as FilterStatus)}
                >
                  <option value="applied">Applied</option>
                  <option value="interviewing">Interviewing</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn" disabled={submitting}>
                  <span>{submitting ? 'Adding...' : 'Add Application'}</span>
                  <div className="submit-glow"></div>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Job List */}
        {loading ? (
          <div className="loading">
            <div className="spinner">
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
              <div className="spinner-ring"></div>
            </div>
            <p>Loading applications...</p>
          </div>
        ) : (
          <div className="job-list">
            {filteredAndSortedApplications.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">�</div>
                <h3>No applications found</h3>
                <p>
                  {applications.length === 0
                    ? "Start tracking your job applications by adding your first one above."
                    : "Try adjusting your search or filter criteria."
                  }
                </p>
                <div className="empty-particles">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="floating-particle" style={{
                      left: `${20 + i * 15}%`,
                      animationDelay: `${i * 0.3}s`
                    }}></div>
                  ))}
                </div>
              </div>
            ) : (
              filteredAndSortedApplications.map((app, index) => (
                <div
                  key={app.id}
                  className="job-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="card-glow"></div>
                  <div className="job-info">
                    <h3 className="company-name">{app.companyName}</h3>
                    <p className="position">{app.position}</p>
                    <div className="job-meta">
                      <span className="date">Applied: {new Date(app.dateApplied).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="job-actions">
                    <span className={`status-badge ${app.status}`}>
                      {app.status}
                      <div className="badge-glow"></div>
                    </span>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(app.id)}
                      disabled={deletingId === app.id}
                      title="Delete application"
                    >
                      {deletingId === app.id ? '...' : '🗑️'}
                      <div className="delete-glow"></div>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

export default App;