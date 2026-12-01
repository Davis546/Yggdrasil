# Yggdrasil 6.5.0 – A História Reescrita (online, atualização cumulativa)
Base exigida: V6.3.5 online. Não aplique diretamente sobre versão mais antiga.

Inclui a expansão japonesa V6.4.0, 28 desenhos aprovados V6.4.2, diálogos e espaçamento adicionais, Amaterasu como NPC, Dojo V6.4.3 e O Sino do Vazio V6.4.5 em modo individual beta, no próprio site. O jogo online anterior, ranking, recuperação da conexão, Worker, Duelo e protocolo permanecem disponíveis. Não há multiplayer na nova expedição. Não inclui a primeira expedição simplificada, artes rejeitadas dos moradores, nem a reconstrução direcional rejeitada do Mollitiam. Outros sprites direcionais são provisórios. Casas e cenário do templo ainda precisam de redesenho; não são mapas novos neste patch. Narração final existente, sem transcrição literal. Godoy não tem ID jogável confirmado na campanha atual.

Instalação no Codespaces, após colocar Yggdrasil_v650_Online_Atualizacao.zip na raiz do repositório e estar na V6.3.5:
```
cd /workspaces/Yggdrasil && git pull --rebase origin main && node -e "if(require('./package.json').version!=='6.3.5')process.exit(1)" && unzip -o Yggdrasil_v650_Online_Atualizacao.zip && npm run test:650 && git add public scripts tests package.json README_v650.md && git commit -m "V6.5.0 - A Historia Reescrita" && git push origin main && npm run deploy
```
Não há publicação automática. O comando só prossegue se cada etapa tiver sucesso. Requer dependências instaladas e autenticação Wrangler já configurada.

Validação: npm run test:650 passou: compilação, dummy e isolamento do treino, ranking/reconexão presentes, Defesa, Explorador, epílogo e Duelo. Os testes antigos authoritative.test.mjs (vida esperada 12300, atual 11500) e network-server.test.mjs (assert de dano) falharam igualmente na base original 6.3.5 e na atualização. O teste v616 exige uma string de versão antiga e não passou. Não modificamos os testes antigos. A abertura por URL no navegador foi bloqueada pelo ambiente; não há validação ponta a ponta da versão publicada. A campanha salva no navegador; não há migração de progresso entre arquivo local e domínio online. Não houve deploy.
