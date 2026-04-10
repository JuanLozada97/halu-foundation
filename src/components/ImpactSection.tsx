import { useEffect, useRef, useState } from "react";
import { Users, Heart, Globe, MapPin, FolderOpen } from "lucide-react";

const stats = [
  { icon: Users, value: 138452, suffix: "", label: "Beneficiarios", color: "text-yellow-400" },
  { icon: Heart, value: 34613, suffix: "", label: "Familias atendidas", color: "text-rose-400" },
  { icon: Globe, value: 4918, suffix: "", label: "Comunidades alcanzadas", color: "text-sky-400" },
  { icon: MapPin, value: 17, suffix: "", label: "Departamentos", color: "text-emerald-400" },
  { icon: FolderOpen, value: 1763, suffix: "", label: "Proyectos realizados", color: "text-orange-400" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const stepTime = duration / steps;
          let current = 0;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            const eased = 1 - Math.pow(1 - progress, 3);
            current = Math.round(eased * target);
            if (step >= steps) {
              current = target;
              clearInterval(timer);
            }
            setCount(current);
          }, stepTime);
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-2xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white tabular-nums break-words">
      {count.toLocaleString("es-CO")}{suffix}
    </span>
  );
}

const ImpactSection = () => (
  <section id="impacto" className="py-28 md:py-36 bg-gradient-to-br from-[hsl(var(--halu-blue-dark))] via-[#0a1e4a] to-[hsl(var(--halu-blue))]">
    <div className="container text-center">
      <span className="inline-block text-sm font-semibold tracking-widest uppercase text-sky-300 mb-3">
        Cifras y resultados
      </span>
      <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
        Nuestro Impacto
      </h2>
      <p className="max-w-2xl mx-auto mb-16 text-white/70 text-lg">
        Cada número refleja historias reales de transformación y esperanza en las comunidades que servimos.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="group relative flex flex-col items-center gap-2 sm:gap-3 p-4 sm:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 min-w-0 overflow-hidden"
          >
            <div className={`p-3 rounded-xl bg-white/10 ${s.color} mb-1`}>
              <s.icon size={28} />
            </div>
            <Counter target={s.value} suffix={s.suffix} />
            <span className="text-sm text-white/60 font-medium">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactSection;
