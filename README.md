# Chaveiro Codificado - Landing Page

Landing page estática, responsiva e otimizada para anúncios (Google Ads / Instagram Ads) do Chaveiro Codificado.

## 📋 Características

- ✅ **100% Estático**: HTML, CSS e JavaScript puros — sem frameworks, sem backend
- ✅ **Mobile-First**: Otimizado para dispositivos móveis (maioria do tráfego de anúncio)
- ✅ **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Performance**: Página leve e rápida para melhor Quality Score em anúncios
- ✅ **GitHub Pages Ready**: Pronto para publicar diretamente
- ✅ **Identidade Visual**: Fundo escuro, destaque dourado/amarelo, prova social em verde
- ✅ **CTAs Integrados**: Botão fixo, flutuante e em múltiplas seções — todos apontam para WhatsApp

## 📁 Estrutura de Arquivos

```
chaveiro-codificado/
├── index.html          # Arquivo HTML principal
├── styles.css          # Estilos CSS (responsivo, mobile-first)
├── script.js           # JavaScript puro (interações, otimizações)
└── README.md           # Este arquivo
```

## 🚀 Como Publicar no GitHub Pages

### Opção 1: Criar um novo repositório

1. **Crie um repositório no GitHub** com o nome `chaveiro-codificado` (ou outro nome de sua preferência)

2. **Clone o repositório localmente**:
   ```bash
   git clone https://github.com/seu-usuario/chaveiro-codificado.git
   cd chaveiro-codificado
   ```

3. **Copie os arquivos** (`index.html`, `styles.css`, `script.js`) para a pasta do repositório

4. **Faça o commit e push**:
   ```bash
   git add .
   git commit -m "Initial commit: landing page Chaveiro Codificado"
   git push origin main
   ```

5. **Ative GitHub Pages**:
   - Vá para **Settings** → **Pages**
   - Em "Source", selecione **main** (ou a branch que você usa)
   - Clique em **Save**
   - Aguarde alguns minutos e acesse `https://seu-usuario.github.io/chaveiro-codificado`

### Opção 2: Usar um repositório `username.github.io`

Se você quer que o site seja acessível diretamente em `https://seu-usuario.github.io`:

1. **Crie um repositório** com o nome exato: `seu-usuario.github.io`

2. **Clone e adicione os arquivos** (mesmo processo acima)

3. **Acesse** em `https://seu-usuario.github.io` (sem nome de repositório na URL)

## 🎨 Identidade Visual

| Elemento | Cor | Código |
|----------|-----|--------|
| Fundo | Preto/Cinza escuro | `#1a1a1a` / `#0f0f0f` |
| Destaque/CTA | Dourado/Amarelo | `#ffd700` |
| Prova Social | Verde | `#10b981` |
| Texto Principal | Branco | `#ffffff` |
| Texto Secundário | Cinza claro | `#e5e5e5` |

## 📱 Responsividade

A página foi desenvolvida com **mobile-first** e funciona perfeitamente em:

- **Mobile** (até 480px): Layout single-column, otimizado para toque
- **Tablet** (481px a 768px): Grid adaptável
- **Desktop** (acima de 768px): Layout completo com múltiplas colunas

## 🔗 Links e CTAs

Todos os botões de CTA apontam para:
```
https://wa.me/5562981650264?text=Vim%20do%20anúncio%2C%20preciso%20de%20ajuda%20com%20chave
```

**Locais dos CTAs:**
- Header fixo (topo)
- Hero section (principal)
- CTA final (antes do footer)
- Botão flutuante (canto inferior direito em mobile)

## ⚡ Performance

A página foi otimizada para:

- **Carregamento rápido**: Sem bibliotecas pesadas, CSS e JS minificados
- **Lighthouse Score**: Objetivo de 90+ em Performance
- **Quality Score em Anúncios**: Página leve melhora o score do Google Ads

### Técnicas de Otimização Aplicadas:

- CSS crítico inline (quando aplicável)
- Lazy loading de imagens (estrutura pronta)
- Prefetch de recursos externos
- Respeita preferência de motion reduzido (acessibilidade)
- Sem render-blocking resources

## 🔧 Customizações Futuras

Se precisar fazer alterações:

### Mudar a cor dourada:
Edite em `styles.css`:
```css
:root {
    --color-gold: #ffd700;      /* Mude para a cor desejada */
    --color-gold-hover: #ffed4e;
}
```

### Adicionar mais serviços:
Adicione um novo `<div class="service-card">` em `index.html` dentro de `.services-grid`

### Mudar o número de WhatsApp:
Procure por `62 98165-0264` ou `wa.me/5562981650264` e substitua em todos os locais

### Adicionar Google Analytics:
Adicione o script do Google Analytics antes de `</body>` em `index.html`

## 📊 Seções da Página

1. **Header Fixo**: Logo + Botão WhatsApp (sempre visível)
2. **Hero**: Headline, subheadline, linha de confiança e CTA principal
3. **Categorias de Serviço**: 7 cards com os principais serviços
4. **Diferenciais**: 4 pontos-chave do negócio
5. **Prova Social**: Rating 4.9 do Google (destaque em verde)
6. **Área de Atendimento**: Cobertura geográfica
7. **CTA Final**: Chamada final para ação
8. **Footer**: Informações de contato e redes sociais
9. **Botão Flutuante**: WhatsApp sempre acessível (mobile)

## 🌐 Domínios Recomendados

Você pode apontar um domínio customizado para o GitHub Pages:

1. Compre um domínio (ex: `chaveirocodificado.com.br`)
2. Configure os DNS records para apontar para GitHub Pages
3. Em **Settings** → **Pages**, adicione o domínio customizado

## 📝 Notas Importantes

- A página é **100% estática** e funciona offline
- Não há backend, banco de dados ou servidor necessário
- Todos os links de WhatsApp abrem em nova aba
- A página é **otimizada para anúncios** (rápida, mobile-first, clara)
- Sem cookies ou tracking (apenas estrutura para Google Analytics, se desejar adicionar)

## 🎯 Próximos Passos

1. ✅ Publicar no GitHub Pages
2. ✅ Testar em diferentes dispositivos e navegadores
3. ✅ Configurar Google Analytics (opcional)
4. ✅ Criar campanhas de anúncio (Google Ads / Instagram Ads)
5. ✅ Monitorar performance e conversões

## 📞 Suporte

Para dúvidas sobre a landing page, consulte:
- Documentação do GitHub Pages: https://pages.github.com/
- Guia de responsividade: https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design

---

**Desenvolvido para**: Chaveiro Codificado  
**Data**: 2024  
**Status**: Pronto para publicação
