# Respostas Conceituais - Git, GitHub e GitFlow

Aluno: Juan Silva Farias  
Projeto: Lanchonete do Bairro

## Questão 1

Após executar `git init`, o Git cria um repositório local dentro da pasta do projeto. O status `Untracked files` significa que os arquivos existem na pasta, mas ainda não estão sendo acompanhados pelo Git. Para o Git começar a controlar esses arquivos, é necessário usar `git add`.

## Questão 2

Quando foi usado `git add README.md`, apenas o arquivo README foi enviado para a Staging Area. Depois, com `git add .`, todos os outros arquivos também foram preparados para o commit. O commit inicial salvou a primeira versão do projeto no histórico. O comando `git log --oneline` mostra os commits de forma resumida, com o hash curto e a mensagem do commit.

Hash curto do commit inicial neste projeto: `9f5766c`.

## Questão 3

Um arquivo `Untracked` é um arquivo novo que ainda não está sendo rastreado pelo Git. Um arquivo `Modified` é um arquivo que já era rastreado, mas recebeu alterações depois do último commit. O comando `git diff` mostra as diferenças feitas no arquivo antes de adicionar essas alterações na Staging Area.

## Questão 4

O `git log` completo mostra o hash completo do commit, o autor, a data e a mensagem. Já o comando `git log --oneline --graph` mostra o histórico resumido em formato visual. O símbolo `*` representa um commit no histórico. Mensagens claras são importantes porque ajudam a equipe a entender o que foi alterado em cada versão do projeto.

## Questão 5

A branch `feature/pagina-promocoes` foi criada para desenvolver a página de promoções sem alterar diretamente a branch principal. No comando `git branch`, o asterisco indica a branch atual. Ao voltar para a `main` antes do merge, o arquivo `promocoes.html` não aparece porque ele foi criado em outra branch.

## Questão 6

O `git merge` integrou a branch de promoções na `main`. Neste projeto, foi usada estratégia de merge com commit de merge, utilizando a estratégia `ort`, que é a estratégia padrão atual do Git. Após o merge, o histórico passou a mostrar a união da branch de feature com a branch principal. Deletar branches finalizadas é uma boa prática para manter o repositório organizado.

## Questão 7

O `git revert` cria um novo commit desfazendo as alterações de um commit anterior. O `git reset` move o ponteiro da branch e pode apagar commits do histórico local. Em projetos colaborativos, o `revert` é mais seguro porque preserva o histórico e evita problemas para outras pessoas que já tenham baixado os commits.

Hash do commit ruim usado no exercício: `b7c07b6`.

## Questão 8

A flag `-u` no comando `git push -u origin main` cria uma relação de rastreamento entre a branch local e a branch remota. Assim, depois disso, é possível usar apenas `git push` ou `git pull` sem informar o remoto e a branch. O `git pull` baixa as alterações feitas no GitHub e integra essas mudanças no repositório local.

## Questão 9

No GitFlow, além da branch `main`, é criada a branch `develop`. A branch `main` representa a versão estável de produção, enquanto a `develop` recebe o desenvolvimento das próximas versões. Depois de criada, a `develop` deve ser enviada para o GitHub com `git push -u origin develop`.

## Questão 10

A feature `cardapio-interativo` foi criada a partir da branch `develop`. Durante o desenvolvimento, foram feitos commits pequenos e descritivos. Ao finalizar a feature, o código foi mesclado automaticamente de volta na branch `develop`. Esse fluxo ajuda a separar funcionalidades novas da versão estável do sistema.

## Questão 11

A release `1.0.0` foi criada a partir da branch `develop`. Nela foram feitos ajustes finais de preparação. Ao finalizar a release, as alterações foram mescladas na `main` e também na `develop`. A tag `1.0.0` marca uma versão específica do projeto, facilitando identificar exatamente qual commit representa aquele lançamento.

## Questão 12

O hotfix nasce da `main` porque ele corrige um problema que já está em produção. Depois de corrigido, o hotfix deve ser mesclado tanto na `main` quanto na `develop`, para que a correção não se perca nas versões futuras. Seguindo SemVer, uma correção urgente de bug normalmente altera o número PATCH. Neste exercício foi criada a tag `1.1.1`, conforme a rubrica da atividade.

## Questão 13

O GitFlow é indicado para projetos maiores, com versões de produção, novas funcionalidades, releases e correções urgentes. Em projetos muito pequenos ou individuais, ele pode ser complexo demais, pois exige várias branches e merges. Sem GitFlow, o histórico fica mais simples, mas pode ficar desorganizado quando muitas funcionalidades são feitas ao mesmo tempo. Com GitFlow, a vantagem é a organização; a desvantagem é a quantidade maior de comandos e etapas.

## Comandos principais para envio ao GitHub

```bash
git remote add origin https://github.com/SEU-USUARIO/lanchonete-web.git
git push -u origin main
git push -u origin develop
git push --tags
```
