// FESTIVAL COUNTDOWN

const festivalDate = new Date("July 23, 2027 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = festivalDate - now;

    if (distance <= 0) {
        document.querySelector(".countdown-container").innerHTML =
            "<h3>THE FESTIVAL IS HERE!</h3>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);