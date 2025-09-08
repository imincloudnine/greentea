document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".nav-btn");
  const content = document.getElementById("content");
  const themeToggle = document.getElementById("theme-toggle");
  const html = document.documentElement;

  // Function to load content from a given file path
  const loadContent = async (target) => {
    try {
      const res = await fetch(`./src/content/${target}.html`);
      if (!res.ok) {
        throw new Error(`Failed to load content for ${target}.html`);
      }
      const htmlContent = await res.text();
      content.innerHTML = htmlContent;
    } catch (err) {
      content.innerHTML = `<p class="text-red-500 dark:text-red-400">Error loading content. Please check the file path: ${err.message}</p>`;
    }
  };

  // Load 'me' content by default
  loadContent('me');
  // Set 'me' button as active by default
  const meButton = document.querySelector('.nav-btn[data-target="me"]');
  if (meButton) {
    meButton.classList.add('font-bold');
  }

  // Event listener for navigation buttons
  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const target = button.getAttribute("data-target");
      loadContent(target);

      // Optional: Add an active state class
      buttons.forEach(btn => btn.classList.remove('font-bold'));
      button.classList.add('font-bold');
    });
  });

  // Theme toggle functionality
  themeToggle.addEventListener("click", () => {
    console.log("Theme toggle clicked!");
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      themeToggle.innerText = '🌙'; // Moon icon for light mode
      console.log("Switched to light mode. html has dark class:", html.classList.contains("dark"));
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      themeToggle.innerText = '☀️'; // Sun icon for dark mode
      console.log("Switched to dark mode. html has dark class:", html.classList.contains("dark"));
    }
    console.log("localStorage.theme:", localStorage.getItem("theme"));
  });

  // Set the initial icon based on the current theme
  if (html.classList.contains("dark")) {
    themeToggle.innerText = '☀️';
  } else {
    themeToggle.innerText = '🌙';
  }
});
