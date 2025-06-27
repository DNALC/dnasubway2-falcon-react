export function formatDate(value){
    if (!value){
        return '—';
    }

    // Input is in 'YYYY-MM-DD' format, parse manually to avoid timezone issues
    const [year, month, day] = value.split('-');
    const date = new Date(Number(year), Number(month) - 1, Number(day)); // month is 0-based
    const formatter = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
    return formatter.format(date);
}
