[README (5).md](https://github.com/user-attachments/files/36350396/README.5.md)[Uploadi# Só Delivery – Moto-táxi e Delivery

App da **Só Delivery – Entregas e Serviços** (Paulo Afonso - BA).
O cliente pede moto-táxi ou delivery, a **central** recebe, escolhe o motorista e envia a corrida pelo **WhatsApp**. No fim, o cliente avalia em 1 toque.

## Links
| Quem | Link |
|---|---|
| Cliente (divulgar este) | https://somototaxi.vercel.app/#cliente |
| Central (secretária ou dono) | https://somototaxi.vercel.app/#painel |
| Motorista (só se quiser usar a tela de alerta) | https://somototaxi.vercel.app/#motorista |

QR code do cliente: `qrcode-cliente.png`

## Como funciona
1. **Cliente** preenche o pedido (moto-táxi ou delivery), vê preço e trajeto e toca em **Pedir**. A tela explica o que acontece e tem o botão **Avisar a central no WhatsApp**.
2. **Central** vê o pedido no painel (com som). Também registra pedidos que chegam por telefone ou WhatsApp em **Nova chamada**.
3. A central escolhe o motorista e toca em **Despachar e avisar o motorista**. O WhatsApp abre com a corrida pronta: tipo, cliente, local de busca, destino, valor e um link.
4. O **motorista** recebe no WhatsApp (toca mesmo com a tela bloqueada), toca no link e segue **Vá buscar, Corrida e Fim** com Waze ou Google Maps.
5. No fim, o cliente avalia em 1 toque. A central pode pedir a avaliação pelo WhatsApp.

## Arquivos
- `index.html`: o app inteiro (único arquivo necessário).
- `qrcode-cliente.png`: QR code para imprimir.
- `README.md`: este guia.
- `PACOTE-SO-DELIVERY.md`: texto pronto para o Manus e para o Google Meu Negócio.

## Atualizar o app
**Add file > Upload files** com o novo `index.html` (nome exato) e **Commit changes**. O Vercel atualiza sozinho.

## Configuração
No começo do `index.html`, no bloco CONFIGURAÇÃO: dados do Supabase e PINs da secretária e do dono. Não escreva PINs nem chaves secretas neste README, porque o repositório é público.

## Antes de divulgar
- [ ] Faixa laranja "MODO TESTE" não aparece
- [ ] Central: cadastrar motoristas e telefones em "Motoristas e telefones"
- [ ] Teste: pedido pelo app, delivery, pedido por telefone, despacho, fim e avaliação
- [ ] PINs trocados
- [ ] Alguém com o painel aberto durante o expediente
ng README (5).md…]()
[README (3).md](https://github.com/user-attachments/files/36295011/README.3.md)
# Só Moto Táxi

App de moto-táxi e delivery da **Só Delivery – Entregas e Serviços** (Paulo Afonso - BA).
Passageiro chama, motorista aceita, a central (secretária ou dono) comanda.

## Links de uso
| Quem | Link |
|---|---|
| Cliente | https://ricar875.github.io/so.deliveryapp/#cliente |
| Motorista | https://ricar875.github.io/so.deliveryapp/#motorista |
| Central | https://ricar875.github.io/so.deliveryapp/#painel |
| Início (3 opções) | https://ricar875.github.io/so.deliveryapp/ |

QR code do cliente: `qrcode-cliente.png`

## Arquivos
- `index.html`: o app inteiro (telas, visual, logo e lógica). É o único arquivo necessário.
- `qrcode-cliente.png`: QR code com o link do cliente, para imprimir.
- `README.md`: este guia.

## Como atualizar o app
1. Abra o repositório e toque em **Add file > Upload files**.
2. Envie o novo `index.html` (o nome tem que ser exatamente este).
3. Toque em **Commit changes** e espere 1 minuto.

## Configuração
As configurações ficam no começo do `index.html` (bloco "CONFIGURAÇÃO"): dados do Supabase e PINs da secretária e do dono.
Não escreva PINs nem chaves secretas neste README, porque o repositório é público.

## Banco de dados (Supabase)
Tabela `corridas`. O SQL de criação está guardado no próprio Supabase, em SQL Editor.

## Checklist antes de divulgar
- [ ] A faixa laranja "MODO TESTE" não aparece no app
- [ ] Corrida de teste completa: chamar, aceitar, vá buscar, corrida, fim
- [ ] Teste de delivery
- [ ] Central: registrar chamada por telefone ("Nova chamada")
- [ ] PINs trocados
- [ ] Motoristas receberam o link `#motorista`
- [ ] Secretária com o link `#painel` salvo

## Contato da central
WhatsApp e telefone: 75 99919.4327 · Instagram: @Deliverypa2023
