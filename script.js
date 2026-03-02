// Scroll Animation سلسة لكل section
const sections = document.querySelectorAll("section");

function checkSections() {
  const triggerBottom = window.innerHeight * 0.85; // نقطة تفعيل
  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if(sectionTop < triggerBottom){
      section.classList.add("visible");
    }
  });
}

// عند تحميل الصفحة وعند السحب
window.addEventListener("scroll", checkSections);
window.addEventListener("load", checkSections);