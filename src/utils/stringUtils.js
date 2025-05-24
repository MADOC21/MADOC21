const PREDEFINED_COLORS = [
  '#FFC107', '#FF5722', '#E91E63', '#9C27B0', '#673AB7',
  '#3F51B5', '#2196F3', '#03A9F4', '#00BCD4', '#009688',
  '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B', '#795548'
];

export function getInitials(name) {
  if (!name || typeof name !== 'string') return '';
  const parts = name.trim().split(' ');
  if (parts.length === 1) {
    return parts[0].substring(0, 2).toUpperCase();
  }
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : ''))
    .toUpperCase();
}

export function getAvatarColor(name) {
  if (!name || typeof name !== 'string') return PREDEFINED_COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    const char = name.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32bit integer
  }
  const index = Math.abs(hash) % PREDEFINED_COLORS.length;
  return PREDEFINED_COLORS[index];
}
