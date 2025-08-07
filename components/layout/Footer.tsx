import Container from "@/components/shared/Container";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <Container className="py-8 sm:py-10 text-sm text-[var(--muted)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 items-start">
          <div>
            <strong className="text-[var(--text)]">DACEIN LTDA</strong>
            <p>Servicios Integrales</p>
            <p>RUT: 00.000.000-0</p>
          </div>
          <div className="space-y-1">
            <p>Correo: contacto@dacein.cl</p>
            <p>Teléfono: +56 9 0000 0000</p>
            <p className="opacity-75">© {new Date().getFullYear()} DACEIN LTDA. Todos los derechos reservados.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
