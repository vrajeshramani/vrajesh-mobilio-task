// src/components/UserModal.jsx
import React, { useEffect, useMemo } from "react";

const UserModal = ({ user, onClose }) => {
  if (!user) return null;

  const initials = useMemo(() => {
    if (!user.name) return "";
    return user.name
      .split(" ")
      .filter(Boolean)
      .map((p) => p[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  }, [user.name]);

  // ESC to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose?.();
  };

  return (
    <div className='modal-backdrop' onClick={handleBackdropClick}>
      <div className='modal-shell'>
        <button
          className='modal-close-icon'
          onClick={() => onClose?.()}
          aria-label='Close'
        >
          ✕
        </button>

        <div className="modal-header enhanced">
          <div className="modal-avatar">
            <span>{initials}</span>
          </div>
          <div className="modal-header-text">
            <h2>{user.name}</h2>
            <p className="modal-subtitle">
              @{user.username} · {user.company?.name || "User"}
            </p>
            <div className="modal-chip-row">
              <span className="modal-chip primary">User details</span>
              {user.address?.city && (
                <span className="modal-chip muted">
                  📍 {user.address.city}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="modal-body grid">
          <section className="modal-section">
            <h3>Contact</h3>
            <p>
              <span className="label">Email</span>
              <span className="value">{user.email || 'N/A'}</span>
            </p>
            <p>
              <span className="label">Phone</span>
              <span className="value">{user.phone || 'N/A'}</span>
            </p>
            <p>
              <span className="label">Website</span>
              <span className="value">{user.website || 'N/A'}</span>
            </p>
          </section>

          {user.company && (
            <section className="modal-section">
              <h3>Company</h3>
              <p>
                <span className="label">Name</span>
                <span className="value">{user.company.name}</span>
              </p>
              <p>
                <span className="label">Catch phrase</span>
                <span className="value">{user.company.catchPhrase || 'N/A'}</span>
              </p>
              <p>
                <span className="label">Business</span>
                <span className="value">{user.company.bs || 'N/A'}</span>
              </p>
            </section>
          )}

          {user.address && (
            <section className="modal-section address-span">
              <h3>Address</h3>
              <p className="value">
                {[user.address.suite, user.address.street, user.address.city, user.address.zipcode]
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

export default React.memo(UserModal);
