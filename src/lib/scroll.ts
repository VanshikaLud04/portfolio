import Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (lenis: Lenis | null) => {
  instance = lenis;
};

export const scrollToSection = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return;

  if (instance) {
    instance.scrollTo(target, { offset: 0, duration: 1.15 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
};

export const scrollToTop = () => {
  if (instance) {
    instance.scrollTo(0, { duration: 1.15 });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
};

export const lockScroll = () => {
  instance?.stop();
  document.documentElement.style.overflow = "hidden";
};

export const unlockScroll = () => {
  instance?.start();
  document.documentElement.style.overflow = "";
};
