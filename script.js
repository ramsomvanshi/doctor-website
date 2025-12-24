document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("appointmentForm");
  const msg = document.getElementById("successMsg");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.style.color = "green";
      msg.innerText = "Appointment booked successfully!";
      form.reset();
    });
  }
});