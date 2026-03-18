function getGreetingByHour(hour) {
  if (hour >= 5 && hour < 12) {
    return "Bom dia";
  }

  if (hour >= 12 && hour < 18) {
    return "Boa tarde";
  }

  return "Boa noite";
}

function renderGreeting() {
  const greetingElement = document.getElementById("greeting");
  if (!greetingElement) {
    return;
  }

  const currentHour = new Date().getHours();
  greetingElement.textContent = getGreetingByHour(currentHour);
}

document.addEventListener("DOMContentLoaded", renderGreeting);
