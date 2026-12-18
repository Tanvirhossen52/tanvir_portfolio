export default function SectionTitle({ title }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-(--brand)">
      
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-(--text) sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-1 w-14 rounded-full bg-(--brand)" />
    </div>
  );
}
