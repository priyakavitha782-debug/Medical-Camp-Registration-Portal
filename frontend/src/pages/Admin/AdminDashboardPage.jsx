import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  CalendarDays,
  Eye,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  Search,
  ShieldAlert,
  Stethoscope,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  createAdminParticipant,
  deleteAdminParticipant,
  getAdminCamps,
  getAdminOverview,
  getAdminParticipants,
  updateAdminParticipant,
} from '../../services/adminApi';
import './AdminDashboardPage.css';

function formatDate(dateString) {
  if (!dateString) return '—';
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return String(dateString);
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function AdminDashboardPage() {
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem('adminKey') || '');
  const [keyInput, setKeyInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);

  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState({ totalRegistrations: 0, totalCamps: 0 });
  const [recentRegistrations, setRecentRegistrations] = useState([]);
  const [camps, setCamps] = useState([]);
  const [participants, setParticipants] = useState([]);

  const [search, setSearch] = useState('');
  const [campFilter, setCampFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('newest');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Modals
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Form state for Create / Edit
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    campId: '',
    status: 'REGISTERED',
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitting, setFormSubmitting] = useState(false);

  const loadDashboardData = useCallback(
    async (keyToUse) => {
      if (!keyToUse) return;
      setLoading(true);
      setErrorMsg('');
      try {
        const [overviewRes, campsRes, participantsRes] = await Promise.all([
          getAdminOverview(keyToUse),
          getAdminCamps(keyToUse),
          getAdminParticipants(keyToUse, {
            search,
            campId: campFilter,
            sort: sortOrder,
          }),
        ]);
        setOverview(overviewRes.stats);
        setRecentRegistrations(overviewRes.recentRegistrations || []);
        setCamps(campsRes.camps || []);
        setParticipants(participantsRes.participants || []);
      } catch (err) {
        if (err.status === 401) {
          sessionStorage.removeItem('adminKey');
          setAdminKey('');
          setAuthError('Session expired or invalid access key.');
        } else {
          setErrorMsg(err.message || 'Unable to load dashboard data.');
        }
      } finally {
        setLoading(false);
      }
    },
    [search, campFilter, sortOrder]
  );

  useEffect(() => {
    if (adminKey) {
      loadDashboardData(adminKey);
    }
  }, [adminKey, loadDashboardData]);

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      setAuthError('Please enter the administrator access key.');
      return;
    }
    setIsUnlocking(true);
    setAuthError('');
    try {
      await getAdminOverview(keyInput.trim());
      sessionStorage.setItem('adminKey', keyInput.trim());
      setAdminKey(keyInput.trim());
      setKeyInput('');
    } catch (err) {
      setAuthError(err.message || 'Invalid administrator access key.');
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem('adminKey');
    setAdminKey('');
    setParticipants([]);
  };

  const openCreateModal = () => {
    setFormState({
      name: '',
      email: '',
      phone: '',
      campId: camps[0]?.id ? String(camps[0].id) : '',
      status: 'REGISTERED',
    });
    setFormErrors({});
    setShowCreateModal(true);
  };

  const openEditModal = (item) => {
    setFormState({
      name: item.participantName || '',
      email: item.email || '',
      phone: item.contactNumber || '',
      campId: String(item.campId || ''),
      status: item.status || 'REGISTERED',
    });
    setFormErrors({});
    setEditItem(item);
  };

  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setFormSubmitting(true);
    setFormErrors({});
    try {
      await createAdminParticipant(adminKey, {
        name: formState.name,
        email: formState.email,
        phone: formState.phone,
        campId: Number(formState.campId),
      });
      setShowCreateModal(false);
      await loadDashboardData(adminKey);
    } catch (err) {
      setFormErrors(err.fieldErrors || { general: err.message });
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editItem) return;
    setFormSubmitting(true);
    setFormErrors({});
    try {
      await updateAdminParticipant(adminKey, editItem.id, {
        name: formState.name,
        phone: formState.phone,
        campId: Number(formState.campId),
        status: formState.status,
      });
      setEditItem(null);
      await loadDashboardData(adminKey);
    } catch (err) {
      setFormErrors(err.fieldErrors || { general: err.message });
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteItem) return;
    setFormSubmitting(true);
    try {
      await deleteAdminParticipant(adminKey, deleteItem.id);
      setDeleteItem(null);
      await loadDashboardData(adminKey);
    } catch (err) {
      setErrorMsg(err.message || 'Unable to delete participant.');
      setDeleteItem(null);
    } finally {
      setFormSubmitting(false);
    }
  };

  if (!adminKey) {
    return (
      <section className="admin-auth-page">
        <div className="admin-auth-card">
          <div className="admin-auth-card__icon">
            <KeyRound size={28} />
          </div>
          <h1>Administrator Access</h1>
          <p>Enter your server-configured administrator key to manage medical camp registrations.</p>

          {authError && (
            <div className="admin-alert admin-alert--error" role="alert">
              <ShieldAlert size={18} />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleUnlock} className="admin-auth-form">
            <input
              type="password"
              placeholder="Enter administrator access key"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              className="admin-input"
              disabled={isUnlocking}
            />
            <button type="submit" className="btn btn-primary" disabled={isUnlocking}>
              {isUnlocking ? 'Verifying...' : 'Unlock Dashboard'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <div className="admin-shell">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <Activity size={22} />
          <div>
            <strong>Admin Console</strong>
            <span>Sysslan IT Solutions</span>
          </div>
        </div>

        <nav className="admin-sidebar__nav">
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'overview' ? 'admin-nav-btn--active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <LayoutDashboard size={18} />
            Overview
          </button>
          <button
            type="button"
            className={`admin-nav-btn ${activeTab === 'participants' ? 'admin-nav-btn--active' : ''}`}
            onClick={() => setActiveTab('participants')}
          >
            <Users size={18} />
            Participants
          </button>
        </nav>

        <button type="button" className="admin-lock-btn" onClick={handleLock}>
          <LogOut size={17} />
          Lock Admin
        </button>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <h1>{activeTab === 'overview' ? 'Dashboard Overview' : 'Participant Management'}</h1>
            <p>Live MySQL data from medical_camp_db</p>
          </div>
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            <Plus size={18} />
            Add Participant
          </button>
        </header>

        {errorMsg && (
          <div className="admin-alert admin-alert--error" role="alert">
            <ShieldAlert size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Summary Cards */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-card__icon">
              <Users size={22} />
            </div>
            <div>
              <span>Total Registrations</span>
              <strong>{overview.totalRegistrations}</strong>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-card__icon admin-stat-card__icon--teal">
              <Stethoscope size={22} />
            </div>
            <div>
              <span>Total Medical Camps</span>
              <strong>{overview.totalCamps}</strong>
            </div>
          </div>
          <div className="admin-stat-card">
            <div className="admin-stat-card__icon">
              <CalendarDays size={22} />
            </div>
            <div>
              <span>Recent Entries</span>
              <strong>{recentRegistrations.length}</strong>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by participant name or contact number..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={campFilter}
            onChange={(e) => setCampFilter(e.target.value)}
            className="admin-select"
            aria-label="Filter by medical camp"
          >
            <option value="">All Medical Camps</option>
            {camps.map((c) => (
              <option key={c.id} value={c.id}>
                {c.campName}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="admin-select"
            aria-label="Sort registrations"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>

        {/* Participants Table */}
        <div className="admin-table-card">
          {loading ? (
            <div className="admin-state-box">
              <Loader2 size={28} className="spin-icon" />
              <p>Loading records from MySQL...</p>
            </div>
          ) : participants.length === 0 ? (
            <div className="admin-state-box">
              <Users size={32} />
              <h3>No Participant Registrations Found</h3>
              <p>Try adjusting your search/filter or add a new participant registration.</p>
            </div>
          ) : (
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Reg. ID</th>
                    <th>Participant Name</th>
                    <th>Contact Number</th>
                    <th>Medical Camp</th>
                    <th>Registration Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {participants.map((row) => (
                    <tr key={row.id}>
                      <td>#{row.id}</td>
                      <td>
                        <strong>{row.participantName}</strong>
                        <span className="admin-subtext">{row.email}</span>
                      </td>
                      <td>{row.contactNumber || '—'}</td>
                      <td>{row.campName}</td>
                      <td>{formatDate(row.registrationDate)}</td>
                      <td>
                        <span className="admin-status-pill">{row.status}</span>
                      </td>
                      <td>
                        <div className="admin-row-actions">
                          <button
                            type="button"
                            className="admin-icon-btn"
                            onClick={() => setViewItem(row)}
                            title="View Details"
                            aria-label={`View ${row.participantName}`}
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn"
                            onClick={() => openEditModal(row)}
                            title="Edit Participant"
                            aria-label={`Edit ${row.participantName}`}
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            type="button"
                            className="admin-icon-btn admin-icon-btn--danger"
                            onClick={() => setDeleteItem(row)}
                            title="Delete Participant"
                            aria-label={`Delete ${row.participantName}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* View Details Modal */}
      {viewItem && (
        <div className="admin-modal-backdrop" onClick={() => setViewItem(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2>Participant Details (#{viewItem.id})</h2>
              <button type="button" onClick={() => setViewItem(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="admin-detail-grid">
              <div><span>Name</span><strong>{viewItem.participantName}</strong></div>
              <div><span>Email</span><strong>{viewItem.email}</strong></div>
              <div><span>Contact</span><strong>{viewItem.contactNumber || '—'}</strong></div>
              <div><span>Medical Camp</span><strong>{viewItem.campName}</strong></div>
              <div><span>Camp Location</span><strong>{viewItem.campLocation}</strong></div>
              <div><span>Registration Date</span><strong>{formatDate(viewItem.registrationDate)}</strong></div>
              <div><span>Status</span><strong>{viewItem.status}</strong></div>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {(showCreateModal || editItem) && (
        <div
          className="admin-modal-backdrop"
          onClick={() => {
            setShowCreateModal(false);
            setEditItem(null);
          }}
        >
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2>{editItem ? `Edit Participant #${editItem.id}` : 'Add Participant Registration'}</h2>
              <button
                type="button"
                onClick={() => {
                  setShowCreateModal(false);
                  setEditItem(null);
                }}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            {formErrors.general && (
              <div className="admin-alert admin-alert--error">{formErrors.general}</div>
            )}

            <form
              onSubmit={editItem ? handleEditSubmit : handleCreateSubmit}
              className="admin-modal-form"
            >
              <label>
                Participant Name
                <input
                  type="text"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="admin-input"
                  required
                />
                {formErrors.name && <small className="admin-field-err">{formErrors.name}</small>}
              </label>

              {!editItem && (
                <label>
                  Email Address
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="admin-input"
                    required
                  />
                  {formErrors.email && <small className="admin-field-err">{formErrors.email}</small>}
                </label>
              )}

              <label>
                Contact Number
                <input
                  type="tel"
                  maxLength={10}
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState({ ...formState, phone: e.target.value.replace(/\D/g, '') })
                  }
                  className="admin-input"
                  required
                />
                {formErrors.phone && <small className="admin-field-err">{formErrors.phone}</small>}
              </label>

              <label>
                Medical Camp
                <select
                  value={formState.campId}
                  onChange={(e) => setFormState({ ...formState, campId: e.target.value })}
                  className="admin-input"
                  required
                >
                  <option value="">Select Camp</option>
                  {camps.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.campName}
                    </option>
                  ))}
                </select>
                {formErrors.campId && <small className="admin-field-err">{formErrors.campId}</small>}
              </label>

              {editItem && (
                <label>
                  Status
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value })}
                    className="admin-input"
                  >
                    <option value="REGISTERED">REGISTERED</option>
                    <option value="CONFIRMED">CONFIRMED</option>
                    <option value="ATTENDED">ATTENDED</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </label>
              )}

              <div className="admin-modal__actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowCreateModal(false);
                    setEditItem(null);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={formSubmitting}>
                  {formSubmitting ? 'Saving...' : editItem ? 'Save Changes' : 'Create Registration'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteItem && (
        <div className="admin-modal-backdrop" onClick={() => setDeleteItem(null)}>
          <div className="admin-modal admin-modal--sm" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal__header">
              <h2>Confirm Deletion</h2>
              <button type="button" onClick={() => setDeleteItem(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <p className="admin-confirm-text">
              Are you sure you want to delete registration <strong>#{deleteItem.id}</strong> for{' '}
              <strong>{deleteItem.participantName}</strong>? This action removes the record from MySQL.
            </p>
            <div className="admin-modal__actions">
              <button type="button" className="btn btn-secondary" onClick={() => setDeleteItem(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn admin-btn-danger"
                onClick={handleDeleteConfirm}
                disabled={formSubmitting}
              >
                {formSubmitting ? 'Deleting...' : 'Delete Record'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboardPage;
