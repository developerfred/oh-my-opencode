# GEMINI.md

Este documento descreve o uso de agentes no contexto do projeto **Oh My Opencode**. O foco principal é a automação de tarefas de engenharia de software através de agentes inteligentes.

## OmO GitHub Agent

Um agente chave desenvolvido neste projeto é o **OmO GitHub Agent**. Sua finalidade é automatizar a criação de Pull Requests (PRs) diretamente de comentários em issues do GitHub. Isso é feito através de uma menção e comandos específicos, permitindo que os usuários solicitem a criação de PRs sem sair do fluxo do GitHub.

**Funcionalidades Principais:**

*   **Criação de PRs a partir de comentários:** Detecta menções e comandos como `@om-bot create-pr <branch-origem> <branch-destino> "<título do PR>"`.
*   **Feedback automatizado:** Fornece feedback sobre o sucesso ou falha da criação do PR diretamente no comentário original.
*   **Integração com GitHub Actions:** Utiliza CI/CD para garantir a qualidade e a implantação do agente.

## Arquitetura e Tecnologias

O OmO GitHub Agent é construído sobre Node.js, utilizando:

*   **Probot:** Um framework para construir aplicativos GitHub.
*   **Octokit:** Para interagir com a API do GitHub.
*   **Express:** Para criar um servidor web que recebe webhooks.
*   **TypeScript:** Para garantir a segurança de tipos e facilitar o desenvolvimento.

## Próximos Passos

*   Configurar o ambiente de desenvolvimento e produção do agente.
*   Implementar testes automatizados para garantir a robustez do agente.
*   Expandir a funcionalidade para suportar outros tipos de automação e agentes.