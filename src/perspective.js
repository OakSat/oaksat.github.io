(() => {
  const section = document.querySelector(".perspective");
  if (!section) return;

  const BIRTHS_PER_SECOND = 4.33;
  const CYCLE_SECONDS = 60;

  const milestones = [
    { time: 2, message: "Your light since you got here reached the Moon." },
    { time: 10, message: "Usain Bolt could have finished a gold-medal 100m sprint by now." },
    { time: 30, message: "You could have listened to the first verse of a typical song." },
    { time: 55, message: "Roughly 238 people were born in that time." },
    { time: 60, message: "One full minute. Time moves quietly, but never stops." }
  ];

  const timeEl = section.querySelector("[data-elapsed]");
  const birthsEl = section.querySelector("[data-births]");
  const birthsLabel = section.querySelector("[data-births-label]");
  const fill = section.querySelector(".ruler-fill");
  const list = section.querySelector(".milestones");
  const announcer = section.querySelector("[data-announcer]");
  const marks = new Map(
    [...section.querySelectorAll(".ruler-mark")].map((el) => [Number(el.dataset.at), el])
  );
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shown = new Set();

  let lastSecond = -1;
  let lastBirths = -1;

  function formatElapsed(total) {
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = String(total % 60).padStart(2, "0");
    if (hours > 0) return `${hours}:${String(minutes).padStart(2, "0")}:${seconds}`;
    return `${minutes}:${seconds}`;
  }

  function showMilestone(milestone) {
    shown.add(milestone.time);
    marks.get(milestone.time)?.classList.add("is-reached");

    const item = document.createElement("li");
    const time = document.createElement("span");
    time.className = "milestone-time";
    time.textContent = `${milestone.time}s`;
    const text = document.createElement("span");
    text.textContent = milestone.message;
    item.append(time, text);
    list.append(item);

    announcer.textContent = milestone.message;
  }

  function frame() {
    // performance.now() counts from when the page started loading,
    // so the clock reflects the whole visit, not just script run time.
    const elapsed = performance.now() / 1000;
    const second = Math.floor(elapsed);

    if (second !== lastSecond) {
      lastSecond = second;
      timeEl.textContent = formatElapsed(second);
      for (const milestone of milestones) {
        if (second >= milestone.time && !shown.has(milestone.time)) showMilestone(milestone);
      }
    }

    const births = Math.floor(elapsed * BIRTHS_PER_SECOND);
    if (births !== lastBirths) {
      lastBirths = births;
      if (births === 0) {
        birthsEl.textContent = "";
        birthsLabel.textContent = "the next one, any moment now";
      } else {
        birthsEl.textContent = births.toLocaleString();
        birthsLabel.textContent =
          births === 1 ? "person born since you arrived" : "people born since you arrived";
      }
    }

    const position = reducedMotion.matches ? second : elapsed;
    fill.style.transform = `scaleX(${(position % CYCLE_SECONDS) / CYCLE_SECONDS})`;

    requestAnimationFrame(frame);
  }

  frame();
})();
