import { EventDetail } from '../types';

export function calculateTimeRemaining(targetDateIso: string) {
  const target = new Date(targetDateIso).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isPast: true
    };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
    days,
    hours,
    minutes,
    seconds,
    isPast: false
  };
}

export function formatWeddingDate(isoString: string) {
  try {
    const date = new Date(isoString);
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return new Intl.DateTimeFormat('en-US', options).format(date);
  } catch {
    return isoString;
  }
}

export function formatShortDate(isoString: string) {
  try {
    const date = new Date(isoString);
    const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
    const day = date.getDate();
    const year = date.getFullYear();
    const dayOfWeek = date.toLocaleString('en-US', { weekday: 'short' }).toUpperCase();
    return { month, day, year, dayOfWeek };
  } catch {
    return { month: 'JAN', day: 16, year: 2027, dayOfWeek: 'SUN' };
  }
}

export function getArchDateBreakdown(isoString: string, customTime?: string) {
  try {
    const date = new Date(isoString);
    const fullMonth = date.toLocaleString('en-US', { month: 'long' }).toUpperCase();
    const dayOfWeek = date.toLocaleString('en-US', { weekday: 'long' }).toUpperCase();
    const day = date.getDate();
    const year = date.getFullYear();
    
    // Format time if available
    let timeStr = 'AT 09:00 AM';
    if (customTime) {
      timeStr = `AT ${customTime.split('—')[0].trim()}`;
    } else {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const formattedHours = hours % 12 || 12;
      const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
      timeStr = `AT ${formattedHours < 10 ? '0' + formattedHours : formattedHours}:${formattedMinutes} ${ampm}`;
    }

    return {
      month: fullMonth || 'JANUARY',
      dayOfWeek: dayOfWeek || 'SUNDAY',
      day: day || 16,
      year: year || 2027,
      time: timeStr
    };
  } catch {
    return {
      month: 'JANUARY',
      dayOfWeek: 'SUNDAY',
      day: 16,
      year: 2027,
      time: 'AT 09:00 AM'
    };
  }
}

export function createGoogleCalendarUrl(event: EventDetail, coupleNames: string, dateIso: string) {
  try {
    const start = new Date(dateIso);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000); // 4 hours duration

    const formatDateForGCal = (d: Date) => d.toISOString().replace(/-|:|\.\d+/g, '');

    const title = encodeURIComponent(`${event.title} - ${coupleNames}`);
    const details = encodeURIComponent(`${event.description || ''}\n\nVenue: ${event.venue}\nDress Code: ${event.dressCode || 'Formal'}`);
    const location = encodeURIComponent(`${event.venue}, ${event.address}`);
    const dates = `${formatDateForGCal(start)}/${formatDateForGCal(end)}`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  } catch {
    return '#';
  }
}

export function downloadIcsFile(event: EventDetail, coupleNames: string, dateIso: string) {
  try {
    const start = new Date(dateIso);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);

    const pad = (n: number) => (n < 10 ? '0' + n : n);
    const formatIcsDate = (d: Date) =>
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@wedding.invitation`,
      `DTSTAMP:${formatIcsDate(new Date())}`,
      `DTSTART:${formatIcsDate(start)}`,
      `DTEND:${formatIcsDate(end)}`,
      `SUMMARY:${event.title} - ${coupleNames}`,
      `DESCRIPTION:${event.description || ''}`,
      `LOCATION:${event.venue}, ${event.address}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${coupleNames.replace(/\s+/g, '_')}_Wedding.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error('Failed to export ICS file', err);
  }
}
