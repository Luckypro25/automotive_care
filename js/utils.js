function formatDate(d) {
  if(!d) return '-';
  const dt = new Date(d);
  if (isNaN(dt)) return d;
  return dt.toLocaleDateString('id-ID');
}

function diffDays(dateA, dateB) {
  // dateA, dateB: 'YYYY-MM-DD' or Date
  const a = new Date(dateA);
  const b = new Date(dateB);
  const diff = Math.abs(b - a);
  return Math.floor(diff / (1000*60*60*24));
}
