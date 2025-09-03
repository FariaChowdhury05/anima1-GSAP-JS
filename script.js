const div1 = document.getElementById("div1");
const div2 = document.getElementById("div2");
const div3 = document.getElementById("div3");
const div4 = document.getElementById("div4");

// Two Parameters
// 1. target
// 2. object containing animation information

const tl = gsap
  .timeline({ paused: true, repeat: -1, yoyo: true, reverse: true })
  .to(div1, {
    y: -300,
    backgroundColor: "blue",
    duration: 1,
    ease: "ease-in-out",
  })
  .to(div2, {
    y: -300,
    backgroundColor: "green",
    duration: 1,
    ease: "none",
    delay: -0.5,
    ease: "ease-in-out",
  })
  .to(div3, {
    y: -300,
    backgroundColor: "yellow",
    duration: 1,
    ease: "none",
    delay: -0.5,
    ease: "ease-in-out",
  })
  .to(div4, {
    y: -300,
    backgroundColor: "red",
    duration: 1,
    ease: "none",
    delay: -0.5,
    ease: "ease-in-out",
  });

document.body.addEventListener("click", function () {
  tl.restart();
});
