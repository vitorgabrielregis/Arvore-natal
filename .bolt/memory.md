# Project memory

## Product intent & audience

- Web app feito como presente romântico de Natal, dirigido a um casal (a pessoa usuária e seu par).
- Funcionalidades centrais:
  - Cabeçalho festivo natalino.
  - Árvore de Natal interativa com ornamentos clicáveis que revelam memórias/fotos.
  - Presentes interativos sob a árvore que revelam "vales" (cupons românticos).
  - Estrela no topo da árvore abre uma carta especial.
  - Sistema de modais dinâmicos e elegantes para exibir o conteúdo.
- Espaço reservado dedicado para a foto do casal (sem imagem genérica de stock).

## Brand personality & voice

- Tom romântico, caloroso e pessoal; em português (idioma da pessoa usuária).
- Atmosfera festiva e íntima, priorizando emoção sobre formalidade.

## Visual design & UX direction

- Paleta natalina (verde, vermelho, dourado) com estética elegante, não infantil.
- Árvore: pessoa usuária quer árvore realista com volume 3D construída em CSS (como print de referência enviado) — não fotografia e não ilustração geométrica plana. Versão atual: camadas de galhos com recortes irregulares, ramos frontais, gradientes de profundidade, sombras internas, brilho interno e neve sobre os ramos; sem imagens externas.
- Fundo como paisagem nevada completa: montanhas, pinheiros distantes, chão branco, névoa/luz lunar suave.
- Neve caindo abundante, flocos visíveis e naturais, em tamanhos e velocidades variadas.
- Interações: clique em ornamentos/presentes/estrela dispara modais; feedback visual claro em elementos clicáveis.
- Layout centrado na árvore como peça principal da página.
- Responsivo: experiência completa em mobile e desktop.
- Preferir modais refinados; evitar pop-ups rudimentares (`alert`/`confirm`).

## Decisions, constraints & rationale

- Stack: Vite + React; manter-se dentro do template padrão (Tailwind, lucide-react, hooks) sem dependências extras.
- Evolução da árvore: SVG desenhado → imagem fotográfica → árvore 100% em CSS com efeito 3D (versão atual, por pedido explícito da pessoa usuária). Interatividade preservada sobre a árvore em todas as versões.
- Cena visual (paisagem + neve) construída no próprio código.
- Conteúdo de memórias/fotos/vales fornecido pela pessoa usuária; código usa placeholders seguros.
- Build validado e limpo antes da entrega; sessões podem resetar ao template — reaplicar a versão pronta se necessário.

## Open questions & assumptions

- Conteúdo real (memórias, nomes, datas, foto do casal) ainda precisa ser inserido pela pessoa usuária.
- Texto da carta da estrela e dos vales é provisório até confirmação.
- Aparência exata do print de referência não é reproduzida pixel a pixel; assumido que o efeito 3D em CSS é suficiente até novo feedback.
- Sem necessidade de autenticação/armazenamento seguro no escopo atual.