import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#formulaire-contact")

if (formulaire) {
  // Initialisation
  emailjs.init({ publicKey: "nZKPIlHcavJWQYksE" })

  const SERVICE_ID = "contact_mail"
  const TEMPLATE_ID = "mail_portfolio"

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault() 
    bouton.disabled = true 

    const templateParams = {
      mon_sujet: formulaire.sujet.value,     
      mon_message: formulaire.message.value, 
      email: formulaire.courriel.value,      
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success"
        retour.textContent = "Thanks for the contact! I shall answer soon."
        formulaire.reset()
      })
      .catch(() => {
        retour.className = "alert alert-error"
        retour.textContent = "Oops! Something went wrong. Please try later."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}