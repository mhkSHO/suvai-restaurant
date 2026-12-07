/* ==========================================================================
   SUVAI — Interactions JavaScript (Vanilla JS uniquement)
   1. Menu burger mobile
   2. Filtre interactif de la carte
   3. Validation et confirmation du formulaire de réservation
   4. Fenêtre modale des mentions légales
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ------------------------------------------------------------------------
     1. MENU BURGER POUR ÉCRANS MOBILES
     ------------------------------------------------------------------------ */
  const burgerBtn = document.getElementById("burger-btn");
  const mainNav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    if (!burgerBtn || !mainNav) return;
    burgerBtn.classList.remove("is-open");
    mainNav.classList.remove("is-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.setAttribute("aria-label", "Ouvrir le menu de navigation");
  }

  if (burgerBtn && mainNav) {
    burgerBtn.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      burgerBtn.classList.toggle("is-open", isOpen);
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
      burgerBtn.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"
      );
    });

    // Ferme automatiquement le menu lorsqu'on clique sur un lien
    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMobileMenu);
    });

    // Ferme le menu si l'écran est agrandi au-delà du format mobile
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) {
        closeMobileMenu();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. FILTRE INTERACTIF DE LA CARTE
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll(".menu-item");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedCategory = button.getAttribute("data-filter");

      // Met à jour l'état visuel et d'accessibilité des boutons
      filterButtons.forEach(function (btn) {
        const isCurrent = btn === button;
        btn.classList.toggle("active", isCurrent);
        btn.setAttribute("aria-pressed", String(isCurrent));
      });

      // Affiche ou masque chaque plat selon la catégorie choisie
      menuItems.forEach(function (item) {
        const itemCategory = item.getAttribute("data-category");
        const shouldShow =
          selectedCategory === "tous" || itemCategory === selectedCategory;
        item.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  /* ------------------------------------------------------------------------
     3. FORMULAIRE DE CONTACT & DEMANDE DE RÉSERVATION
     ------------------------------------------------------------------------ */
  const reservationForm = document.getElementById("reservation-form");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");

  if (reservationForm && formError && formSuccess) {
    const requiredFields = [
      { id: "nom", label: "Nom" },
      { id: "telephone", label: "Téléphone" },
      { id: "date", label: "Date souhaitée" },
      { id: "couverts", label: "Nombre de couverts" }
    ];

    // Retire l'état d'erreur dès que l'utilisateur modifie un champ
    requiredFields.forEach(function (field) {
      const input = document.getElementById(field.id);
      if (input) {
        input.addEventListener("input", function () {
          input.classList.remove("is-invalid");
        });
      }
    });

    reservationForm.addEventListener("submit", function (event) {
      // Empêche le rechargement de la page
      event.preventDefault();

      const missingLabels = [];
      let firstInvalidInput = null;

      // Vérifie que tous les champs obligatoires sont correctement remplis
      requiredFields.forEach(function (field) {
        const input = document.getElementById(field.id);
        if (!input) return;

        const value = input.value.trim();
        let isValid = value.length > 0;

        if (field.id === "couverts" && isValid) {
          const count = Number(value);
          isValid = Number.isFinite(count) && count >= 1 && count <= 20;
        }

        if (!isValid) {
          input.classList.add("is-invalid");
          missingLabels.push(field.label);
          if (!firstInvalidInput) {
            firstInvalidInput = input;
          }
        } else {
          input.classList.remove("is-invalid");
        }
      });

      if (missingLabels.length > 0) {
        formSuccess.hidden = true;
        formError.textContent =
          "Veuillez renseigner correctement les champs obligatoires : " +
          missingLabels.join(", ") +
          ".";
        formError.hidden = false;
        if (firstInvalidInput) {
          firstInvalidInput.focus();
        }
        return;
      }

      // Formulaire valide : affiche le bandeau vert de confirmation
      formError.hidden = true;
      formSuccess.textContent =
        "Votre demande a bien été prise en compte, nous vous rappellerons pour confirmer.";
      formSuccess.hidden = false;
      reservationForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     4. MODALE MENTIONS LÉGALES
     ------------------------------------------------------------------------ */
  const openLegalBtn = document.getElementById("open-legal-modal");
  const legalModal = document.getElementById("legal-modal");
  const closeLegalBtnTop = document.getElementById("close-legal-modal");
  const closeLegalBtnBottom = document.getElementById("close-legal-modal-btn");

  function openLegalModal() {
    if (!legalModal) return;
    legalModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeLegalBtnTop) {
      closeLegalBtnTop.focus();
    }
  }

  function closeLegalModal() {
    if (!legalModal || legalModal.hidden) return;
    legalModal.hidden = true;
    document.body.style.overflow = "";
    if (openLegalBtn) {
      openLegalBtn.focus();
    }
  }

  if (openLegalBtn && legalModal) {
    openLegalBtn.addEventListener("click", openLegalModal);

    if (closeLegalBtnTop) {
      closeLegalBtnTop.addEventListener("click", closeLegalModal);
    }

    if (closeLegalBtnBottom) {
      closeLegalBtnBottom.addEventListener("click", closeLegalModal);
    }

    // Ferme la modale si l'utilisateur clique sur l'arrière-plan sombre
    legalModal.addEventListener("click", function (event) {
      if (event.target === legalModal) {
        closeLegalModal();
      }
    });
  }

  // Touche Échap : ferme la modale ou le menu mobile ouvert
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLegalModal();
      closeMobileMenu();
    }
  });
});
