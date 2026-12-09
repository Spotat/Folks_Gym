document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("visit-enquiry");
  var status = document.getElementById("form-status");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    var data = new FormData(form);
    var lines = [
      "Hello Folks Gym,",
      "My name is " + data.get("name") + ".",
      "I'm interested in: " + data.get("topic") + "."
    ];
    var phone = String(data.get("phone") || "").trim();
    var preferredTime = String(data.get("preferred-time") || "").trim();
    var message = String(data.get("message") || "").trim();

    if (phone) lines.push("My phone number: " + phone + ".");
    if (preferredTime) lines.push("Preferred visit: " + preferredTime + ".");
    if (message) lines.push("More details: " + message);

    var smsUrl = "sms:+254792666192?body=" + encodeURIComponent(lines.join("\n"));
    if (status) status.textContent = "Your messaging app is opening with a draft. Review the message and send it there.";
    window.location.href = smsUrl;
  });
});
