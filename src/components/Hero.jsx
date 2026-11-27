import Button from "./Button";

export default function Hero({ label, title, description }) {
  return (
    <section id="hero" className="bg-brand-50">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="mb-2 text-sm font-semibold uppercase text-brand-600">{label}</p>
        <h1 className="max-w-2xl text-4xl font-bold text-brand-900 md:text-5xl">{title}</h1>
        <p className="mt-4 max-w-xl text-slate-600">{description}</p>
        <div className="mt-8 flex gap-3">
          <Button href="#courses">Mulai Sekarang</Button>
          <Button href="#courses" variant="outline">Lihat Kursus</Button>
        </div>
      </div>
    </section>
  );
}