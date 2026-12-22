import { keepPlaying } from "./keepPlaying";

export const playInView = (video, onBlockedChange) => {
  const player = keepPlaying(video, onBlockedChange);

  const viewport = new IntersectionObserver((entries) => {
    if (entries.at(-1).isIntersecting) return player.play();
    player.pause();
  });
  viewport.observe(video);

  return () => {
    viewport.disconnect();
    player.release();
  };
};
