const RETRY_BUDGET = 3;
const RETRY_EVENTS = ["canplay", "loadeddata", "pause"];
const GESTURES = ["pointerdown", "touchend", "keydown"];
const GESTURE_OPTIONS = { capture: true, passive: true };
const waiting = new Map();

const disarm = () => {
  for (const gesture of GESTURES) {
    document.removeEventListener(gesture, unlock, GESTURE_OPTIONS);
  }
};

const arm = () => {
  for (const gesture of GESTURES) {
    document.addEventListener(gesture, unlock, GESTURE_OPTIONS);
  }
};

const unlock = () => {
  disarm();
  for (const resume of waiting.values()) resume();
};

const prepare = (video) => {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("webkit-playsinline", "");
  video.autoplay = true;
};

const isHidden = () => document.visibilityState === "hidden";

export const keepPlaying = (video, onBlockedChange) => {
  let retriesLeft = RETRY_BUDGET;
  let wanted = false;

  const block = () => {
    waiting.set(video, resume);
    arm();
    onBlockedChange(true);
  };

  const unblock = () => {
    retriesLeft = RETRY_BUDGET;
    waiting.delete(video);
    onBlockedChange(false);
  };

  const refuse = (error) => {
    if (error.name === "AbortError") return;
    if (error.name === "NotAllowedError") return block();
    reportError(error);
  };

  const attempt = () => {
    if (!wanted || isHidden()) return;
    prepare(video);
    video.play().catch(refuse);
  };

  const resume = () => {
    retriesLeft = RETRY_BUDGET;
    attempt();
  };

  const retry = () => {
    if (retriesLeft === 0) return;
    retriesLeft -= 1;
    attempt();
  };

  video.addEventListener("playing", unblock);
  for (const event of RETRY_EVENTS) video.addEventListener(event, retry);
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pageshow", resume);

  return {
    play: () => {
      wanted = true;
      resume();
    },
    pause: () => {
      if (!wanted) return;
      wanted = false;
      video.pause();
    },
    release: () => {
      video.removeEventListener("playing", unblock);
      for (const event of RETRY_EVENTS) video.removeEventListener(event, retry);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
      waiting.delete(video);
      if (waiting.size === 0) disarm();
    },
  };
};
