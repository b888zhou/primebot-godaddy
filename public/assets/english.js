(function () {
  function showFormStatus(form, message, isError) {
    var status = form.querySelector(".local-form-status");
    if (!status) {
      status = document.createElement("div");
      status.className = "local-form-status";
      status.setAttribute("role", "status");
      form.appendChild(status);
    }
    status.textContent = message;
    status.classList.add("active");
    status.classList.toggle("error", Boolean(isError));
  }

  document.addEventListener("click", function (event) {
    var submit = event.target.closest("#footer_submit");
    if (submit) {
      event.preventDefault();
      event.stopPropagation();
      var form = document.getElementById("footer_form");
      var name = document.getElementById("footer_name");
      var phone = document.getElementById("footer_phone");
      var agreed = document.getElementById("footer_agree");
      if (!name.value.trim() || !phone.value.trim() || !agreed.checked) {
        showFormStatus(form, "Please enter your name and phone number, then accept the Privacy Policy.", true);
        return;
      }
      showFormStatus(form, "Thank you. Your demo request has been recorded locally; no personal data was transmitted.");
      return;
    }

    var popupSubmit = event.target.closest(".popup_text .btn_box");
    if (popupSubmit) {
      event.preventDefault();
      event.stopPropagation();
      showFormStatus(popupSubmit.closest(".layui-form"), "Thank you. This is a local demonstration; no personal data was transmitted.");
    }
  }, true);

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.lang = "en";
    document.querySelectorAll("a[href^='/']").forEach(function (link) {
      link.addEventListener("click", function () {
        document.documentElement.classList.remove("nav-open");
      });
    });
  });
})();
