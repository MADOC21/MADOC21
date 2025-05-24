import React from 'react';

function NotificationItem({ notification, onMarkAsRead, onDeleteNotification }) {
  const { id, title, message, timestamp, read, type } = notification;

  const getIconClass = () => {
    switch (type) {
      case 'success': return 'fas fa-check-circle text-green-500';
      case 'error': return 'fas fa-times-circle text-red-500';
      case 'warning': return 'fas fa-exclamation-triangle text-yellow-500';
      case 'info':
      default:
        return 'fas fa-info-circle text-blue-500';
    }
  };

  return (
    <div className={`notification-item ${read ? 'read' : ''}`}>
      <div className="notification-icon">
        <i className={getIconClass()}></i>
      </div>
      <div className="notification-content">
        <div className="notification-title">{title}</div>
        <div className="notification-message">{message}</div>
        <div className="notification-timestamp">{new Date(timestamp).toLocaleString('es-ES')}</div>
      </div>
      <div className="notification-actions">
        {!read && (
          <button onClick={() => onMarkAsRead(id)} className="action-button mark-as-read">
            <i className="fas fa-envelope-open"></i> Leer
          </button>
        )}
        <button onClick={() => onDeleteNotification(id)} className="action-button delete">
          <i className="fas fa-trash"></i> Eliminar
        </button>
      </div>
      {/* Basic styling for the component */}
      <style jsx>{`
        .notification-item {
          display: flex;
          align-items: flex-start; /* Align items to the top */
          padding: 1rem;
          border-bottom: 1px solid #eee;
          background-color: #fff;
          transition: background-color 0.3s;
        }
        .notification-item.read {
          background-color: #f9f9f9; /* Slightly different background for read items */
          opacity: 0.8;
        }
        .notification-item:last-child {
          border-bottom: none;
        }
        .notification-icon {
          margin-right: 1rem;
          font-size: 1.5rem; /* Larger icon */
          padding-top: 0.25rem; /* Align icon better with text */
        }
        .notification-content {
          flex-grow: 1;
        }
        .notification-title {
          font-weight: bold;
          margin-bottom: 0.25rem;
        }
        .notification-message {
          font-size: 0.9rem;
          color: #555;
          margin-bottom: 0.25rem;
        }
        .notification-timestamp {
          font-size: 0.75rem;
          color: #777;
        }
        .notification-actions {
          display: flex;
          flex-direction: column; /* Stack buttons vertically */
          align-items: flex-end; /* Align buttons to the right */
          margin-left: 1rem;
        }
        .notification-actions .action-button {
          background: none;
          border: 1px solid transparent; /* Keep alignment but no visible border */
          padding: 0.3rem 0.6rem;
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.8rem;
          margin-top: 0.25rem; /* Spacing between buttons */
          display: inline-flex;
          align-items: center;
          min-width: 80px; /* Ensure buttons have some width */
          justify-content: center;
        }
        .notification-actions .action-button i {
          margin-right: 0.3rem;
        }
        .notification-actions .action-button.mark-as-read {
          color: #3498db; /* Blue */
          border-color: #3498db;
        }
        .notification-actions .action-button.mark-as-read:hover {
          background-color: #eaf5fb;
        }
        .notification-actions .action-button.delete {
          color: #e74c3c; /* Red */
          border-color: #e74c3c;
        }
        .notification-actions .action-button.delete:hover {
          background-color: #fdedec;
        }
        .text-green-500 { color: #2ecc71; }
        .text-red-500 { color: #e74c3c; }
        .text-yellow-500 { color: #f1c40f; }
        .text-blue-500 { color: #3498db; }
      `}</style>
    </div>
  );
}

export default NotificationItem;
