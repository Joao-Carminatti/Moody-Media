import Link from "next/link";
import { Icon } from "@/components/Icon";
export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-[75svh] place-items-center overflow-hidden px-5 text-center">
      <div aria-hidden="true" className="grid-fade absolute inset-0 -z-10" />
      <div>
        <p className="tabular text-sm font-semibold text-muted">Erro 404</p>
        <h1 className="mt-4 text-4xl tracking-[-0.04em] md:text-6xl">Página <span className="hl">não encontrada.</span></h1>
        <Link href="/" className="btn btn-dark mt-9">Voltar ao início <Icon name="arrow" className="arrow size-4" /></Link>
      </div>
    </main>
  );
}
