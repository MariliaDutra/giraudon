# Axé Design System 🌿

> Para professoras de história e liturgia preta · Religiões de matriz afro

Um design system enraizado na estética e nos valores das religiões de matriz africana — Candomblé, Umbanda e demais tradições da diáspora. Cada escolha visual foi feita com intenção: cores da terra, tipografia literária, padrões geométricos e uma paleta dedicada aos orixás.

---

## Estrutura do Projeto

```
axe-design-system/
├── index.html              # Documentação visual completa
├── tokens/
│   ├── tokens.css          # Variáveis CSS (cores, tipografia, espaçamentos)
│   └── typography.css      # Classes utilitárias de texto
├── components/
│   ├── buttons.css         # Botões — 5 variantes
│   ├── badges.css          # Tags e badges temáticos
│   ├── cards.css           # Cards de aula, citação e orixá
│   ├── forms.css           # Inputs, selects, checkboxes
│   ├── feedback.css        # Toast, progress bar, alertas
│   └── orixas.css          # Sistema de cores dos orixás
├── patterns/
│   └── patterns.css        # Padrões geométricos afro-diaspóricos
└── docs/
    └── nav.js              # Navegação dinâmica da documentação
```

---

## Como Usar

### 1. Abrir a documentação

Abra `index.html` diretamente no navegador. Não é necessário servidor local.

### 2. Usar em um projeto

Importe os arquivos que precisar no seu HTML:

```html
<!-- Tokens (obrigatório — base de tudo) -->
<link rel="stylesheet" href="tokens/tokens.css" />
<link rel="stylesheet" href="tokens/typography.css" />

<!-- Componentes (importe conforme necessidade) -->
<link rel="stylesheet" href="components/buttons.css" />
<link rel="stylesheet" href="components/badges.css" />
<link rel="stylesheet" href="components/cards.css" />
<link rel="stylesheet" href="components/forms.css" />
<link rel="stylesheet" href="components/feedback.css" />
<link rel="stylesheet" href="components/orixas.css" />
```

---

## Paleta de Cores

| Nome | Hex | Variável |
|------|-----|----------|
| Noite de Terra | `#2C1A0E` | `--terra-900` |
| Terra Profunda | `#4A2E1A` | `--terra-800` |
| Barro | `#8C5A34` | `--terra-600` |
| Ocre Quente | `#C4884A` | `--terra-400` |
| Ouro Velho | `#D4A017` | `--ocre-400` |
| Musgo Sagrado | `#2D4A2D` | `--musgo-700` |
| Folhagem | `#4A7C59` | `--musgo-500` |
| Mogno | `#7C3D3D` | `--mogno-500` |
| Areia (fundo) | `#F5ECD7` | `--areia` |

---

## Tipografia

| Fonte | Uso | Peso |
|-------|-----|------|
| **Fraunces** | Títulos, display, citações | 300 (italic), 500, 700 |
| **Space Grotesk** | Corpo, labels, UI | 300, 400, 500 |

As fontes são carregadas via Google Fonts — necessita conexão com internet.

---

## Paleta dos Orixás

Cada orixá tem sua paleta própria, usada em badges, cards e seções temáticas:

| Orixá | Cores | Classe |
|-------|-------|--------|
| Exu | Preto · Vermelho | `.ox-exu` / `.badge-exu` |
| Ogum | Azul · Ferro | `.ox-ogum` / `.badge-ogum` |
| Xangô | Vermelho · Branco | `.ox-xango` / `.badge-xango` |
| Oxóssi | Verde · Mata | `.ox-oxossi` / `.badge-oxossi` |
| Oxum | Dourado · Amarelo | `.ox-oxum` / `.badge-oxum` |
| Iemanjá | Azul · Branco | `.ox-iemanja` / `.badge-iemanja` |

---

## Componentes

### Botões

```html
<button class="btn btn-primary">Iniciar Aula</button>
<button class="btn btn-secondary">Saiba Mais</button>
<button class="btn btn-ocre">Salvar Conteúdo</button>
<button class="btn btn-ghost">Cancelar</button>

<!-- Tamanhos -->
<button class="btn btn-primary btn-sm">Pequeno</button>
<button class="btn btn-primary btn-lg">Grande</button>
```

### Badges

```html
<span class="badge badge-terra">Candomblé</span>
<span class="badge badge-ocre">Liturgia</span>
<span class="badge badge-musgo">Natureza</span>
<span class="badge badge-cobre">Ancestralidade</span>

<!-- Orixás -->
<span class="badge badge-oxum">Oxum</span>
<span class="badge badge-iemanja">Iemanjá</span>
```

### Card de Aula

```html
<div class="card-aula">
  <div class="card-aula-header">
    <div class="card-icon">🌿</div>
    <div>
      <div class="card-title">Título da Aula</div>
      <div class="card-subtitle">Módulo · Tema</div>
    </div>
  </div>
  <div class="card-aula-body">
    <p>Descrição da aula...</p>
  </div>
  <div class="card-aula-footer">
    <span class="badge badge-musgo">Categoria</span>
    <button class="btn btn-primary btn-sm">Ver Aula →</button>
  </div>
</div>
```

### Formulário

```html
<label class="form-label">Nome da Estudante</label>
<input class="form-input" type="text" placeholder="Digite seu nome...">

<label class="form-label">Mensagem</label>
<textarea class="form-input" rows="3"></textarea>
```

### Tipografia

```html
<h1 class="text-display">Título Principal</h1>
<p class="text-display-italic">Citação ou verso ancestral</p>
<h2 class="text-heading">Subtítulo de Seção</h2>
<p class="text-body">Texto corrido de conteúdo...</p>
<span class="text-caption">Nota de rodapé ou legenda</span>
```

---

## Padrões Geométricos

Os padrões são SVG inline e podem ser usados como texturas de fundo:

- **Losangos Kente** — inspirado nos tecidos Kente de Gana
- **Ziguezague Sagrado** — linhas entrecruzadas em verde e dourado
- **Cruz de Oxalá** — grade com círculos em fundo escuro

---

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (pode ser público ou privado)
2. Faça upload de todos os arquivos desta pasta
3. Vá em **Settings → Pages**
4. Em **Source**, selecione **Deploy from a branch → main → / (root)**
5. Aguarde alguns minutos — o site estará disponível em:
   `https://seu-usuario.github.io/nome-do-repositorio/`

---

## Axé

> *Axé é o que flui, o que transforma, o que persiste.*

Design System criado com cuidado e intenção para honrar a memória viva da diáspora africana.
