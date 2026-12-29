# Comandos do Git — Guia prático

Documentação de referência dos comandos do Git usados neste projeto,
explicando o que cada um faz, quando usar e os cuidados necessários.

## Conceitos antes dos comandos

- **Git** é o programa instalado no computador que controla as versões
  do projeto. Ele registra cada mudança feita nos arquivos.
- **GitHub** é o site onde o repositório fica guardado na nuvem, para
  backup, compartilhamento e portfólio.
- **Repositório** é a pasta do projeto controlada pelo Git (a pasta
  oculta `.git` guarda todo o histórico).
- **Branch** é uma linha de trabalho. A principal se chama `main`.
- **Commit** é um registro de mudanças salvas, com uma mensagem que
  descreve o que foi feito. Pensa numa foto do projeto naquele momento.

Analogia da encomenda: o `add` coloca os arquivos na caixa, o `commit`
fecha a caixa com uma etiqueta e o `push` envia a caixa para o GitHub.

---

## O fluxo do dia a dia

```powershell
git status
git add .
git commit -m "descrição do que foi feito"
git push origin main
```

Antes de começar a trabalhar, baixe as novidades do GitHub:

```powershell
git pull origin main
```

---

## Cada comando explicado

### `git status`

**O que faz:** mostra a situação atual do projeto — quais arquivos foram
alterados, criados ou apagados, e o que já está preparado para commit.

**Quando usar:** o tempo todo. Antes de adicionar, depois de adicionar e
depois do push, para confirmar que está tudo limpo.

**Exemplo:**

```powershell
git status
```

Se a resposta for `nothing to commit, working tree clean`, não há nada
pendente: tudo já foi commitado.

**Cuidado:** se aparecer um arquivo `.env` na lista, não adicione. Ele
guarda senhas e chaves e nunca deve ir para o GitHub. Neste projeto o
`.env` já está no `.gitignore`, então ele nem deve aparecer.

### `git diff`

**O que faz:** mostra, linha a linha, o que mudou dentro dos arquivos
antes de serem adicionados. Linhas removidas aparecem com `-` e linhas
novas com `+`.

**Quando usar:** para revisar suas próprias mudanças antes de commitar e
não subir algo por engano.

**Exemplos:**

```powershell
git diff            # mudanças ainda não adicionadas
git diff --staged   # mudanças já adicionadas, prontas para commit
```

### `git add`

**O que faz:** coloca os arquivos na "caixa" (área de preparação, chamada
de *staging*). Só entra no commit o que foi adicionado.

**Quando usar:** depois de revisar com `git status` e `git diff`.

**Exemplos:**

```powershell
git add playwright/e2e/pedidos.spec.ts   # um arquivo específico
git add .                                # tudo o que mudou
```

**Cuidado:** `git add .` adiciona tudo, inclusive arquivos que você não
queria. Sempre confira o `git status` antes e depois.

### `git commit`

**O que faz:** fecha a caixa com uma etiqueta. Cria um registro permanente
das mudanças adicionadas, com uma mensagem descrevendo o que foi feito.

**Quando usar:** quando uma mudança está pronta e faz sentido como uma
unidade (um teste novo, uma correção, uma refatoração).

**Exemplo:**

```powershell
git commit -m "test: add order lookup scenarios with page object"
```

**Importante:** o commit fica **só no computador**. Ele só chega ao GitHub
depois do `push`.

**Mensagens de commit:** comece com um prefixo que indica o tipo da
mudança:

| Prefixo     | Quando usar                                 | Exemplo                                         |
| ----------- | ------------------------------------------- | ----------------------------------------------- |
| `test:`     | Teste novo ou ajuste em teste               | `test: add order lookup scenarios`              |
| `fix:`      | Correção de erro                            | `fix: correct badge selector in order page`     |
| `refactor:` | Melhoria no código, sem mudar comportamento | `refactor: simplify order lookup tests`         |
| `feat:`     | Funcionalidade nova                         | `feat: add login page object`                   |
| `chore:`    | Manutenção (config, .gitignore, dependências) | `chore: ignore .env files`                    |
| `docs:`     | Documentação                                | `docs: add git commands guide`                  |

### `git push`

**O que faz:** envia os commits do computador para o GitHub.

**Quando usar:** depois de commitar, para publicar e fazer backup do
trabalho.

**Exemplo:**

```powershell
git push origin main
```

- `origin` é o nome do repositório remoto (o GitHub).
- `main` é a branch que está sendo enviada.

**Cuidado:** se o push for recusado com `rejected`, significa que o
GitHub tem commits que o computador não tem. Rode `git pull` primeiro e
depois tente o push de novo.

### `git pull`

**O que faz:** baixa do GitHub os commits que ainda não estão no
computador e junta com o trabalho local.

**Quando usar:** antes de começar a trabalhar e sempre que algo foi
alterado direto no GitHub (por exemplo, uma documentação criada pela
interface web).

**Exemplo:**

```powershell
git pull origin main
```

### `git log`

**O que faz:** mostra o histórico de commits do projeto, do mais recente
para o mais antigo.

**Quando usar:** para lembrar o que já foi feito ou conferir se um commit
existe.

**Exemplo:**

```powershell
git log --oneline -5
```

O `--oneline` mostra um commit por linha e o `-5` limita aos últimos 5.

### `git branch`

**O que faz:** lista as branches do projeto e marca com `*` aquela em que
você está.

**Quando usar:** para saber onde você está antes de commitar.

**Exemplo:**

```powershell
git branch
```

### `git switch`

**O que faz:** troca de branch. Com `-c`, cria uma branch nova e já entra
nela.

**Quando usar:** para desenvolver algo novo ou testar uma ideia sem mexer
na `main`.

**Exemplos:**

```powershell
git switch -c feature/novo-teste   # cria e entra na branch nova
git switch main                    # volta para a branch principal
```

### `git restore`

**O que faz:** desfaz mudanças. Tem dois usos bem diferentes:

```powershell
git restore --staged arquivo   # tira o arquivo da caixa (desfaz o add),
                               # sem apagar suas alterações
git restore arquivo            # APAGA suas alterações no arquivo e volta
                               # para a última versão commitada
```

**Cuidado:** o segundo uso não tem volta. Só use se tiver certeza de que
quer descartar o que mudou. O primeiro é seguro e serve, por exemplo,
para tirar um `.env` adicionado por engano:

```powershell
git restore --staged .env
```

### `git clone`

**O que faz:** baixa uma cópia completa de um repositório do GitHub para o
computador, já conectada ao remoto.

**Quando usar:** para começar a trabalhar em um projeto que já existe no
GitHub, em um computador novo.

**Exemplo:**

```powershell
git clone https://github.com/jonatasantosmachado2/velo.git
```

### `git init`

**O que faz:** transforma uma pasta comum em repositório Git, criando a
pasta oculta `.git`.

**Quando usar:** ao começar um projeto novo do zero, que ainda não existe
no GitHub. Depois é preciso conectar ao GitHub com `git remote add` e
fazer o primeiro `git push`.

**Exemplo:**

```powershell
git init
```

---

## Erros comuns

**`rejected — failed to push some refs`**
O GitHub tem algo que o computador não tem. Baixe primeiro:

```powershell
git pull origin main
git push origin main
```

**`nothing to commit, working tree clean`**
Não é erro: não há nada novo para commitar. Ou já foi commitado, ou o
arquivo não foi salvo no editor.

**Commitou, mas não aparece no GitHub**
Faltou o `push`. O commit fica só no computador até ser enviado:

```powershell
git push origin main
```

**Adicionou um arquivo que não devia**
Tire da caixa antes de commitar:

```powershell
git restore --staged nome-do-arquivo
```

---

## Referências deste projeto

- Repositório: https://github.com/jonatasantosmachado2/velo
- Branch principal: `main`
- O arquivo `.env` está no `.gitignore` e não deve ser commitado.
