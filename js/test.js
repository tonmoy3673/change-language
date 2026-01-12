// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", function () {
  const wrapper = document.querySelector("[data-lang-wrapper]");
  const select = document.querySelector("[data-lang-select]");
  const textarea = document.querySelector("[data-lang-textarea]");

  // Early exit if elements not found
  if (!wrapper || !select || !textarea) {
    console.error("Required elements not found");
    return;
  }
  const rtlLanguages = ["ar"];

  // Set initial direction based on selected language
  function setDirection(lang) {
    const isRTL = rtlLanguages.includes(lang);

    if (isRTL) {
      wrapper.classList.add("is-rtl");
      textarea.setAttribute("dir", "rtl");
      textarea.style.textAlign = "right";
      
    } else {
      wrapper.classList.remove("is-rtl");
      textarea.setAttribute("dir", "ltr");
      textarea.style.textAlign = "left";
      
    }
  }

  // Add event listener
  select.addEventListener("change", (e) => {
    const lang = e.target.value;
    setDirection(lang);
  });

  // Initialize with current selection
  setDirection(select.value);
});
