# Yggdrasil V6.5.1 — combate e exploração
Patch para aplicar sobre a V6.5.0 instalada no repositório. Não é uma instalação completa. Não apague os recursos existentes.

- A História passa a chamar a função original de ataque básico de Iniciar Jornada, compilada do game.js no runtime já compartilhado pelo Duelo. As colisões, XP, missões e dano de progressão permanecem sob controle da História. A renderização usa heroSprite da Jornada, com os mesmos sprites e poses disponíveis; adapta a escala ao mapa da História. Não há modo de jogo novo.
- MIRA ✓ (V no PC): assistência direcional para inimigos próximos visíveis e sem obstáculo. Pode desligar; clique de mouse usa ângulo exato. Não é um projétil que persegue o alvo depois de lançado. As habilidades Q/E/R e esquiva da História continuam com os handlers anteriores: integração integral ainda pendente.
- NPCs parados têm distância alvo de 30 unidades, os outros 18–24 quando há espaço caminhável; os moradores continuam andando. Marcadores de missões permanecem nas posições originais. Companheiros buscam lados diferentes dos inimigos.
- Arsenal na casa do mercador e alojamento existentes, e no ferreiro após a missão existente. Quatro armas com preços, bônus, ícones pixel art e atlas de quatro direções. Equipamento opcional, salvo por personagem; não altera identidade ou poderes do herói. Valores definidos provisoriamente para teste; sem mudanças no enredo.
- Nenhuma mudança ao game.js original das ondas, ao modo online, ao Worker ou à expedição. A expedição nova na V6.5.0 é individual beta, não possui multiplayer novo.

## Instalação
No Codespaces, carregue este ZIP na raiz do repositório V6.5.0. Execute:
```
cd /workspaces/Yggdrasil && git pull --rebase origin main && unzip -o Yggdrasil_v651_Atualizacao.zip && npm run test:651 && git add public/story.html public/story650.js public/journey-runtime622.mjs public/assets/story/weapons651 scripts/build-journey622.mjs tests/v650.test.mjs tests/v651.test.mjs package.json README_v651.md && git commit -m "Yggdrasil V6.5.1 - combate e arsenal" && git push origin main && npm run deploy
```
Requer repositório limpo, branch main, Node/npm e Wrangler autenticado. Se Cloudflare publicar automaticamente, o último comando é opcional. Se houver conflito, não force push.

## Validação
Testes simulados de 10 heróis, ataque direcional, espaçamento, compra/equipar, cobrança única, persistência e atualização/desenho com DOM simulado passaram. Sintaxe e compilação do runtime conferidas. O ambiente bloqueou navegação local no Chromium; não houve teste visual real, teste multiplayer, ou deploy.
