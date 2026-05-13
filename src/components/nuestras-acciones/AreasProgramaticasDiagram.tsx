/**
 * Diagrama SVG de Áreas programáticas y Líneas estratégicas.
 * Reproduce: 4 pétalos centrales (áreas) + etiquetas radiales con flechas
 * (líneas estratégicas) + barras inferiores (cooperación humanitaria/desarrollo)
 * + esquinas (Participación, Incidencia, Organización, Cooperación).
 */
const AreasProgramaticasDiagram = () => {
  return (
    <div className="w-full">
      <svg
        viewBox="0 0 900 620"
        className="w-full h-auto"
        role="img"
        aria-label="Diagrama de áreas programáticas y líneas estratégicas de la Fundación Halü"
      >
        {/* Elipse de fondo */}
        <ellipse
          cx="450"
          cy="280"
          rx="360"
          ry="200"
          fill="hsl(var(--halu-blue-light))"
          fillOpacity="0.25"
          stroke="hsl(var(--halu-blue))"
          strokeOpacity="0.5"
          strokeDasharray="4 4"
        />

        {/* 4 pétalos (áreas programáticas) – círculos superpuestos */}
        <g opacity="0.85">
          <circle cx="450" cy="180" r="85" fill="hsl(var(--halu-blue-mid))" />
          <circle cx="540" cy="280" r="85" fill="hsl(var(--halu-blue))" />
          <circle cx="450" cy="380" r="85" fill="hsl(var(--halu-blue-mid))" />
          <circle cx="360" cy="280" r="85" fill="hsl(var(--halu-blue))" />
        </g>

        {/* Etiquetas dentro de los pétalos */}
        <g
          fill="white"
          fontFamily="Montserrat, sans-serif"
          fontWeight="600"
          fontSize="12"
          textAnchor="middle"
        >
          <text x="450" y="170">
            <tspan x="450" dy="0">Culturas, desarrollo</tspan>
            <tspan x="450" dy="14">y paz</tspan>
          </text>
          <text x="555" y="275">
            <tspan x="555" dy="0">Voz y</tspan>
            <tspan x="555" dy="14">envejecimiento</tspan>
            <tspan x="555" dy="14">digno</tspan>
          </text>
          <text x="450" y="375">
            <tspan x="450" dy="0">Gestión de saberes</tspan>
            <tspan x="450" dy="14">y conocimientos</tspan>
          </text>
          <text x="345" y="270">
            <tspan x="345" dy="0">Respuesta</tspan>
            <tspan x="345" dy="14">rápida a</tspan>
            <tspan x="345" dy="14">emergencias</tspan>
          </text>
        </g>

        {/* Líneas estratégicas — flechas hacia afuera */}
        {/* Agua, saneamiento e higiene (arriba) */}
        <g>
          <line x1="450" y1="95" x2="450" y2="60" stroke="hsl(0,72%,45%)" strokeWidth="2" markerEnd="url(#arrowRed)" />
          <text x="450" y="40" textAnchor="middle" fill="hsl(0,72%,45%)" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">
            <tspan x="450" dy="0">Agua, saneamiento</tspan>
            <tspan x="450" dy="16">e higiene</tspan>
          </text>
        </g>

        {/* Salud (derecha-arriba) */}
        <g>
          <line x1="615" y1="220" x2="680" y2="180" stroke="hsl(280,60%,45%)" strokeWidth="2" markerEnd="url(#arrowPurple)" />
          <text x="710" y="175" fill="hsl(280,60%,45%)" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">Salud</text>
        </g>

        {/* Protección (derecha-abajo) */}
        <g>
          <line x1="615" y1="340" x2="680" y2="380" stroke="hsl(140,55%,40%)" strokeWidth="2" markerEnd="url(#arrowGreen)" />
          <text x="700" y="390" fill="hsl(140,55%,40%)" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">Protección</text>
        </g>

        {/* Medios de vida (abajo) */}
        <g>
          <line x1="450" y1="465" x2="450" y2="500" stroke="hsl(280,60%,45%)" strokeWidth="2" markerEnd="url(#arrowPurple)" />
          <text x="450" y="525" textAnchor="middle" fill="hsl(280,60%,45%)" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">
            <tspan x="450" dy="0">Medios de</tspan>
            <tspan x="450" dy="16">vida</tspan>
          </text>
        </g>

        {/* Transferencias monetarias (izquierda-abajo) */}
        <g>
          <line x1="285" y1="340" x2="220" y2="380" stroke="hsl(25,90%,50%)" strokeWidth="2" markerEnd="url(#arrowOrange)" />
          <text x="195" y="400" textAnchor="end" fill="hsl(25,90%,50%)" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">
            <tspan x="195" dy="0">Transferencias</tspan>
            <tspan x="195" dy="16">Monetarias</tspan>
          </text>
        </g>

        {/* Seguridad alimentaria (izquierda-arriba) */}
        <g>
          <line x1="285" y1="220" x2="220" y2="180" stroke="hsl(220,75%,40%)" strokeWidth="2" markerEnd="url(#arrowBlue)" />
          <text x="195" y="160" textAnchor="end" fill="hsl(220,75%,40%)" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">
            <tspan x="195" dy="0">Seguridad</tspan>
            <tspan x="195" dy="16">Alimentaria</tspan>
            <tspan x="195" dy="16">y nutricional</tspan>
          </text>
        </g>

        {/* Esquinas — pilares transversales */}
        <g
          fill="hsl(var(--halu-gray-dark))"
          fontFamily="Montserrat, sans-serif"
          fontWeight="700"
          fontSize="13"
        >
          <text x="50" y="90">PARTICIPACIÓN</text>
          <text x="850" y="90" textAnchor="end">INCIDENCIA</text>
          <text x="50" y="490">ORGANIZACIÓN</text>
          <text x="850" y="490" textAnchor="end">COOPERACIÓN</text>
        </g>

        {/* Barras inferiores */}
        <g>
          <rect x="80" y="555" width="320" height="40" rx="6" fill="hsl(140,55%,45%)" />
          <text x="240" y="580" textAnchor="middle" fill="white" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">
            COOPERACIÓN HUMANITARIA
          </text>

          <rect x="500" y="555" width="320" height="40" rx="6" fill="hsl(var(--halu-blue))" />
          <text x="660" y="580" textAnchor="middle" fill="white" fontWeight="700" fontSize="14" fontFamily="Montserrat, sans-serif">
            COOPERACIÓN AL DESARROLLO
          </text>

          {/* Doble flecha entre barras */}
          <line x1="410" y1="575" x2="490" y2="575" stroke="hsl(var(--halu-blue-dark))" strokeWidth="3" markerStart="url(#arrowDark)" markerEnd="url(#arrowDark)" />
        </g>

        {/* Definiciones de marcadores (flechas) */}
        <defs>
          <marker id="arrowRed" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="hsl(0,72%,45%)" />
          </marker>
          <marker id="arrowPurple" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="hsl(280,60%,45%)" />
          </marker>
          <marker id="arrowGreen" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="hsl(140,55%,40%)" />
          </marker>
          <marker id="arrowOrange" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="hsl(25,90%,50%)" />
          </marker>
          <marker id="arrowBlue" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="hsl(220,75%,40%)" />
          </marker>
          <marker id="arrowDark" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="hsl(var(--halu-blue-dark))" />
          </marker>
        </defs>
      </svg>
    </div>
  );
};

export default AreasProgramaticasDiagram;
