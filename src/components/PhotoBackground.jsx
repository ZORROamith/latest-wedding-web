// top and bottom are the edge colours shared with the neighbouring sections.
// tint is the see-through wash that keeps text readable.
export default function PhotoBackground({ src, top, bottom, tint }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${src}')` }} />
      <div className="absolute inset-0" style={{ background: tint }} />
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(to bottom, ${top} 0, transparent 140px, transparent calc(100% - 180px), ${bottom} 100%)` }}
      />
    </div>
  );
}
