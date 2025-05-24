import React from 'react';
import NotificationItem from './NotificationItem';

function NotificationCenter({
  isVisible,
  notifications,
  onClose,
  onMarkAllAsRead,
  onOpenPreferences,
  onMarkAsRead,
  onDeleteNotification,
}) {
  if (!isVisible) {
    return null;
  }

  return (
    <div id="notificationCenterModal" className="notification-center-modal">
      <div className="notification-center-header">
        <h3>Centro de Notificaciones</h3>
        <button onClick={onClose} className="close-button" title="Cerrar">
          <i className="fas fa-times"></i>
        </button>
      </div>
      <div className="notification-center-actions">
        <button onClick={onMarkAllAsRead} className="action-button">
          <i className="fas fa-check-double"></i> Marcar todo como leído
        </button>
        <button onClick={onOpenPreferences} className="action-button">
          <i className="fas fa-cog"></i> Preferencias
        </button>
      </div>
      <div className="notification-list">
        {notifications && notifications.length > 0 ? (
          notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onMarkAsRead={onMarkAsRead}
              onDeleteNotification={onDeleteNotification}
            />
          ))
        ) : (
          <p className="no-notifications-message">No tienes notificaciones.</p>
        )}
      </div>
      {/* Basic styling for the component */}
      <style jsx>{`
        .notification-center-modal {
          position: fixed;
          top: 50px; /* Adjust as needed, assuming header height */
          right: 20px;
          width: 350px;
          max-height: 500px;
          background-color: #fff;
          border: 1px solid #ddd;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          border-radius: 8px;
          z-index: 1000;
          display: flex;
          flex-direction: column;
          overflow: hidden; /* Prevents content from spilling before list is scrollable */
        }
        .notification-center-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid #eee;
        }
        .notification-center-header h3 {
          margin: 0;
          font-size: 1.1rem;
        }
        .close-button {
          background: none;
          border: none;
          font-size: 1.2rem;
          cursor: pointer;
          color: #777;
        }
        .close-button:hover {
          color: #333;
        }
        .notification-center-actions {
          display: flex;
          justify-content: space-around;
          padding: 0.5rem;
          border-bottom: 1px solid #eee;
        }
        .notification-center-actions .action-button {
          background: none;
          border: 1px solid #ddd;
          padding: 0.4rem 0.8rem;
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.8rem;
          color: #333;
          display: flex;
          align-items: center;
        }
        .notification-center-actions .action-button i {
          margin-right: 0.4rem;
        }
        .notification-center-actions .action-button:hover {
          background-color: #f5f5f5;
        }
        .notification-list {
          overflow-y: auto;
          flex-grow: 1; /* Allows this section to take available space and scroll */
        }
        .no-notifications-message {
          text-align: center;
          padding: 2rem;
          color: #777;
        }
        /* For hidden state, if not handled by parent returning null */
        .hidden {
           display: none;
        }
      `}</style>
    </div>
  );
}

export default NotificationCenter;
