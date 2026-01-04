gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

let sections = gsap.utils.toArray(".slide");

const scrollDistance = 3000; // Total scroll distance for horizontal animation

const horizontalScroll = gsap.to(sections, {
  xPercent: -100 * (sections.length - 1),
  ease: "none",
  scrollTrigger: {
    trigger: ".horizontal-sliders",
    pin: ".main",
    pinSpacing: true,
    scrub: 1,
    // start: "top -100px", // Start pinning 100px before reaching the top
    start: "top +100px",
    // start: "top top+=100px",
    end: `+=${scrollDistance}`,
  },
});

gsap.to(".next-block", {
  backgroundColor: "tomato",
  scrollTrigger: {
    trigger: ".next-block",
    pinnedContainer: ".main",
    start: "top 50%",
    toggleActions: "play none reset none",
  },
});

// Make "Go To Green" button work
document.querySelector(".go-to-green").addEventListener("click", function (e) {
  e.preventDefault();

  // Green is the 3rd slide (index 2)
  const greenIndex = 2;
  const totalSlides = sections.length;

  // Calculate the scroll position dynamically
  const scrollPerSlide = scrollDistance / (totalSlides - 1);
  const targetScroll =
    horizontalScroll.scrollTrigger.start + scrollPerSlide * greenIndex;

  // Animate to that position
  gsap.to(window, {
    scrollTo: targetScroll,
    duration: 1.5,
    ease: "power2.inOut",
  });
});

// Make "Go To Yellow Column 2" button work
document
  .querySelector(".go-to-yellow-col2")
  .addEventListener("click", function (e) {
    e.preventDefault();

    // Yellow is the 4th slide (index 3)
    const yellowIndex = 3;
    const totalSlides = sections.length;

    // Yellow has 3 columns, we want column 2 (index 1)
    const columnIndex = 1;
    const totalColumns = 3;

    // Calculate the scroll position for yellow slide dynamically
    const scrollPerSlide = scrollDistance / (totalSlides - 1);
    const yellowSlideScroll =
      horizontalScroll.scrollTrigger.start + scrollPerSlide * yellowIndex;

    // Add extra scroll for the column within yellow
    // Each column takes up the same space as a slide
    const columnScroll = scrollPerSlide * (columnIndex / totalColumns);
    const targetScroll = yellowSlideScroll + columnScroll;

    // Animate to that position
    gsap.to(window, {
      scrollTo: targetScroll,
      duration: 1.5,
      ease: "power2.inOut",
    });
  });
