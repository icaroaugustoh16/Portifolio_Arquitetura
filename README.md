# Rodrigo Pellenz - Portfólio de Arquitetura

Um site de portfólio moderno, responsivo e elegante projetado para arquitetos e escritórios de arquitetura. Desenvolvido com foco em estética visual, animações suaves e uma experiência excepcional do usuário em todos os dispositivos.

![Portfolio Preview](https://img.shields.io/badge/Status-Produção-success) ![License](https://img.shields.io/badge/Licença-MIT-blue.svg) ![Mobile](https://img.shields.io/badge/Mobile-Otimizado-green.svg)

## ✨ Recursos

### 🎨 Design
- **Design Limpo e Profissional** - Estética minimalista que coloca o foco no seu trabalho
- **Suporte a Modo Escuro** - Toggle suave entre tema claro/escuro com preferências persistentes
- **Animações Premium** - Animações de scroll e transições powered por GSAP
- **Layout Responsivo** - Completamente otimizado para mobile, tablet e desktop
- **Cursor Personalizado** - Cursor elegante com efeitos de hover (apenas desktop)

### 📱 Abordagem Mobile-First
- **Otimizado para Toque** - Alvos de toque mínimos de 48px para facilitar o toque
- **Rolagem Suave** - Rolagem por toque acelerada por hardware
- **Layout Adaptativo** - Layouts de coluna única para dispositivos móveis
- **Performance Otimizada** - Lazy loading e animações otimizadas

### 🏗️ Recursos do Portfólio
- **Seção de Currículo/Resumo** - Exibição de currículo estilo timeline profissional
- **Galeria de Projetos** - Portfólio categorizado com funcionalidade de filtro
- **Integração GLightbox** - Lightbox bonito para imagens de projetos
- **Carrossel de Depoimentos** - Depoimentos de clientes powered por Swiper
- **Formulário de Contato** - Formulário validado com máscara de telefone brasileiro
- **Barra de Estatísticas** - Contadores animados para conquistas
- **Links Sociais** - Integração com LinkedIn, Instagram, Behance

### ⚡ Performance
- **Animações GSAP** - Biblioteca de animação padrão da indústria
- **Lazy Loading** - Imagens carregam conforme você rola a página
- **CSS Otimizado** - CSS custom properties para tematização
- **JavaScript Mínimo** - Vanilla JS, sem frameworks pesados

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Marcação semântica
- **CSS3** - Custom properties, Grid, Flexbox, animações
- **JavaScript (ES6+)** - Recursos modernos do JavaScript
- **GSAP** - Biblioteca profissional de animação
- **Swiper** - Slider touch para depoimentos
- **GLightbox** - Galeria lightbox de imagens
- **Google Fonts** - Inter, Syne, Cormorant Garamond

## 📦 Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seuusuario/portfolio.git
   cd portfolio
   ```

2. **Abra o projeto**
   Simplesmente abra o `index.html` no seu navegador, ou use um servidor local:

   ```bash
   # Usando Python 3
   python -m http.server 8000

   # Usando Node.js (npx)
   npx serve

   # Usando PHP
   php -S localhost:8000
   ```

3. **Acesse o portfólio**
   Navegue até `http://localhost:8000` no seu navegador

## 🚀 Uso

### Personalização

#### 1. **Informações Pessoais**
Edite `index.html` para atualizar seus dados pessoais:
- Nome, título e informações de contato (linhas ~78-80, ~199-209)
- Número de registro CAU/RS
- Links das redes sociais

#### 2. **Seção de Currículo**
Atualize a seção de currículo no `index.html`:
- **Experiência** (linhas ~258-298)
- **Educação** (linhas ~364-377)
- **Habilidades** (linhas ~305-360)
- **Informações de contato** (linhas ~217-241)

#### 3. **Projetos do Portfólio**
Adicione seus projetos na seção de portfólio (linhas ~401-494):
```html
<div class="portfolio-item reveal" data-category="residencial">
  <a href="sua-imagem.jpg" class="portfolio-image-link glightbox">
    <img src="sua-miniatura.jpg" alt="Nome do Projeto">
  </a>
  <div class="portfolio-overlay">
    <span>Categoria</span>
    <h4>Nome do Projeto</h4>
  </div>
</div>
```

#### 4. **Esquema de Cores**
Modifique as propriedades customizadas CSS no `styles.css` (linhas ~7-33):
```css
:root {
  --color-primary: #8B7355;      /* Cor de destaque principal */
  --color-gold: #C9A962;          /* Detalhes dourados */
  /* ... outras cores */
}
```

#### 5. **Formulário de Contato**
Atualize a ação do formulário no `script.js` (linha ~576) para integrar com seu serviço de email:
- Formspree
- EmailJS
- Netlify Forms
- Ou qualquer outro serviço backend

## 🎨 Guia de Personalização

### Mudando Cores
O portfólio usa CSS custom properties para facilitar a tematização. Variáveis de cores principais:

```css
/* Cores Primárias */
--color-primary: #8B7355;      /* Marrom/Terra */
--color-accent: #A89073;        /* Marrom claro */
--color-gold: #C9A962;          /* Detalhes dourados */

/* Cinzas Neutros */
--color-black: #0A0908;         /* Mais escuro */
--color-charcoal: #1C1817;      /* Escuro */
--color-white: #FFFFFF;         /* Mais claro */
```

### Tipografia
Três famílias de fontes são utilizadas:
- **Inter** - Fonte principal da interface
- **Syne** - Títulos de destaque
- **Cormorant Garamond** - Alternativa elegante para títulos

Mude as fontes no `styles.css` (linhas ~35-36).

### Animações
As animações são controladas por GSAP e CSS. Para desativar:
- Remova as chamadas de script GSAP do `script.js`
- Comente as classes de animação (`.reveal`, `.fade-up`, etc.)

## 📱 Otimização Mobile

O portfólio é completamente responsivo com breakpoints em:
- **1200px** - Notebooks pequenos
- **1024px** - Tablets (paisagem)
- **768px** - Tablets (retrato) & notebooks pequenos
- **480px** - Celulares

### Recursos Específicos para Mobile
- Botões com altura mínima de 48px amigáveis ao toque
- Rolagem horizontal para filtros de categoria
- Layouts de coluna única
- Tamanhos de fonte otimizados
- Efeitos de hover desativados em dispositivos touch

## 🌐 Suporte a Navegadores

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Opera 76+

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👤 Autor

**Rodrigo Pellenz**
- Arquitetura e Urbanismo
- CAU/RS: A000000-0
- Website: [rodrigopellenz.com.br](https://rodrigopellenz.com.br)

## 🙏 Créditos

### Bibliotecas e Recursos
- **GSAP** - Plataforma de animação da GreenSock
- **Swiper** - Slider touch da Swiper Team
- **GLightbox** - Galeria lightbox da Biati Digital
- **Google Fonts** - Inter, Syne, Cormorant Garamond
- **Unsplash** - Imagens de demonstração

### Imagens
Imagens de demonstração são do Unsplash. Substitua pelas suas próprias fotografias arquitetônicas:
- [Imagem Hero](https://unsplash.com/photos/@1600585154340-be6161a56a0c)
- [Foto de Perfil](https://unsplash.com/photos/@1507003211169-0a1dd7228f2d)

## 🤝 Contribuindo

Contribuições, issues e solicitações de recursos são bem-vindas!

1. Fork o projeto
2. Crie sua branch de feature (`git checkout -b feature/RecursoIncrivel`)
3. Commit suas mudanças (`git commit -m 'Adiciona algum RecursoIncrivel'`)
4. Push para a branch (`git push origin feature/RecursoIncrivel`)
5. Abra um Pull Request

## 📧 Contato

Para dúvidas ou sugestões:
- Email: contato@rodrigopellenz.com.br
- WhatsApp: (51) 99999-9999
- LinkedIn: [Rodrigo Pellenz](https://linkedin.com/in/rodrigopellenz)
- Instagram: [@rodrigo.pellenz.arq](https://instagram.com/rodrigo.pellenz.arq)

## ⭐ Mostre seu Apoio

Se este projeto ajudou você, considere dar uma estrela no GitHub!

---

**Feito com ❤️ para arquitetos que querem exibir seus trabalhos lindamente**
