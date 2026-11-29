// Cabeçalho do app: logo do Instituto (leva ao início do app) e faixa roxa
// com rótulo, título e introdução de cada página.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Rotulo } from '@/components/ui/Rotulo';
import { BordaOndulada } from '@/components/ui/Ornamentos';
import { arquivo, siteInstituto } from '@/lib/site';

export function Barra() {
  return (
    <header className="border-b border-border bg-background">
      <div className="container-site flex items-center justify-between gap-4 py-3">
        <Link href="/" className="inline-block shrink-0 rounded-card" aria-label="Cursos do Instituto Costa da Mina, início">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={arquivo('/logo.webp')} alt="" width={384} height={141} className="h-11 w-auto sm:h-12" />
        </Link>
        <a href={siteInstituto + '/'} className="font-heading text-[0.9rem] font-semibold text-primary hover:underline">
          Site do Instituto
        </a>
      </div>
    </header>
  );
}

export function CabecaPagina({ rotulo, titulo, children }: { rotulo: string; titulo: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-deep text-white">
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(100deg,var(--color-primary-deep)_20%,var(--color-primary-dark)_100%)]" />
      <div className="container-site relative pt-8 pb-14 lg:pt-10 lg:pb-16">
        <div className="max-w-[38rem]">
          <Rotulo tom="amarelo">{rotulo}</Rotulo>
          <h1 className="mt-2 font-display text-[clamp(2.3rem,1.3rem+2.8vw,3.6rem)] leading-[1.03] font-extrabold uppercase">{titulo}</h1>
          {children && <div className="mt-4 max-w-[34rem] text-[1rem] leading-relaxed text-white/88">{children}</div>}
        </div>
      </div>
      <BordaOndulada className="absolute inset-x-0 -bottom-px h-5 text-background sm:h-7" />
    </section>
  );
}
