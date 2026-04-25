document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const subMenuButtons = document.querySelectorAll(
    ".has-submenu button.toggle-submenu",
  );
  const subMenuLinks = document.querySelectorAll(".sub-menu .submenu-link");

  let isHomePage =
    window.location.pathname === "/" ||
    window.location.pathname === "/index.html";

  // Function to update navbar style based on current path
  const updateNavbarStyle = () => {
    const currentPathname = window.location.pathname;
    isHomePage =
      currentPathname === "/" || currentPathname === "/src/app/page.tsx";

    if (navbar) {
      if (isHomePage) {
        navbar.classList.add("home-page-navbar");
      } else {
        navbar.classList.remove("home-page-navbar");
      }
    }

    handleScroll();
  };

  // Function to handle Navbar state on scroll
  const handleScroll = () => {
    const scrollPosition = window.scrollY || window.pageYOffset;
    const scrollBreakpoint = 50;
    const currentPathname = window.location.pathname;
    const isHomePage =
      currentPathname === "/" || currentPathname === "/src/app/page.tsx";
    if (navbar) {
      if (scrollPosition > scrollBreakpoint) {
        navbar.classList.add("scrolled");
        navbar.classList.remove("home-page-navbar");
      } else {
        navbar.classList.remove("scrolled");
        if (isHomePage) {
          navbar.classList.add("home-page-navbar");
        }
      }
    }
  };

  // Add event listeners for scroll and resize
  window.addEventListener("scroll", handleScroll);
  window.addEventListener("resize", handleScroll);

  // Initialize navbar style
  updateNavbarStyle();

  // Submenu toggle functionality
  subMenuButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const parentLi = e.currentTarget.closest(".has-submenu");
      const isOpen = parentLi.classList.contains("open");

      // Close all other submenus
      document.querySelectorAll(".has-submenu.open").forEach((otherLi) => {
        if (otherLi !== parentLi) {
          otherLi.classList.remove("open");
        }
      });

      const sectorSubItems = document.getElementById("sectorSubItems");
      const productSubItems = document.getElementById("productSubItems");
      const submenu = parentLi.querySelector(".sub-menu");
      let isHomePage =
        window.location.pathname === "/" ||
        window.location.pathname === "/index.html";

      if (isHomePage) {
        submenu.style.top = "85%";
        sectorSubItems.classList.remove("sectorSubItemsOther");
        sectorSubItems.classList.add("sectorSubItemsHome");
        productSubItems.classList.remove("productSubItemsOther");
        productSubItems.classList.add("productSubItemsHome");
      } else {
        submenu.style.top = "100%";
        sectorSubItems.classList.remove("sectorSubItemsHome");
        sectorSubItems.classList.add("sectorSubItemsOther");
        productSubItems.classList.remove("productSubItemsHome");
        productSubItems.classList.add("productSubItemsOther");
      }
      // Toggle the current submenu
      parentLi.classList.toggle("open");
    });
  });

  // Close submenu when clicking submenu links
  subMenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const parentSubmenu = link.closest(".has-submenu");
      if (parentSubmenu) {
        parentSubmenu.classList.remove("open");
      }
    });
  });

  // Close submenus when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-submenu")) {
      document.querySelectorAll(".has-submenu.open").forEach((submenu) => {
        submenu.classList.remove("open");
      });
    }
  });

  // Handle path changes
  const handlePathChange = () => {
    updateNavbarStyle();
  };

  // Listen for history changes
  window.addEventListener("popstate", handlePathChange);

  const originalPushState = history.pushState;
  history.pushState = function (...args) {
    originalPushState.apply(this, args);
    handlePathChange();
  };

  const originalReplaceState = history.replaceState;
  history.replaceState = function (...args) {
    originalReplaceState.apply(this, args);
    handlePathChange();
  };

  // Burger menu functionality
  const burgerMenu = document.getElementById("burgerMenu");
  const sideMenu = document.getElementById("sideMenu");
  const sideMenuLinks = sideMenu ? sideMenu.querySelectorAll("a") : [];

  // Mobile submenu toggling
  const mobileSubmenuToggles = sideMenu
    ? sideMenu.querySelectorAll("#sectorsLink, #productLink")
    : [];

  mobileSubmenuToggles.forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();

      const parentLi = toggle.closest("li");
      const submenu = parentLi.querySelector("ul");

      if (submenu.style.display === "none") {
        submenu.style.display = "flex";
      } else {
        submenu.style.display = "none";
      }
    });
  });

  // Close side menu on link click
  sideMenuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!link.id.includes("Link")) {
        sideMenu.classList.remove("active");
        burgerMenu.classList.remove("active");
      }
    });
  });

  if (burgerMenu && sideMenu) {
    burgerMenu.addEventListener("click", () => {
      sideMenu.classList.toggle("active");
      burgerMenu.classList.toggle("active");
    });
  }

  // Carousel functionality
  const carouselSlides = document.querySelector(".carousel-slides");
  const prevButton = document.querySelector(".carousel-control.prev");
  const nextButton = document.querySelector(".carousel-control.next");
  const dotsContainer = document.querySelector(".dots-container");
  let currentIndex = 0;
  let slideCount = 0;

  // Function to handle slide logic
  const showSlide = (index) => {
    // Get all carousel slides and dots
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".dot");

    // Check if slides exist and if the index is within the valid range
    if (!slides.length || index < 0 || index >= slides.length) {
      return;
    }

    // Update the current index
    currentIndex = index;

    // Calculate the translation value to show the current slide
    const translateValue = -currentIndex * 100;

    // Apply the transform to the carousel-slides container
    carouselSlides.style.transform = `translateX(${translateValue}%)`;

    // Update active dot
    dots.forEach((dot, dotIndex) => {
      if (dotIndex === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  };

  // Function to move to the next slide
  const nextSlide = () => {
    const slides = document.querySelectorAll(".carousel-slide");
    slideCount = slides.length;
    let newIndex = (currentIndex + 1) % slideCount;
    showSlide(newIndex);
  };

  // Function to move to the previous slide
  const prevSlide = () => {
    const slides = document.querySelectorAll(".carousel-slide");
    slideCount = slides.length;
    let newIndex = (currentIndex - 1 + slideCount) % slideCount;
    showSlide(newIndex);
  };

  // Add event listeners for the chevron buttons
  if (prevButton && nextButton) {
    prevButton.addEventListener("click", prevSlide);
    nextButton.addEventListener("click", nextSlide);
  }

  // Add event listeners for the navigation dots
  if (dotsContainer) {
    dotsContainer.querySelectorAll(".dot").forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
      });
    });
  }

  // Initialize the first slide to be visible on page load
  showSlide(currentIndex);
});
