# Duas Janelas

O quarto é aqui. O céu é o de lá.

![Duas pinturas a óleo de janelas abertas](src/assets/pictures/windows.jpg)

Cada janela fica num quarto de uma cidade e dá para o céu de outra, do jeito que ele está agora. Uma andorinha descansa no seu peitoril, voa para longe e, três segundos depois, chega na outra janela, em outro aparelho, em qualquer lugar do mundo. Os aparelhos nunca conversam.

[Abrir](https://danilodemorais.github.io/two-windows/pt/) · [In English](README.md)

## Como funciona

- **O voo é uma função da hora.** Com as duas cidades e a hora, todo aparelho calcula a mesma batida de asa. Não há servidor, conta nem conexão entre as telas. Depois de aberta, a página funciona em modo avião.
- **Relógio errado é percebido.** A página compara o relógio do aparelho com a data das respostas do próprio site e corrige. A pausa de quase três segundos entre as janelas esconde o que sobra.
- **O céu é calculado.** Sol, Lua com a fase e as estrelas mais brilhantes, olhando de uma cidade na direção da outra. Os testes conferem, entre outras coisas, o eclipse de 2 de agosto de 2027.
- **A pintura é feita de pinceladas.** Um shader desenha um modelo simples que ninguém vê. Dezenas de milhares de pinceladas leem dele a cor e a direção, param nas bordas e deixam relevo, que depois é iluminado. WebGL 2, sem bibliotecas.
- **O bilhete viaja no link**, depois do `#`, que os navegadores não enviam ao servidor. Quem tiver o link consegue ler.
- **O código QR foi escrito do zero**, e um leitor de verdade confere nos testes.

As nuvens, a paisagem e o quarto são inventados. Isto não é previsão do tempo.

## Rodar

Node 22.18 ou mais novo.

```bash
npm install
npm run dev          # http://127.0.0.1:4310/two-windows/
npm run serve -- --lan   # também para celulares na mesma rede
npm run check        # tipos, testes de unidade, montagem e testes no Chrome
```

Código sob a [licença MIT](LICENSE). Barlow e Barlow Condensed sob a [SIL Open Font License](src/assets/fonts/OFL.txt).
