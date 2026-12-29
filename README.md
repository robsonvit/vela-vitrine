# onlyfans demo — vitrine editável

Aplicação estática em HTML, CSS e JavaScript, sem dependências de build. A interface segue o padrão visual do OnlyFans e os dados são salvos no `localStorage` do navegador. É uma demonstração não oficial.

## Funcionalidades

- Vitrine responsiva com busca, filtros, favoritos e tema claro/escuro.
- Perfis com foto, nome, bio, preço mensal e link real para OnlyFans.
- Checkout de demonstração e redirecionamento para um gateway configurado.
- Modo desenvolvedor para adicionar, editar, pausar e excluir perfis.
- Upload de foto de até 2 MB ou uso de URL de imagem.
- Configuração global de gateway e link de pagamento por perfil.
- Exportação, importação e restauração dos dados em JSON.
- Registro local das simulações de assinatura em “Meus planos”.

## Publicação gratuita

A versão publicada está em **https://robsonvit.github.io/vela-vitrine/**, usando **GitHub Pages** sem pagar domínio ou hospedagem.

O workflow em `.github/workflows/pages.yml` publica automaticamente os arquivos estáticos a cada envio para `main`. Para publicar em outro repositório, crie um repositório público, envie os arquivos e ative **Settings → Pages → GitHub Actions**.

## Pagamento mensal e gateway

### Recomendado: Stripe

O [Stripe](https://stripe.com/payments) é global e oferece **Payment Links para assinaturas**, sem necessidade de backend nesta versão.

1. Crie uma conta no Stripe e acesse o Dashboard.
2. Crie um produto/preço recorrente mensal.
3. Crie um Payment Link para essa assinatura.
4. Cole o link em **Modo desenvolvedor → Identidade e gateway → Link global de pagamento**.
5. Para planos diferentes, crie links separados e preencha **Link de pagamento mensal** no editor de cada perfil.

O checkout real abre em uma nova aba. Enquanto o link estiver vazio, a tela usa o modo demonstração e não cobra nenhum cartão.

> Stripe permite reembolsos, contestações e cancelamentos conforme as regras da conta. As opções “sem reembolso automático” e “cancelamento automático” são preferências salvas na vitrine, não uma garantia de imutabilidade do gateway.

### Alternativa: BitPay

O [BitPay](https://www.bitpay.com/) aceita pagamentos globais em criptomoedas e reduz chargebacks típicos de cartão. Porém, reembolsos ainda são possíveis e uma assinatura recorrente completa exige backend/webhooks. Por isso, o BitPay pode receber um link de fatura avulsa, enquanto o Stripe é a opção mais direta para mensalidades.

## Testes

Os testes automatizados usam Playwright e não são necessários para publicar a página:

```cmd
npm install
python -m http.server 8000
npm test
```

## Limites da versão estática

- As chaves secretas do gateway não devem ser colocadas no JavaScript público.
- Pagamentos reais são processados pelo gateway externo.
- O registro “Meus planos” representa simulações locais, não a fonte oficial de assinaturas.
- Os perfis iniciais são fictícios e os links OnlyFans são exemplos editáveis.
- Todo o conteúdo é destinado a maiores de 18 anos.
