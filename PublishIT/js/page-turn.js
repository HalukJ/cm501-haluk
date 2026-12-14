// The turning page ("leaf"): a 3D card with the current page on the front
// and the next page on the back. It rotates around the spine of the book.
// The movement is a small physics simulation: a spring pulls the page to its
// target, damping slows it down, so a page you let go keeps its speed.

// Start and end angle (degrees) for each kind of turn
const ANGLES = {
  "next-spread": [0, -180], // right page turns over to the left
  "prev-spread": [0, 180], // left page turns back to the right
  "next-single": [0, -180], // the page lifts off to the left
  "prev-single": [-180, 0], // the previous page comes back from the left
};

const STIFFNESS = 80; // how strongly the spring pulls
const DAMPING = 18; // how much it slows down (about "critical": no bouncing)

// Build the leaf on top of the pages that will be underneath it.
export function prepareTurn(book, { mode, under, front, back }) {
  book.replaceChildren(...under);
  const leaf = document.createElement("div");
  leaf.className = `leaf leaf-${mode}`;
  leaf.setAttribute("aria-hidden", "true");
  back.classList.add("back");
  leaf.append(front, back);
  book.append(leaf);

  const [from, to] = ANGLES[mode];
  const turn = {
    progress: 0,
    velocity: 0,
    frame: 0,
    timer: 0,
    set(progress) {
      turn.progress = progress;
      const angle = from + (to - from) * progress;
      leaf.style.transform = `rotateY(${angle}deg)`;
      // shadow on the page is strongest when it stands upright
      leaf.style.setProperty("--shade", (Math.sin(Math.PI * progress) * 0.6).toFixed(3));
    },
    cancel() {
      cancelAnimationFrame(turn.frame);
      clearTimeout(turn.timer);
    },
  };
  turn.set(0);
  return turn;
}

// Let the spring move the page to `target` (0 = back, 1 = turned).
// `velocity` is the speed the page already has (progress per second).
export function animateTurn(turn, target, velocity, onEnd) {
  turn.cancel();
  turn.velocity = velocity;
  let last = performance.now();

  // Normally the browser calls step() before every frame (requestAnimationFrame).
  // A hidden tab gets no frames, so a timer makes sure the page still lands.
  function nextFrame() {
    turn.frame = requestAnimationFrame(step);
    turn.timer = setTimeout(() => step(performance.now()), 100);
  }

  // One small physics step of `seconds` (spring force, then move)
  function physics(seconds) {
    const force = STIFFNESS * (target - turn.progress) - DAMPING * turn.velocity;
    turn.velocity += force * seconds;
    let progress = turn.progress + turn.velocity * seconds;

    // the page cannot go further than flat on either side
    if (progress <= 0 || progress >= 1) {
      progress = Math.min(1, Math.max(0, progress));
      turn.velocity = 0;
    }
    turn.progress = progress;
  }

  function step(now) {
    turn.cancel();
    // the time since the last frame, done in steps of at most 16 ms
    // (big steps would make the spring jump too far)
    let left = Math.min(now - last, 1000) / 1000;
    last = now;
    while (left > 0) {
      const part = Math.min(left, 0.016);
      physics(part);
      left -= part;
    }
    const progress = turn.progress;
    turn.set(progress);

    const settled = Math.abs(target - progress) < 0.003 && Math.abs(turn.velocity) < 0.05;
    if (settled) {
      turn.set(target);
      onEnd(target === 1);
    } else {
      nextFrame();
    }
  }

  nextFrame();
}
