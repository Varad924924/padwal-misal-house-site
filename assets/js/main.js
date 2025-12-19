document.addEventListener("DOMContentLoaded", function () {
  // existing year code
  var yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // WhatsApp form logic
  var waForm = document.getElementById("wa-form");
  if (waForm) {
    waForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("wa-name").value.trim();
      var msg = document.getElementById("wa-message").value.trim();

      if (!msg) {
        alert("कृपया आधी मेसेज लिहा.");
        return;
      }

      var fullMessage = "";
      if (name) fullMessage += "नाव: " + name + "%0A";
      fullMessage += "मेसेज: " + msg;

      // replace with your real WhatsApp number, no + or spaces
      var phone = "917875822645";
      var url = "https://wa.me/" + phone + "?text=" + fullMessage;

      window.open(url, "_blank");
    });
  }
});
