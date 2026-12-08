# Açaí Dez!

Site institucional e cardápio responsivo feito com HTML, CSS e JavaScript puro. Não precisa de instalação ou etapa de build: abra `index.html` em um navegador. Fontes, fotos e bibliotecas de animação são carregadas de serviços externos, então precisam de conexão com a internet.

## Personalização

- **Cores:** altere as variáveis no início de `styles.css`.
- **Textos e seções:** edite o conteúdo semântico em `index.html`.
- **Preços e produtos:** edite a lista `products` no começo de `script.js`. Os valores são números em reais e o site os formata automaticamente.
- **Montador:** ajuste os preços e rótulos `data-price` e `data-value` dos botões do montador em `index.html`.
- **WhatsApp:** troque `WHATSAPP_PHONE` em `script.js` por um número com código do país e DDD, somente dígitos.
- **Fotos:** as URLs atuais usam fotos provisórias do Unsplash. Troque os identificadores de imagem em `script.js` e as URLs de destaque em `index.html` por fotos reais otimizadas em WebP. Preserve os textos alternativos.
- **Loja e redes sociais:** substitua endereço, Instagram, links de delivery, telefone e dados provisórios do JSON-LD em `index.html`.

## Assets

- Logo: a marca tipográfica atual é feita em HTML e CSS; forneça o logo vetorial da marca para substituir ou complementar.
- Fotos WebP: tigelas de açaí, ingredientes e smoothies. Imagens atuais são placeholders remotos do Unsplash.
- Ícones: os elementos decorativos usam emoji e caracteres para manter a página independente. Ícones SVG próprios podem substituí-los.

## Motion e acessibilidade

GSAP, ScrollTrigger e Lenis são carregados por CDN. Se não estiverem disponíveis, o conteúdo e os controles continuam funcionando; `prefers-reduced-motion` reduz a animação e desativa o scroll suave. A página inclui navegação por teclado, estados ARIA, foco visível, link para pular ao conteúdo e formulário que prepara uma mensagem no WhatsApp (não há envio nem armazenamento de dados no servidor).

## Próximas melhorias

- Integrar catálogo, estoque, horários e endereços reais.
- Ligar os pedidos a uma plataforma de delivery e validar disponibilidade/preços no servidor.
- Adicionar backend para franquias e contato, com consentimento e política de privacidade.
- Hospedar fotos próprias em WebP/AVIF e adicionar variantes responsivas.
