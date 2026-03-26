// ============================================
// SCRIPT.JS - INTERACTIONS POUR TASKFLOW
// Gestion du formulaire de contact
// ============================================

// On attend que le DOM soit entierement charge avant d'executer le code
document.addEventListener('DOMContentLoaded', function() {
  
  // Recuperation du formulaire de contact
  const contactForm = document.getElementById('contact-form');
  
  // Si le formulaire existe sur la page, on ecoute son envoi
  if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
      // On bloque l'envoi classique pour gerer avec JavaScript
      event.preventDefault();
      
      // Recuperation des valeurs saisies par l'utilisateur
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      
      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';
      
      // Verification simple que les champs obligatoires sont remplis
      if (name === '' || email === '' || message === '') {
        alert('Veuillez remplir tous les champs du formulaire.');
        return;
      }
      
      // Verification rapide du format email
      const emailPattern = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert('Veuillez saisir une adresse email valide.');
        return;
      }
      
      // Simulation d'envoi reussi
      alert('Merci ' + name + ' ! Votre message a bien ete envoye. Notre equipe vous repondra dans les 24 heures.');
      
      // Reinitialisation du formulaire apres envoi
      contactForm.reset();
    });
  }
  
  // Effet de survol doux pour les cartes (optionnel)
  // Les animations CSS gerent deja les transitions, mais on peut ajouter
  // un comportement supplementaire si besoin
  
  // Petit confort : gestion des ancres pour un scroll plus fluide
  const allLinks = document.querySelectorAll('a[href^="#"]');
  allLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      // On ignore les liens qui pointent juste vers "#"
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
});
