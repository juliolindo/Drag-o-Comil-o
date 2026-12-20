# Dragão Comilão: regras do projeto

Jogo de navegador inventado pelo Caio (7 anos), feito com o pai dele.

## Ideias novas: sempre perguntar de quem é

Sempre que alguém der uma ideia nova pra entrar no planejamento ("Próximas ideias" no README e aqui embaixo), pergunte antes de anotar: **"Essa ideia é do papai ou do Caio?"** Não presuma. Use a resposta pra marcar a ideia, por exemplo *(ideia do Caio, em planejamento)* ou *(ideia do papai, em planejamento)*. Se a resposta for "dos dois", marque *(ideia do Caio e do papai)*.

## Regra principal

O jogo precisa continuar rodando pelo GitHub Pages, a partir da branch `main`, na pasta raiz:

https://juliolindo.github.io/Drag-o-Comil-o/

Quem abre o link joga direto no navegador, sem instalar nada e sem criar conta. Isso não pode quebrar.

## Arquitetura

Hoje o jogo inteiro está em `index.html`. Isso pode mudar quando for preciso (por exemplo, pros gráficos em 3D):

- Pode dividir em pastas, como `css/`, `js/` e `assets/`, com o `index.html` chamando os outros arquivos.
- Pode usar bibliotecas, como Three.js pro 3D, carregadas de CDN com versão fixa ou copiadas pra dentro do repositório.
- Use caminhos relativos (`js/jogo.js`, nunca `/js/jogo.js`), porque o site fica numa subpasta (`/Drag-o-Comil-o/`).
- Se usar uma etapa de build (Vite, por exemplo), o resultado precisa ser publicado no Pages por um workflow do GitHub Actions, e a configuração de Pages do repositório precisa mudar de "Deploy from a branch" para "GitHub Actions". Só o dono do repositório consegue mudar isso, então avise antes. Sem build é mais simples e continua funcionando como está.
- O `index.html` precisa continuar na raiz e ser a porta de entrada.
- Mantenha o arquivo `.nojekyll` na raiz.

## Coisas que já existem e não podem se perder

- Tutorial (floresta), escola com 3 fases (água, vento, terra), formatura e Desafio final.
- Teclas: setas ou WASD pra andar, 1 a 7 pra escolher o poder (1 Fogo, 2 Água, 3 Gelo, 4 Sopro, 5 Furacão, 6 Terra, 7 Terremoto), espaço pra soltar o poder.
- Controles de toque pro celular.
- Cartões "Você sabia?" com curiosidades de verdade sobre dragões.
- Música e efeitos gerados pela Web Audio API, com botão pra ligar e desligar o som.
- Progresso e recorde salvos no `localStorage` (`dragao-fases`, `dragao-som`).

## Próximas ideias

- Modo de 2 jogadores no mesmo computador. *(ideia do Caio)*
- Gráficos em 3D, mais realistas e bonitos. *(ideia do Caio)*

## Antes de subir uma mudança

- Abra o jogo localmente e jogue pelo menos o começo de cada fase.
- Atualize o README e as capturas de tela em `imagens/` quando o visual mudar.
- Depois do push, confira se o link do GitHub Pages abre a versão nova.
