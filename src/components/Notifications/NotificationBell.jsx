import React from 'react';

function NotificationBell({ unreadCount, onClick }) {
  return (
    <div
      className="notification-bell-container"
      id="notificationBellReact" // Changed ID to avoid conflict if old static HTML is temporarily present
      onClick={onClick}
      title="Notificaciones"
    >
      <i className="fas fa-bell"></i>
      {unreadCount > 0 && (
        <span className="notification-count">{unreadCount}</span>
      )}
      {/* Basic styling for the component */}
      <style jsx>{`
        .notification-bell-container {
          position: relative; /* For positioning the count badge */
          cursor: pointer;
          padding: 0.5rem;
          color: #333; /* Example color, adjust to your theme */
          display: inline-flex; /* Align icon and count */
          align-items: center;
          margin-right: 1rem; /* Example margin */
        }
        .notification-bell-container i {
          font-size: 1.5rem; /* Bell icon size */
        }
        .notification-count {
          position: absolute;
          top: 0px;
          right: 0px;
          background-color: red;
          color: white;
          border-radius: 50%;
          padding: 0.15em 0.5em; /* Adjusted padding for better look */
          font-size: 0.75rem;
          font-weight: bold;
          line-height: 1; /* Ensure consistent height */
          min-width: 18px; /* Ensure minimum width for single digit */
          text-align: center;
          border: 1px solid white; /* Optional: adds a small border */
        }
      `}</style>
    </div>
  );
}

export default NotificationBell;
