# thiago-portfolio

# 🚀 Portfólio Pessoal - Thiago Mateus

Portfólio académico pessoal desenvolvido de raiz, focado em apresentar a minha trajetória como estudante de Ciência da Computação, projetos desenvolvidos e competências técnicas. O projeto adota uma identidade visual moderna em **dark mode**, com detalhes em neon (vermelho/rosa e roxo) e um design totalmente responsivo.

---

## 🛠️ Tecnologias e Tecnologias Utilizadas

O projeto foi construído utilizando tecnologias web fundamentais (Vanilla), sem o uso de frameworks externos, garantindo total controlo sobre a performance e o código base:

### 1. HTML5 (Estrutura)

- **Marcação Semântica:** Utilização de tags estruturais (`header`, `main`, `section`, `footer`) para melhor acessibilidade e SEO.
- **Secções principais:**
  - `Início`: Apresentação pessoal e chamada para ação (_call to action_).
  - `Sobre Mim`: Breve biografia académica e profissional acompanhada de imagem de perfil.
  - `Habilidades`: Grade visual organizada com os ícones das tecnologias dominadas (HTML, CSS, JavaScript, Python, C# e SQL Server).
  - `Projetos`: Vitrine interativa com cartões dos principais desenvolvimentos (Portfólio, Calculadora e Lista de Tarefas).
  - `Rodapé`: Links diretos para redes sociais (GitHub, LinkedIn, Instagram, WhatsApp) e contacto por e-mail.

### 2. CSS3 (Estilização e Design)

- **Identidade Visual:** Paleta de cores personalizada com fundo escuro (`#0d0a12`), cartões em tom contrastante (`#15101d`) e destaques em gradiente neon (`#ff2a55` e `#b000ff`).
- **Layouts Modernos:** Uso intensivo de **Flexbox** para alinhamentos fluidos e centralização de elementos.
- **Efeitos e Transições:** Transições suaves de _hover_ (`transform: translateY` e sombras com efeito de brilho/glow).
- **Bordas em Gradiente:** Aplicação avançada de `background-origin` e `background-clip` para contornos com gradiente linear nos cartões de projetos.
- **Responsividade (Media Queries):** Adaptação completa de layouts para tablets e telemóveis, garantindo que o menu, as imagens e os cartões se reajustem perfeitamente a diferentes ecrãs.

### 3. JavaScript (Interatividade)

- **Cabeçalho Fixo & Scroll Suave:** Menu fixo no topo com rolagem suave (`scroll-behavior: smooth`) ao navegar pelas secções.
- **Scroll Spy dinâmico:** Monitorização da posição do scroll na página através de eventos do DOM (`window.scrollY`) para detetar a secção visível no momento e atualizar automaticamente a classe `.ativo` no menu de navegação.

---

## 📂 Estrutura de Ficheiros

```text
thiago-portfolio/
│
├── index.html       # Página principal estruturada em HTML5
├── style.css        # Folha de estilos e regras de responsividade
├── script.js        # Lógica de interatividade (Scroll Spy)
└── imgs/            # Pasta contendo os ícones e imagens do projeto
```
