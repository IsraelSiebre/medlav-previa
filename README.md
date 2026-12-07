# Medlav · Inteligência Gerencial

Prévia comercial estática para análise de uma lavanderia hospitalar. Todos os nomes, volumes, preços e estruturas são fictícios e não representam dados nem práticas reais da Medlav. Não constitui comprovação de conformidade sanitária.

## Execução

Requer Node.js 20.19+ ou 22.12+.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

No Windows, caso o PowerShell bloqueie scripts, use `npm.cmd` nos mesmos comandos. A distribuição fica em `dist/` e não precisa de servidor Node em produção. Os assets usam caminhos relativos e a navegação usa hash para funcionar em subdiretórios.

## Docker

Com Docker Desktop ou Docker Engine e Docker Compose instalados, execute:

```sh
docker compose up -d --build
```

Acesse [http://localhost:8081](http://localhost:8081). A porta pode ser alterada no mapeamento `ports` de `compose.yaml`. Para interromper e remover o container, execute `docker compose down`. Após alterar o código ou os dados simulados, execute novamente `docker compose up -d --build` para atualizar a imagem. O Node é usado apenas durante a construção; o container final serve a distribuição estática com Nginx.

## Dados e metodologia

`src/data/model.ts` contém as dimensões, os contratos e a geração determinística dos registros mensais por contrato. Para alterar o cenário, ajuste as dimensões, a semente ou os parâmetros de geração nesse arquivo. `src/analytics/index.ts` centraliza filtros, agregações, custos, indicadores, insights e simulação. As telas usam essa fonte em memória; não existe conexão com dados reais ou API.

Os pesos recebido, inicial, reprocessado, total processado, expedido e faturado são distintos. A receita líquida é a receita bruta menos deduções; resultado operacional é a receita líquida menos as categorias de custo, cada uma contada uma vez. O custo por kg usa o peso total processado, incluindo retrabalho; a receita e a margem por kg usam o peso faturado. A margem é ponderada pela receita. Os custos de logística não incluem uma segunda folha de motoristas. O retrabalho é uma análise dos recursos já consumidos, não um lançamento adicional.

A base é uma aproximação mensal por contrato, não um registro individual real de cada funcionário, coleta, equipamento, etapa ou insumo. Custos são estimativas sintéticas atribuídas aos contratos, e não medições efetivas ou rateios de uma contabilidade real. O modelo não substitui validação operacional, fiscal ou contábil. O simulador aplica hipóteses simplificadas e não altera os dados originais. Projeções anualizadas pressupõem repetição mensal das condições selecionadas.

## Publicação

Envie o projeto a um repositório no GitHub, selecione **Settings → Pages → Build and deployment → GitHub Actions** e execute o workflow `Publicar no GitHub Pages` ou faça push para `main`. O workflow instala as dependências, gera `dist/` e publica o artefato. Nenhuma credencial de aplicação é necessária.

