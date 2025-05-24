import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom'; // For .toBeInTheDocument()
import NotificationBell from './NotificationBell';

describe('NotificationBell', () => {
  test('renders bell icon', () => {
    render(<NotificationBell unreadCount={0} onClick={() => {}} />);
    // The component renders a div, and the icon is inside it.
    // We can check for the presence of the i tag with the fa-bell class.
    const bellIcon = screen.getByRole('button', { name: /notificaciones/i }).querySelector('i.fa-bell');
    expect(bellIcon).toBeInTheDocument();
  });

  test('displays unread count when greater than 0', () => {
    render(<NotificationBell unreadCount={5} onClick={() => {}} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  test('does not display count span when count is 0', () => {
    render(<NotificationBell unreadCount={0} onClick={() => {}} />);
    // Check that the text '0' is not there
    expect(screen.queryByText('0')).not.toBeInTheDocument();
    
    // Check if the count element itself (span.notification-count) is not rendered
    // The main div container is what has the role 'button' due to onClick and title
    const buttonContainer = screen.getByRole('button', { name: /notificaciones/i });
    const countElement = buttonContainer.querySelector('.notification-count');
    expect(countElement).not.toBeInTheDocument();
  });

  test('calls onClick prop when clicked', () => {
    const handleClick = jest.fn();
    render(<NotificationBell unreadCount={3} onClick={handleClick} />);
    const bellButton = screen.getByRole('button', { name: /notificaciones/i });
    fireEvent.click(bellButton);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
