# PACOTE SÓ DELIVERY

Tudo pronto para copiar e colar. Eu não consigo publicar no Google nem abrir o Manus pela sua conta: os textos abaixo estão prontos e é você quem cola.

---

## PARTE 1: TEXTO PARA COLAR NO MANUS

Anexe o arquivo `index.html` e cole:

```
Você vai continuar o desenvolvimento do app "Só Delivery" (nome fantasia), de moto-táxi e delivery em Paulo Afonso - BA. Marca: Só Delivery - Entregas e Serviços. Cores: azul marinho #274581 e laranja #f7941d. WhatsApp da central: 75 99919.4327. Instagram: @Deliverypa2023.

OBJETIVO
O cliente pede moto-táxi ou delivery. A central (secretária ou dono) recebe tudo que precisa, escolhe o motorista e envia a corrida pelo WhatsApp. O motorista vai ao local indicado, busca a encomenda ou o passageiro, faz a corrida, e no fim o cliente dá um retorno de satisfação em 1 toque.

REGRA DE OURO
O WhatsApp é o canal de aviso, porque toca com o celular bloqueado e todos já usam. O app serve para pedir, organizar, acompanhar e medir. Não competir com o WhatsApp.

O QUE JÁ EXISTE (anexo index.html, arquivo único, HTML + JS, sem build)
- Hospedagem: Vercel (somototaxi.vercel.app), código no GitHub (Ricar875/somototaxi).
- Banco: Supabase, tabela "corridas" (campos: id, nome, fone, orig, olat, olng, dest, dlat, dlng, km, mins, valor, pgto, tipo [moto|delivery], obs, canal [app|telefone], status [novo|aceita|andamento|finalizada|cancelada], moto, mfone, mlat, mlng, nota, criado).
- Telas (rotas por hash): #cliente, #motorista, #buscar?id=, #corrida?id=, #fim?id=&r=, #painel.
- Cliente: escolhe moto-táxi ou delivery, vê preço e trajeto (Nominatim + OSRM, tarifa em CFG.TAR e CFG.TARD), escolhe Pix/dinheiro/cartão, vê explicação do que acontece, acompanha o status e avalia.
- Central: login por PIN (secretária ou dono), mapa, lista de pedidos com alerta sonoro, "Nova chamada" para pedidos por telefone/WhatsApp, cadastro de motoristas e telefones, botão que abre o WhatsApp do motorista com a corrida pronta (tipo, cliente, local de busca, destino, valor, link #buscar?id=), botão Avisar cliente, Pedir avaliação, relatório do dia. O dono vê também faturamento e ranking.
- Motorista: abre o link do WhatsApp e segue Vá buscar, Corrida, Fim com Waze/Google Maps. Contato com cliente só pela central.
- Foi testado de ponta a ponta contra um Supabase simulado (todos os fluxos passaram).

O QUE QUERO QUE VOCÊ FAÇA (em ordem)
1. Login real da central com Supabase Auth (papéis secretária e dono) e RLS correta: hoje a tabela é aberta para a chave publishable, o que expõe nomes e telefones. Motorista e cliente só devem ler a própria corrida.
2. Transformar em PWA instalável (manifest, ícone da logo, service worker) com tela cheia.
3. Aviso automático pelo WhatsApp Business (Cloud API): ao despachar, enviar a corrida ao motorista e avisar o cliente sem a secretária clicar. Se não for viável, manter os botões atuais.
4. Notificações push para motoristas e central com o app fechado.
5. Cadastro de motoristas no banco (hoje é uma lista salva no navegador da central).
6. Relatórios: corridas por dia, por motorista, tempo médio, nota média, exportar CSV.
7. Empacotar para a Play Store (TWA ou Capacitor) com nome "Só Delivery".

REGRAS
- Interface em português do Brasil, simples, para usar com uma mão no celular.
- Não remover o fluxo atual enquanto o novo não estiver testado.
- Não colocar PINs nem chaves secretas no código público.
```

---

## PARTE 2: GOOGLE MEU NEGÓCIO (nome fantasia: Só Delivery)

Entre em **business.google.com**, toque em **Gerenciar agora** e use estes dados.

**Nome da empresa:** Só Delivery

**Categoria principal:** Serviço de entrega
**Categorias adicionais:** procure "Serviço de mototáxi" ou "Serviço de táxi" e "Serviço de entrega de comida" (use as que o Google mostrar).

**Tipo de negócio:** com área de atendimento (sem endereço aberto ao público)
**Área de atendimento:** Paulo Afonso - BA (e cidades vizinhas que você atender)

**Telefone:** (75) 99919-4327

**Site:** https://somototaxi.vercel.app/#cliente

**Descrição (cole inteira):**
```
A Só Delivery faz entregas e serviços de moto-táxi em Paulo Afonso - BA. Peça pelo site, pelo WhatsApp ou por telefone: nossa central recebe o seu pedido, envia o motorista até o local indicado e acompanha a corrida até o fim. Entregamos encomendas, documentos, comida e compras, e levamos você de moto-táxi. Pagamento em Pix, dinheiro ou cartão. Motoristas cadastrados e avaliação a cada corrida. Chame agora pelo WhatsApp: 75 99919.4327.
```

**Links de ação (Reservas e pedidos):** https://somototaxi.vercel.app/#cliente
**Link do WhatsApp:** https://wa.me/5575999194327
**Instagram:** https://instagram.com/Deliverypa2023

**Horário:** coloque o horário real de atendimento da central.
**Fotos:** logo, foto da equipe, das motos e um print do app.

**Verificação:** o Google pede para confirmar o negócio (ligação, SMS ou vídeo). Siga o que aparecer. Eu não consigo garantir aprovação nem prazo.

**Primeira postagem (cole no perfil):**
```
Chegou a Só Delivery no seu WhatsApp! Peça sua moto ou delivery em segundos: https://somototaxi.vercel.app/#cliente ou chame 75 99919.4327. Rápido, simples e com avaliação a cada corrida.
```

---

## PARTE 3: COMO USAR NO DIA A DIA

**Secretária ou dono (central):**
1. Abra `.../#painel`, digite o PIN e deixe a tela aberta.
2. Pedido novo toca um alerta. Toque em **Despachar e avisar o motorista** e envie no WhatsApp.
3. Cliente ligou ou mandou WhatsApp? Use **➕ Nova chamada**.
4. Ao fim, toque em **Pedir avaliação ao cliente**.

**Motorista:**
1. Recebe a corrida no WhatsApp, toca no link e segue os botões na tela.
2. Se quiser alerta sonoro na tela, abra `.../#motorista` e toque em **Ativar alerta sonoro**.

**Cliente:**
1. Abre o link ou o QR code, preenche e toca em **Pedir**.
2. Se preferir, liga ou chama no WhatsApp: 75 99919.4327.
