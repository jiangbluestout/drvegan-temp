const loginForm = document.getElementById("account-login");
const recoverPasswordForm = document.getElementById("account-recover");
const recoverPasswordFormOn = loginForm.querySelector("button[type=button]");
const loginFormOn = recoverPasswordForm.querySelector("button[type=button]");
recoverPasswordFormOn.addEventListener("click", () => {
  loginForm.setAttribute("data-active", "");
  recoverPasswordForm.setAttribute("data-active", "");
});
loginFormOn.addEventListener("click", () => {
  loginForm.removeAttribute("data-active");
  recoverPasswordForm.removeAttribute("data-active");
});
