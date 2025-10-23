var cookieBanner = document.querySelector("div.cookie-consent")
var acceptCookieButton = document.querySelector("div.cookie-consent>button")
var closeCookieBanner = document.querySelector("div.cookie-consent>img.close-icon")

function closeBanner() {
  cookieBanner.remove()
}

function acceptCookies() {
  localStorage.setItem("accepted-cookies", true)
  closeBanner()
}

closeCookieBanner.addEventListener("click", closeBanner)
acceptCookieButton.addEventListener("click", acceptCookies)

window.onload = () => {
  if (localStorage.getItem("accepted-cookies")) {
    cookieBanner.remove()
  }
}
