export function formatDate(value){
    if (!value){
        return '—';
    }
    const date = new Date(value);
    const formatter = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
    return formatter.format(date);
}