# OnlyFans demo — perfil editável

Aplicação estática em HTML, CSS e JavaScript, sem build e sem backend. A interface é uma réplica não oficial do padrão visual do OnlyFans: barra de cookies, sidebar, capa, avatar, bio, abas, feed e card de assinatura. Os dados são salvos no `localStorage` do navegador.

## Funcionalidades

- Layout responsivo com tema claro/escuro, busca, filtros e favoritos.
- **Somente o perfil do proprietário é editável**: nome, usuário, foto, capa, bio, interests e preço mensal.
- Cinco perfis reais como snapshot público, com fotos do CDN do OnlyFans e links para os perfis oficiais.
- Os perfis externos existentes são somente leitura. O botão **Adicionar** cria outro perfil somente leitura.
- Checkout de demonstração e redirecionamento para um **link global de pagamento** configurado no painel.
- Upload de imagem de até 2 MB ou uso de URL; backup, importação e restauração em JSON.
- Registro local das simulações e dos checkouts pendentes em “Meus planos”.

## Como usar

1. Abra a versão publicada em **https://robsonvit.github.io/vela-vitrine/**.
2. Clique em **Mais → Modo desenvolvedor** na sidebar.
3. Edite o próprio perfil ou preencha o link global de pagamento.
4. Use **Mais → Descobrir criadores** para abrir os perfis reais e experimentar o checkout.

## Publicação gratuita

A publicação usa **GitHub Pages**, sem pagar domínio ou hospedagem. O workflow em `.github/workflows/pages.yml` publica automaticamente os arquivos estáticos a cada envio para `main`.

Para publicar em outro repositório, crie um repositório público, envie os arquivos e ative **Settings → Pages → GitHub Actions**. O endereço gratuito usa o domínio `github.io`; um domínio personalizado é opcional.

## Pagamento mensal e gateway

### Recomendado: Stripe

O [Stripe](https://stripe.com/payments) é global e oferece **Payment Links para assinaturas**, sendo a opção mais direta para esta versão estática.

1. Crie uma conta no Stripe e acesse o Dashboard.
2. Crie um produto/preço recorrente mensal.
3. Crie um Payment Link para essa assinatura.
4. Cole o link em **Modo desenvolvedor → Identidade e gateway global → Link global de pagamento mensal**.

O mesmo link é usado quando um visitante assina qualquer perfil real. Nome, foto, bio e preço exibidos continuam sendo os do perfil escolhido; o valor efetivamente cobrado é o definido no Payment Link do gateway.

O checkout real abre em uma nova aba. Enquanto o link estiver vazio, a tela usa o modo demonstração e não cobra nenhum cartão.

> Stripe permite reembolsos, contestações e cancelamentos conforme as regras da conta. As opções “sem reembolso automático” e “cancelamento automático” são preferências salvas na vitrine, não uma garantia de imutabilidade do gateway.

### Alternativa: BitPay

O [BitPay](https://www.bitpay.com/) aceita pagamentos globais em criptomoedas e reduz chargebacks típicos de cartão. Reembolsos ainda são possíveis, e uma assinatura recorrente completa exige backend/webhooks. Por isso, o BitPay pode receber um link de fatura avulsa, enquanto o Stripe é a opção mais direta para mensalidades.

## Testes

Os testes automatizados usam Playwright e iniciam o servidor local automaticamente:

```cmd
npm install
npm test
```

## Limites da versão estática

- As chaves secretas do gateway não devem ser colocadas no JavaScript público.
- Pagamentos reais são processados pelo gateway externo; não há webhooks nem sincronização de assinaturas.
- “Meus planos” representa registros locais, não a fonte oficial de assinaturas.
- Os perfis iniciais reais são uma snapshot pública: fotos e links apontam para o OnlyFans, mas o feed é uma demonstração.
- Todo o conteúdo é destinado a maiores de 18 anos.
