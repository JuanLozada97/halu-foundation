import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import HaluEsSection from "./HaluEsSectionGrid";
import VideoSection from "./VideoSection";
import TextureLayer from "@/components/decor/TextureLayer";
import acompanamosImg from "@/assets/acompanamos-vidas.webp";
import fortalecemosImg from "@/assets/fortalecemos-saberes.webp";
import transformamosImg from "@/assets/transformamos-realidades.webp";

const blocks = [
  {
    title: "Lorem ipsum dolor sit amet",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: acompanamosImg,
    alt: "Comunidad reunida en territorio rural",
  },
  {
    title: "Lorem ipsum dolor sit amet",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: fortalecemosImg,
    alt: "Huerta comunitaria con saberes locales",
  },
  {
    title: "Lorem ipsum dolor sit amet",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: transformamosImg,
    alt: "Familia acompañada por el equipo de la fundación",
  },
  {
    title: "Lorem ipsum dolor sit amet",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: acompanamosImg,
    alt: "Comunidad reunida en territorio rural",
  },
];

const STACK_SIZE = 5; // visual depth (slides rendered in stack)

const AboutSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const frontIndexRef = useRef(0);
  const animatingRef = useRef(false);
  const slideChangeRef = useRef<((dir: "down" | "up") => void) | null>(null);
  const restartAutoplayRef = useRef<(() => void) | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slider = sliderRef.current;
    const container = containerRef.current;
    if (!slider || !container) return;

    // Respect reduced motion: skip slider behavior, fall back to static
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Build initial stack
    const buildSlide = (data: (typeof blocks)[number]) => {
      const slide = document.createElement("div");
      slide.className =
        "slide absolute top-1/2 left-1/2 w-[88%] aspect-[5/4] rounded-2xl overflow-hidden shadow-xl will-change-transform";
      slide.style.transform = "translate3d(-50%, -50%, 0)";
      const img = document.createElement("img");
      img.src = data.image;
      img.alt = data.alt;
      img.className = "absolute inset-0 w-full h-full object-cover";
      img.loading = "lazy";
      slide.appendChild(img);
      return slide;
    };

    for (let i = 0; i < STACK_SIZE; i++) {
      const data = blocks[i % blocks.length]!;
      const slide = buildSlide(data);
      slider.appendChild(slide);
      gsap.set(slide, {
        yPercent: -50 + (-15 + 15 * i),
        z: 15 * i,
        opacity: 1,
      });
    }

    let wheelAccumulator = 0;
    const wheelThreshold = 100;
    let isWheelActive = false;

    const animateText = () => {
      if (!textRef.current) return;
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }
      );
    };

    const handleScrollDown = () => {
      const slides = slider.querySelectorAll<HTMLDivElement>(".slide");
      const firstSlide = slides[0];

      frontIndexRef.current = (frontIndexRef.current + 1) % blocks.length;
      setActiveIndex(frontIndexRef.current);
      animateText();

      const newBackIndex = (frontIndexRef.current + STACK_SIZE - 1) % blocks.length;
      const newSlide = buildSlide(blocks[newBackIndex]!);
      slider.appendChild(newSlide);
      gsap.set(newSlide, {
        yPercent: -50 + (-15 + 15 * STACK_SIZE),
        z: 15 * STACK_SIZE,
        opacity: 0,
      });

      const allSlides = slider.querySelectorAll<HTMLDivElement>(".slide");
      allSlides.forEach((slide, i) => {
        const target = i - 1;
        gsap.to(slide, {
          yPercent: -50 + (-15 + 15 * target),
          z: 15 * target,
          opacity: target < 0 ? 0 : 1,
          duration: 1,
          ease: "power3.inOut",
          onComplete: () => {
            if (i === 0) {
              firstSlide?.remove();
              animatingRef.current = false;
            }
          },
        });
      });
    };

    const handleScrollUp = () => {
      const slides = slider.querySelectorAll<HTMLDivElement>(".slide");
      const lastSlide = slides[slides.length - 1];

      frontIndexRef.current =
        (frontIndexRef.current - 1 + blocks.length) % blocks.length;
      setActiveIndex(frontIndexRef.current);
      animateText();

      const newSlide = buildSlide(blocks[frontIndexRef.current]!);
      slider.prepend(newSlide);
      gsap.set(newSlide, {
        yPercent: -50 + (-15 + 15 * -1),
        z: 15 * -1,
        opacity: 0,
      });

      const queue = slider.querySelectorAll<HTMLDivElement>(".slide");
      queue.forEach((slide, i) => {
        const target = i;
        gsap.to(slide, {
          yPercent: -50 + (-15 + 15 * target),
          z: 15 * target,
          opacity: target > STACK_SIZE - 1 ? 0 : 1,
          duration: 1,
          ease: "power3.inOut",
          onComplete: () => {
            if (i === queue.length - 1) {
              lastSlide?.remove();
              animatingRef.current = false;
            }
          },
        });
      });
    };

    const handleSlideChange = (direction: "down" | "up") => {
      if (animatingRef.current) return;
      animatingRef.current = true;
      if (direction === "down") handleScrollDown();
      else handleScrollUp();
    };

    // Autoplay: rotate every 2s, pause on hover or manual interaction
    let autoplayId: ReturnType<typeof setInterval> | null = null;
    const startAutoplay = () => {
      if (autoplayId !== null) return;
      autoplayId = setInterval(() => {
        if (animatingRef.current) return;
        handleSlideChange("down");
      }, 2000);
    };
    const stopAutoplay = () => {
      if (autoplayId !== null) {
        clearInterval(autoplayId);
        autoplayId = null;
      }
    };
    const restartAutoplay = () => {
      stopAutoplay();
      if (!isHovering) startAutoplay();
    };

    slideChangeRef.current = handleSlideChange;
    restartAutoplayRef.current = restartAutoplay;

    let isHovering = false;
    const onMouseEnter = () => {
      isHovering = true;
      stopAutoplay();
    };
    const onMouseLeave = () => {
      isHovering = false;
      startAutoplay();
    };

    const isPinnedOrHover = () => {
      if (isHovering) return true;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      return rect.top <= 1 && rect.bottom >= vh - 1;
    };

    const onWheel = (e: WheelEvent) => {
      if (animatingRef.current || isWheelActive) return;
      if (!isPinnedOrHover()) return;

      const direction: "down" | "up" = e.deltaY > 0 ? "down" : "up";

      const atEndDown =
        direction === "down" && frontIndexRef.current === blocks.length - 1;
      const atEndUp = direction === "up" && frontIndexRef.current === 0;
      if (atEndDown || atEndUp) return; // let page scroll naturally

      e.preventDefault();
      wheelAccumulator += Math.abs(e.deltaY);
      if (wheelAccumulator >= wheelThreshold) {
        isWheelActive = true;
        wheelAccumulator = 0;
        handleSlideChange(direction);
        restartAutoplay();
        setTimeout(() => {
          isWheelActive = false;
        }, 1200);
      }
    };

    let touchStartY = 0;
    let touchStartX = 0;
    let isTouchActive = false;
    const touchThreshold = 50;

    const onTouchStart = (e: TouchEvent) => {
      if (animatingRef.current || isTouchActive) return;
      touchStartY = e.touches[0]!.clientY;
      touchStartX = e.touches[0]!.clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (animatingRef.current || isTouchActive) return;
      if (!isPinnedOrHover()) return;

      const endY = e.changedTouches[0]!.clientY;
      const endX = e.changedTouches[0]!.clientX;
      const dY = touchStartY - endY;
      const dX = Math.abs(touchStartX - endX);
      if (Math.abs(dY) > dX && Math.abs(dY) > touchThreshold) {
        const direction: "down" | "up" = dY > 0 ? "down" : "up";
        const atEndDown =
          direction === "down" && frontIndexRef.current === blocks.length - 1;
        const atEndUp = direction === "up" && frontIndexRef.current === 0;
        if (atEndDown || atEndUp) return;
        isTouchActive = true;
        handleSlideChange(direction);
        restartAutoplay();
        setTimeout(() => {
          isTouchActive = false;
        }, 1200);
      }
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchend", onTouchEnd, { passive: true });
    container.addEventListener("mouseenter", onMouseEnter);
    container.addEventListener("mouseleave", onMouseLeave);

    startAutoplay();

    return () => {
      stopAutoplay();
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchend", onTouchEnd);
      container.removeEventListener("mouseenter", onMouseEnter);
      container.removeEventListener("mouseleave", onMouseLeave);
      slider.innerHTML = "";
    };
  }, []);

  const active = blocks[activeIndex]!;

  return (
    <section id="nosotros" className="bg-background">
      <HaluEsSection />
      <VideoSection />
      <div className="relative isolate overflow-hidden pt-20 md:pt-28 pb-10 md:pb-14 text-center">
        <TextureLayer variant="paper" position="full" color="primary" />
        <TextureLayer variant="organic-shape" position="top-left" color="secondary" size="md" opacity={0.16} />
        <TextureLayer variant="dots" position="bottom-right" color="primary" size="md" opacity={0.1} />
        <div className="container max-w-3xl relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary leading-tight">
            Creemos en el poder de las comunidades
          </h2>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary" />
          <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.      
          </p>
        </div>
      </div>

      {/* Slider 3D + texto sincronizado (sticky pin) */}
      <div className="relative w-full" style={{ height: "100vh" }}>
        <div
          ref={containerRef}
          className="sticky top-0 w-full h-screen bg-background overflow-hidden"
        >
          <div className="h-full w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 lg:gap-20 px-6 md:px-10 lg:px-16">
            {/* Pila de imágenes */}
            <div
              ref={sliderRef}
              className="relative shrink-0 w-full md:w-[42%] max-w-[640px] h-[50vh] md:h-[70vh]"
              style={{
                perspective: "250px",
                perspectiveOrigin: "50% 50%",
              }}
              aria-hidden="true"
            />

            {/* Texto */}
            <div
              ref={textRef}
              
              aria-live="polite"
              className="w-full md:flex-1 max-w-lg space-y-5"
            >
              <span className="inline-block font-mono text-sm tracking-widest text-halu-orange">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(blocks.length).padStart(2, "0")}
              </span>
              <h3 className="font-heading text-3xl md:text-4xl font-bold text-primary leading-tight">
                {active.title}
              </h3>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {active.text}
              </p>
              <div className="flex gap-2 pt-2">
                {blocks.map((_, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        if (isActive || animatingRef.current) return;
                        const diff =
                          (i - activeIndex + blocks.length) % blocks.length;
                        const dir: "down" | "up" =
                          diff <= blocks.length / 2 ? "down" : "up";
                        slideChangeRef.current?.(dir);
                        restartAutoplayRef.current?.();
                      }}
                      aria-label={`Ir al bloque ${i + 1}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`h-1.5 rounded-full transition-all duration-500 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-halu-orange ${
                        isActive
                          ? "w-8 bg-halu-orange cursor-default"
                          : "w-3 bg-muted-foreground/30 hover:bg-muted-foreground/60 cursor-pointer"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
