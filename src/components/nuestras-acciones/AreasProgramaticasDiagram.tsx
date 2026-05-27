import areasProgramaticas from "@/assets/areas-programaticas.jpeg";

/**
 * Diagrama de Áreas programáticas y Líneas estratégicas de la Fundación Halü.
 */
const AreasProgramaticasDiagram = () => {
  return (
    <div className="w-full">
      <img
        src={areasProgramaticas}
        alt="Diagrama de áreas programáticas y líneas estratégicas de la Fundación Halü"
        className="w-full h-auto"
        loading="lazy"
      />
    </div>
  );
};

export default AreasProgramaticasDiagram;
