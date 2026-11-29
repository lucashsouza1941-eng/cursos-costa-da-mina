import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { classesDasFontes } from '@/lib/fontes';
import { indexavel, politicaDePrivacidade, siteInstituto, urlDoApp } from '@/lib/site';
import { instituto, linkWhatsApp } from '@/content/instituto';
import { Barra } from '@/components/Topo';

export const metadata: Metadata = {
  metadataBase: new URL(urlDoApp),
  title: {
    default: `Cursos · ${instituto.nome}`,
    template: `%s · ${instituto.nome}`,
  },
  description: 'Inscrições nos cursos do Instituto Costa da Mina e lista de presença das aulas.',
  applicationName: `Cursos · ${instituto.nome}`,
  robots: indexavel ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#2e113c',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function LayoutRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={classesDasFontes}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a
          href="#conteudo"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-pill bg-accent px-4 py-2 font-heading font-bold text-primary-deep focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Barra />
        <div className="flex-1">{children}</div>
        <footer className="bg-primary-deep text-white/85">
          <div className="container-site flex flex-col gap-3 py-8 text-[0.9rem] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <p>
              <strong className="text-white">{instituto.nome}</strong> · Cidade Ademar, São Paulo
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2" role="list">
              <li>
                <a className="hover:text-accent hover:underline" href={siteInstituto + '/'}>
                  Site do Instituto
                </a>
              </li>
              <li>
                <a className="hover:text-accent hover:underline" href={politicaDePrivacidade}>
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a className="hover:text-accent hover:underline" href={linkWhatsApp()}>
                  WhatsApp {instituto.whatsapp.exibicao}
                </a>
              </li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
