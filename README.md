# Boat Net Website 3.0

Site institucional premium e multilíngue da Boat Net, construído com Next.js 15, TypeScript e Tailwind CSS.

## O que está pronto

- Seis idiomas completos: português, inglês, espanhol, francês, alemão e russo.
- URLs independentes e indexáveis: `/pt`, `/en`, `/es`, `/fr`, `/de` e `/ru`.
- Detecção do idioma do navegador no primeiro acesso e preferência salva no dispositivo.
- Layout responsivo para desktop, tablet e celular.
- Hero, ecossistema, experiências, jornada, confiança, app, parceiros, formulário, FAQ e footer.
- Formulário internacional de parceiros com validação, proteção anti-bot, limite de requisições e idempotência.
- Sitemap, robots.txt, manifest, metadados Open Graph e Analytics da Vercel.
- Espaços de imagem prontos, com artes temporárias da própria identidade Boat Net.

## Rodar no Mac pelo VS Code

### 1. Preparar o Mac

Instale o Node.js 20 LTS em https://nodejs.org/ se ainda não tiver. Depois abra o Terminal e confirme:

```bash
node -v
npm -v
```

O Node deve mostrar `v20` ou superior.

### 2. Abrir o projeto

1. Descompacte `BoatNet_Website_FINAL_Multilingual_v3.zip`.
2. Abra o VS Code.
3. Clique em **File > Open Folder**.
4. Escolha a pasta `BoatNet_Website_FINAL_Multilingual_v3`.
5. No VS Code, abra **Terminal > New Terminal**.

### 3. Instalar e iniciar

No terminal do VS Code, execute:

```bash
npm install
npm run dev
```

Abra no Safari ou Chrome:

```text
http://localhost:3000
```

O site redireciona automaticamente para o idioma do navegador. Para testar diretamente:

```text
http://localhost:3000/pt
http://localhost:3000/en
http://localhost:3000/es
http://localhost:3000/fr
http://localhost:3000/de
http://localhost:3000/ru
```

Para encerrar, volte ao terminal e pressione `Control + C`.

## Testar a versão final de produção

Execute:

```bash
npm run check
npm run start
```

O primeiro comando valida TypeScript e gera o build de produção. O segundo abre esse build em `http://localhost:3000`.

## Trocar as imagens

As artes atuais são placeholders premium e deixam o site completo para teste. As dimensões e os nomes finais estão em `public/images/README.md`.

Resumo:

| Área | Tamanho recomendado |
| --- | --- |
| Hero | 2400 x 1500 px |
| Experiência principal | 1600 x 1900 px |
| Experiências secundárias | 1600 x 1000 px |
| Parceiros / marina | 1800 x 1600 px |

Comprima cada foto para WebP/JPG com até 500 KB. Preserve espaço livre à esquerda no hero, porque o texto ocupa essa área.

## Configuração local

O site funciona localmente sem credenciais. Nesse modo, o formulário valida todos os campos e retorna uma confirmação de teste, mas não grava o lead.

Para testar gravação real, crie `.env.local` a partir de `.env.example` e informe as variáveis. Nunca envie `.env.local` para o GitHub.

```bash
cp .env.example .env.local
```

## DynamoDB para leads

Tabela recomendada: `BN_WebLeads`.

- Partition key: `pk` (String)
- Sort key: `sk` (String)
- GSI: `gsi1`
- GSI partition key: `gsi1pk` (String)
- GSI sort key: `gsi1sk` (String)
- Billing mode: On-demand
- Encryption: AWS owned key ou KMS gerenciada pela Boat Net
- Point-in-time recovery: ativado em produção

O item gravado usa:

```text
pk       = LEAD#<sha256-do-lead-id>
sk       = PROFILE
gsi1pk   = TYPE#parceiro|marina|loja
gsi1sk   = <timestamp>#<id>
status   = new
source   = site-pt|en|es|fr|de|ru
```

Permissão IAM mínima para a função do site:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "dynamodb:PutItem",
      "Resource": "arn:aws:dynamodb:sa-east-1:507675081964:table/BN_WebLeads"
    }
  ]
}
```

Para Vercel, configure `AWS_REGION`, `LEADS_TABLE`, `IP_HASH_SECRET` e as credenciais da identidade IAM restrita somente no painel de Environment Variables. Não coloque chaves dentro do ZIP ou do código.

## App Store

Quando o link final existir, configure:

```env
NEXT_PUBLIC_APP_STORE_URL=https://apps.apple.com/app/idSEU_ID
```

Enquanto estiver vazio, o botão leva para o bloco de lançamento no próprio site e não abre um link falso.

## Publicar na Vercel

1. Crie um repositório privado e envie esta pasta.
2. Na Vercel, escolha **Add New > Project** e conecte o repositório.
3. Framework preset: **Next.js**.
4. Build command: `npm run build`.
5. Adicione as variáveis de produção descritas acima.
6. Faça o deploy e teste `/pt`, `/en`, `/es`, `/fr`, `/de` e `/ru`.
7. Em **Domains**, conecte `www.boatnet.com.br`.
8. Defina o redirecionamento do domínio sem `www` para o domínio principal.

## Checklist antes do go-live

- [ ] Trocar as cinco imagens temporárias por fotos próprias/licenciadas.
- [ ] Inserir o link definitivo da App Store.
- [ ] Configurar a tabela `BN_WebLeads` e o IAM de mínimo privilégio.
- [ ] Enviar um formulário real e confirmar o item no DynamoDB.
- [ ] Revisar telefone, e-mail, Instagram e LinkedIn.
- [ ] Testar menu e seletor de idioma em iPhone e Mac.
- [ ] Testar Safari, Chrome e Firefox.
- [ ] Confirmar domínio, HTTPS, sitemap e robots.txt.
- [ ] Fazer uma revisão humana das traduções antes de campanhas internacionais pagas.

## Estrutura principal

```text
app/
  [locale]/page.tsx       páginas de cada idioma
  api/leads/route.ts      recebimento seguro de parceiros
  globals.css             design system e responsividade
components/
  LandingPage.tsx         experiência completa do site
lib/
  i18n.ts                 seis traduções
  validate.ts             validação e sanitização
public/
  brand/                   logos e ícone
  images/                  imagens e guia de substituição
  placeholders/            telas atuais do app
```
