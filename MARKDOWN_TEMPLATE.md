# SlideMD — Markdown Template

Este documento descreve **todas as regras** de formatação markdown aceitas pelo SlideMD
e como estruturar uma apresentação de slides completa. Use este arquivo como referência
e como ponto de partida para criar suas próprias apresentações.

---

## Índice

1. [Sintaxe Suportada](#1-sintaxe-suportada)
   - [Título](#título--)
   - [Subtítulo](#subtítulo---)
   - [Texto](#texto)
   - [Texto em negrito](#texto-em-negrito)
   - [Texto em itálico](#texto-em-itálico)
   - [Listas não ordenadas](#listas-não-ordenadas--)
   - [Listas ordenadas](#listas-ordenadas-1-)
   - [Separador de slides](#separador-de-slides---)
   - [Imagens](#imagens-img)
2. [Estrutura de uma Apresentação](#2-estrutura-de-uma-apresentação)
   - [Slide de Abertura (intro)](#slide-de-abertura-intro)
   - [Slides de Conteúdo (normais)](#slides-de-conteúdo-normais)
   - [Slide de Encerramento (outro)](#slide-de-encerramento-outro)
3. [Regras de Posicionamento](#3-regras-de-posicionamento)
4. [Regras de Imagens](#4-regras-de-imagens)
5. [Marcas d'Água e Numeração](#5-marcas-dágua-e-numeração)
6. [Tema e Cores](#6-tema-e-cores)
7. [Como Adicionar Imagens no App](#7-como-adicionar-imagens-no-app)
8. [Template Completo](#8-template-completo)

---

## 1. Sintaxe Suportada

### Título `#`

Use `#` seguido de um espaço para definir o título do slide.

```markdown
# Título do Slide
```

- Em **slides normais**, o título aparece no **canto superior esquerdo** em **azul**.
- Nos **slides de abertura e encerramento**, o título aparece **centralizado** em **azul** e em maior tamanho.

> Cada slide deve ter no máximo **um** título.

---

### Subtítulo `##`

Use `##` seguido de um espaço para definir o subtítulo do slide.

```markdown
## Subtítulo do Slide
```

- Em **slides normais**, o subtítulo aparece em **azul claro**, posicionado no lado
  esquerdo ou direito (alternando a cada slide — veja [Regras de Posicionamento](#3-regras-de-posicionamento)).
- Nos **slides de abertura e encerramento**, o subtítulo aparece **centralizado**, logo abaixo do título.

> Cada slide deve ter no máximo **um** subtítulo.

---

### Texto

Qualquer linha que não seja um título, subtítulo, lista, imagem ou separador é tratada
como texto de corpo.

```markdown
Este é um parágrafo de texto de exemplo.
```

- Em **slides normais**, o texto aparece em **azul escuro quase preto**, abaixo do
  subtítulo (no mesmo lado), com tamanho de fonte intermediário.
- Parágrafos consecutivos são tratados como blocos de texto separados.

---

### Texto em negrito

Use `**` para cercar o texto que deve aparecer em **negrito**.

```markdown
**Este texto aparece em negrito**
```

O negrito pode ser usado dentro de qualquer bloco de texto, subtítulo ou item de lista:

```markdown
O tempo foi reduzido em **70%** comparado ao método manual.
```

---

### Texto em itálico

Use `__` (duplo underscore) para cercar o texto que deve aparecer em *itálico*.

```markdown
__Este texto aparece em itálico__
```

> **Atenção:** o SlideMD usa `__texto__` para itálico (não o `_` único do markdown padrão).
> Isto segue a especificação em `CODE.md`.

O itálico pode ser combinado com negrito dentro de um mesmo bloco de texto:

```markdown
Este é um texto com **negrito** e __itálico__ misturados.
```

---

### Listas não ordenadas `-`

Use `-` (hífen) seguido de um espaço para criar itens de lista não ordenada.

```markdown
- Primeiro item
- Segundo item
- Terceiro item
```

- As listas aparecem em **azul escuro** (não quase preto), com marcadores (`•`).
- Em slides normais, a lista é posicionada abaixo do texto (ou entre textos), no mesmo
  lado do subtítulo.

> Você também pode usar `*` no lugar de `-` para itens de lista.

---

### Listas ordenadas `1.`

Use números seguidos de `.` e um espaço para criar listas ordenadas.

```markdown
1. Primeiro passo
2. Segundo passo
3. Terceiro passo
```

- As listas ordenadas aparecem em **azul escuro**, com numeração automática.
- O número exato escrito não importa — a numeração é regenerada automaticamente
  (escrever `1. 1. 1.` também funciona, mas recomenda-se usar números sequenciais
  por legibilidade).

---

### Separador de slides `---`

Use uma linha contendo apenas `---` para separar um slide do próximo.

```markdown
Conteúdo do slide um
---
Conteúdo do slide dois
```

Cada bloco entre separadores vira um slide independente.
O primeiro bloco é sempre o **slide de abertura**. O último bloco de conteúdo escrito
pelo usuário é seguido automaticamente pelo **slide de encerramento** (gerado pelo app).

> Linhas em branco antes e depois do `---` são ignoradas. Blocos totalmente vazios são
> descartados.

---

### Imagens `![]()`

Use a sintaxe de imagem do markdown para inserir imagens.

```markdown
![descrição](nome-do-arquivo.png)
```

- O texto entre colchetes `[...]` é a descrição alternativa (ignorada na renderização visual).
- O texto entre parênteses `(...)` é o **nome do arquivo** da imagem carregada no app
  (veja [Como Adicionar Imagens](#7-como-adicionar-imagens-no-app)).

Uma slide pode conter **uma ou várias imagens**:

```markdown
![grafico1](grafico1.png)
![grafico2](grafico2.png)
```

- **Uma imagem:** exibida em tamanho maior com largura/altura travadas, em moldura estilo polaroid.
- **Múltiplas imagens:** exibidas em grade, cada uma com largura/altura menores e travadas.

> As imagens são sempre posicionadas no lado oposto ao subtítulo/texto (alternando a
> cada slide). Veja [Regras de Imagens](#4-regras-de-imagens).

---

## 2. Estrutura de uma Apresentação

Toda apresentação segue esta estrutura:

```
[ Slide de Abertura (intro) ]
        |
        v
[ Slides de Conteúdo (normais) ]
        |
        v
[ Slide de Encerramento (outro) ]  <-- gerado automaticamente
```

### Slide de Abertura (intro)

O **primeiro bloco** do markdown é sempre o slide de abertura. Ele deve conter:

```markdown
# Título da Apresentação
## Subtítulo da Apresentação

Nomes dos autores / equipe
Nome do projeto — CEIA/HLAGyn
```

**Regras do slide de abertura:**

| Elemento | Posição | Cor |
|----------|---------|-----|
| Título (`#`) | Centralizado, meio vertical da página | Azul |
| Subtítulo (`##`) | Centralizado, logo abaixo do título | Azul claro |
| Texto de rodapé | Centralizado, parte inferior da página | Cinza claro |

> O **texto de rodapé** (linhas de texto comum após o subtítulo) contém os nomes da
> equipe e do projeto. Ele também é **reutilizado automaticamente** no slide de
> encerramento.

**Exemplo:**

```markdown
# Apresentação do SlideMD
## Do Markdown aos Slides

Henrique Silva, Maria Santos, João Oliveira
Projeto SlideMD — CEIA/HLAGyn
```

---

### Slides de Conteúdo (normais)

Todos os blocos entre o primeiro e o último são slides de conteúdo. Cada um pode
conter: título, subtítulo, texto, listas e imagens — combinados livremente.

```markdown
# Título do Slide

## Subtítulo

Texto explicativo do slide com **negrito** e __itálico__.

- Item de lista um
- Item de lista dois
- Item de lista três

![diagrama](diagrama.png)
```

**Regras dos slides normais:**

| Elemento | Posição | Cor |
|----------|---------|-----|
| Título (`#`) | Sempre no canto superior esquerdo | Azul |
| Subtítulo (`##`) | Lado esquerdo ou direito (alterna) | Azul claro |
| Texto | Mesmo lado do subtítulo, abaixo dele | Azul escuro quase preto |
| Listas | Mesmo lado do subtítulo, abaixo do texto | Azul escuro |
| Imagens | Lado oposto ao subtítulo | Moldura polaroid |

---

### Slide de Encerramento (outro)

O slide de encerramento é **gerado automaticamente** — você **não** precisa escrevê-lo.

Ele sempre contém:

```markdown
# Obrigado!
## Alguma dúvida?

[mesmo texto de rodapé do slide de abertura]
```

**Regras do slide de encerramento:**

| Elemento | Posição | Cor |
|----------|---------|-----|
| Título "Obrigado!" | Centralizado, meio vertical | Azul |
| Subtítulo "Alguma dúvida?" | Centralizado, logo abaixo | Azul claro |
| Rodapé | Centralizado, parte inferior | Cinza claro |

> O texto de rodapé é copiado do slide de abertura. Se o slide de abertura não tiver
> texto de rodapé, o encerramento não terá rodapé.

---

## 3. Regras de Posicionamento

Em slides normais, o conteúdo é dividido em **duas colunas**:

1. **Coluna de texto** — subtítulo, texto e listas
2. **Coluna de imagens** — todas as imagens do slide

A cada slide, as colunas **trocam de lado**:

| Slide | Subtítulo/Texto/Listas | Imagens |
|-------|------------------------|---------|
| 2º slide | Esquerda | Direita |
| 3º slide | Direita | Esquerda |
| 4º slide | Esquerda | Direita |
| 5º slide | Direita | Esquerda |
| ... | (continua alternando) | ... |

> **Importante:** o título está **sempre** no canto superior esquerdo, independente da
> alternância. A alternância afeta apenas o subtítulo, o texto, as listas e as imagens.

Se um slide não tiver imagens, a coluna de texto ocupa toda a largura. Se não tiver
texto/subtítulo, apenas as imagens são exibidas.

---

## 4. Reggras de Imagens

- As imagens aparecem sempre em moldura estilo **polaroid** (borda branca com sombra suave).
- A largura e altura de cada imagem são **sempre travadas** (fixed) — a imagem é
  redimensionada para caber nessas dimensões mantendo a proporção (`object-fit: contain`).
- **Uma imagem por slide:** dimensões maiores (420 × 315 px).
- **Múltiplas imagens por slide:** dispostas em grade, dimensões menores (200 × 150 px).
- As imagens ficam na coluna oposta ao subtítulo/texto, centralizadas verticalmente.

> As imagens são referenciadas pelo **nome do arquivo** carregado no app (ex.: `foto.png`).
> Veja [Como Adicionar Imagens](#7-como-adicionar-imagens-no-app).

---

## 5. Marcas d'Água e Numeração

Todos os slides — sem exceção — recebem automaticamente:

| Elemento | Posição | Cor |
|----------|---------|-----|
| Texto "CEIA - HLAGyn" | Canto superior esquerdo | Cinza claro |
| Número da página (`n / total`) | Canto inferior direito | Cinza claro |

Estes elementos são adicionados pelo app automaticamente. Você **não** precisa (e
**não deve**) escrevê-los no markdown.

---

## 6. Tema e Cores

| Elemento | Cor | Hex |
|----------|-----|-----|
| Títulos | Azul | `#1a5fb4` |
| Subtítulos | Azul claro | `#3584e4` |
| Texto de corpo | Azul escuro quase preto | `#131e29` |
| Listas | Azul escuro | `#1e3a5f` |
| Rodapé (intro/outro) | Cinza claro | `#999999` |
| Marca d'água / numeração | Cinza claro | `#b8b8b8` |
| Fundo | Branco | `#ffffff` |

**Não há:** bordas, gradientes, ou qualquer elemento visual além dos enumerados acima.

---

## 7. Como Adicionar Imagens no App

Como o SlideMD roda no navegador e é compatível com GitHub Pages (estático, sem
backend), as imagens são carregadas localmente via **upload de arquivo**:

1. No editor, clique em **"Adicionar Imagens"** no canto superior direito.
2. Selecione um ou mais arquivos de imagem do seu computador.
3. As imagens aparecem na lista inferior com seus nomes.
4. No markdown, referencie cada imagem pelo **nome exato do arquivo**:

```markdown
![descrição](nome-exato-do-arquivo.png)
```

> O nome no markdown deve ser **idêntico** ao nome do arquivo carregado
> (incluindo a extensão). Se a imagem não for encontrada, um placeholder aparece
> no lugar.

**Para remover uma imagem**, clique no `×` ao lado do nome na lista de imagens.

---

## 8. Template Completo

Copie o bloco abaixo como ponto de partida. Ele demonstra **todas as regras**
descritas neste documento:

```markdown
# Título da Apresentação
## Subtítulo da Apresentação

Nomes dos autores
Projeto — CEIA/HLAGyn

---

# Primeiro Slide de Conteúdo

## O Problema

A apresentação manual de slides consome muito tempo e **padronizar o visual** é difícil.

- Dificuldade de manter consistência
- Ferramentas pagas e complexas
- Baixa reprodutibilidade

1. Coletar requisitos
2. Escrever conteúdo em markdown
3. Exportar para PDF/PPTX

---

# Segundo Slide de Conteúdo

## A Solução

![diagrama](diagrama.png)

__Texto em itálico__ explicando o fluxo de funcionamento da plataforma.

- Markdown simples como entrada
- Layout automático e padronizado

---

# Terceiro Slide de Conteúdo

## Resultados

![grafico1](grafico1.png)
![grafico2](grafico2.png)

**Tempo reduzido em 70%** comparado à edição manual.

---

# Conclusão

## Próximos Passos

- Ampliar a biblioteca de temas
- Suporte a gráficos nativos
- Integração com repositórios Git
```

> O slide de encerramento ("Obrigado! / Alguma dúvida?") será **adicionado
> automaticamente** — não o escreva.

---

## Resumo Rápido

| Você escreve... | O SlideMD faz... |
|-----------------|-------------------|
| `# Título` | Título azul (sup. esq. em normais; centro em intro/outro) |
| `## Subtítulo` | Subtítulo azul claro (alterna lado em normais; centro em intro/outro) |
| Texto simples | Texto azul escuro abaixo do subtítulo |
| `**negrito**` | Negrito no texto |
| `__itálico__` | Itálico no texto |
| `- item` / `1. item` | Lista azul escuro abaixo do texto |
| `---` | Separa slides |
| `![alt](arquivo.png)` | Imagem polaroid no lado oposto ao texto |
| *(nada)* | Gera slide "Obrigado! / Alguma dúvida?" automaticamente |
