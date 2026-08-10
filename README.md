# SlideMD

> Transforme **markdown** em **apresentações de slides** — com exportação para **PDF** e **PPTX**.

SlideMD é uma plataforma web estática, compatível com **GitHub Pages**, que converte
um texto em markdown em uma apresentação de slides padronizada. Basta escrever o
conteúdo no editor, ver a pré-visualização ao vivo e exportar.

---

## Para que serve este repositório?

Este repositório contém o **SlideMD**, uma ferramenta que:

- Converte **markdown** em slides com layout automático
- Mantém um **tema visual padronizado** (cores, posições, molduras)
- Posiciona automaticamente subtítulos, textos, listas e imagens, **alternando lados** a cada slide
- Adiciona **marca d'água** ("CEIA - HLAGyn") e **numeração de páginas** automaticamente
- Gera o **slide de encerramento** ("Obrigado! / Alguma dúvida?") sozinho
- Exporta a apresentação completa para **PDF** e **PPTX** (sem limite de páginas)
- Roda como site estático, **sem backend**, hospedável gratuitamente no GitHub Pages

---

## Como usar

### Opção 1 — Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/CEIA-HLAgyn/slidemd.git
   cd slidemd
   ```
2. Abra `index.html` no navegador.

> Não há build, nem dependências para instalar — é HTML/CSS/JavaScript puro.

### Opção 2 — GitHub Pages

1. Faça push deste repositório para o GitHub.
2. Vá em **Settings → Pages**.
3. Em **Source**, selecione a branch `main` e a pasta `/ (root)`.
4. Salve. O site ficará disponível em:
   ```
   https://<seu-usuario>.github.io/slidemd/
   ```

---

## Guia dos arquivos

| Arquivo / Pasta | Descrição |
|-----------------|-----------|
| `index.html` | **Página principal (entry point).** Contém o editor de markdown (painel esquerdo), a pré-visualização de slides (painel direito) e os botões de exportação PDF/PPTX e upload de imagens. Carrega as bibliotecas via CDN. |
| `about.html` | Página "Sobre" — descreve o projeto, recursos e tecnologias usadas. |
| `contact.html` | Página "Contato" — informações da equipe e links do repositório. |
| `README.md` | **Este arquivo.** Guia geral do repositório, instruções de uso e deploy. |
| `MARKDOWN_TEMPLATE.md` | **Guia de autoria.** Explica todas as regras de markdown, sintaxe, estrutura de slides, posicionamento, imagens e tema. Inclui um template completo. |
| `CODE.md` | Especificação original do projeto (regras, tema, estrutura de saída). |
| `.gitignore` | Arquivos ignorados pelo Git (`.DS_Store`, `node_modules/`, etc.). |
| `assets/` | Pasta de recursos estáticos (CSS, JS e imagens). |
| `assets/css/styles.css` | **Estilos da aplicação e dos slides.** Define o tema (cores, fontes), o layout do editor, o posicionamento dos elementos nos slides (título, subtítulo, texto, listas, imagens), molduras polaroid, marca d'água e numeração. |
| `assets/js/main.js` | **Lógica principal.** Faz o parsing do markdown, renderiza os slides, controla a alternância de colunas, gerencia imagens carregadas, e implementa a exportação para PDF (html2canvas + jsPDF) e PPTX (pptxgenjs). |
| `assets/images/logo.svg` | Logotipo do SlideMD exibido no cabeçalho das páginas. |

---

## Como escrever slides

Aprenda a sintaxe completa no **[`MARKDOWN_TEMPLATE.md`](MARKDOWN_TEMPLATE.md)**.
Aqui está um resumo rápido:

```markdown
# Título da Apresentação
## Subtítulo

Equipe — Projeto

---

# Slide de Conteúdo

## Subtítulo do Slide

Texto com **negrito** e __itálico__.

- Item de lista
- Outro item

![foto](arquivo.png)
```

**Regras principais:**

- `#` → título (azul)
- `##` → subtítulo (azul claro)
- `**texto**` → negrito
- `__texto__` → itálico
- `- item` / `1. item` → listas (azul escuro)
- `---` → separa slides
- `![alt](arquivo.png)` → imagem (fazer upload no app)
- O primeiro slide é a **abertura** (centralizada)
- O último slide ("Obrigado!") é **gerado automaticamente**
- Nos slides do meio, subtítulo/texto e imagens **alternam de lado** a cada slide

---

## Tecnologias

| Biblioteca | Função |
|------------|--------|
| [marked.js](https://github.com/markedjs/marked) | Renderização de markdown |
| [html2canvas](https://html2canvas.hertzen.com/) | Captura de slides como imagem (para PDF) |
| [jsPDF](https://github.com/parallax/jsPDF) | Geração do arquivo PDF |
| [PptxGenJS](https://github.com/gitbrent/PptxGenJS) | Geração do arquivo PPTX |

Todas as bibliotecas são carregadas via **CDN** — não é necessário instalar nada.

---

## Estrutura do repositório

```
slidemd/
├── index.html                # Entry point (editor + preview + export)
├── about.html                # Página "Sobre"
├── contact.html              # Página "Contato"
├── README.md                 # Este arquivo
├── MARKDOWN_TEMPLATE.md      # Guia de autoria de slides
├── CODE.md                   # Especificação original
├── .gitignore                # Arquivos ignorados
└── assets/
    ├── css/
    │   └── styles.css        # Estilos da app e dos slides
    ├── js/
    │   └── main.js           # Parser, renderização e exportação
    └── images/
        └── logo.svg          # Logotipo
```

---

## Licença

Projeto desenvolvido no âmbito do **CEIA - HLAGyn**.
