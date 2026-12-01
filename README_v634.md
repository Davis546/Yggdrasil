# V6.3.4 — Ecos do Fim

Patch cumulativo sobre a V6.3.3 Final. Extrair sobre o repositório existente (os recursos da instalação base não são todos incluídos).

## Direções
- Moretti, L0ID/Sombramante, Mollitiam: folhas independentes de movimento 4x4, com quadros na ordem baixo/esquerda/direita/cima. As sombras do Sombramante seguem a mesma ordem. Os desenhos das novas vistas são adaptações visuais; as habilidades e os atributos não foram alterados. As poses antigas, que só tinham vistas laterais, são usadas quando parado e voltado para a lateral; os efeitos de habilidades permanecem nas outras direções.
- Abloy, Josué e Mímico: a mira de ataque não substitui a direção do corpo enquanto anda. Corrigida a direção do dash, teleporte e a restauração de direção pelo snapshot local do convidado. As quatro direções das folhas antigas de Loid, Kris, Xans, Eve, Kali, Josué, Mímico, Abloy e dos NPCs japoneses foram conferidas nas artes disponíveis. O crânio nas costas do Xans é parte do traje, não uma segunda vista frontal.
- O Duelo usa o motor de renderização compartilhado recompilado. Os bosses antigos com atlas exclusivamente de poses e os inimigos com sprite estático ainda não ganharam novos atlases de quatro direções nesta versão.

## Cinemáticas
- Prólogo inicial inalterado.
- Entradas dos bosses do Vazio: 11 segundos de leitura, além da apresentação da raiz.
- Explorador: 6 quadros de 9 segundos, total 54 segundos; V01D preservado.
- Mudanças de mundo: 10 segundos cada; pausa do combate sincronizada com o anfitrião.
- Epílogo: 11 páginas, sem retratos dos heróis, narração sobre Yggdrasil e os quatro mundos, fundos cósmicos, transições e leitura sem limite de tempo (avanço manual, voltar e pular). Música original preservada.

## Validação
`npm run test:634` roda as regressões existentes e os testes de direção/tempo das cenas. Testes automatizados com simulação de DOM/rede, não uma partida publicada em dispositivos reais. Não foi feito deploy.
