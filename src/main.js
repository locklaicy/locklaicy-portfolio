import "./style.css"
import { gsapAnimations } from "./gsap.js"
import '@fontsource-variable/albert-sans';
import "./contact.js"

const interrupteur = document.querySelector(".theme-controller")

if (localStorage.getItem('theme') === 'dark') {
  interrupteur.checked = true
}

interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'dark')
  } else {
    localStorage.setItem('theme', 'light')
  }
})

gsapAnimations()
