function getCurrentFormatted(){
    const now = Date.now();

    const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short'
    }).format(new Date(now));

    return `[${formatted}]`;
}

function logger(...args) {
    const formatted = args.map(arg => {
        if (arg !== null && typeof arg === "object") {
            return JSON.stringify(arg, null, 2);
        }

        return String(arg);
    }).join(" ");

    console.log(`${getCurrentFormatted()} ${formatted}`);
}

export default logger;