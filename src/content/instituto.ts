// Dados de contato do Instituto usados no app (cópia do site do Instituto:
// ao mudar lá, mude aqui).
export const instituto = {
  nome: 'Instituto Costa da Mina',
  email: 'contato.costadamina@gmail.com',
  whatsapp: { exibicao: '(11) 95858-1395', numero: '5511958581395' },
  instagram: { usuario: 'instituto.costadamina', url: 'https://www.instagram.com/instituto.costadamina/' },
};

export const linkWhatsApp = (mensagem?: string) =>
  `https://wa.me/${instituto.whatsapp.numero}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ''}`;
