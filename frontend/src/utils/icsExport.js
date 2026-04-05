export const exportToICS = (scheduleData, filename = 'schedule.ics') => {
  let icsContent = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Course Reservation System//EN\n";
  
  scheduleData.forEach(event => {
    // simplified mock formatting for academic calendar
    icsContent += "BEGIN:VEVENT\n";
    icsContent += `SUMMARY:${event.title}\n`;
    icsContent += `DTSTART;VALUE=DATE:20260405\n`; // Placeholder logic
    icsContent += `DTEND;VALUE=DATE:20260405\n`;
    icsContent += "END:VEVENT\n";
  });
  
  icsContent += "END:VCALENDAR";

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
};
