function updateDateTime() {
    const now = new Date();
    
    const currentDate = now.toLocaleDateString();
    const currentTime = now.toLocaleTimeString();

    document.getElementById('live-date').innerHTML = currentDate;
    document.getElementById('live-time').innerHTML = currentTime;
}

// Run immediately to prevent the "Date" and "Time" placeholder text from showing
updateDateTime();

// Refresh the numbers every 1000 milliseconds (1 second)
setInterval(updateDateTime, 1000);