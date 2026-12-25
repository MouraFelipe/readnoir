<p align="center"><img src="icones/icone-192.png" width="96" alt="Ícone do ReadNoir: um livro aberto de chapéu"></p>

<h1 align="center">ReadNoir</h1>

<p align="center">Leitor de EPUB para celular e computador, com voz e legenda em outro idioma.</p>

<p align="center">
  <img src="capturas/celular-biblioteca.png" width="230" alt="A biblioteca de capas, com o livro atual em destaque">
  &nbsp;
  <img src="capturas/celular-ouvir.png" width="230" alt="Ouvindo em inglês, com a frase marcada e a legenda em português embaixo">
  &nbsp;
  <img src="capturas/celular-palavra.png" width="230" alt="Uma palavra segurada e o mesmo parágrafo em português">
</p>

**Abrir:** https://mourafelipe.github.io/readnoir/

## O que ele faz

- **Biblioteca de capas**, com o livro atual em destaque, busca e filtros.
- **Tela cheia:** toque nas bordas para virar a página e no meio para abrir os menus. Tem sumário e uma régua para ir a qualquer ponto do livro.
- **Lê em voz alta** com a voz do aparelho, marca a frase e vira a página sozinho.
- **Mostra legenda em outro idioma.** Com o mesmo livro em duas edições (por exemplo, inglês e português), ele casa os parágrafos e mostra a edição que você já tem. Nada é traduzido por máquina.
- **Ajuda com palavras.** Segure uma palavra para ver o parágrafo na outra edição, ouvir a pronúncia ou guardar numa lista.
- **Lê do seu jeito:** fundo preto, cinza, sépia ou branco, tamanho e tipo de letra, margens e espaço entre linhas.
- **Funciona sem internet** depois de instalado.

## Instalar

| Onde | Como |
|---|---|
| Android | Abra o link no Chrome e toque em **Instalar** no rodapé (ou menu ⋮ > **Adicionar à tela inicial**) |
| Computador | Abra o link no Chrome ou no Edge e clique em **Instalar** no rodapé |

## Colocar um livro

- Toque em **+** e escolha o arquivo `.epub`.
- No Android, com o app instalado, dá para usar **Compartilhar > ReadNoir** em qualquer EPUB.
- Para ter legenda, coloque as duas edições. Quando o autor é o mesmo e o tamanho bate, elas se ligam sozinhas; senão, ligue nas opções do livro, em **⋮**.

## Privacidade

Os livros, a página onde você parou e as palavras guardadas ficam só no aparelho. O ReadNoir não tem servidor nem conta. O único link para fora é o do Google Tradutor, e só quando você toca nele.

## Limites

- Só abre EPUB sem proteção (DRM). PDF ainda não.
- A voz é a do aparelho: a qualidade muda de um para outro, e o som pode parar com a tela apagada.

## Por dentro

Uma página só, sem etapa de build: HTML, CSS e JavaScript.

| Arquivo | Para quê |
|---|---|
| `index.html` | O app inteiro |
| `instalar.js` | Botão de instalar e livros recebidos de outros apps |
| `sw.js` | Uso sem internet. Ao mudar qualquer arquivo, suba o número em `VERSAO` |
| `manifest.webmanifest` | Nome, ícone e menu Compartilhar |
| `livros/lista.json` | Livros que já vêm com o app. Aqui está vazia |

Para testar no computador: `python -m http.server` nesta pasta e abra `http://localhost:8000`.

## Créditos

- Letras [Literata](https://github.com/googlefonts/literata) e [Figtree](https://github.com/erikdkennedy/figtree): SIL Open Font License 1.1 (licenças em `fontes/`).
- [DOMPurify](https://github.com/cure53/DOMPurify) 3.5.0, que limpa o conteúdo dos livros antes de mostrar (licença em `vendor/`).
- A história de amostra, *The Missing Receipt*, foi escrita para este app.
