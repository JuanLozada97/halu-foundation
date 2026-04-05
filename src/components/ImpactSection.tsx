import { useEffect, useRef, useState } from "react";
import { Users, Heart, Globe, CalendarDays } from "lucide-react";

const stats = [
  { icon: Globe, value: 25, suffix: "+", label: "Comunidades impactadas" },
  { icon: Users, value: 3500, suffix: "+", label: "Familias beneficiadas" },
  { icon: Heart, value: 200, suffix: "+", label: "Voluntarios activos" },
  { icon: CalendarDays, value: 10, suffix: "", label: "Años de servicio" },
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
          const duration = 1500;
          const step = Math.max(1, Math.floor(target / (duration / 16)));
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            setCount(current);
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const ImpactSection = () => (
  <section id="impacto" className="py-24 bg-halu-blue-dark text-primary-foreground">
    <div className="container text-center">
      <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Nuestro Impacto</h2>
      <p className="max-w-xl mx-auto mb-14 opacity-80">
        Cada número refleja historias reales de transformación y esperanza.
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-3">
            <s.icon size={36} className="text-halu-blue-light" />
            <Counter target={s.value} suffix={s.suffix} />
            <span className="text-sm opacity-80">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ImpactSection;
