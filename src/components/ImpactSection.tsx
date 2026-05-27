import { useEffect, useRef, useState } from "react";
import { Users, Heart, Globe, MapPin, FolderOpen } from "lucide-react";
import gsap from "gsap";

import handsCircle from "@/assets/impact/hands-circle.webp";
import communityMeeting from "@/assets/impact/community-meeting.webp";
import childPraying from "@/assets/impact/child-praying.webp";
import paperPeople from "@/assets/impact/paper-people.webp";
import elderlyHands from "@/assets/impact/elderly-hands.webp";
import emergenciasImg from "@/assets/programs/emergencias.webp";
import culturasImg from "@/assets/programs/culturas.webp";
import envejecimientoImg from "@/assets/programs/envejecimiento.webp";
import conocimientoImg from "@/assets/programs/conocimiento.webp";
import ayudaImg from "@/assets/programs/ayuda-humanitaria.webp";

const stats = [
  { icon: Users, value: 138452, label: "Beneficiarios" },
  { icon: Heart, value: 34613, label: "Familias atendidas" },
  { icon: Globe, value: 4918, label: "Comunidades alcanzadas" },
  { icon: MapPin, value: 17, label: "Departamentos" },
  { icon: FolderOpen, value: 1763, label: "Proyectos realizados" },
];

const segmentImages = [
  handsCircle,
  communityMeeting,
  childPraying,
  paperPeople,
  elderlyHands,
  ayudaImg,
  culturasImg,
  emergenciasImg,
  envejecimientoImg,
  conocimientoImg,
];

const TOTAL_SEGMENTS = segmentImages.length;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const createSVG = (type: string, attrs: Record<string, string | number> = {}) => {
  const el = document.createElementNS("http://www.w3.org/2000/svg", type);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  return el;
};

const ImpactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const [activeStat, setActiveStat] = useState(0);
  const [count, setCount] = useState(stats[0].value);

  // Counter animation when active stat changes
  useEffect(() => {
    const target = stats[activeStat].value;
    const duration = 800;
    const steps = 40;
    let step = 0;
    const id = setInterval(() => {
      step++;
      const p = step / steps;
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(target * eased));
      if (step >= steps) {
        setCount(target);
        clearInterval(id);
      }
    }, duration / steps);
    return () => clearInterval(id);
  }, [activeStat]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !containerRef.current || !sectionRef.current) return;

    const container = containerRef.current;
    const bgLayer = bgLayerRef.current;
    let svg: SVGSVGElement | null = null;
    let centerX = 0;
    let centerY = 0;
    let outerRadius = 0;
    let innerRadius = 0;
    let currentIndicator = 0;
    let targetIndicator = 0;
    let currentSpinner = 0;
    let targetSpinner = 0;
    let lastSegment = -1;
    let lastTime = performance.now();
    let rafId = 0;
    let indicatorEl: SVGLineElement | null = null;

    const build = () => {
      if (svg) svg.remove();
      const rect = container.getBoundingClientRect();
      const viewportSize = Math.min(rect.width, rect.height);
      outerRadius = viewportSize * 0.45;
      innerRadius = viewportSize * 0.28;
      centerX = rect.width / 2;
      centerY = rect.height / 2;

      svg = createSVG("svg", {
        id: "impact-svg",
        width: rect.width,
        height: rect.height,
      }) as SVGSVGElement;

      const defs = createSVG("defs");
      svg.appendChild(defs);

      const anglePer = (2 * Math.PI) / TOTAL_SEGMENTS;

      for (let i = 0; i < TOTAL_SEGMENTS; i++) {
        const startAngle = i * anglePer - Math.PI / 2;
        const endAngle = (i + 1) * anglePer - Math.PI / 2;
        const midAngle = (startAngle + endAngle) / 2;

        const clip = createSVG("clipPath", { id: `impact-clip-${i}` });
        const d = `M ${centerX + outerRadius * Math.cos(startAngle)} ${
          centerY + outerRadius * Math.sin(startAngle)
        } A ${outerRadius} ${outerRadius} 0 0 1 ${
          centerX + outerRadius * Math.cos(endAngle)
        } ${centerY + outerRadius * Math.sin(endAngle)} L ${
          centerX + innerRadius * Math.cos(endAngle)
        } ${centerY + innerRadius * Math.sin(endAngle)} A ${innerRadius} ${innerRadius} 0 0 0 ${
          centerX + innerRadius * Math.cos(startAngle)
        } ${centerY + innerRadius * Math.sin(startAngle)} Z`;
        clip.appendChild(createSVG("path", { d }));
        defs.appendChild(clip);

        const g = createSVG("g", {
          "clip-path": `url(#impact-clip-${i})`,
          "data-segment": i,
        });

        const segR = (innerRadius + outerRadius) / 2;
        const segX = centerX + Math.cos(midAngle) * segR;
        const segY = centerY + Math.sin(midAngle) * segR;
        const arcLen = outerRadius * anglePer;
        const w = arcLen * 1.3;
        const h = (outerRadius - innerRadius) * 1.3;
        const rot = (midAngle * 180) / Math.PI + 90;

        const image = createSVG("image", {
          href: segmentImages[i],
          width: w,
          height: h,
          x: segX - w / 2,
          y: segY - h / 2,
          preserveAspectRatio: "xMidYMid slice",
          transform: `rotate(${rot} ${segX} ${segY})`,
        });
        g.appendChild(image);

        const overlay = createSVG("path", {
          d,
          fill: "hsl(217 79% 18%)",
          "fill-opacity": "0.45",
        });
        g.appendChild(overlay);

        svg.appendChild(g);
      }

      svg.appendChild(
        createSVG("circle", {
          cx: centerX,
          cy: centerY,
          r: outerRadius,
          fill: "none",
          stroke: "hsl(0 0% 100% / 0.18)",
          "stroke-width": "1",
        })
      );
      svg.appendChild(
        createSVG("circle", {
          cx: centerX,
          cy: centerY,
          r: innerRadius,
          fill: "none",
          stroke: "hsl(0 0% 100% / 0.18)",
          "stroke-width": "1",
        })
      );

      indicatorEl = createSVG("line", {
        id: "impact-indicator",
        x1: centerX,
        y1: centerY - innerRadius * 0.88,
        x2: centerX,
        y2: centerY - outerRadius * 1.06,
        stroke: "hsl(28 95% 55%)",
        "stroke-width": "4",
        "stroke-linecap": "round",
      }) as SVGLineElement;
      svg.appendChild(indicatorEl);

      svg.appendChild(
        createSVG("circle", {
          cx: centerX,
          cy: centerY - outerRadius * 1.06,
          r: 6,
          fill: "hsl(28 95% 55%)",
        })
      );

      container.appendChild(svg);
    };

    build();

    const swapBackground = (segIndex: number) => {
      if (!bgLayer) return;
      const img = document.createElement("img");
      img.src = segmentImages[segIndex];
      img.alt = "";
      img.className =
        "absolute inset-0 w-full h-full object-cover";
      img.style.opacity = "0";
      img.style.filter = "saturate(0.7)";
      bgLayer.appendChild(img);
      gsap.to(img, { opacity: 0.55, duration: 0.6, ease: "power2.out" });

      const all = bgLayer.querySelectorAll("img");
      if (all.length > 3) {
        for (let i = 0; i < all.length - 3; i++) {
          const node = all[i];
          if (node.parentNode === bgLayer) bgLayer.removeChild(node);
        }
      }
    };

    const updateActive = () => {
      const rel = (((currentIndicator - currentSpinner) % 360) + 360) % 360;
      const segIndex = Math.floor(rel / (360 / TOTAL_SEGMENTS)) % TOTAL_SEGMENTS;
      if (segIndex !== lastSegment) {
        lastSegment = segIndex;
        swapBackground(segIndex);
        setActiveStat(segIndex % stats.length);
      }
    };

    const tick = () => {
      const now = performance.now();
      let dt = (now - lastTime) / 1000;
      lastTime = now;
      dt = Math.min(dt, 0.1);

      // gentle auto-spin
      targetIndicator += 12 * dt;
      targetSpinner -= 12 * 0.25 * dt;

      currentIndicator = lerp(currentIndicator, targetIndicator, 0.1);
      currentSpinner = lerp(currentSpinner, targetSpinner, 0.1);

      if (indicatorEl) {
        indicatorEl.setAttribute(
          "transform",
          `rotate(${currentIndicator % 360} ${centerX} ${centerY})`
        );
      }
      svg?.querySelectorAll<SVGGElement>("[data-segment]").forEach((seg) => {
        seg.setAttribute(
          "transform",
          `rotate(${currentSpinner % 360} ${centerX} ${centerY})`
        );
      });

      updateActive();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const isOverRing = (e: MouseEvent | WheelEvent) => {
      const rect = container.getBoundingClientRect();
      const dx = e.clientX - (rect.left + centerX);
      const dy = e.clientY - (rect.top + centerY);
      const dist = Math.hypot(dx, dy);
      return dist >= innerRadius && dist <= outerRadius;
    };

    const onWheel = (e: WheelEvent) => {
      if (!isOverRing(e)) return; // let page scroll naturally
      e.preventDefault();
      const delta = e.deltaY * 0.05;
      targetIndicator += delta;
      targetSpinner -= delta * 0.25;
    };
    const onMove = (e: MouseEvent) => {
      container.style.cursor = isOverRing(e) ? "grab" : "default";
    };
    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("mousemove", onMove);

    const onResize = () => build();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      if (svg && svg.parentNode) svg.parentNode.removeChild(svg);
      if (bgLayer) {
        while (bgLayer.firstChild) bgLayer.removeChild(bgLayer.firstChild);
      }
    };
  }, []);

  const ActiveIcon = stats[activeStat].icon;

  return (
    <section
      ref={sectionRef}
      id="impacto"
      aria-label="Nuestro Impacto"
      className="relative h-screen w-full overflow-hidden bg-[hsl(var(--halu-blue-dark))]"
    >
      {/* Dynamic background images layer */}
      <div ref={bgLayerRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Dark overlay for contrast */}
      <div className="absolute inset-0 z-10 bg-gradient-to-br from-[hsl(var(--halu-blue-dark))]/95 via-[#0a1e4a]/92 to-[hsl(var(--halu-blue))]/95 backdrop-blur-sm pointer-events-none" />

      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 pt-10 md:pt-14 text-center px-6 pointer-events-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
        <span className="inline-block text-xs md:text-sm font-semibold tracking-widest uppercase text-sky-300 mb-2">
          Cifras y resultados
        </span>
        <h2 className="font-heading text-2xl md:text-4xl font-bold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
          Nuestro Impacto
        </h2>
      </div>

      {/* SVG wheel container — wheel hijack only when cursor is over the ring */}
      <div ref={containerRef} className="absolute inset-0 z-10" />

      {/* Center info */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
        aria-live="polite"
      >
        <div className="flex flex-col items-center justify-center text-center px-6 py-6 md:px-10 md:py-8 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl w-[44vmin] h-[44vmin] max-w-[420px] max-h-[420px]">
          <div className="p-2 md:p-3 rounded-xl bg-white/15 text-secondary mb-2 md:mb-3">
            <ActiveIcon size={28} />
          </div>
          <span className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tabular-nums leading-none">
            {count.toLocaleString("es-CO")}
          </span>
          <span className="mt-2 md:mt-3 text-xs md:text-sm uppercase tracking-widest text-white/80 max-w-[80%]">
            {stats[activeStat].label}
          </span>
          <span className="mt-3 md:mt-4 text-[10px] md:text-xs font-mono text-white/50">
            0{activeStat + 1} / 0{stats.length}
          </span>
        </div>
      </div>

      {/* Footer hint */}
      <div className="absolute bottom-2 md:bottom-3 left-0 right-0 z-20 text-center pointer-events-none">
        <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-white/70 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]">
          Pasa el cursor sobre el círculo y desplázate para girar
        </span>
      </div>
    </section>
  );
};

export default ImpactSection;
