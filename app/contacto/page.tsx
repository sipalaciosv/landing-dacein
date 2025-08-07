export const metadata = { title: "Contacto - DACEIN LTDA" };

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 md:px-6 py-16 md:py-24">
      <h1>Contacto</h1>
      <p className="mt-3">
        Cuéntanos brevemente tu requerimiento y te responderemos a la brevedad.
      </p>

      <form className="mt-10 space-y-4">
        <input className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm" placeholder="Nombre" />
        <input className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm" placeholder="Correo" type="email" />
        <input className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm" placeholder="Teléfono" />
        <textarea className="w-full rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 text-sm" placeholder="Mensaje" rows={5} />
        <button className="rounded-xl bg-[var(--brand)] px-5 py-2.5 text-sm font-medium text-ink-900 hover:opacity-90">
          Enviar
        </button>
      </form>
    </div>
  );
}
