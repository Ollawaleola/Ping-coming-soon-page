const form = document.getElementById("subscribeForm");
const message = document.getElementById("responseMessage");
const email = document.getElementById("email");

const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
function showError() {
  email.classList.remove("border-blue-200");
  email.classList.add("border-red-500");

  email.value = "";
  email.placeholder = "example@email/com";
  email.classList.add("placeholder-blue-950");

  message.textContent = "Please provide a valid email address";
  message.classList.remove("hidden");
  message.classList.add("italic");
}

function clearError() {
  email.classList.remove("border-red-500", "placeholder-blue-950");
  email.classList.add("border-blue-200");

  email.placeholder = "your email address...";

  message.classList.add("hidden");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault(); //stop page reload

  const formData = new FormData(form);

  const response = await fetch(form.action, {
    method: form.method,
    body: formData,
    headers: { Accept: "application/json" },
  });

  if (response.ok) {
    clearError();
    message.textContent = "✅ Thank you! You've been subscribed.";
    form.reset();
  } else {
    showError();
  }

  email.addEventListener("input", () => {
    clearError();
  });
});
