import type { City } from '../pair/cities.ts';
import type { Words } from './shape.ts';
/** Cities that Portuguese calls with an article. */
const O = ['rio-de-janeiro', 'porto', 'recife', 'cairo', 'funchal'], A = ['mexico-city', 'panama-city', 'cape-town', 'praia'];
const word = (plain: string, o: string, a: string) => ({ id, pt }: City): string => `${O.includes(id) ? o : A.includes(id) ? a : plain} ${pt}`;
export const words: Words = {
  lang: 'pt', locale: 'pt-BR', title: 'Duas Janelas', tagline: 'O quarto é aqui. O céu é o de lá.', by: 'Danilo de Morais', skip: 'Ir para como funciona',
  description: 'Uma janela para o céu de quem está longe. A andorinha sai de uma tela e chega na outra, e os aparelhos nunca conversam.',
  other: { lang: 'en', label: 'EN', full: 'English version' },
  at: word('em', 'no', 'na'), of: word('de', 'do', 'da'), to: word('para', 'para o', 'para a'),
  sky: (of) => `céu ${of}`, tomorrow: 'amanhã', yesterday: 'ontem',
  change: (name) => `${name}. Trocar a cidade deste quarto`, windowLabel: (room, sky, roomTime, skyTime) => `Pintura: um quarto ${room}, às ${roomTime}. Pela janela se vê o céu ${sky}, onde são ${skyTime}.`,
  bird: { resting: (at) => `A andorinha está ${at}.`, leaving: (of, to) => `Ela saiu ${of} e vai ${to}.`, between: (to) => `Está a caminho, indo ${to}.`, arriving: (at) => `Está chegando ${at}.`, awayNote: (of, seconds) => `Uma andorinha vem ${of} com um bilhete. Chega em ${seconds} s.`, note: 'Ela trouxe um bilhete para você.' },
  send: 'Mandar para alguém', reply: 'Responder', phone: 'Abrir uma no celular', device: 'Abrir em outra tela', both: 'Ver as duas janelas', now: 'Voltar para agora',
  day: { label: 'Hora do dia nas duas cidades', now: 'agora', value: (a, b) => `${a}, ${b}`, good: (ranges) => `Boa hora para ligar: ${ranges}.`, range: (from, to) => `das ${from} às ${to}`, and: ' e ' },
  pick: { room: 'Que cidade?', find: 'Nome da cidade', none: 'Esta cidade não está na lista. Escolha uma próxima: o céu é quase o mesmo.', close: 'Fechar' },
  letter: { title: (at) => `Para quem está ${at}`, note: 'Bilhete para a andorinha levar, se quiser', left: (count) => (count === 1 ? 'Cabe mais 1 letra' : `Cabem mais ${count} letras`), privacy: 'O bilhete vai dentro do link e não passa por servidor meu. Quem tiver o link consegue ler.', share: 'Mandar', copy: 'Copiar o link', copied: 'Link copiado', failed: 'Não deu para copiar. Selecione o link acima e copie.', message: (of) => `Abri uma janela para o céu ${of}. Uma andorinha vai chegar na sua.` },
  code: { title: 'Aponte a câmera de um celular', text: (of) => `A janela ${of} abre no celular. Ponha os dois lado a lado e espere: a andorinha sai de uma tela e chega na outra.`, back: 'Trazer a janela de volta', picture: 'Código QR com o endereço da outra janela' },
  paper: { read: 'Ler o bilhete', from: (of) => `Chegou ${of}`, close: 'Guardar' },
  plain: 'Este navegador não consegue pintar as janelas (falta WebGL 2). As horas abaixo estão certas.', without: 'As janelas são pintadas na hora, com JavaScript. Com ele desligado, fica esta imagem.',
  picture: 'Duas pinturas a óleo de janelas abertas, com um vaso de flores no peitoril. Em uma, o céu está no fim da tarde; na outra, é dia claro, e uma andorinha descansa.',
  clock: { right: 'O relógio deste aparelho está certo.', wrong: (minutes) => `O relógio deste aparelho está errado em ${minutes}. Aqui já está corrigido.` },
  below: {
    how: 'Como a andorinha atravessa',
    steps: ['Cada janela sabe só duas coisas: as duas cidades e a hora.', 'O voo inteiro é uma conta feita com a hora. A cada 48 segundos ele recomeça, igual em qualquer aparelho do mundo.', 'Por isso, quando ela some em uma tela, a outra já sabe que é a vez dela. Nenhum recado passa entre as duas.', 'Depois de abertas, as duas funcionam até em modo avião.'],
    real: 'O que é de verdade', realList: ['A hora em cada cidade', 'A posição do Sol e da Lua, e a fase da Lua', 'As estrelas mais brilhantes, cada uma no seu lugar', 'A direção: cada janela olha para a outra cidade'],
    made: 'O que é pintura', madeList: ['As nuvens: isto não é previsão do tempo', 'As casas, os morros e a água', 'O quarto, as flores e a andorinha'],
    limits: 'Bom saber', limitList: ['“Boa hora para ligar” supõe que as pessoas estão acordadas das 8 às 22 h. Você conhece a pessoa melhor do que eu.', 'A página descobre sua cidade pelo fuso do aparelho, sem pedir localização. Se errar, toque no nome para trocar.', 'Sem anúncios, sem conta e sem nada que acompanhe você.'],
    author: 'Ideia, pintura e código de Danilo de Morais.', code: 'Código no GitHub', portfolio: 'Meu portfólio', licences: 'Licenças',
  },
};
