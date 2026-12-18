export const PROJECT_DOCS = {
  smart_office_hybrid_4: {
    "name": "Smart Office Hybrid 4.0",
    "code": "smart_office_hybrid_4",
    "repo": "https://github.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0",
    "category": {
      "pt": "Projeto • Data, BI & AI",
      "en": "Project • Data, BI & AI"
    },
    "lead": {
      "pt": "Dashboard universal com IA que trabalha sobre dados empresariais existentes. O sistema permite definir métricas, agrupamentos, agregações, JOINs e modelos visuais para transformar tabelas SQL em gráficos, KPIs e contexto analítico enviado à Groq AI. Também inclui instalação guiada, autenticação administrativa, preferências, internacionalização e ferramentas de criação/edição do dashboard.",
      "en": "Universal AI-powered dashboard built on top of existing business data. It lets administrators define metrics, groups, aggregations, JOINs and visual models that transform SQL tables into charts, KPIs and analytical context sent to Groq AI. It also includes guided installation, admin authentication, preferences, localization and dashboard authoring tools."
    },
    "facts": [
      [
        "Backend",
        "PHP + PDO"
      ],
      [
        "Database",
        "MySQL"
      ],
      [
        "Current charts",
        "ApexCharts"
      ],
      [
        "UI",
        "AdminLTE + Bootstrap"
      ],
      [
        "AI",
        "Groq Chat Completions"
      ],
      [
        "Languages",
        "PT-BR / EN-US / ES-ES"
      ],
      [
        "License",
        "CC BY-NC 4.0"
      ]
    ],
    "sections": [
      {
        "id": "overview",
        "title": {
          "pt": "Visão geral",
          "en": "Overview"
        },
        "text": {
          "pt": "A proposta do Smart Office Hybrid 4.0 é transformar uma base SQL já existente em uma camada de inteligência e visualização sem obrigar o projeto original a migrar seus dados. O administrador descreve o que deseja medir, de qual tabela os dados vêm, como devem ser agrupados e agregados e como o resultado deve aparecer. O dashboard então executa a consulta, formata os dados e também disponibiliza esse contexto para a IA.",
          "en": "Smart Office Hybrid 4.0 turns an existing SQL database into a visualization and intelligence layer without forcing the source project to migrate its data. Administrators describe what to measure, where data comes from, how it should be grouped/aggregated and how the result should be presented. The dashboard executes the query, formats the result and exposes that context to the AI layer."
        },
        "cards": [
          [
            "Dashboard universal",
            "Pode ser acoplado a aplicações existentes que já possuam tabelas e dados de negócio."
          ],
          [
            "Métricas configuráveis",
            "COUNT, SUM, AVG, MAX e MIN sobre tabelas e colunas escolhidas no painel."
          ],
          [
            "Modelos visuais",
            "KPI-1, KPI-2, barras, linha, donut e área com ordem, tamanho, ícones e cores."
          ],
          [
            "JOINs",
            "INNER, LEFT e RIGHT JOIN podem ser vinculados a uma métrica para enriquecer a consulta."
          ],
          [
            "IA contextual",
            "O próprio estado dos gráficos do dashboard vira contexto para relatórios, riscos, tendências e insights."
          ],
          [
            "Administração",
            "Login, CSRF, preferências, criação/edição de métricas, modelos, joins e configuração Groq."
          ]
        ],
        "note": {
          "pt": "O README cita Chart.js na lista de tecnologias, porém o dashboard atual do repositório instancia ApexCharts em admin/dashboard.php. A documentação do portfólio descreve a implementação atual do código e registra essa diferença.",
          "en": "The README lists Chart.js, while current admin/dashboard.php instantiates ApexCharts. This portfolio documentation follows the current implementation and records that discrepancy."
        }
      },
      {
        "id": "visual-demo",
        "title": {
          "pt": "Demonstração visual",
          "en": "Visual demo"
        },
        "text": {
          "pt": "O repositório possui onze capturas originais usadas no próprio README. Elas foram incorporadas à documentação para que seja possível visualizar o sistema sem sair do portfólio. Clique em uma imagem para abrir a versão completa.",
          "en": "The repository contains eleven original screenshots used by its README. They are embedded here so the system can be explored without leaving the portfolio. Click an image to open the full version."
        },
        "gallery": [
          [
            "Screenshot 01",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_1.png"
          ],
          [
            "Screenshot 02",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_2.png"
          ],
          [
            "Screenshot 03",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_3.png"
          ],
          [
            "Screenshot 04",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_4.png"
          ],
          [
            "Screenshot 05",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_5.png"
          ],
          [
            "Screenshot 06",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_6.png"
          ],
          [
            "Screenshot 07",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_7.png"
          ],
          [
            "Screenshot 08",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_8.png"
          ],
          [
            "Screenshot 09",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/Screenshot_9.png"
          ],
          [
            "Instalador 01",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/install.png"
          ],
          [
            "Instalador 02",
            "https://raw.githubusercontent.com/Pierremoraes-ofc/Smart-Office-Hybrid-4.0/main/images/install2.png"
          ]
        ]
      },
      {
        "id": "architecture",
        "title": {
          "pt": "Arquitetura do projeto",
          "en": "Project architecture"
        },
        "text": {
          "pt": "A aplicação separa entrada pública, área administrativa, helpers/API, internacionalização e assets. api/functions.php concentra autenticação, preferências, KPI, construção das consultas de gráficos, CRUD de métricas/joins/modelos e integração de IA.",
          "en": "The application separates public entry points, administration, API/helpers, localization and assets. api/functions.php centralizes authentication, preferences, KPIs, chart-query construction, metrics/joins/models CRUD and AI integration."
        },
        "code": "SmartOfficeHybrid/\n├── .htaccess\n├── home.php\n├── index.php\n├── install.php\n├── README.md\n│\n├── api/\n│   ├── database.php\n│   ├── dashboard_ia.php\n│   ├── functions.php\n│   ├── language.php\n│   └── list_columns.php\n│\n├── admin/\n│   ├── dashboard.php\n│   ├── index.php\n│   ├── login.php\n│   ├── login_redirect.php\n│   ├── logout.php\n│   ├── novagrafico.php\n│   ├── preferences.php\n│   └── includes/\n│\n├── images/\n└── AdminLTE/"
      },
      {
        "id": "installation",
        "title": {
          "pt": "Instalação e bootstrap",
          "en": "Installation & bootstrap"
        },
        "text": {
          "pt": "O install.php cria a estrutura principal do Smart Office, registra o primeiro administrador e gera api/database.php com a conexão PDO. O README orienta executar a instalação em Apache + MySQL por WAMP/XAMPP ou ambiente equivalente.",
          "en": "install.php creates the main Smart Office schema, registers the initial administrator and generates api/database.php with PDO credentials. The README documents Apache + MySQL through WAMP/XAMPP or equivalent."
        },
        "steps": {
          "pt": [
            "Coloque o projeto na raiz do servidor web, por exemplo c:/wamp64/www/SmartOfficeHybrid.",
            "Inicie Apache e MySQL.",
            "Abra /SmartOfficeHybrid/install.php.",
            "Informe host, usuário, senha e banco MySQL.",
            "Informe usuário e senha do primeiro administrador.",
            "O instalador cria as tabelas Smart Office necessárias e gera api/database.php.",
            "Abra Admin → Preferences e configure API key e modelo da Groq.",
            "Escolha idioma e se a home pública deve aparecer antes do login.",
            "Acesse /admin e comece a criar métricas, JOINs e modelos de exibição."
          ],
          "en": [
            "Place the project under the web server root.",
            "Start Apache and MySQL.",
            "Open /SmartOfficeHybrid/install.php.",
            "Provide MySQL host, user, password and database.",
            "Create the initial administrator credentials.",
            "The installer creates Smart Office tables and generates api/database.php.",
            "Open Admin → Preferences and configure Groq API key/model.",
            "Choose language and whether the public home is shown before login.",
            "Open /admin and start creating metrics, JOINs and display models."
          ]
        },
        "note": {
          "pt": "O badge do README indica PHP 8.0+, enquanto o texto antigo de instalação ainda menciona PHP 7.2+. Para uma instalação nova, prefira PHP 8.0+.",
          "en": "The README badge says PHP 8.0+, while older installation text still mentions PHP 7.2+. Prefer PHP 8.0+ for new installations."
        }
      },
      {
        "id": "database-model",
        "title": {
          "pt": "Modelo de dados interno",
          "en": "Internal data model"
        },
        "text": {
          "pt": "O Smart Office não copia os dados do negócio para o dashboard. Ele armazena configurações que apontam para as tabelas reais e descrevem como transformá-las em métricas e visualizações.",
          "en": "Smart Office does not copy business data into the dashboard. It stores configuration pointing to real tables and describing how they become metrics and visualizations."
        },
        "table": {
          "headers": [
            "Tabela",
            "Responsabilidade",
            "Campos principais"
          ],
          "rows": [
            [
              "dso_grafico",
              "Métrica/base da consulta",
              "nome, tabela, coluna_grupo, coluna_valor, agregacao, filtro_where"
            ],
            [
              "dso_grafico_join",
              "JOINs vinculados à métrica",
              "grafico_id, tabela, alias, tipo_join, on_expr"
            ],
            [
              "dso_model_grafico",
              "Como a métrica aparece no dashboard",
              "grafico_id, nome, icone, info, tipo, exibicao, ordem, cores"
            ],
            [
              "dso_apikey_ia",
              "Provider de IA",
              "apikey, model, reg_date"
            ],
            [
              "dso_settings",
              "Preferências do sistema",
              "public_home, language"
            ],
            [
              "dso_users_admin",
              "Autenticação administrativa",
              "username, password_hash, email"
            ]
          ]
        }
      },
      {
        "id": "metric-builder",
        "title": {
          "pt": "Como uma métrica é construída",
          "en": "How a metric is built"
        },
        "text": {
          "pt": "A primeira etapa no menu Criar Novo Gráfico é definir a métrica. O formulário lê o schema atual, lista tabelas e carrega suas colunas. O administrador escolhe colunas de agrupamento, uma coluna de valor, a agregação e opcionalmente um filtro WHERE.",
          "en": "The first step in Create New Graph is defining a metric. The form reads the current schema, lists tables and loads their columns. The administrator chooses grouping columns, a value column, aggregation and optionally a WHERE filter."
        },
        "cards": [
          [
            "Nome",
            "Ex.: Clientes por status, Faturamento mensal, Ticket médio por canal."
          ],
          [
            "Tabela principal",
            "Tabela real do banco que servirá de FROM."
          ],
          [
            "Colunas de grupo",
            "Uma ou mais colunas que viram GROUP BY e labels."
          ],
          [
            "Coluna de valor",
            "Coluna numérica/valor utilizada por SUM, AVG, MAX ou MIN; COUNT pode usar *."
          ],
          [
            "Agregação",
            "COUNT, SUM, AVG, MAX ou MIN."
          ],
          [
            "Filtro WHERE",
            "Expressão opcional, por exemplo status = 'pago'."
          ]
        ],
        "code": "SELECT <colunas_grupo>, <AGG>(<coluna_valor>) AS v\nFROM <tabela_principal> AS t\n[JOIN ...]\n[WHERE <filtro_where>]\n[GROUP BY <colunas_grupo>]"
      },
      {
        "id": "graph-example-count",
        "title": {
          "pt": "Exemplo 1 — gráfico de quantidade por status",
          "en": "Example 1 — count by status"
        },
        "text": {
          "pt": "Suponha uma tabela pedidos com colunas id, status, total e criado_em. Para descobrir quantos pedidos existem em cada status, crie uma métrica COUNT agrupada por status e depois associe um modelo DONUT ou BARRA.",
          "en": "Assume a pedidos table with id, status, total and criado_em. To count orders by status, create a COUNT metric grouped by status and then attach a DONUT or BAR display model."
        },
        "table": {
          "headers": [
            "Campo no painel",
            "Valor do exemplo"
          ],
          "rows": [
            [
              "Nome da métrica",
              "Pedidos por status"
            ],
            [
              "Tabela principal",
              "pedidos"
            ],
            [
              "Colunas de grupo",
              "status"
            ],
            [
              "Coluna de valor",
              "deixe vazia para COUNT(*)"
            ],
            [
              "Agregação",
              "COUNT"
            ],
            [
              "Filtro WHERE",
              "opcional: criado_em >= '2026-01-01'"
            ]
          ]
        },
        "code": "-- Consulta equivalente gerada pela configuração\nSELECT status, COUNT(*) AS v\nFROM `pedidos` AS t\nWHERE (criado_em >= '2026-01-01')\nGROUP BY status;\n\n-- Resultado conceitual\n-- Pendente  -> 42\n-- Pago      -> 180\n-- Cancelado -> 17"
      },
      {
        "id": "graph-example-sum",
        "title": {
          "pt": "Exemplo 2 — faturamento por canal",
          "en": "Example 2 — revenue by channel"
        },
        "text": {
          "pt": "Para visualizar receita por canal, utilize SUM sobre uma coluna monetária. A mesma métrica pode alimentar um gráfico de barras, linha ou área simplesmente criando modelos diferentes apontando para o mesmo grafico_id.",
          "en": "To visualize revenue by channel, use SUM over a monetary column. The same metric can feed bar, line or area charts by creating different display models pointing at the same grafico_id."
        },
        "table": {
          "headers": [
            "Campo no painel",
            "Valor do exemplo"
          ],
          "rows": [
            [
              "Nome da métrica",
              "Faturamento por canal"
            ],
            [
              "Tabela principal",
              "vendas"
            ],
            [
              "Colunas de grupo",
              "canal"
            ],
            [
              "Coluna de valor",
              "valor_total"
            ],
            [
              "Agregação",
              "SUM"
            ],
            [
              "Filtro WHERE",
              "status = 'pago'"
            ]
          ]
        },
        "code": "SELECT canal, SUM(valor_total) AS v\nFROM `vendas` AS t\nWHERE (status = 'pago')\nGROUP BY canal;"
      },
      {
        "id": "graph-example-average",
        "title": {
          "pt": "Exemplo 3 — ticket médio",
          "en": "Example 3 — average ticket"
        },
        "text": {
          "pt": "AVG é útil para indicadores de média. Se você não selecionar uma coluna de agrupamento, o sistema retorna uma única série/label com o nome da própria métrica, ideal para KPI.",
          "en": "AVG is useful for average indicators. Without a grouping column the system returns a single series/label using the metric name, which is ideal for a KPI."
        },
        "table": {
          "headers": [
            "Campo no painel",
            "Valor do exemplo"
          ],
          "rows": [
            [
              "Nome da métrica",
              "Ticket médio"
            ],
            [
              "Tabela principal",
              "vendas"
            ],
            [
              "Colunas de grupo",
              "nenhuma"
            ],
            [
              "Coluna de valor",
              "valor_total"
            ],
            [
              "Agregação",
              "AVG"
            ],
            [
              "Filtro WHERE",
              "status = 'pago'"
            ]
          ]
        },
        "code": "SELECT AVG(valor_total) AS v\nFROM `vendas` AS t\nWHERE (status = 'pago');"
      },
      {
        "id": "joins",
        "title": {
          "pt": "Construindo métricas com JOIN",
          "en": "Building metrics with JOIN"
        },
        "text": {
          "pt": "Depois de criar a métrica, a seção Definir JOIN permite adicionar tabelas relacionadas. Cada JOIN pertence a um grafico_id e armazena tabela, alias, tipo e expressão ON. O código atual aceita INNER, LEFT e RIGHT.",
          "en": "After creating a metric, Define JOIN allows related tables to be attached. Each JOIN belongs to a grafico_id and stores table, alias, type and ON expression. Current code supports INNER, LEFT and RIGHT."
        },
        "table": {
          "headers": [
            "Campo",
            "Exemplo"
          ],
          "rows": [
            [
              "Métrica",
              "Faturamento por vendedor"
            ],
            [
              "Tabela a juntar",
              "usuarios"
            ],
            [
              "Alias",
              "u"
            ],
            [
              "Tipo JOIN",
              "LEFT"
            ],
            [
              "Condição ON",
              "t.vendedor_id = u.id"
            ]
          ]
        },
        "code": "SELECT ...\nFROM `vendas` AS t\nLEFT JOIN `usuarios` AS u ON t.vendedor_id = u.id\n..."
      },
      {
        "id": "display-models",
        "title": {
          "pt": "Modelos de exibição",
          "en": "Display models"
        },
        "text": {
          "pt": "A métrica define os dados; o modelo define a apresentação. Isso permite reaproveitar a mesma consulta em mais de uma visualização. O dashboard atual suporta seis tipos.",
          "en": "The metric defines data; the model defines presentation. This allows the same query to be reused in multiple visualizations. The current dashboard supports six types."
        },
        "table": {
          "headers": [
            "Tipo",
            "Uso recomendado",
            "Renderização"
          ],
          "rows": [
            [
              "KPI-1",
              "Indicador compacto com info-box",
              "Número agregado + ícone/estado"
            ],
            [
              "KPI-2",
              "Indicador clean com número em destaque",
              "Card numérico"
            ],
            [
              "BARRA",
              "Comparar categorias",
              "ApexCharts bar"
            ],
            [
              "LINHA",
              "Evolução/sequência",
              "ApexCharts line"
            ],
            [
              "DONUT",
              "Distribuição proporcional",
              "ApexCharts donut"
            ],
            [
              "AREA",
              "Evolução com preenchimento",
              "ApexCharts area"
            ]
          ]
        },
        "cards": [
          [
            "Exibição",
            "CARD, FULL, GRANDE, MEDIO, PEQUENO, MINI e MICRO controlam o espaço ocupado."
          ],
          [
            "Info",
            "INFO, ALERT, SUCCESS e DANGER adicionam significado visual ao modelo."
          ],
          [
            "Ícone",
            "Aceita classes como bi bi-graph-up."
          ],
          [
            "Cores",
            "cor_principal e cor_secundaria alimentam a configuração visual."
          ],
          [
            "Ordem",
            "ordem define a sequência de renderização no dashboard."
          ],
          [
            "Reuso",
            "Vários modelos podem apontar para a mesma métrica."
          ]
        ]
      },
      {
        "id": "graph-example-model",
        "title": {
          "pt": "Exemplo 4 — transformar a métrica em gráfico",
          "en": "Example 4 — turn metric into a chart"
        },
        "text": {
          "pt": "Depois de salvar Faturamento por canal, crie um modelo de exibição. O dashboard carrega dso_model_grafico junto com dso_grafico, executa a consulta e entrega labels/series ao ApexCharts.",
          "en": "After saving Revenue by channel, create a display model. The dashboard loads dso_model_grafico together with dso_grafico, executes the query and feeds labels/series to ApexCharts."
        },
        "table": {
          "headers": [
            "Campo do modelo",
            "Exemplo"
          ],
          "rows": [
            [
              "Métrica",
              "Faturamento por canal"
            ],
            [
              "Nome do modelo",
              "Receita por canal"
            ],
            [
              "Descrição",
              "Distribuição da receita paga por canal"
            ],
            [
              "Ícone",
              "bi bi-bar-chart-fill"
            ],
            [
              "Info",
              "SUCCESS"
            ],
            [
              "Tipo",
              "BARRA"
            ],
            [
              "Exibição",
              "GRANDE"
            ],
            [
              "Ordem",
              "1"
            ],
            [
              "Cor principal",
              "#2f80ed"
            ],
            [
              "Cor secundária",
              "#56ccf2"
            ]
          ]
        },
        "code": "// Estrutura que o dashboard prepara para o frontend\n{\n  id: 'chart_12',\n  titulo: 'Receita por canal',\n  tipo: 'BARRA',\n  labels: ['Loja', 'Site', 'Marketplace'],\n  series: [{\n    name: 'Faturamento por canal',\n    data: [128500, 98400, 41700]\n  }]\n}\n\n// admin/dashboard.php mapeia BARRA -> type: 'bar'\n// e cria new ApexCharts(dom, options).render()"
      },
      {
        "id": "donut",
        "title": {
          "pt": "Exemplo 5 — DONUT e tratamento especial",
          "en": "Example 5 — DONUT special handling"
        },
        "text": {
          "pt": "DONUT possui tratamento dedicado em admin/dashboard.php. O código transforma a primeira série em valores numéricos e usa cfg.labels para os rótulos; se não houver dados, cria um fallback visual com um único item 'Sem dados'.",
          "en": "DONUT has dedicated handling in admin/dashboard.php. The code maps the first series into numeric values and uses cfg.labels for labels; if data is empty it creates a single 'No data' fallback item."
        },
        "code": "const donutOptions = {\n  series: donutValues,\n  chart: { type: 'donut' },\n  labels: donutLabels\n};\n\nif (cfg.cor_principal) donutColors.push(cfg.cor_principal);\nif (cfg.cor_secundaria) donutColors.push(cfg.cor_secundaria);\n\nnew ApexCharts(dom, donutOptions).render();"
      },
      {
        "id": "kpi-engine",
        "title": {
          "pt": "Motor de KPI avançado",
          "en": "Advanced KPI engine"
        },
        "text": {
          "pt": "Além dos modelos KPI-1/KPI-2 do dashboard visual, api/functions.php também contém uma engine de KPI que calcula período atual/anterior, delta absoluto, delta percentual, meta e direção desejada. Ela trabalha com day, week, month, quarter e year e suporta operações DIRECT, SUM, COUNT, AVG, DIFF e RATIO.",
          "en": "In addition to KPI-1/KPI-2 visual models, api/functions.php contains a KPI engine that calculates current/previous periods, absolute delta, percentage delta, targets and desired direction. It supports day, week, month, quarter and year plus DIRECT, SUM, COUNT, AVG, DIFF and RATIO operations."
        },
        "code": "$result = dso_compute_kpi($pdo, $kpi_id, $params);\n\n// retorno inclui:\n// current, previous, delta, delta_pct\n// target, hit_goal, good_dir\n// format, currency, decimals\n// icon, color"
      },
      {
        "id": "dashboard-runtime",
        "title": {
          "pt": "Do banco ao dashboard",
          "en": "From database to dashboard"
        },
        "text": {
          "pt": "dso_get_dashboard_models() une modelo e métrica; dso_fetch_grafico_data() valida identificadores, monta FROM/JOIN/WHERE/GROUP BY e retorna labels + series. admin/dashboard.php converte o tipo do modelo para ApexCharts ou renderiza o KPI diretamente.",
          "en": "dso_get_dashboard_models() joins display model and metric; dso_fetch_grafico_data() validates identifiers, builds FROM/JOIN/WHERE/GROUP BY and returns labels + series. admin/dashboard.php maps the model into ApexCharts or renders KPI markup directly."
        },
        "code": "dso_model_grafico\n      ↓ INNER JOIN\ndso_grafico\n      ↓\ndso_fetch_grafico_data()\n      ↓\n{ labels, series }\n      ↓\nadmin/dashboard.php\n      ↓\nKPI markup OR ApexCharts"
      },
      {
        "id": "ai",
        "title": {
          "pt": "IA baseada nos dados do dashboard",
          "en": "AI over dashboard data"
        },
        "text": {
          "pt": "A integração usa o endpoint OpenAI-compatible da Groq. A API key e o modelo ficam em dso_apikey_ia. O dashboard monta chartConfigs e passa esse conjunto como dashboardData para dso_process_chat_message().",
          "en": "The integration uses Groq's OpenAI-compatible endpoint. API key/model are stored in dso_apikey_ia. The dashboard builds chartConfigs and passes them as dashboardData into dso_process_chat_message()."
        },
        "table": {
          "headers": [
            "Opção do chat",
            "Ação"
          ],
          "rows": [
            [
              "1",
              "Relatório completo do dashboard"
            ],
            [
              "2",
              "Solicita qual gráfico deve ser analisado"
            ],
            [
              "Gráfico: <nome>",
              "Analisa um gráfico específico"
            ],
            [
              "3",
              "Tendências e oportunidades"
            ],
            [
              "4",
              "Riscos detectados"
            ],
            [
              "5",
              "Insights automáticos"
            ]
          ]
        },
        "code": "if ($msg === '1') {\n    $prompt = $lang->get('parametros_iaa')\n            . $lang->get('parametros_iaaa')\n            . $lang->get('parametros_iaaaa')\n            . json_encode($dashboardData, JSON_UNESCAPED_UNICODE);\n\n    return dso_ia_dashboard_ask($pdo, $prompt);\n}"
      },
      {
        "id": "ai-api",
        "title": {
          "pt": "Como a chamada Groq funciona",
          "en": "How the Groq call works"
        },
        "text": {
          "pt": "dso_ia_chat() lê API key/model do banco, cria um payload Chat Completions, envia via cURL e normaliza erros de cURL, HTTP, JSON e conteúdo ausente. temperature padrão é 0.3 e max_tokens padrão é 1024.",
          "en": "dso_ia_chat() reads API key/model from the database, creates a Chat Completions payload, sends it through cURL and normalizes cURL, HTTP, JSON and missing-content errors. Default temperature is 0.3 and max_tokens is 1024."
        },
        "code": "POST https://api.groq.com/openai/v1/chat/completions\nAuthorization: Bearer <apikey>\nContent-Type: application/json\n\n{\n  \"model\": \"<configured model>\",\n  \"messages\": [ ... ],\n  \"temperature\": 0.3,\n  \"max_tokens\": 1024\n}"
      },
      {
        "id": "preferences",
        "title": {
          "pt": "Preferências e administração",
          "en": "Preferences & administration"
        },
        "text": {
          "pt": "admin/preferences.php concentra configurações globais. A API key é exibida mascarada, podendo ser substituída junto com o modelo. O sistema também guarda idioma e public_home. Alterações usam CSRF e mensagens toast.",
          "en": "admin/preferences.php centralizes global settings. API key is displayed masked and can be replaced together with the model. Language and public_home are stored as settings. Changes use CSRF and toast feedback."
        },
        "cards": [
          [
            "Groq API Key",
            "Persistida em dso_apikey_ia; a tela trabalha com versão mascarada da chave."
          ],
          [
            "AI model",
            "Modelo também é persistido e usado nas próximas chamadas."
          ],
          [
            "Language",
            "O sistema possui camada language.php com PT-BR, EN-US e ES-ES."
          ],
          [
            "Public home",
            "Define se uma home pública aparece antes do login administrativo."
          ],
          [
            "CSRF",
            "Preferences, login e editor de gráficos utilizam tokens CSRF."
          ],
          [
            "Password",
            "Usuários administrativos usam password_hash/password_verify."
          ]
        ]
      },
      {
        "id": "security",
        "title": {
          "pt": "Validações e segurança",
          "en": "Validation & security"
        },
        "text": {
          "pt": "O editor valida nomes de tabela/coluna e restringe agregações a uma whitelist. dso_fetch_grafico_data() volta a validar identificadores antes de montar SQL. Vale observar que filtro_where e on_expr são configurações administrativas de SQL e devem ser fornecidas apenas por administradores confiáveis.",
          "en": "The editor validates table/column names and restricts aggregations to a whitelist. dso_fetch_grafico_data() validates identifiers again before building SQL. Note that filtro_where and on_expr are administrator-authored SQL fragments and should only be editable by trusted administrators."
        },
        "bullets": {
          "pt": [
            "Agregações permitidas: COUNT, SUM, AVG, MAX e MIN.",
            "Tipos de JOIN permitidos: INNER, LEFT e RIGHT.",
            "Identificadores passam por regex/whitelist antes de entrar em partes estruturais da query.",
            "Login usa password_hash/password_verify.",
            "Formulários sensíveis usam CSRF.",
            "API key Groq fica no banco e é mascarada na interface.",
            "api/database.php é gerado pelo instalador com as credenciais do banco."
          ],
          "en": [
            "Allowed aggregations: COUNT, SUM, AVG, MAX and MIN.",
            "Allowed JOIN types: INNER, LEFT and RIGHT.",
            "Identifiers pass regex/whitelist validation before structural SQL use.",
            "Login uses password_hash/password_verify.",
            "Sensitive forms use CSRF.",
            "Groq API key is stored in database and masked in UI.",
            "api/database.php is generated by the installer."
          ]
        }
      },
      {
        "id": "customization",
        "title": {
          "pt": "Customização e expansão",
          "en": "Customization & extension"
        },
        "text": {
          "pt": "Novos comportamentos podem ser adicionados sem reescrever o dashboard inteiro: novas opções de chat entram em dso_process_chat_message(), traduções entram em api/language.php e novas métricas são compostas pelo editor. Como o modelo visual é separado da métrica, também é possível criar novas renderizações mantendo a camada SQL atual.",
          "en": "New behavior can be added without rewriting the dashboard: chat options go into dso_process_chat_message(), translations into api/language.php and metrics are composed through the editor. Since visual model is separated from metric, new renderers can be created while preserving the SQL layer."
        },
        "code": "// Exemplo: nova opção de IA\nif ($msg === '6') {\n    $prompt = 'Compare os três indicadores mais relevantes e proponha ações. Dados: '\n            . json_encode($dashboardData, JSON_UNESCAPED_UNICODE);\n\n    return dso_ia_dashboard_ask($pdo, $prompt);\n}\n\n// Depois adicione o novo texto/menu em api/language.php."
      },
      {
        "id": "roadmap",
        "title": {
          "pt": "Roadmap e créditos",
          "en": "Roadmap & credits"
        },
        "text": {
          "pt": "O README marca como concluídos Dashboard, Preferences, Create New Graph, KPI System, integração Groq AI e Install Wizard. O projeto foi desenvolvido por Pierre Moraes no contexto acadêmico de Análise e Desenvolvimento de Sistemas na UNISUAM.",
          "en": "The README marks Dashboard, Preferences, Create New Graph, KPI System, Groq AI integration and Install Wizard as completed. The project was developed by Pierre Moraes in the context of Systems Analysis and Development studies at UNISUAM."
        },
        "cards": [
          [
            "Dashboard",
            "Concluído"
          ],
          [
            "Preferences",
            "Concluído"
          ],
          [
            "Create New Graph",
            "Concluído"
          ],
          [
            "KPI System",
            "Concluído"
          ],
          [
            "Groq AI",
            "Concluído"
          ],
          [
            "Install Wizard",
            "Concluído"
          ]
        ],
        "note": {
          "pt": "Licença: CC BY-NC 4.0 — uso não comercial.",
          "en": "License: CC BY-NC 4.0 — non-commercial use."
        }
      }
    ]
  },
  master_windows_forms: {
    name:'Master — Windows Forms',
    code:'master_windows_forms',
    repo:'https://github.com/Pierremoraes-ofc/Master-Windows-Form-CSharp-',
    category:{pt:'Projeto • Desktop',en:'Project • Desktop'},
    lead:{pt:'Aplicação desktop em C#/.NET 10 para Windows Forms, com interface modular, manipulação de input via WinAPI, remapeamento de mouse/teclado, sistema de temas, notificações, tray e internacionalização JSON.',en:'Desktop application in C#/.NET 10 using Windows Forms, with modular UI, WinAPI input handling, mouse/keyboard remapping, themes, notifications, tray support and JSON localization.'},
    facts:[['Runtime','.NET 10'],['UI','Windows Forms'],['Input','WinAPI / SendInput'],['Locale','JSON']],
    sections:[
      {id:'overview',title:{pt:'Visão geral',en:'Overview'},text:{pt:'O Master funciona como uma aplicação Windows de baixo nível voltada para controle de interface e entrada. O projeto combina forms customizados sem borda, dock entre janelas, atalhos, detecção de botões do mouse e uma camada própria sobre WinAPI.',en:'Master is a low-level Windows desktop application focused on UI and input control. It combines borderless custom forms, docked windows, shortcuts, mouse-button detection and its own WinAPI layer.'}},
      {id:'structure',title:{pt:'Estrutura do projeto',en:'Project structure'},code:`Master/
├── Actions/
│   ├── Mouse.cs
│   ├── Teclado.cs
│   ├── Shortcuts.cs
│   └── Ponteiros.cs
├── Models/
├── Utilities/
│   ├── Remaper.cs
│   ├── SafeNativeMethods.cs
│   └── WinApi.cs
├── Gradients/
├── Master/
│   ├── LanguageManager.cs
│   ├── AppPaths.cs
│   └── StartupManager.cs
├── FormMenu.cs
├── Sistemas.cs
├── MasterForm.cs
└── Program.cs`},
      {id:'input',title:{pt:'Input e WinAPI',en:'Input & WinAPI'},text:{pt:'Actions/Teclado.cs e Actions/Mouse.cs abstraem SendInput. A aplicação consegue emitir tecla down/up, combinações e eventos de mouse. Utilities/Remaper.cs decide quando bloquear o evento original e disparar a ação remapeada.',en:'Actions/Teclado.cs and Actions/Mouse.cs wrap SendInput. The application can emit key down/up, key combinations and mouse events. Utilities/Remaper.cs decides when to block the original event and trigger remapped behavior.'},code:`internal static void LanzarCombo(params KeyN[] teclas)
{
    var numTeclas = (uint)teclas.Length;

    for (int i = 0; i < numTeclas; i++)
        teclasCombo[i].union.keyboard.wVk = teclas[i];

    SendInput(numTeclas * 2, teclasCombo, GenSize);
}`},
      {id:'ui',title:{pt:'Interface modular',en:'Modular UI'},text:{pt:'MasterForm coordena as janelas, enquanto FormMenu e Sistemas são posicionados/dockados em relação ao form principal. Há sincronização de movimento, estado da janela, menu recolhível, tray e redraw customizado.',en:'MasterForm coordinates windows while FormMenu and Sistemas are positioned/docked relative to the main form. Movement, window state, collapsible menu, tray behavior and custom redraw are synchronized.'}},
      {id:'themes',title:{pt:'Temas e visual',en:'Themes & visuals'},text:{pt:'A UI possui tema claro/escuro, bordas arredondadas configuráveis, gradientes e cores aplicadas dinamicamente. O sistema evita depender da decoração padrão da janela ao usar FormBorderStyle.None.',en:'The UI supports light/dark themes, configurable rounded borders, gradients and runtime colors. It avoids default window chrome through FormBorderStyle.None.'}},
      {id:'locale',title:{pt:'Sistema de idiomas',en:'Localization'},text:{pt:'LanguageManager carrega arquivos JSON e achata estruturas aninhadas em chaves pontuadas. Isso permite organizar traduções hierárquicas sem acoplar o código a um único idioma.',en:'LanguageManager loads JSON files and flattens nested objects into dotted keys, allowing hierarchical translations without coupling code to one language.'},code:`LanguageManager.Load("Portugues-BR");
icon_home.Text = LanguageManager.Get("rato.menu.home");`},
      {id:'build',title:{pt:'Build',en:'Build'},code:`dotnet restore
dotnet build Master/Master.csproj
dotnet run --project Master/Master.csproj`,text:{pt:'O projeto alvo é net10.0-windows e usa UseWindowsForms=true. Portanto, a execução exige Windows e runtime/SDK compatível com .NET 10.',en:'Target framework is net10.0-windows with UseWindowsForms=true, so execution requires Windows and a compatible .NET 10 runtime/SDK.'}}
    ]
  },

  pr_bridge: {
    name:'PR Bridge', code:'pr_bridge', repo:'https://github.com/Pierremoraes-ofc/pr_bridge',
    category:{pt:'Hobby • FiveM Architecture',en:'Hobby • FiveM Architecture'},
    lead:{pt:'Plataforma standalone de compatibilidade e desenvolvimento para FiveM. Centraliza frameworks, inventários, banco, target/interact, UI, callbacks, comandos, recursos nativos e uma camada de compatibilidade ox em uma API única.',en:'Standalone compatibility and development platform for FiveM, unifying frameworks, inventories, databases, target/interact, UI, callbacks, commands, native utilities and an ox compatibility layer behind one API.'},
    facts:[['Version','1.4.16'],['Context','shared / server / client'],['Architecture','standalone + adapters'],['Compatibility','ox_lib / ox_target']],
    sections:[
      {id:'overview',title:{pt:'Visão geral',en:'Overview'},text:{pt:'Resources consumidores importam @pr_bridge/init.lua e trabalham com pr_lib. O bridge detecta providers ativos, normaliza assinaturas e preserva regras de negócio do resource sem obrigá-lo a conhecer QBCore, QBX, ESX, inventários ou libs específicas.',en:'Consumers import @pr_bridge/init.lua and work against pr_lib. The bridge detects active providers, normalizes signatures and keeps business logic independent from QBCore, QBX, ESX, inventory or library specifics.'}},
      {"id":"architecture","title":{"pt":"Arquitetura e separação de responsabilidades","en":"Architecture and separation of responsibilities"},"text":{"pt":"O PR Bridge possui dois pontos de composição: bridge/init.lua monta a API interna Bridge no resource anfitrião; init.lua monta pr_lib no ambiente do resource consumidor. Ambos usam PRCore para carregar módulos Lua no contexto client ou server. A API pública combina serviços nativos, adapters e fachadas de compatibilidade, sem exigir que o consumidor implemente a lógica de cada framework.","en":"PR Bridge has two composition roots: bridge/init.lua builds the internal Bridge API in the host resource; init.lua builds pr_lib in the consumer resource environment. Both use PRCore to load Lua modules in the client or server context. The public API combines native services, adapters and compatibility facades without requiring consumers to implement each framework's logic."},"code":"Consumer resource → @pr_bridge/init.lua → pr_lib\n                         ↓ PRCore\n              Config / ActiveBridges / routing\n                         ↓\n          Adapters / normalizers / compatibility\n                         ↓\n            Native backend or PR implementation\n\npr_bridge host → bridge/init.lua → Bridge\n                         ↓\n           Central cache / settings / NUI host"},
      {"id":"core-runtime","title":{"pt":"Core: identidade, contexto e carregamento","en":"Core: identity, context and loading"},"text":{"pt":"bridge/core.lua inicializa PRCore uma única vez por ambiente. name identifica pr_bridge; resource identifica o resource que executa o código; context é server ou client, determinado por IsDuplicityVersion. isResourceStarted exclui aliases ox_lib, ox_target, es_extended e qb-core quando a metadata name identifica o próprio pr_bridge, evitando recursão de adapters. O estado starting é aceito especificamente para pr_bridge.","en":"bridge/core.lua initializes PRCore once per environment. name identifies pr_bridge; resource identifies the executing resource; context is server or client, determined by IsDuplicityVersion. isResourceStarted excludes ox_lib, ox_target, es_extended and qb-core aliases when name metadata identifies pr_bridge itself, preventing adapter recursion. The starting state is accepted specifically for pr_bridge."},"code":"-- Consumer context\nprint(pr_lib.name, pr_lib.resource, pr_lib.context)\nlocal chunk = pr_lib.loadFile(GetCurrentResourceName(), 'config.lua')\nlocal config = chunk()\n-- load / loadModule execute the chunk directly\nlocal other = pr_lib.load('@my_resource/config')","note":{"pt":"loadFile retorna a função compilada; load e loadModule executam o chunk e retornam seus resultados. env permite escolher o ambiente Lua. optional suprime ausência do arquivo, não erros de compilação ou execução. Caminhos pontuados são convertidos em barras quando não contêm / ou @.","en":"loadFile returns the compiled function; load and loadModule execute the chunk and return its results. env selects the Lua environment. optional suppresses missing-file errors, not compilation or execution errors. Dotted paths are converted to slash paths when they contain neither / nor @."}},
      {"id":"core-composition","title":{"pt":"Composição da API pública e isolamento","en":"Public API composition and isolation"},"text":{"pt":"O consumidor recebe pr_lib com identidade própria e um ambiente de módulos cujo __index aponta para _ENV. A seleção por categoria registra o folder ativo em activeBridges, incluindo aliases singulares. Os normalizadores de inventário, framework e APIs complementam os contratos públicos; o normalizador genérico de framework não é aplicado ao Forge. A API adapters referencia os serviços selecionados; aliases como db/sql, bank/banking e vehicleKey/vehicleKeys preservam formas alternativas de acesso.","en":"The consumer receives pr_lib with its own identity and a module environment whose __index points to _ENV. Category selection records the active folder in activeBridges, including singular aliases. Inventory, framework and API normalizers complement public contracts; the generic framework normalizer is not applied to Forge. The adapters API references selected services; aliases such as db/sql, bank/banking and vehicleKey/vehicleKeys preserve alternative access forms."},"code":"print(pr_lib.activeBridges.frameworks)\nprint(pr_lib.activeBridges.inventory)\nprint(pr_lib.callback.getMode())","note":{"pt":"A API de banco no cliente usa o módulo default client; a seleção real de banco e backups ocorre no servidor. Minigames e clipboard possuem operações específicas do cliente. O clipboard no servidor retorna false, client_only.","en":"The client database API uses the default client module; actual database selection and backups occur on the server. Minigames and clipboard have client-specific operations. Server clipboard returns false, client_only."}},
      {"id":"core-files","title":{"pt":"Arquivos JSON e persistência do Core","en":"Core JSON files and persistence"},"text":{"pt":"loadJson/readJson decodificam arquivos; jsonExists verifica candidatos. Caminhos JSON explícitos preservam primeiro o nome literal, enquanto notação pontuada sem extensão prioriza subpastas. saveJson/writeJson retornam sucesso e metadata resource/path/bytes ou false e motivo. updateJson/mergeJson aceitam tabela com merge superficial ou função de transformação e retornam true, valor atualizado, metadata. deleteJson grava null, não remove fisicamente o arquivo.","en":"loadJson/readJson decode files; jsonExists checks candidates. Explicit JSON paths prioritize literal filenames, while dotted notation without an extension prioritizes subdirectories. saveJson/writeJson return success and resource/path/bytes metadata or false and a reason. updateJson/mergeJson accept a shallow-merge table or transformation function and return true, updated value, metadata. deleteJson writes null rather than physically deleting the file."},"code":"-- Server-side persistence\nlocal ok, value, info = pr_lib.updateJson('data.settings', { enabled = true })\nif ok then print(info.path, value.enabled) end","note":{"pt":"A proteção opt-in de bridge/persistence.lua é server-only: jsonDraft permite cópia integral ou seletiva; withJsonLock usa lock local por caminho, reentrante na mesma coroutine e retorna false, busy para outro proprietário; wrapJsonMutations aplica esse lock a métodos selecionados. Recovery, batch e incidentes são APIs explícitas, não tarefas automáticas de polling.","en":"Opt-in protection in bridge/persistence.lua is server-only: jsonDraft supports full or selective copies; withJsonLock uses a local per-path lock, reentrant in the same coroutine and returning false, busy for another owner; wrapJsonMutations applies the lock to selected methods. Recovery, batch and incident APIs are explicit, not automatic polling tasks."}},
      {"id":"core-services","title":{"pt":"Serviços transversais e biblioteca lazy","en":"Cross-cutting services and lazy library"},"text":{"pt":"bridge/environment.lua normaliza production/dev/test e a opção de callback secure. O runtime seleciona legacy ou secure e expõe callback.getMode. O cache consumidor é passivo: state, central e resources alimentam a API, com player no cliente; dados são publicados por produtores, não coletados individualmente por consumidor. bridge/library/init.lua mantém uma biblioteca canônica lazy por ambiente, compartilhando collections e entities, sem importar ox_lib nem inicializar adapters de framework.","en":"bridge/environment.lua normalizes production/dev/test and the secure callback option. The runtime selects legacy or secure and exposes callback.getMode. Consumer cache is passive: state, central and resources feed the API, with player on the client; data is published by producers rather than gathered separately per consumer. bridge/library/init.lua maintains a canonical lazy library per environment, sharing collections and entities without importing ox_lib or initializing framework adapters."}},
      {"id":"core-consumer-utilities","title":{"pt":"Utilitários locais do consumidor","en":"Consumer-local utilities"},"text":{"pt":"addExports registra exports no próprio resource consumidor e contexto atual. Aceita nome e função, mapa de funções ou função com nome inferível; registros repetidos da mesma função são aceitos, conflitos retornam already_registered. setInterval cria uma thread com argumentos e retorna ID; chamar com ID altera o atraso. clearInterval marca a entrada como inativa. SetInterval/ClearInterval globais são instalados apenas se ausentes.","en":"addExports registers exports in the consumer resource and current context. It accepts a name and function, a function map or a function with an inferable name; repeated registration of the same function is accepted, conflicts return already_registered. setInterval creates a thread with arguments and returns an ID; calling with an ID changes its delay. clearInterval marks the entry inactive. Global SetInterval/ClearInterval are installed only when absent."},"code":"local ok, reason = pr_lib.addExports('GetBridgeContext', function()\n    return pr_lib.context\nend)\nlocal id = pr_lib.setInterval(function() print('tick') end, 1000)\npr_lib.setInterval(id, 2000)\npr_lib.clearInterval(id)"},
      {"id":"core-reference","title":{"pt":"Referência complementar do Core","en":"Supplementary Core reference"},"text":{"pt":"checkDependency(resource, minimumVersion, printMessage?, versionOverride?) está disponível nos dois contextos e compara componentes numéricos da versão, usando metadata version ou override; retorna true ou false, mensagem. Não verifica se o resource está iniciado. versionCheck(repository?) é implementado no servidor: consulta releases/latest após 1000 ms, usa metadata repository quando omitido, ignora prereleases e imprime o resultado; não retorna a versão remota de forma síncrona. logger(source, event, message, tag?) imprime resource, evento, tag opcional e mensagem no console; source não é usado para roteamento nessa implementação. waitFor(callback, message?, timeout?, raiseOnTimeout?) executa callback até retornar valor diferente de nil (inclusive false), com Wait(0); timeout padrão 1000 ms, false desativa limite. No timeout retorna false ou lança erro se message ou raiseOnTimeout estiver presente.","en":"checkDependency(resource, minimumVersion, printMessage?, versionOverride?) is available in both contexts and compares numeric version components using version metadata or an override; returns true or false, message. It does not check whether the resource is started. versionCheck(repository?) is implemented on the server: requests releases/latest after 1000 ms, uses repository metadata when omitted, ignores prereleases and prints the result; it does not synchronously return the remote version. logger(source, event, message, tag?) prints resource, event, optional tag and message to the console; source is not used for routing in this implementation. waitFor(callback, message?, timeout?, raiseOnTimeout?) calls the callback until a non-nil value (including false) is returned, yielding with Wait(0); default timeout is 1000 ms, false disables the limit. On timeout it returns false or raises an error if message or raiseOnTimeout is present."},"code":"local ok, reason = pr_lib.checkDependency('pr_bridge', '1.4.16', true)\npr_lib.logger(nil, 'startup', 'Core ready', 'INFO')\nlocal ready = pr_lib.waitFor(function()\n    if GetResourceState('pr_bridge') == 'started' then return true end\nend, nil, 2000)\n-- Server only:\npr_lib.versionCheck('Pierremoraes-ofc/pr_bridge')"},
      {"id":"core-recovery-reference","title":{"pt":"Referência de recuperação e proteção JSON","en":"JSON recovery and protection reference"},"text":{"pt":"APIs exclusivas do servidor: jsonDraft(value, branches?) copia profundamente por padrão ou copia seletivamente ramos true, shallow ou tabelas de seleção. withJsonLock(path, action, ...) preserva retornos da ação, libera lock mesmo após exceção e propaga o erro. wrapJsonMutations(path, service, methods) substitui os métodos indicados por wrappers com lock. loadJsonRecovery(path) tenta arquivo principal e .bak, retorna valor e recovered_backup quando recuperado; retorna nil se ambos ausentes e lança erro se existentes mas inválidos. saveJsonRecovery(path, value, options?) usa lock, valida bytes anteriores, cria backup e tenta restaurar em falha. options.backup = 'on_failure' reduz backups em operações frequentes após seed. Retorna true e metadata (bytes ou unchanged), ou false e busy/encode_failed/invalid_previous_json/backup_failed/save_failed. saveJsonBatch(changes) recebe mapa caminho → valor, ordena caminhos, obtém locks e tenta rollback de arquivos anteriores em falha; retorna true ou false, motivo, inclusive reconciliation_required quando restauração falha. recordJsonIncident(path, key, details) registra incidente no journal path .. '.incidents.json' e retorna resultado da gravação.","en":"Server-only APIs: jsonDraft(value, branches?) deep-copies by default or selectively copies branches marked true, shallow or nested selection tables. withJsonLock(path, action, ...) preserves action returns, releases the lock after exceptions and propagates errors. wrapJsonMutations(path, service, methods) replaces selected methods with locked wrappers. loadJsonRecovery(path) tries the primary file and .bak, returns value and recovered_backup on recovery; returns nil if both are absent and raises an error if existing copies are invalid. saveJsonRecovery(path, value, options?) locks, validates previous bytes, backs up and attempts restoration on failure. options.backup = 'on_failure' reduces backups on hot paths after seeding. Returns true and metadata (bytes or unchanged), or false and busy/encode_failed/invalid_previous_json/backup_failed/save_failed. saveJsonBatch(changes) accepts a path-to-value map, sorts paths, acquires locks and attempts rollback of earlier files on failure; returns true or false, reason, including reconciliation_required if restoration fails. recordJsonIncident(path, key, details) records an incident in the path .. '.incidents.json' journal and returns the write result."},"code":"-- Server: explicit protected persistence\nlocal path = 'data/settings.json'\nlocal current = pr_lib.loadJsonRecovery(path) or {}\nlocal draft = pr_lib.jsonDraft(current)\ndraft.enabled = true\nlocal ok, info = pr_lib.saveJsonRecovery(path, draft)\nif not ok then print(info) end","note":{"pt":"Locks são locais ao runtime; recuperação e batch não garantem atomicidade contra perda de energia nem transações entre resources. A restauração é uma tentativa em runtime, não uma garantia de durabilidade.","en":"Locks are runtime-local; recovery and batch do not guarantee power-loss atomicity or cross-resource transactions. Restoration is a runtime attempt, not a durability guarantee."}},
      {"id":"dependency-manifest","title":{"pt":"Dependências e manifest do resource","en":"Resource dependencies and manifest"},"text":{"pt":"O fxmanifest.lua 1.4.16 declara cerulean, gta5, Lua 5.4 e OAL experimental. Não declara dependency/dependencies externas obrigatórias. Frameworks, inventários, SQL e demais integrações são opcionais conforme a funcionalidade usada; ausência de dependência no manifest não garante que todas as operações funcionem sem backend. Os provides estáticos ox_lib, ox_target, es_extended, qb-core e qbx_core são identidades de substituição, não instalações dos recursos originais.","en":"The 1.4.16 fxmanifest.lua declares cerulean, gta5, Lua 5.4 and experimental OAL. It declares no mandatory external dependency/dependencies. Frameworks, inventories, SQL and other integrations are optional according to the feature used; absence of a manifest dependency does not guarantee all operations work without a backend. Static provides ox_lib, ox_target, es_extended, qb-core and qbx_core are replacement identities, not installations of the original resources."},"code":"-- Consumer fxmanifest.lua\nfx_version 'cerulean'\ngame 'gta5'\nlua54 'yes'\ndependency 'pr_bridge'\nshared_script '@pr_bridge/init.lua'\nclient_script 'client.lua'\nserver_script 'server.lua'"},
      {"id":"dependency-order","title":{"pt":"Ordem de inicialização e perfis","en":"Startup order and deployment profiles"},"text":{"pt":"Inicie os backends reais necessários antes do PR Bridge para que sejam detectados na composição inicial; depois inicie os consumidores. Os exemplos são perfis ilustrativos, não uma lista universal de dependências de cada framework. Preserve a ordem exigida pelo próprio backend. Para executar um framework original, remova o provide correspondente do manifest PR; para ox_lib/ox_target originais, desative compatOx_lib e os provides correspondentes. Reinicie PR Bridge e consumidores após alterações de compatibilidade.","en":"Start required real backends before PR Bridge so initial composition can detect them, then start consumers. These are illustrative profiles, not universal dependency lists for each framework. Preserve each backend's own required order. When running an original framework, remove its corresponding PR manifest provide; for original ox_lib/ox_target, disable compatOx_lib and corresponding provides. Restart PR Bridge and consumers after compatibility changes."},"code":"# server.cfg — choose ONE profile\n# Standalone: Config.Framework = 'auto'; no framework started\n# ESX: ensure es_extended\n# QB: ensure qb-core\n# QBX: ensure qbx_core\n# Forge migration: setr forge:kernel true\n# Start required real backend services first\nensure pr_bridge\nensure my_resource","note":{"pt":"Forge: forge:kernel=true força Config.Framework='forge'. A sequência completa dos recursos Forge não está definida neste manifest; siga o perfil de implantação Forge. Para standalone, desative fachadas não desejadas; auto seleciona default somente quando nenhum candidato é detectado.","en":"Forge: forge:kernel=true forces Config.Framework='forge'. The complete Forge resource sequence is not defined by this manifest; follow the Forge deployment profile. For standalone, disable unwanted facades; auto selects default only when no candidate is detected."}},
      {"id":"bootstrap-host","title":{"pt":"Bootstrap do anfitrião: shared, server e client","en":"Host bootstrap: shared, server and client"},"text":{"pt":"O manifest executa shared_scripts na ordem core, locale, config, debug, init, player_lifecycle e notifications/cl_events. No servidor carrega version, bubble_server, target runtime_server, interface/server/config e compat/loader. No cliente carrega target runtime_client, defaults, compat_qtarget, interact runtime_client, bubble_client, interface/client/host e compat/loader. ui_page aponta para interface/loader/index.html; files distribui imports, módulos Lua, locales ox e bundles Vue/Svelte com assets. A declaração files disponibiliza arquivos, não executa todos os módulos automaticamente.","en":"The manifest executes shared_scripts in order: core, locale, config, debug, init, player_lifecycle and notifications/cl_events. Server scripts load version, bubble_server, target runtime_server, interface/server/config and compat/loader. Client scripts load target runtime_client, defaults, compat_qtarget, interact runtime_client, bubble_client, interface/client/host and compat/loader. ui_page points to interface/loader/index.html; files distributes imports, Lua modules, ox locales and Vue/Svelte bundles with assets. The files declaration makes files available, not automatically executed."}},
      {"id":"bootstrap-consumer","title":{"pt":"Bootstrap do consumidor e diagnóstico","en":"Consumer bootstrap and diagnostics"},"text":{"pt":"init.lua exige Lua 5.4, retorna imediatamente no próprio pr_bridge e verifica se o bridge está started antes de carregar PRCore. Reutiliza pr_lib do mesmo consumidor em condições previstas e rejeita duplicações incompatíveis. O caminho legado @ox_lib/init.lua tem tratamento específico, incluindo redirecionamento Forge e validação de compatOx_lib. O ambiente consumidor carrega locale, config, debug, environment, callbacks, adapters e normalizadores; depois publica cache passivo, settings, biblioteca lazy e compatibilidade ox quando habilitada. O runtime Forge recebe Complete(public) ao final.","en":"init.lua requires Lua 5.4, returns immediately inside pr_bridge itself and checks that the bridge is started before loading PRCore. It reuses pr_lib from the same consumer under supported conditions and rejects incompatible duplicate imports. The legacy @ox_lib/init.lua path has special handling, including Forge redirection and compatOx_lib validation. The consumer environment loads locale, config, debug, environment, callbacks, adapters and normalizers; then publishes passive cache, settings, lazy library and ox compatibility when enabled. The Forge runtime receives Complete(public) at the end."},"code":"print(pr_lib.name, pr_lib.resource, pr_lib.context)\nfor category, adapter in pairs(pr_lib.activeBridges) do\n    print(category, adapter)\nend\nprint(pr_lib.environment.getMode(), pr_lib.callback.getMode())"},
      {"id":"bootstrap-selection","title":{"pt":"Seleção automática, configuração forçada e fallback","en":"Automatic selection, forced configuration and fallback"},"text":{"pt":"ConfigBridge é uma lista ordenada por categoria; o primeiro resource iniciado vence. Framework forge/forge-core e custom possuem rotas especiais. Framework, Target e Database aceitam nome do resource ou folder; se o candidato forçado não estiver iniciado, a busca automática continua. Database também consulta Config.SQL quando Config.Database não estiver definido. Sem candidato, usa default. Target=native e progressbar prioriza pr_bridge na configuração distribuída. A seleção é realizada durante a composição; não presuma troca automática de adapter em runtime.","en":"ConfigBridge is an ordered list per category; the first started resource wins. Framework forge/forge-core and custom have special routes. Framework, Target and Database accept resource or folder names; if the forced candidate is not started, automatic selection continues. Database also checks Config.SQL when Config.Database is unset. Without a candidate, default is used. Target=native and progressbar prioritizes pr_bridge in the shipped configuration. Selection occurs during composition; do not assume automatic runtime adapter switching."}},
      {"id":"bootstrap-config","title":{"pt":"Catálogo de configuração de inicialização","en":"Startup configuration catalog"},"text":{"pt":"Defaults distribuídos em bridge/config.lua: ui_interface=svelte (alternativa vue), Debug=false, Framework=auto, Database=auto, Target=native, compatOx_lib=true, compatFramework=forge, compatQBCore=true, VersionCheck=true, OxCirclePosition=bottom. Fivem.VehiclePropertiesStateBag e VehiclePropertiesBroadcastFallback são false. compatQBAccounts mapeia cash/bank; compatESXAccounts mapeia money→cash e bank→bank; compatPickupAccounts mapeia money→money; compatMetadata mapeia ssn→ssn. compatQBConfig, compatESXComponentItems e compatDiscordWebhookConvars são tabelas vazias; compatServices contém frameworks e inventories vazios; compatCommitJobs=false. Serviços customizados usam false ou {resource, export}; webhooks devem usar ConVars privadas. Não invente contas ou identificadores sem equivalente.","en":"Shipped defaults in bridge/config.lua: ui_interface=svelte (alternative vue), Debug=false, Framework=auto, Database=auto, Target=native, compatOx_lib=true, compatFramework=forge, compatQBCore=true, VersionCheck=true, OxCirclePosition=bottom. Fivem.VehiclePropertiesStateBag and VehiclePropertiesBroadcastFallback are false. compatQBAccounts maps cash/bank; compatESXAccounts maps money→cash and bank→bank; compatPickupAccounts maps money→money; compatMetadata maps ssn→ssn. compatQBConfig, compatESXComponentItems and compatDiscordWebhookConvars are empty tables; compatServices contains empty frameworks and inventories; compatCommitJobs=false. Custom services use false or {resource, export}; webhooks must use private ConVars. Do not invent accounts or identifiers without equivalents."}},
      {"id":"bootstrap-convars","title":{"pt":"ConVars, metadata e ambiente","en":"ConVars, metadata and environment"},"text":{"pt":"pr_bridge:environment aceita production/prod, development/dev e test/testing (default production). pr_bridge:callback:secure default false. Limites callback: timeout 10000 ms (mínimo 1000), maxPending 1024 (mínimo 16), maxPendingPerPlayer 64 (mínimo 4), maxInboundPerPlayer 32 (mínimo 4). Locale: pr_bridge:locale → locale → qb_locale → en-us; o host replica a escolha. Metadata pr_bridge_debug aceita true/yes/1 no consumidor; pr_bridge_framework informa rotas declaradas. version, repository e discord alimentam diagnóstico de versões. pr_bridge:translator_auto_notify default true no cliente. forge:kernel=true ativa o perfil Forge. Developer tools exigem ambiente não production e ACE pr_bridge.developer ou forge-core.admin no servidor (console source 0 permitido).","en":"pr_bridge:environment accepts production/prod, development/dev and test/testing (default production). pr_bridge:callback:secure defaults false. Callback limits: timeout 10000 ms (minimum 1000), maxPending 1024 (minimum 16), maxPendingPerPlayer 64 (minimum 4), maxInboundPerPlayer 32 (minimum 4). Locale: pr_bridge:locale → locale → qb_locale → en-us; host replicates the choice. Consumer pr_bridge_debug metadata accepts true/yes/1; pr_bridge_framework declares routes. version, repository and discord feed version diagnostics. pr_bridge:translator_auto_notify defaults true on client. forge:kernel=true activates Forge profile. Developer tools require non-production environment and pr_bridge.developer or forge-core.admin ACE on server (console source 0 allowed)."},"code":"setr pr_bridge:environment production\nsetr pr_bridge:locale pt-br\nsetr pr_bridge:callback:secure false\nsetr pr_bridge:callback:timeout 10000\nsetr pr_bridge:callback:maxPending 1024\nsetr pr_bridge:callback:maxPendingPerPlayer 64\nsetr pr_bridge:callback:maxInboundPerPlayer 32"},
      {"id":"bootstrap-compatibility","title":{"pt":"Dispatcher de compatibilidade e falhas","en":"Compatibility dispatcher and failures"},"text":{"pt":"compat/loader.lua carrega ox_host somente com compatOx_lib=true. Com compatFramework verdadeiro e diferente de off, carrega host ESX, host QB salvo compatQBCore=false, e host QBX quando ActiveBridges.frameworks=forge. O dispatcher não inicia os frameworks originais. bridge/version.lua aguarda 5000 ms e, se VersionCheck e pr_lib.versionCheck estiverem disponíveis, solicita verificação da release. Falhas de importação: Lua incompatível, PR Bridge não iniciado, core ausente, erro de compilação ou duplicação incompatível. Verifique estado real, provides, ordem de ensure, metadata e activeBridges antes de diagnosticar o adapter.","en":"compat/loader.lua loads ox_host only with compatOx_lib=true. With truthy compatFramework other than off, it loads ESX host, QB host unless compatQBCore=false, and QBX host when ActiveBridges.frameworks=forge. The dispatcher does not start original frameworks. bridge/version.lua waits 5000 ms and, if VersionCheck and pr_lib.versionCheck are available, requests release checking. Import failures include incompatible Lua, PR Bridge not started, missing core, compilation errors or incompatible duplicate imports. Check actual state, provides, ensure order, metadata and activeBridges before diagnosing an adapter."}},
      {"id":"provider-frameworks","title":{"pt":"Providers — Frameworks","en":"Providers — Frameworks"},"text":{"pt":"API pública: pr_lib.framework. A tabela reproduz a prioridade de ConfigBridge.frameworks e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: custom, default, forge. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.framework. The table reproduces ConfigBridge.frameworks priority and context files found in the repository. Additional folders outside automatic selection: custom, default, forge. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","core","tmc","client / server"],["2","ND_Core","nd","client / server"],["3","ox_core","ox","client / server"],["4","es_extended","esx","client / server"],["5","qbx_core","qbx","client / server"],["6","qbx-core","qbx","client / server"],["7","qb-core","qb","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.frameworks)\n-- Adapter source: bridge/frameworks/<folder>/<context>.lua"},
      {"id":"provider-inventories","title":{"pt":"Providers — Inventários","en":"Providers — Inventories"},"text":{"pt":"API pública: pr_lib.inventory. A tabela reproduz a prioridade de ConfigBridge.inventories e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: compat, default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.inventory. The table reproduces ConfigBridge.inventories priority and context files found in the repository. Additional folders outside automatic selection: compat, default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","ox_inventory","ox","client / server"],["2","tgiann-inventory","tgiann","client / server"],["3","core_inventory","core","client / server"],["4","ps-inventory","ps","client / server"],["5","ak47_inventory","ak47","client / server"],["6","jaksam_inventory","jaksam","client / server"],["7","qs-inventory","quasar","client / server"],["8","codem-inventory","codem","client / server"],["9","minventory","codem","client / server"],["10","origen_inventory","origen","client / server"],["11","qb-inventory","qb","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.inventories)\n-- Adapter source: bridge/inventories/<folder>/<context>.lua"},
      {"id":"provider-notifications","title":{"pt":"Providers — Notificações","en":"Providers — Notifications"},"text":{"pt":"API pública: pr_lib.notify. A tabela reproduz a prioridade de ConfigBridge.notifications e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.notify. The table reproduces ConfigBridge.notifications priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","ox_lib","ox_lib","client / server"],["2","okokNotify","okok","client / server"],["3","mythic_notify","mythic","client / server"],["4","pNotify","pnotify","client / server"],["5","17mov_Hud","hud17","client / server"],["6","codem-notification","codem_notification","client / server"],["7","es_extended","esx","client / server"],["8","qb-core","qb","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.notifications)\n-- Adapter source: bridge/notifications/<folder>/<context>.lua"},
      {"id":"provider-menus","title":{"pt":"Providers — Menus","en":"Providers — Menus"},"text":{"pt":"API pública: pr_lib.menus. A tabela reproduz a prioridade de ConfigBridge.menus e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.menus. The table reproduces ConfigBridge.menus priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","ox_lib","ox_lib","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.menus)\n-- Adapter source: bridge/menus/<folder>/<context>.lua"},
      {"id":"provider-targets","title":{"pt":"Providers — Target","en":"Providers — Target"},"text":{"pt":"API pública: pr_lib.target. A tabela reproduz a prioridade de ConfigBridge.targets e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.target. The table reproduces ConfigBridge.targets priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","ox_target","ox","client / server"],["2","core_focus","core_focus","client / server"],["3","qb-target","qb","client / server"],["4","pr_bridge","native","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.targets)\n-- Adapter source: bridge/targets/<folder>/<context>.lua"},
      {"id":"provider-textui","title":{"pt":"Providers — Text UI","en":"Providers — Text UI"},"text":{"pt":"API pública: pr_lib.textuiAdapter. A tabela reproduz a prioridade de ConfigBridge.textui e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.textuiAdapter. The table reproduces ConfigBridge.textui priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","ox_lib","ox_lib","client / server"],["2","jg-textui","jg","client / server"],["3","okokTextUI","okok","client / server"],["4","cd_drawtextui","cd","client / server"],["5","codem-textui","codem","client / server"],["6","brutal_textui","brutal","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.textui)\n-- Adapter source: bridge/textui/<folder>/<context>.lua"},
      {"id":"provider-banking","title":{"pt":"Providers — Bancos","en":"Providers — Banking"},"text":{"pt":"API pública: pr_lib.banking. A tabela reproduz a prioridade de ConfigBridge.banking e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.banking. The table reproduces ConfigBridge.banking priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","Renewed-Banking","renewed","client / server"],["2","qb-banking","qb_banking","client / server"],["3","okokBanking","okok","client / server"],["4","tgiann-bank","tgiann","client / server"],["5","kartik-banking","kartik","client / server"],["6","fd_banking","fd","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.banking)\n-- Adapter source: bridge/banking/<folder>/<context>.lua"},
      {"id":"provider-phones","title":{"pt":"Providers — Telefones","en":"Providers — Phones"},"text":{"pt":"API pública: pr_lib.phone. A tabela reproduz a prioridade de ConfigBridge.phones e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.phone. The table reproduces ConfigBridge.phones priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","qs-smartphone-pro","qs_smartphone","client / server"],["2","lb-phone","lb_phone","client / server"],["3","okokPhone","okok_phone","client / server"],["4","yseries","y_phone","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.phones)\n-- Adapter source: bridge/phones/<folder>/<context>.lua"},
      {"id":"provider-progressbar","title":{"pt":"Providers — Progresso","en":"Providers — Progress"},"text":{"pt":"API pública: pr_lib.progress. A tabela reproduz a prioridade de ConfigBridge.progressbar e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.progress. The table reproduces ConfigBridge.progressbar priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","pr_bridge","native","client / server"],["2","ox_lib","qbx","client / server"],["3","qb-core","qb","client / server"],["4","es_extended","esx","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.progressbar)\n-- Adapter source: bridge/progressbar/<folder>/<context>.lua"},
      {"id":"provider-minigames","title":{"pt":"Providers — Minigames","en":"Providers — Minigames"},"text":{"pt":"API pública: pr_lib.minigame. A tabela reproduz a prioridade de ConfigBridge.minigames e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.minigame. The table reproduces ConfigBridge.minigames priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","glitch-minigames","glitch","client / server"],["2","glitch-minigame","glitch","client / server"],["3","mhacking","mhacking","client / server"],["4","ox_lib","ox_lib","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.minigames)\n-- Adapter source: bridge/minigames/<folder>/<context>.lua"},
      {"id":"provider-weather","title":{"pt":"Providers — Clima","en":"Providers — Weather"},"text":{"pt":"API pública: pr_lib.weather. A tabela reproduz a prioridade de ConfigBridge.weather e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: nenhuma. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.weather. The table reproduces ConfigBridge.weather priority and context files found in the repository. Additional folders outside automatic selection: none. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","Renewed-Weathersync","renewed","client / server"],["2","cd_easytime","cd_easytime","client / server"],["3","qb-weathersync","qb","client / server"],["4","default","default","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.weather)\n-- Adapter source: bridge/weather/<folder>/<context>.lua"},
      {"id":"provider-database","title":{"pt":"Providers — Banco de dados","en":"Providers — Database"},"text":{"pt":"API pública: pr_lib.database. A tabela reproduz a prioridade de ConfigBridge.database e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: backup, default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.database. The table reproduces ConfigBridge.database priority and context files found in the repository. Additional folders outside automatic selection: backup, default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","oxmysql","oxmysql","server"],["2","ghmattimysql","ghmattimysql","server"],["3","mysql-async","mysql_async","server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.database)\n-- Adapter source: bridge/database/<folder>/<context>.lua"},
      {"id":"provider-fuel","title":{"pt":"Providers — Combustível","en":"Providers — Fuel"},"text":{"pt":"API pública: pr_lib.fuel. A tabela reproduz a prioridade de ConfigBridge.fuel e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.fuel. The table reproduces ConfigBridge.fuel priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","cdn-fuel","cdn","client / server"],["2","lc_fuel","lc_fuel","client / server"],["3","LegacyFuel","legacyfuel","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.fuel)\n-- Adapter source: bridge/fuel/<folder>/<context>.lua"},
      {"id":"provider-vehicle_key","title":{"pt":"Providers — Chaves de veículos","en":"Providers — Vehicle keys"},"text":{"pt":"API pública: pr_lib.vehicle_key. A tabela reproduz a prioridade de ConfigBridge.vehicle_key e os arquivos de contexto encontrados no repositório. Pastas adicionais fora da lista automática: default. A presença de um arquivo não comprova suporte a todas as operações; pode conter fallback ou stub.","en":"Public API: pr_lib.vehicle_key. The table reproduces ConfigBridge.vehicle_key priority and context files found in the repository. Additional folders outside automatic selection: default. File presence does not establish support for every operation; it may contain a fallback or stub."},"table":{"headers":["Priority","Resource","Adapter folder","Files (context)"],"rows":[["1","mm_carkeys","mm_carkeys","client / server"],["2","pr_carkeys","pr_carkeys","client / server"],["3","mri_Qcarkeys","mri_Qcarkeys","client / server"],["4","qb-vehiclekeys","qb-vehiclekeys","client / server"],["5","qbx_vehiclekeys","qbx_vehiclekeys","client / server"],["6","wasabi_carlock","wasabi_carlock","client / server"]]},"code":"-- Inspect the selected adapter\nprint(pr_lib.activeBridges.vehicle_key)\n-- Adapter source: bridge/vehicle_key/<folder>/<context>.lua"},
      {"id":"adapter-sql-contracts","title":{"pt":"Adapters SQL — contratos individuais","en":"SQL adapters — individual contracts"},"text":{"pt":"Nos três drivers reais, query, execute, insert, scalar, single, prepare, rawExecute, update e run recebem (query, parameters?, cb?). Sem callback aguardam o resultado; com callback entregam o resultado a cb e não retornam o payload diretamente. Erros síncronos ao invocar o driver são capturados e resultam em nil. query retorna linhas do driver; execute preserva payload bruto; insert retorna identificador conforme driver; scalar retorna valor; single retorna primeira linha ou nil; update converte affectedRows/affected_rows ou resultado numérico para número ou nil. run classifica SELECT, SHOW, DESCRIBE e EXPLAIN como leitura pelo primeiro token. transaction(queries, parameters?, cb?) aceita callback na segunda posição. isReady() retorna boolean; GetResourceName() retorna nome; ready(cb?) consulta prontidão sem callback ou aguarda em thread com intervalo de 50 ms. Aliases: read/fetch/fetchAll=query, write=execute, auto=run nos drivers reais.","en":"All three real drivers expose query, execute, insert, scalar, single, prepare, rawExecute, update and run with (query, parameters?, cb?). Without callback they await the result; with callback they deliver it to cb and do not return the payload directly. Synchronous driver invocation errors are caught and yield nil. query returns driver rows; execute preserves raw payload; insert returns driver-specific identifier; scalar returns a value; single returns first row or nil; update converts affectedRows/affected_rows or numeric result to number or nil. run classifies SELECT, SHOW, DESCRIBE and EXPLAIN as reads by first token. transaction(queries, parameters?, cb?) accepts callback in second position. isReady() returns boolean; GetResourceName() returns name; ready(cb?) checks readiness without callback or waits in a thread at 50 ms intervals. Aliases: read/fetch/fetchAll=query, write=execute, auto=run on real drivers."},"code":"local db = pr_lib.database\nlocal rows = db.query('SELECT id FROM users WHERE id = ?', { 1 })\nlocal row = db.single('SELECT id FROM users WHERE id = ?', { 1 })\nlocal affected = db.update('UPDATE users SET active = ? WHERE id = ?', { 1, 1 })"},
      {"id":"adapter-sql-provider-details","title":{"pt":"Particularidades dos drivers SQL","en":"SQL driver specifics"},"text":{"pt":"oxmysql: query/execute/insert/scalar/prepare/rawExecute/transaction delegam aos exports homônimos; single usa query. ghmattimysql: query e execute usam execute; insert extrai insertId, insert_id ou [1] de tabela; scalar usa primeiro valor encontrado por pairs na primeira linha (use uma coluna). mysql-async: usa mysql_fetch_all, mysql_execute, mysql_insert, mysql_fetch_scalar e mysql_transaction; isReady exige started e export is_ready=true, enquanto oxmysql e ghmattimysql verificam estado contendo start. Os dois drivers legados emulam prepare: leitura de uma linha/uma coluna vira escalar, demais retornam linhas; parâmetros em lista de tabelas executam sequencialmente e retornam lista de resultados. rawExecute emulado converte número em {affectedRows=n}; batch não implica transação. transaction legado converte statements para {query,values,parameters} e normaliza sucesso para boolean. Default client/server: driver none, resource nil, isReady=false, ready retorna false e chama cb(false); operações indisponíveis retornam nil e cb(nil) quando fornecido na terceira posição. Default não declara auto; run/update/write apontam para execute.","en":"oxmysql: query/execute/insert/scalar/prepare/rawExecute/transaction delegate to same-named exports; single uses query. ghmattimysql: query and execute use execute; insert extracts insertId, insert_id or [1] from a table; scalar uses first pairs value in first row (select one column). mysql-async: uses mysql_fetch_all, mysql_execute, mysql_insert, mysql_fetch_scalar and mysql_transaction; isReady requires started and is_ready=true, whereas oxmysql and ghmattimysql check state containing start. Both legacy drivers emulate prepare: one-row/one-column reads become scalar, others return rows; a list of parameter tables runs sequentially and returns a result list. Emulated rawExecute converts number to {affectedRows=n}; batch does not imply transaction. Legacy transaction converts statements to {query,values,parameters} and normalizes success to boolean. Default client/server: driver none, resource nil, isReady=false, ready returns false and calls cb(false); unavailable operations return nil and cb(nil) when supplied in third position. Default does not declare auto; run/update/write point to execute."}},
      {"id":"adapter-sql-backup","title":{"pt":"Backup SQL — opções e retornos","en":"SQL backup — options and returns"},"text":{"pt":"O módulo backup/server.lua expõe create(options), run e export como aliases. options aceita tabela ou modo; mode/type: schema (table/tables/structure), data (insert/inserts/dados), both padrão. resource/targetResource define destino; path/file padrão backups/database.sql; extensão .sql acrescentada automaticamente. tables aceita string ou lista; sem lista consulta tabelas BASE TABLE. dropTable=false omite DROP TABLE; rowsPerInsert padrão 100, mínimo 1. Sucesso: true,{resource,path,mode,tables,rows,bytes}. Falhas: false,write_unavailable/database_unavailable/database_not_ready/invalid_resource/invalid_path/invalid_table/save_failed ou nome da tabela seguido de schema_unavailable/invalid_table. O módulo gera SQL de estrutura e/ou dados, não executa restauração nem garante snapshot transacional.","en":"The backup/server.lua module exposes create(options), with run and export aliases. options accepts a table or mode; mode/type: schema (table/tables/structure), data (insert/inserts/dados), default both. resource/targetResource selects destination; path/file defaults to backups/database.sql; .sql extension is appended automatically. tables accepts string or list; absent list discovers BASE TABLE entries. dropTable=false omits DROP TABLE; rowsPerInsert defaults to 100, minimum 1. Success: true,{resource,path,mode,tables,rows,bytes}. Failures: false,write_unavailable/database_unavailable/database_not_ready/invalid_resource/invalid_path/invalid_table/save_failed or table name followed by schema_unavailable/invalid_table. The module generates schema and/or data SQL, does not restore it or guarantee a transactional snapshot."}},
      {"id":"adapter-fuel-contracts","title":{"pt":"Combustível — contratos por adapter","en":"Fuel — contracts by adapter"},"text":{"pt":"cdn-fuel (cdn), lc_fuel e LegacyFuel (legacyfuel) implementam no cliente GetResourceName() → string com nome exato do resource, GetFuel(vehicle) → nível retornado pelo export ou 0.0 se entidade inexistente, SetFuel(vehicle, amount, type?) → sem retorno explícito; ignora entidade inexistente e não encaminha type ao export. Os três servidores apenas registram detecção e retornam tabela vazia. Default client: GetResourceName() → standalone; GetFuel usa GetVehicleFuelLevel, ou 0.0 para entidade inexistente; SetFuel retorna false se inválida, senão converte amount para número (fallback 0), limita a 0–100, chama SetVehicleFuelLevel e retorna true. Default server retorna tabela vazia. Não trate nil dos setters externos como falha automática.","en":"cdn-fuel (cdn), lc_fuel and LegacyFuel (legacyfuel) implement client GetResourceName() → exact resource name string, GetFuel(vehicle) → export fuel level or 0.0 for missing entity, SetFuel(vehicle, amount, type?) → no explicit return; ignores missing entity and does not forward type to export. All three server files only log detection and return empty tables. Default client: GetResourceName() → standalone; GetFuel uses GetVehicleFuelLevel or 0.0 for missing entity; SetFuel returns false for invalid entity, otherwise converts amount to number (fallback 0), clamps to 0–100, calls SetVehicleFuelLevel and returns true. Default server returns empty table. Do not interpret nil from external setters as automatic failure."},"code":"-- Client\nlocal vehicle = GetVehiclePedIsIn(PlayerPedId(), false)\nif DoesEntityExist(vehicle) then\n    print(pr_lib.fuel.GetResourceName(), pr_lib.fuel.GetFuel(vehicle))\n    pr_lib.fuel.SetFuel(vehicle, 75)\nend"},
      {"id":"adapter-weather-client","title":{"pt":"Clima — contratos client-side","en":"Weather — client-side contracts"},"text":{"pt":"Renewed-Weathersync: ToggleSync(toggle) encaminha toggle==true; GetSnapshot(), GetCurrentRegion(), GetRegionFromCoords(coords), GetRegionalWeather() (export GetCurrentRegionWeather) retornam ok,result via pcall; resource parado retorna false,weather_resource_stopped. ok indica execução do export, não necessariamente sucesso semântico. OnChange(fn) exige função e retorna handler de pr_bridge:weather:changed; GetResourceName retorna Renewed-Weathersync. cd_easytime: ToggleSync(toggle) emite cd_easytime:PauseSync com valor original, sem retorno explícito. qb-weathersync: ToggleSync(toggle) emite EnableSync se truthy, DisableSync caso contrário, sem retorno explícito. Default: true limpa override de relógio/clima; false fixa localmente 12:00 e EXTRASUNNY, sem retorno explícito. GetResourceName retorna cd_easytime, qb-weathersync ou default conforme adapter.","en":"Renewed-Weathersync: ToggleSync(toggle) forwards toggle==true; GetSnapshot(), GetCurrentRegion(), GetRegionFromCoords(coords), GetRegionalWeather() (GetCurrentRegionWeather export) return ok,result via pcall; stopped resource returns false,weather_resource_stopped. ok indicates export execution, not necessarily semantic success. OnChange(fn) requires a function and returns handler for pr_bridge:weather:changed; GetResourceName returns Renewed-Weathersync. cd_easytime: ToggleSync(toggle) emits cd_easytime:PauseSync with original value, no explicit return. qb-weathersync: ToggleSync(toggle) emits EnableSync if truthy, DisableSync otherwise, no explicit return. Default: true clears clock/weather overrides; false locally sets 12:00 and EXTRASUNNY, no explicit return. GetResourceName returns cd_easytime, qb-weathersync or default according to adapter."}},
      {"id":"adapter-weather-server","title":{"pt":"Clima — contratos server-side e previsão regional","en":"Weather — server-side contracts and regional forecast"},"text":{"pt":"Renewed: GetResourceName() → string; IsStarted() → boolean. GetWeatherList() e GetWeeklyForecast() → true,tabela (fallback {}) ou false,erro; GetRegionalWeather(regionId), GetSnapshot() → ok,payload. GetState() combina weatherList,currentWeather,currentTime,timeScale,freezeTime,blackOut,splitRegions,regions. SetWeatherType(index,weatherType,match?) e SetEventTime(index,duration,match?) resolvem índice existente ou match.weather/match.time, podendo adicionar evento ausente. AddWeatherEvent(weatherType,duration,index?) → true,result ou false,add_failed/erro; RemoveWeatherEvent(index,match?) → true,result ou true,already_removed quando resolução falha ou export não confirma remoção. SetTime(hour,minute) limita 0–23 e 0–59; SetTimeScale(scale) limita 2000–60000; ambos retornam ok e result~=false, result. SetFreezeTime(enabled) normaliza boolean/true/1/yes/sim e confirma snapshot.freezeTime, retorna boolean,result. Duração inteira limitada 1–1440; índice inteiro positivo ou nil. OnChange(fn) retorna handler. Aliases lowerCamelCase: getResourceName,isStarted,getWeatherList,getState,setWeatherType,setEventTime,addWeatherEvent,removeWeatherEvent,setTime,setTimeScale,setFreezeTime,getWeeklyForecast,getRegionalWeather. CD e QB server apenas logam detecção e retornam {}; default server carrega implementação Renewed, portanto não constitui backend climático independente.","en":"Renewed: GetResourceName() → string; IsStarted() → boolean. GetWeatherList() and GetWeeklyForecast() → true,table (fallback {}) or false,error; GetRegionalWeather(regionId), GetSnapshot() → ok,payload. GetState() combines weatherList,currentWeather,currentTime,timeScale,freezeTime,blackOut,splitRegions,regions. SetWeatherType(index,weatherType,match?) and SetEventTime(index,duration,match?) resolve existing index or match.weather/match.time and may add missing event. AddWeatherEvent(weatherType,duration,index?) → true,result or false,add_failed/error; RemoveWeatherEvent(index,match?) → true,result or true,already_removed when resolution fails or export does not confirm removal. SetTime(hour,minute) clamps 0–23 and 0–59; SetTimeScale(scale) clamps 2000–60000; both return ok and result~=false, result. SetFreezeTime(enabled) normalizes boolean/true/1/yes/sim and confirms snapshot.freezeTime, returns boolean,result. Integer duration clamped 1–1440; positive integer index or nil. OnChange(fn) returns handler. LowerCamelCase aliases: getResourceName,isStarted,getWeatherList,getState,setWeatherType,setEventTime,addWeatherEvent,removeWeatherEvent,setTime,setTimeScale,setFreezeTime,getWeeklyForecast,getRegionalWeather. CD and QB server only log detection and return {}; default server loads Renewed implementation, so it is not an independent weather backend."},"code":"-- Server, Renewed backend\nlocal ok, state = pr_lib.weather.GetState()\nif ok then print(json.encode(state)) end\nlocal changed, result = pr_lib.weather.SetTime(12, 30)\nprint(changed, result)"},
      {"id":"adapter-keys-mm-mri","title":{"pt":"Chaves — MM e MRI","en":"Keys — MM and MRI"},"text":{"pt":"mm_carkeys e mri_Qcarkeys implementam as mesmas seis funções em ambos os contextos. Client: GiveTempKeys(plate), RemoveTempKeys(plate), GiveKeyItem(plate,vehicle), RemoveKeyItem(plate) chamam exports homônimos sem retorno explícito. HaveTemporaryKey(plate) e HavePermanentKey(plate) devolvem o resultado original do export. Server: mesmas assinaturas com source como primeiro argumento; GiveKeyItem recebe netId em vez de handle local. Não há normalização de placa nem confirmação de sucesso nas quatro mutações.","en":"mm_carkeys and mri_Qcarkeys implement the same six functions in both contexts. Client: GiveTempKeys(plate), RemoveTempKeys(plate), GiveKeyItem(plate,vehicle), RemoveKeyItem(plate) call matching exports without explicit return. HaveTemporaryKey(plate) and HavePermanentKey(plate) forward the original export result. Server: same signatures with source first; GiveKeyItem takes netId rather than local handle. No plate normalization or success confirmation is performed by the four mutations."}},
      {"id":"adapter-keys-pr-default","title":{"pt":"Chaves — PR Carkeys e fallback","en":"Keys — PR Carkeys and fallback"},"text":{"pt":"PR client: GiveTempKeys, RemoveTempKeys, GiveKeyItem, RemoveKeyItem retornam false; HaveTemporaryKey(plate) delega HaveTempKey e HavePermanentKey(plate) delega HavePermanentKey. PR server: GiveTempKeys(source,plate) → GiveTempKey; RemoveTempKeys → RemoveTempKey; GiveKeyItem(source,plate,netId) → CreateTempKeyItem(source,plate,'carkey_temp'), ignorando netId; RemoveKeyItem → RemoveTempKeyItem; HaveTemporaryKey e HavePermanentKey → HasVehicleAccess. Todos os seis retornam payload original. Default server repete esses seis contratos quando pr_carkeys está iniciando/iniciado, senão false; HasKey(source,plate) também consulta HasVehicleAccess; GiveKey/RemoveKey retornam false e GetAllKeys retorna {}. Default client: GiveKeys/RemoveKeys/GiveKey/RemoveKey retornam false; HasKey(plate) combina HaveTempKey ou HavePermanentKey; consultas individuais delegam ao PR quando disponível, senão false; GetResourceName retorna pr_carkeys ou default.","en":"PR client: GiveTempKeys, RemoveTempKeys, GiveKeyItem, RemoveKeyItem return false; HaveTemporaryKey(plate) delegates to HaveTempKey and HavePermanentKey(plate) to HavePermanentKey. PR server: GiveTempKeys(source,plate) → GiveTempKey; RemoveTempKeys → RemoveTempKey; GiveKeyItem(source,plate,netId) → CreateTempKeyItem(source,plate,'carkey_temp'), ignoring netId; RemoveKeyItem → RemoveTempKeyItem; HaveTemporaryKey and HavePermanentKey → HasVehicleAccess. All six forward original payload. Default server repeats those six contracts when pr_carkeys is starting/started, otherwise false; HasKey(source,plate) also checks HasVehicleAccess; GiveKey/RemoveKey return false and GetAllKeys returns {}. Default client: GiveKeys/RemoveKeys/GiveKey/RemoveKey return false; HasKey(plate) combines HaveTempKey or HavePermanentKey; individual checks delegate to PR when available, otherwise false; GetResourceName returns pr_carkeys or default."}},
      {"id":"adapter-keys-qb-wasabi","title":{"pt":"Chaves — QB, QBX e Wasabi","en":"Keys — QB, QBX and Wasabi"},"text":{"pt":"QB e QBX client: GiveKeys(vehicle,plate?) e RemoveKeys(vehicle,plate?) exigem entidade existente, extraem placa se ausente e emitem respectivamente qb-vehiclekeys:server:AcquireVehicleKeys e qb-vehiclekeys:client:RemoveKeys; sem retorno explícito. GetResourceName retorna o resource correspondente. Server retorna {} após log de detecção. Wasabi client: ToggleLock(), GiveKeyMenu(plate), ManageKeysMenu() sem retorno explícito; HasKey(plate), GiveKey(plate), RemoveKey(plate), GetAllKeys(target) retornam payload do export. GiveKeys/RemoveKeys(vehicle,plate?) extraem placa se necessário e chamam GiveKey/RemoveKey sem retorno explícito; placa fornecida dispensa entidade válida. GetResourceName retorna wasabi_carlock. Server: HasKey/GiveKey/RemoveKey(source,plate) retornam payload do export; GetAllKeys(source) consulta wasabi_scripts:GetAllKeys quando referência disponível, senão {}. A existência da referência exports não garante que o resource esteja iniciado.","en":"QB and QBX client: GiveKeys(vehicle,plate?) and RemoveKeys(vehicle,plate?) require existing entity, derive plate if absent and emit qb-vehiclekeys:server:AcquireVehicleKeys and qb-vehiclekeys:client:RemoveKeys respectively; no explicit return. GetResourceName returns corresponding resource. Server returns {} after detection log. Wasabi client: ToggleLock(), GiveKeyMenu(plate), ManageKeysMenu() have no explicit return; HasKey(plate), GiveKey(plate), RemoveKey(plate), GetAllKeys(target) forward export payload. GiveKeys/RemoveKeys(vehicle,plate?) derive plate if needed and call GiveKey/RemoveKey without explicit return; supplied plate does not require valid entity. GetResourceName returns wasabi_carlock. Server: HasKey/GiveKey/RemoveKey(source,plate) forward export payload; GetAllKeys(source) calls wasabi_scripts:GetAllKeys when reference exists, otherwise {}. An exports reference does not guarantee resource readiness."}},
      {"id":"adapter-menu-contracts","title":{"pt":"Menus — contratos por implementação","en":"Menus — implementation contracts"},"text":{"pt":"Client ox_lib: RegisterContext(context), ShowContext(id), HideContext(onExit), GetOpenContextMenu(), RegisterMenu(data,cb), ShowMenu(id,startIndex), HideMenu(onExit), InputDialog(heading,rows,options), AlertDialog(data,timeout) delegam respectivamente aos exports lowerCamelCase homônimos, preservando o retorno do provider. Default: RegisterContext armazena contextos por id (objeto ou lista) mas retorna false; ShowContext consulta título registrado, notifica indisponibilidade e retorna false; HideContext, RegisterMenu, ShowMenu e HideMenu retornam false; ShowMenu também notifica. GetOpenContextMenu retorna nil. InputDialog e AlertDialog notificam e retornam nil. Notificação depende de Bridge.notify.Notify disponível. Ambos os servidores retornam tabela vazia; ox_lib registra detecção quando selecionado. Não confunda registro local do fallback com abertura de interface.","en":"Client ox_lib: RegisterContext(context), ShowContext(id), HideContext(onExit), GetOpenContextMenu(), RegisterMenu(data,cb), ShowMenu(id,startIndex), HideMenu(onExit), InputDialog(heading,rows,options), AlertDialog(data,timeout) delegate respectively to same-named lowerCamelCase exports, preserving provider returns. Default: RegisterContext stores contexts by id (object or list) but returns false; ShowContext looks up registered title, notifies unavailability and returns false; HideContext, RegisterMenu, ShowMenu and HideMenu return false; ShowMenu also notifies. GetOpenContextMenu returns nil. InputDialog and AlertDialog notify and return nil. Notification depends on Bridge.notify.Notify being available. Both server files return empty tables; ox_lib logs detection when selected. Do not confuse fallback local registration with opening a UI."}},
      {"id":"adapter-textui-contracts","title":{"pt":"Text UI — contratos por provider","en":"Text UI — provider contracts"},"text":{"pt":"Cobertura dos 14 arquivos bridge/textui/{ox_lib,jg,okok,cd,codem,brutal,default}/{client,server}.lua. Todos os clientes expõem GetResourceName() → string, Show(text), Hide(), aliases show e hide. Todos os servidores retornam tabela vazia. ox_lib: showTextUI(text)/hideTextUI(); jg-textui: DrawText(text)/HideText(); okokTextUI: Open(text,'lightgrey','right',false)/Close(); codem-textui: OpenTextUI(text,'thema-1')/CloseTextUI(); brutal_textui: Open(text,'gray',1,'right')/Close(). Esses cinco preservam o retorno do export sem normalização. cd_drawtextui: eventos ShowUI('show',text) e HideUI(), ambos retornam true após emitir evento, sem confirmar renderização. Default: Bridge.drawtext.show(text)/hide(), preservando retorno. GetResourceName retorna nome exato do resource, ou default. Não há validação de texto nem pcall nesses adapters. Os estilos fixos são particularidades da implementação, não parâmetros públicos.","en":"Coverage of all 14 bridge/textui/{ox_lib,jg,okok,cd,codem,brutal,default}/{client,server}.lua files. Every client exposes GetResourceName() → string, Show(text), Hide(), aliases show and hide. Every server returns an empty table. ox_lib: showTextUI(text)/hideTextUI(); jg-textui: DrawText(text)/HideText(); okokTextUI: Open(text,'lightgrey','right',false)/Close(); codem-textui: OpenTextUI(text,'thema-1')/CloseTextUI(); brutal_textui: Open(text,'gray',1,'right')/Close(). These five preserve export returns without normalization. cd_drawtextui: ShowUI('show',text) and HideUI() events, both return true after dispatch without confirming rendering. Default: Bridge.drawtext.show(text)/hide(), preserving returns. GetResourceName returns exact resource name or default. These adapters do not validate text or use pcall. Fixed styles are implementation specifics, not public parameters."}},
      {"id":"adapter-phone-default-source-contracts","title":{"pt":"Telefonia — default","en":"Phone — default"},"text":{"pt":"Inventário estático das declarações encontradas nos arquivos client/server. A coluna de retorno registra expressões do código, não tipos garantidos; — indica ausência de expressão ou integração direta identificada. Contratos indiretos ainda exigem revisão manual.","en":"Static inventory of declarations found in client/server files. Return column records source expressions, not guaranteed types; — indicates no expression or direct integration identified. Indirect contracts still require manual review."},"table":{"headers":["Context","Signature","Return expressions","Integration calls"],"rows":[["client","phone.InPhone()","false","—"],["client","phone.SetCanOpenPhone(bool)","—","—"],["client","phone.ClosePhone()","—","—"],["client","phone.IsInCamera()","false","—"],["client","phone.CreateCall(name, number, image, anonymous)","—","—"],["client","phone.GetCall()","nil","—"],["client","phone.EndCall()","—","—"],["client","phone.IsInCall()","false","—"],["client","phone.SetSOS(bool)","—","—"],["server","phone.GetActiveContext(source)","nil end ; nil end ; exports[resource]:getActivePhoneContext(source) ; ok and type(context) == 'table' and context or nil","return exports[resource]:getActivePhoneContext(source)"],["server","phone.GetActiveOwnerIdentifier(source)","context and context.ownerIdentifier or nil","—"],["server","phone.GetActiveDeviceId(source)","context and context.deviceId or nil","—"],["server","phone.GetPhoneNames()","{}","—"],["server","phone.GetPhoneNumberFromIdentifier(identifier, mustBePhoneOwner)","false","—"],["server","phone.GetMetaFromSource(source)","false","—"],["server","phone.SendSOSMessage(phoneNumber, job, coords, messageType)","—","—"],["server","phone.SendNewMessageFromApp(source, phoneNumber, message, appName)","—","—"],["server","phone.HasEmailAccount(source)","false","—"],["server","phone.SetInJobDuty(source)","—","—"],["server","phone.RemoveFromJobDuty(source)","—","—"],["server","phone.IsInJobDuty(source)","false","—"]]}},
      {"id":"adapter-phone-lb_phone-source-contracts","title":{"pt":"Telefonia — lb_phone","en":"Phone — lb_phone"},"text":{"pt":"Inventário estático das declarações encontradas nos arquivos client/server. A coluna de retorno registra expressões do código, não tipos garantidos; — indica ausência de expressão ou integração direta identificada. Contratos indiretos ainda exigem revisão manual.","en":"Static inventory of declarations found in client/server files. Return column records source expressions, not guaranteed types; — indicates no expression or direct integration identified. Indirect contracts still require manual review."},"table":{"headers":["Context","Signature","Return expressions","Integration calls"],"rows":[["client","phone.InPhone()","exports[\"lb-phone\"]:IsOpen()","return exports[\"lb-phone\"]:IsOpen()"],["client","phone.SetCanOpenPhone(bool)","—","exports[\"lb-phone\"]:ToggleDisabled(not bool)"],["client","phone.ClosePhone()","—","exports[\"lb-phone\"]:ToggleOpen(false)"],["client","phone.IsInCamera()","exports[\"lb-phone\"]:IsWalkingCamEnabled() or exports[\"lb-phone\"]:IsSelfieCam()","return exports[\"lb-phone\"]:IsWalkingCamEnabled() or exports[\"lb-phone\"]:IsSelfieCam()"],["client","phone.CreateCall(name, number, image, anonymous)","—","exports[\"lb-phone\"]:CreateCall({"],["client","phone.GetCall()","{ InCall = exports[\"lb-phone\"]:IsInCall() }","return { InCall = exports[\"lb-phone\"]:IsInCall() }"],["client","phone.EndCall()","—","if exports[\"lb-phone\"]:IsInCall() then"],["client","phone.IsInCall()","exports[\"lb-phone\"]:IsInCall()","return exports[\"lb-phone\"]:IsInCall()"],["client","phone.SetSOS(bool)","—","—"],["server","phone.GetPhoneNames()","{}","-- Returning an empty table as it's not directly supported in the documented exports."],["server","phone.GetPhoneNumberFromIdentifier(source, mustBePhoneOwner)","exports[\"lb-phone\"]:GetEquippedPhoneNumber(source)","return exports[\"lb-phone\"]:GetEquippedPhoneNumber(source)"],["server","phone.GetMetaFromSource(phoneNumber)","exports[\"lb-phone\"]:GetSettings(phoneNumber)","phoneNumber = exports[\"lb-phone\"]:GetEquippedPhoneNumber(phoneNumber) ; return exports[\"lb-phone\"]:GetSettings(phoneNumber)"],["server","phone.SendSOSMessage(source, job, coords, messageType)","—","exports[\"lb-phone\"]:EmergencyNotification(source, {"],["server","phone.SendNewMessageFromApp(target, phoneNumber, message, appName)","—","exports[\"lb-phone\"]:SendNotification(target, {"],["server","phone.HasEmailAccount(phoneNumber)","email ~= nil","local email = exports[\"lb-phone\"]:GetEmailAddress(phoneNumber)"],["server","phone.SetInJobDuty(source)","—","—"],["server","phone.RemoveFromJobDuty(source)","—","—"],["server","phone.IsInJobDuty(source)","false","—"]]}},
      {"id":"adapter-phone-okok_phone-source-contracts","title":{"pt":"Telefonia — okok_phone","en":"Phone — okok_phone"},"text":{"pt":"Inventário estático das declarações encontradas nos arquivos client/server. A coluna de retorno registra expressões do código, não tipos garantidos; — indica ausência de expressão ou integração direta identificada. Contratos indiretos ainda exigem revisão manual.","en":"Static inventory of declarations found in client/server files. Return column records source expressions, not guaranteed types; — indicates no expression or direct integration identified. Indirect contracts still require manual review."},"table":{"headers":["Context","Signature","Return expressions","Integration calls"],"rows":[["client","phone.InPhone()","LocalPlayer.state['okokPhone:isOpen']","—"],["client","phone.SetCanOpenPhone(bool)","—","—"],["client","phone.ClosePhone()","—","exports['okokPhone']:closePhone()"],["client","phone.IsInCamera()","false","—"],["client","phone.CreateCall(name, number, image, anonymous)","—","exports['okokPhone']:createCall(number)"],["client","phone.GetCall()","{ InCall = exports['okokPhone']:isInCall() }","return { InCall = exports['okokPhone']:isInCall() }"],["client","phone.EndCall()","—","exports['okokPhone']:endCall()"],["client","phone.IsInCall()","exports['okokPhone']:isInCall()","return exports['okokPhone']:isInCall()"],["client","phone.SetSOS(bool)","—","—"],["server","phone.GetPhoneNames()","{}","—"],["server","phone.GetPhoneNumberFromIdentifier(source, mustBePhoneOwner)","nil ; exports['okokPhone']:getPhoneNumberFromSource(source)","-- if identifier is passed, okokPhone usually uses source for exports. ; -- Assuming source is needed for the provided server exports. ; return exports['okokPhone']:getPhoneNumberFromSource(source)"],["server","phone.GetMetaFromSource(source)","false end ; exports['okokPhone']:getPhoneDataFromImei(imei)","local imei = exports['okokPhone']:getImeiFromSource(source) ; return exports['okokPhone']:getPhoneDataFromImei(imei)"],["server","phone.SendSOSMessage(source, job, coords, messageType)","—","exports[\"okokPhone\"]:emergencyNotify(source, coords)"],["server","phone.SendNewMessageFromApp(source, phoneNumber, message, appName)","—","exports[\"okokPhone\"]:pushNotifyViaPhoneNumber(phoneNumber, {"],["server","phone.HasEmailAccount(source)","email ~= nil","local email = exports['okokPhone']:getEmailAddressFromSource(source)"],["server","phone.SetInJobDuty(source)","—","—"],["server","phone.RemoveFromJobDuty(source)","—","—"],["server","phone.IsInJobDuty(source)","false","—"]]}},
      {"id":"adapter-phone-qs_smartphone-source-contracts","title":{"pt":"Telefonia — qs_smartphone","en":"Phone — qs_smartphone"},"text":{"pt":"Inventário estático das declarações encontradas nos arquivos client/server. A coluna de retorno registra expressões do código, não tipos garantidos; — indica ausência de expressão ou integração direta identificada. Contratos indiretos ainda exigem revisão manual.","en":"Static inventory of declarations found in client/server files. Return column records source expressions, not guaranteed types; — indicates no expression or direct integration identified. Indirect contracts still require manual review."},"table":{"headers":["Context","Signature","Return expressions","Integration calls"],"rows":[["client","phone.InPhone()","exports['qs-smartphone-pro']:InPhone()","return exports['qs-smartphone-pro']:InPhone()"],["client","phone.SetCanOpenPhone(bool)","—","exports['qs-smartphone-pro']:SetCanOpenPhone(bool)"],["client","phone.ClosePhone()","—","exports['qs-smartphone-pro']:ClosePhone()"],["client","phone.IsInCamera()","exports['qs-smartphone-pro']:IsInCamera()","return exports['qs-smartphone-pro']:IsInCamera()"],["client","phone.CreateCall(name, number, image, anonymous)","—","exports['qs-smartphone-pro']:createCall(name, number, image, anonymous)"],["client","phone.GetCall()","exports['qs-smartphone-pro']:getCall()","return exports['qs-smartphone-pro']:getCall()"],["client","phone.EndCall()","—","exports['qs-smartphone-pro']:endCall()"],["client","phone.IsInCall()","exports['qs-smartphone-pro']:isInCall()","return exports['qs-smartphone-pro']:isInCall()"],["client","phone.SetSOS(bool)","—","exports['qs-smartphone-pro']:setSOS(bool)"],["server","phone.GetPhoneNames()","exports['qs-smartphone-pro']:getPhoneNames()","return exports['qs-smartphone-pro']:getPhoneNames()"],["server","phone.GetPhoneNumberFromIdentifier(identifier, mustBePhoneOwner)","exports['qs-smartphone-pro']:GetPhoneNumberFromIdentifier(identifier, mustBePhoneOwner)","return exports['qs-smartphone-pro']:GetPhoneNumberFromIdentifier(identifier, mustBePhoneOwner)"],["server","phone.GetMetaFromSource(source)","exports['qs-smartphone-pro']:getMetaFromSource(source)","return exports['qs-smartphone-pro']:getMetaFromSource(source)"],["server","phone.SendSOSMessage(phoneNumber, job, coords, messageType)","—","exports['qs-smartphone-pro']:sendSOSMessage(phoneNumber, job, coords, messageType)"],["server","phone.SendNewMessageFromApp(source, phoneNumber, message, appName)","—","exports['qs-smartphone-pro']:sendNewMessageFromApp(source, phoneNumber, message, appName)"],["server","phone.HasEmailAccount(source)","exports['qs-smartphone-pro']:hasEmailAccount(source)","return exports['qs-smartphone-pro']:hasEmailAccount(source)"],["server","phone.SetInJobDuty(source)","—","exports['qs-smartphone-pro']:setInJobDuty(source)"],["server","phone.RemoveFromJobDuty(source)","—","exports['qs-smartphone-pro']:removeFromJobDuty(source)"],["server","phone.IsInJobDuty(source)","exports['qs-smartphone-pro']:isInJobDuty(source)","return exports['qs-smartphone-pro']:isInJobDuty(source)"]]}},
      {"id":"adapter-phone-y_phone-source-contracts","title":{"pt":"Telefonia — y_phone","en":"Phone — y_phone"},"text":{"pt":"Inventário estático das declarações encontradas nos arquivos client/server. A coluna de retorno registra expressões do código, não tipos garantidos; — indica ausência de expressão ou integração direta identificada. Contratos indiretos ainda exigem revisão manual.","en":"Static inventory of declarations found in client/server files. Return column records source expressions, not guaranteed types; — indicates no expression or direct integration identified. Indirect contracts still require manual review."},"table":{"headers":["Context","Signature","Return expressions","Integration calls"],"rows":[["client","phone.InPhone()","exports.yseries:IsOpen()","return exports.yseries:IsOpen()"],["client","phone.SetCanOpenPhone(bool)","—","exports.yseries:ToggleDisabled(not bool)"],["client","phone.ClosePhone()","—","exports.yseries:ToggleOpen(false)"],["client","phone.IsInCamera()","false","—"],["client","phone.CreateCall(name, number, image, anonymous)","—","exports.yseries:CreateCall(number, { anonymous = anonymous })"],["client","phone.GetCall()","{ InCall = inCall, CallId = callId }","local inCall, callId = exports.yseries:IsInCall()"],["client","phone.EndCall()","—","exports.yseries:CancelCall()"],["client","phone.IsInCall()","inCall","local inCall = exports.yseries:IsInCall()"],["client","phone.SetSOS(bool)","—","—"],["server","phone.GetPhoneNames()","{}","—"],["server","phone.GetPhoneNumberFromIdentifier(source, mustBePhoneOwner)","nil. ; exports.yseries:GetEquippedPhoneNumber(source) ; nil","if exports.yseries.GetEquippedPhoneNumber then ; return exports.yseries:GetEquippedPhoneNumber(source)"],["server","phone.GetMetaFromSource(source)","screen damage as \"metadata\" ; false","if exports.yseries.GetEquippedPhoneNumber then ; local phoneNumber = exports.yseries:GetEquippedPhoneNumber(source)"],["server","phone.SendSOSMessage(source, job, coords, messageType)","—","exports.yseries:SendNotification({"],["server","phone.SendNewMessageFromApp(target, phoneNumber, message, appName)","—","exports.yseries:SendNotification({"],["server","phone.HasEmailAccount(source)","false","—"],["server","phone.SetInJobDuty(source)","—","—"],["server","phone.RemoveFromJobDuty(source)","—","—"],["server","phone.IsInJobDuty(source)","false","—"]]}},
      {"id":"adapter-progress-contracts","title":{"pt":"Progressbar — contratos por provider","en":"Progressbar — provider contracts"},"text":{"pt":"Cobertura: default, esx, qb, qbx e native, client/server. Os adapters ESX e QB não retornam o resultado dos callbacks ao chamador; não confundir com o booleano do ox_lib. ESX e QB resolvem o objeto por bridge/runtime/native_object, preservando fachadas compatíveis. Os servidores não oferecem operações de progresso; QB retorna a variável progress sem declaração local nesse arquivo.","en":"Coverage: default, esx, qb, qbx and native, client/server. ESX and QB adapters do not return callback results to the caller; do not confuse this with the ox_lib boolean. ESX and QB resolve the object through bridge/runtime/native_object, preserving compatible facades. Server files provide no progress operations; QB returns the progress variable without a local declaration in that file."},"table":{"headers":["Adapter / context","Signature","Return","Integration"],"rows":[["default/client","doProgressbar(); doProgressCircle()","false","Fallback"],["esx/client","doProgressbar(duration, label, anim)","nil","ESX.Progressbar; FreezePlayer; anim[1]/anim[2]"],["qb/client","doProgressbar(duration, label, anim)","nil","QBCore.Functions.Progressbar; movement/combat disabled"],["qbx/client","doProgressbar(duration, label, anim)","boolean","ox_lib:progressBar"],["qbx/client","doProgressCircle(duration, label, anim)","boolean","ox_lib:progressCircle; Config.OxCirclePosition"],["native/client","progressActive()","boolean","active ~= nil"],["native/client","cancelProgress(force?, owner?)","nil","Cancellation flag; owner filter; force or canCancel"],["native/client","progressBar(data); progressCircle(data)","true / false / nil / error","Native UI engine"],["native/client","doProgressbar(duration, label, anim?); doProgressCircle(duration, label, anim?)","true / false / nil / error","Legacy positional wrappers"]]}},
      {"id":"adapter-progress-native","title":{"pt":"Motor nativo de progresso","en":"Native progress engine"},"text":{"pt":"data.duration deve ser número positivo em ms; label é texto; canCancel habilita cancelamento; disable aceita mouse, move, sprint, car, combat; useWhileDead, allowRagdoll, allowCuffed, allowFalling e allowSwimming permitem estados normalmente interrompidos. anim aceita dict/clip ou scenario, blendIn, blendOut, duration, flag, playbackRate, lockX/Y/Z, playEnter. prop aceita objeto ou lista; position e color personalizam UI. Retorna false para entrada inválida, progresso concorrente ou cancelamento; nil se ped já estiver em estado impeditivo; true ao completar. Erros de streaming são relançados após cleanup. Restaura invBusy, limpa animação e props, oculta UI; cancela ao parar resource proprietário. Os wrappers posicionais habilitam canCancel e disable.move e convertem anim[1]/anim[2].","en":"data.duration must be a positive number in ms; label is text; canCancel enables cancellation; disable accepts mouse, move, sprint, car, combat; useWhileDead, allowRagdoll, allowCuffed, allowFalling and allowSwimming permit normally interrupting states. anim accepts dict/clip or scenario, blendIn, blendOut, duration, flag, playbackRate, lockX/Y/Z, playEnter. prop accepts an object or list; position and color customize UI. Returns false for invalid input, concurrent progress or cancellation; nil if ped is already in a blocking state; true on completion. Streaming errors are rethrown after cleanup. Restores invBusy, clears animation and props, hides UI; cancels on owner resource stop. Positional wrappers enable canCancel and disable.move and convert anim[1]/anim[2]."},"code":"-- Client, native adapter\nlocal completed = pr_lib.progress.progressBar({duration=2500,label='Processing',canCancel=true,disable={move=true}})\nif completed == true then print('Completed') end"},
      {"id":"adapter-progress-props","title":{"pt":"Props de progresso — módulos auxiliares","en":"Progress props — auxiliary modules"},"text":{"pt":"native/props_server.lua: publish(playerId, props, key?) retorna boolean; playerId numérico positivo; nil limpa state bag; objeto único ou lista validada. Limite configurável pr_bridge:progressPropLimit, fallback ox:progressPropLimit=2, limitado 1–16. model string de 1–128 caracteres ou número finito; pos e rot vetores finitos limitados a 5 e 3600 por eixo; bone inteiro opcional; rotOrder/rotationOrder inteiro 0–5. Lista excedente truncada. Evento pr_bridge:progressProps usa source como jogador. native/props_client.lua: clear(serverId) remove objetos locais; render(bagName, _, value) resolve jogador, limpa objetos anteriores e cria/atacha props locais não networked; ambos sem retorno explícito. Rejeita modelos ped/veículo e dimensões acima de 2.5; bone padrão 60309. State bag pr_bridge:progressProps dispara render; onPlayerDropped e parada do resource limpam objetos. São funções de módulos auxiliares, não presumir export público.","en":"native/props_server.lua: publish(playerId, props, key?) returns boolean; positive numeric playerId; nil clears state bag; validated single object or list. Configurable limit pr_bridge:progressPropLimit, fallback ox:progressPropLimit=2, clamped 1–16. model string of 1–128 characters or finite number; finite pos and rot vectors bounded to 5 and 3600 per axis; optional integer bone; integer rotOrder/rotationOrder 0–5. Excess list entries truncated. Event pr_bridge:progressProps uses source as player. native/props_client.lua: clear(serverId) removes local objects; render(bagName, _, value) resolves player, clears previous objects and creates/attaches non-networked local props; both have no explicit return. Rejects ped/vehicle models and dimensions above 2.5; default bone 60309. State bag pr_bridge:progressProps triggers render; onPlayerDropped and resource stop clear objects. These are auxiliary module functions, not assumed public exports."}},
      {"id":"adapter-minigame-contracts","title":{"pt":"Minigames — contratos e cobertura por adapter","en":"Minigames — adapter contracts and coverage"},"text":{"pt":"Todos os quatro server.lua retornam tabela vazia. Default/client.lua: SkillCheck(difficulties, keys, options) aguarda promise e retorna boolean; retorna false imediatamente se já houver teste ativo. Dificuldades aceitam string, lista ou tabela customizada; presets easy/medium/hard usam áreas 72/50/34 e velocidades 0.8/1/1.3. Área customizada limitada a 10–90, velocidade a 0.15–5. Teclas normalizadas em minúsculas, padrão w/a/s/d. options.timeout mínimo 3000 ms, padrão 60000; label e position configuráveis. Resultado NUI validado por resource e token; timeout, cancelamento e parada do resource resolvem false e liberam foco. CancelSkillCheck() retorna false sem teste, true se cancelado; SkillCheckActive() retorna boolean. Start(config, mode) seleciona difficulties/difficulty e keys, com override de dificultMinigame.vehiParked ou vehiCarjack. Aliases: skillCheck, cancelSkillCheck, skillCheckActive. ox_lib/client.lua: Start(config, mode) usa lib.skillCheck com difficulty e keys, defaults easy/easy/hard e w/a/s/d, retorna resultado estritamente true. mhacking/client.lua: Start(config, mode) seleciona dados parked/carjack, converte game para minúsculas (default lockpick), chama exports mhacking Lockpick, Chopping, PinCracker, RoofRunning, Thermite ou Terminal com data; desconhecido retorna false. Ambos possuem guarda ActiveBridges. Glitch não possui essa guarda; Start(config, mode) retorna boolean estrito, game case-sensitive (default Lockpick), resource glitch-minigames preferencial ou glitch-minigame; lança erro se indisponível. Cobertura: sete declarações públicas client-side, três aliases e quatro módulos server vazios; helpers locais não são API pública.","en":"All four server.lua files return empty tables. Default/client.lua: SkillCheck(difficulties, keys, options) awaits a promise and returns boolean; returns false immediately if a check is active. Difficulty accepts string, list or custom table; easy/medium/hard presets use areas 72/50/34 and speeds 0.8/1/1.3. Custom area clamps to 10–90, speed to 0.15–5. Keys are lowercased, default w/a/s/d. options.timeout minimum 3000 ms, default 60000; label and position configurable. NUI result validated by resource and token; timeout, cancellation and resource stop resolve false and release focus. CancelSkillCheck() returns false without an active check, true when cancelled; SkillCheckActive() returns boolean. Start(config, mode) selects difficulties/difficulty and keys, overridden by dificultMinigame.vehiParked or vehiCarjack. Aliases: skillCheck, cancelSkillCheck, skillCheckActive. ox_lib/client.lua: Start(config, mode) uses lib.skillCheck with difficulty and keys, defaults easy/easy/hard and w/a/s/d, returns strictly true on success. mhacking/client.lua: Start(config, mode) selects parked/carjack data, lowercases game (default lockpick), calls mhacking exports Lockpick, Chopping, PinCracker, RoofRunning, Thermite or Terminal with data; unknown game returns false. Both have ActiveBridges guards. Glitch has no such guard; Start(config, mode) returns strict boolean, case-sensitive game (default Lockpick), prefers glitch-minigames or glitch-minigame; throws if unavailable. Coverage: seven public client declarations, three aliases and four empty server modules; local helpers are not public API."}},
      {"id":"adapter-minigame-glitch-routing","title":{"pt":"Glitch — mapa de jogos e parâmetros","en":"Glitch — game and parameter routing"},"text":{"pt":"As 33 rotas abaixo mostram as expressões reais do adapter. data vem de dificultMinigame.vehiParked ou vehiCarjack, fallback {}. HoldZone converte milissegundos em segundos inteiros com mínimo 3 e tecla E. FleecaDrilling chama export sem argumentos. PlasmaDrilling limita difficulty a 1–10 (default 5), solicita animação/modelo e scaleform VAULT_LASER, aguarda até 10 segundos e libera scaleform após execução protegida; erros são propagados. Jogo desconhecido retorna false.","en":"The 33 routes below show actual adapter expressions. data comes from dificultMinigame.vehiParked or vehiCarjack, fallback {}. HoldZone converts milliseconds to integer seconds with minimum 3 and key E. FleecaDrilling calls the zero-argument export. PlasmaDrilling clamps difficulty to 1–10 (default 5), requests animation/model and VAULT_LASER scaleform, waits up to 10 seconds and releases the scaleform after protected execution; errors propagate. Unknown game returns false."},"code":"-- BarHit: glitch:StartBarHitGame(data.rounds, data.speed, data.zoneSize, data.maxFailures, data.timeLimit) == true\n-- SkillCheck: glitch:StartSkillCheckGame(data.speed, data.timeLimit, data.zoneSize, data.perfectZoneSize, data.maxFailures, data.randomizeZone) == true\n-- NumberUp: glitch:StartNumberUpGame(data.count, data.timeLimit, data.gridCols, data.maxMistakes) == true\n-- ComboInput: glitch:StartComboInputGame(data.rounds, data.comboLength, data.timePerCombo, data.maxFailures, data.lengthIncrease) == true\n-- HoldZone: glitch:StartHoldZoneGame(\"E\", data.rounds, data.speed, data.zoneSize, data.perfectZoneSize, data.maxFailures, math.max(3, math.floor(((data.timeLimit or 10000) / 1000)))) == true\n-- WireConnect: glitch:StartWireConnectGame(data.wireCount, data.timeLimit) == true\n-- SimonSays: glitch:StartSimonSaysGame(data.rounds, data.flashSpeed, data.flashGap, data.timeLimit, data.maxMistakes) == true\n-- AimTest: glitch:StartAimTestGame(data.targetsToHit, data.maxMisses, data.targetLifetime, data.targetSize, data.timeLimit) == true\n-- CircleClick: glitch:StartCircleClickGame(data.rounds, data.rotationSpeed, data.targetZoneSize, data.maxFailures, data.speedIncrease, data.randomizeDirection) == true\n-- Lockpick: glitch:StartLockpickGame(data.rounds, data.sweetSpotSize, data.maxFailures, data.shakeRange, data.lockTime) == true\n-- Keymash: glitch:StartSurgeOverride(data.keyPressValue, data.decayRate) == true\n-- Untangle: glitch:StartUntangleGame(data.nodeCount, data.timeLimit) == true\n-- Pairs: glitch:StartPairsGame(data.gridSize, data.timeLimit, data.maxAttempts) == true\n-- MemoryColors: glitch:StartMemoryColorsGame(data.gridSize, data.memorizeTime, data.answerTime, data.rounds) == true\n-- Fingerprint: glitch:StartFingerprintGame(data.timeLimit, data.showAlignedCount, data.showCorrectIndicator) == true\n-- CodeCrack: glitch:StartCodeCrackGame(data.timeLimit, data.digitCount, data.maxAttempts) == true\n-- FirewallPulse: glitch:StartFirewallPulse(data.requiredHacks, data.initialSpeed, data.maxSpeed, data.timeLimit) == true\n-- BackdoorSequence: glitch:StartBackdoorSequence(data.totalStages, data.keysPerStage, data.timeLimit) == true\n-- Rhythm: glitch:StartCircuitRhythm(data.lanes, data.noteSpeed, data.noteSpawnRate, data.requiredNotes, data.maxWrongKeys, data.maxMissedNotes) == true\n-- Memory: glitch:StartMemoryGame(data.gridSize, data.squareCount, data.rounds, data.showTime, data.maxWrongPresses) == true\n-- SequenceMemory: glitch:StartSequenceMemoryGame(data.gridSize, data.rounds, data.showTime, data.delayBetween, data.maxWrongPresses) == true\n-- VerbalMemory: glitch:StartVerbalMemoryGame(data.maxStrikes, data.wordsToShow, data.wordDuration) == true\n-- NumberedSequence: glitch:StartNumberedSequenceGame(data.gridSize, data.sequenceLength, data.rounds, data.showTime, data.guessTime, data.maxWrongPresses) == true\n-- SymbolSearch: glitch:StartSymbolSearchGame(data.gridSize, data.shiftInterval, data.timeLimit, data.minKeyLength, data.maxKeyLength) == true\n-- VarHack: glitch:StartVarHack(data.blocks, data.speed) == true\n-- PipePressure: glitch:StartPipePressureGame(data.gridSize, data.timeLimit) == true\n-- WordCrack: glitch:StartWordCrackGame(data.timeLimit, data.wordLength, data.maxAttempts) == true\n-- Balance: glitch:StartBalanceGame(data.timeLimit, data.driftSpeed, data.sensitivity, data.greenZoneWidth, data.yellowZoneWidth, data.driftRandomness, data.maxDangerTime) == true\n-- BruteForce: glitch:StartBruteForce(data.numLives) == true\n-- DataCrack: glitch:StartDataCrack(data.difficulty) == true\n-- CircuitBreaker: glitch:StartCircuitBreaker(data.levelNumber, data.difficultyLevel, data.delayStartMs, data.minFailureDelayTimeMs, data.maxFailureDelayTimeMs, data.disconnectChance, data.disconnectCheckRateMs, data.minReconnectTimeMs, data.maxReconnectTimeMs) == true\n-- FleecaDrilling: glitch:StartDrilling() == true\n-- PlasmaDrilling: startDrill(glitch,game,math.max(1,math.min(10,tonumber(data.difficulty) or 5)))"},
      {"id":"adapter-keys-mm-mri-extended","title":{"pt":"Chaves — MM e MRI","en":"Keys — MM and MRI"},"text":{"pt":"MM e MRI expõem GiveTempKeys(plate), RemoveTempKeys(plate), GiveKeyItem(plate,vehicle), RemoveKeyItem(plate), HaveTemporaryKey(plate), HavePermanentKey(plate) no cliente. Servidor acrescenta source como primeiro argumento e usa netId em GiveKeyItem. Mutações não retornam explicitamente; consultas repassam resultado do export homônimo.","en":"MM and MRI expose GiveTempKeys(plate), RemoveTempKeys(plate), GiveKeyItem(plate,vehicle), RemoveKeyItem(plate), HaveTemporaryKey(plate), HavePermanentKey(plate) on client. Server adds source as first argument and uses netId in GiveKeyItem. Mutations have no explicit return; checks forward the corresponding export result."}},
      {"id":"adapter-keys-pr-default-extended","title":{"pt":"Chaves — PR Carkeys e fallback","en":"Keys — PR Carkeys and fallback"},"text":{"pt":"PR client: quatro mutações GiveTempKeys, RemoveTempKeys, GiveKeyItem, RemoveKeyItem retornam false; HaveTemporaryKey(plate) usa HaveTempKey, HavePermanentKey usa export homônimo. Server: GiveTempKeys(source,plate) e RemoveTempKeys usam GiveTempKey/RemoveTempKey; GiveKeyItem(source,plate,netId) cria carkey_temp, ignora netId; RemoveKeyItem usa RemoveTempKeyItem; ambas consultas usam HasVehicleAccess. Todos repassam retorno. Default server replica essas seis operações se pr_carkeys estiver iniciando/iniciado, senão false; HasKey também usa HasVehicleAccess, GiveKey/RemoveKey retornam false, GetAllKeys retorna {}. Default client: GiveKeys/RemoveKeys/GiveKey/RemoveKey retornam false; HasKey combina HaveTempKey ou HavePermanentKey; consultas individuais retornam export ou false; GetResourceName retorna pr_carkeys ou default.","en":"PR client: four mutations GiveTempKeys, RemoveTempKeys, GiveKeyItem, RemoveKeyItem return false; HaveTemporaryKey(plate) uses HaveTempKey, HavePermanentKey uses matching export. Server: GiveTempKeys(source,plate) and RemoveTempKeys use GiveTempKey/RemoveTempKey; GiveKeyItem(source,plate,netId) creates carkey_temp, ignores netId; RemoveKeyItem uses RemoveTempKeyItem; both checks use HasVehicleAccess. All forward return values. Default server mirrors these six operations when pr_carkeys is starting/started, otherwise false; HasKey also uses HasVehicleAccess, GiveKey/RemoveKey return false, GetAllKeys returns {}. Default client: GiveKeys/RemoveKeys/GiveKey/RemoveKey return false; HasKey combines HaveTempKey or HavePermanentKey; individual checks return export or false; GetResourceName returns pr_carkeys or default."}},
      {"id":"adapter-keys-qb-wasabi-extended","title":{"pt":"Chaves — QB, QBX e Wasabi","en":"Keys — QB, QBX and Wasabi"},"text":{"pt":"QB/QBX client: GiveKeys(vehicle,plate?) e RemoveKeys(vehicle,plate?) exigem entidade existente, extraem placa se ausente e emitem qb-vehiclekeys:server:AcquireVehicleKeys e qb-vehiclekeys:client:RemoveKeys respectivamente; sem retorno explícito. GetResourceName retorna nome do resource; server retorna {}. Wasabi client: ToggleLock(), GiveKeyMenu(plate), ManageKeysMenu() sem retorno; HasKey(plate), GiveKey(plate), RemoveKey(plate), GetAllKeys(target) repassam export. GiveKeys/RemoveKeys(vehicle,plate?) aceitam placa explícita mesmo sem entidade, sem retorno; GetResourceName retorna wasabi_carlock. Server: HasKey/GiveKey/RemoveKey(source,plate) repassam export; GetAllKeys(source) usa wasabi_scripts quando referência disponível, senão {}.","en":"QB/QBX client: GiveKeys(vehicle,plate?) and RemoveKeys(vehicle,plate?) require existing entity, derive plate if absent and emit qb-vehiclekeys:server:AcquireVehicleKeys and qb-vehiclekeys:client:RemoveKeys respectively; no explicit return. GetResourceName returns resource name; server returns {}. Wasabi client: ToggleLock(), GiveKeyMenu(plate), ManageKeysMenu() have no return; HasKey(plate), GiveKey(plate), RemoveKey(plate), GetAllKeys(target) forward export. GiveKeys/RemoveKeys(vehicle,plate?) accept explicit plate even without entity, no return; GetResourceName returns wasabi_carlock. Server: HasKey/GiveKey/RemoveKey(source,plate) forward export; GetAllKeys(source) uses wasabi_scripts when reference available, otherwise {}."}},
      {"id":"adapter-phone-client-contracts","title":{"pt":"Telefones — funções client-side","en":"Phones — client-side functions"},"text":{"pt":"API: InPhone(), SetCanOpenPhone(bool), ClosePhone(), IsInCamera(), CreateCall(name,number,image,anonymous), GetCall(), EndCall(), IsInCall(), SetSOS(bool). QS repassa consultas e encaminha todos os argumentos de CreateCall; mutações sem retorno. LB usa IsOpen, ToggleDisabled(not bool), ToggleOpen(false), câmera walking/selfie; CreateCall recebe {number,hideNumber=anonymous}; GetCall retorna {InCall}; EndCall e SetSOS não executam ação. Okok usa state bags okokPhone:isOpen/isDisable, câmera false, CreateCall só number, GetCall {InCall}, EndCall export, SetSOS vazio. Y usa IsOpen/ToggleDisabled/ToggleOpen, câmera false, CreateCall(number,{anonymous}), GetCall {InCall,CallId}, EndCall CancelCall, SetSOS vazio. Default consultas false, GetCall nil, mutações vazias. QS encaminha meta de fechamento, LB e Okok emitem bridge:phone:handleClosePhone com {}; Y/default não registram esse evento no adapter.","en":"API: InPhone(), SetCanOpenPhone(bool), ClosePhone(), IsInCamera(), CreateCall(name,number,image,anonymous), GetCall(), EndCall(), IsInCall(), SetSOS(bool). QS forwards queries and all CreateCall arguments; mutations no return. LB uses IsOpen, ToggleDisabled(not bool), ToggleOpen(false), walking/selfie camera; CreateCall receives {number,hideNumber=anonymous}; GetCall returns {InCall}; EndCall and SetSOS perform no action. Okok uses okokPhone:isOpen/isDisable state bags, camera false, CreateCall number only, GetCall {InCall}, EndCall export, empty SetSOS. Y uses IsOpen/ToggleDisabled/ToggleOpen, camera false, CreateCall(number,{anonymous}), GetCall {InCall,CallId}, EndCall CancelCall, empty SetSOS. Default queries false, GetCall nil, empty mutations. QS forwards closing meta, LB and Okok emit bridge:phone:handleClosePhone with {}; Y/default do not register this event in adapter."}},
      {"id":"adapter-phone-server-contracts","title":{"pt":"Telefones — funções server-side","en":"Phones — server-side functions"},"text":{"pt":"QS: GetPhoneNames(), GetPhoneNumberFromIdentifier(identifier,mustBePhoneOwner), GetMetaFromSource(source), HasEmailAccount(source), IsInJobDuty(source) repassam exports; SetInJobDuty/RemoveFromJobDuty(source) sem retorno; SendSOSMessage(phoneNumber,job,coords,messageType) codifica coords se tabela; SendNewMessageFromApp(source,phoneNumber,message,appName) encaminha argumentos. LB: GetPhoneNames {}; número via source (ignora mustBePhoneOwner); GetMetaFromSource aceita número de source ou telefone string e retorna GetSettings; SOS usa EmergencyNotification(source,{title,content,icon}); mensagem usa SendNotification(target,{app,title,content}); HasEmailAccount(phoneNumber) testa email~=nil. Okok: nomes {}; número retorna nil para source string; meta via IMEI ou false; SOS emergencyNotify(source,coords); mensagem pushNotifyViaPhoneNumber(phoneNumber,{app,title,message,type='normal'}); email por source. Y: nomes {}; número via GetEquippedPhoneNumber se disponível ou nil; meta e email false; SOS SendNotification com coords JSON, timeout 5000, target source; mensagem timeout 3000, target string vira phoneNumber, demais source. LB/Okok/Y duty setters vazios e IsInJobDuty false. Mutações de mensagem/SOS não retornam explicitamente.","en":"QS: GetPhoneNames(), GetPhoneNumberFromIdentifier(identifier,mustBePhoneOwner), GetMetaFromSource(source), HasEmailAccount(source), IsInJobDuty(source) forward exports; SetInJobDuty/RemoveFromJobDuty(source) no return; SendSOSMessage(phoneNumber,job,coords,messageType) encodes table coords; SendNewMessageFromApp(source,phoneNumber,message,appName) forwards arguments. LB: GetPhoneNames {}; number via source (ignores mustBePhoneOwner); GetMetaFromSource accepts numeric source or string phone and returns GetSettings; SOS uses EmergencyNotification(source,{title,content,icon}); message uses SendNotification(target,{app,title,content}); HasEmailAccount(phoneNumber) checks email~=nil. Okok: names {}; number returns nil for string source; meta via IMEI or false; SOS emergencyNotify(source,coords); message pushNotifyViaPhoneNumber(phoneNumber,{app,title,message,type='normal'}); email by source. Y: names {}; number via GetEquippedPhoneNumber if available or nil; meta and email false; SOS SendNotification with JSON coords, timeout 5000, source target; message timeout 3000, string target becomes phoneNumber, otherwise source. LB/Okok/Y duty setters empty and IsInJobDuty false. Message/SOS mutations have no explicit return."}},
      {"id":"adapter-phone-forge-default","title":{"pt":"Telefone — fallback Forge NPWD","en":"Phone — Forge NPWD fallback"},"text":{"pt":"Default server: GetActiveContext(source) converte source para número positivo, verifica forge-npwd em estado contendo start, chama getActivePhoneContext protegido por pcall e retorna tabela ou nil. GetActiveOwnerIdentifier(source) e GetActiveDeviceId(source) retornam campos ownerIdentifier/deviceId ou nil. GetPhoneNames retorna {}; GetPhoneNumberFromIdentifier, GetMetaFromSource, HasEmailAccount, IsInJobDuty retornam false; SOS, mensagens e duty setters vazios. Não confundir contexto ativo com consulta genérica de número.","en":"Default server: GetActiveContext(source) converts source to positive number, checks forge-npwd state containing start, calls getActivePhoneContext protected by pcall and returns table or nil. GetActiveOwnerIdentifier(source) and GetActiveDeviceId(source) return ownerIdentifier/deviceId fields or nil. GetPhoneNames returns {}; GetPhoneNumberFromIdentifier, GetMetaFromSource, HasEmailAccount, IsInJobDuty return false; SOS, messages and duty setters empty. Do not confuse active context with generic phone number lookup."}},
      {"id":"adapter-banking-contracts","title":{"pt":"Banking — contratos da factory","en":"Banking — factory contracts"},"text":{"pt":"Todos os seis providers usam banking/factory.lua no servidor; client retorna {}. GetResourceName() retorna nome. GetPlayerAccountBalance(player,accountType?) e GetJobAccountBalance(account) convertem resultado com tonumber ou 0. AddPlayerAccountBalance/RemovePlayerAccountBalance(player,accountType,amount,reason?) aceitam também (player,amount,reason), usando bank. Providers externos ignoram accountType; framework usa accountType ou bank. AddJobAccountBalance/RemoveJobAccountBalance(account,amount,reason?) encaminham reason ou pr_bridge. Mutações da factory retornam result ~= false, inclusive true quando resultado nil; isso não comprova alteração de saldo. Exports externos protegidos por pcall; erro gera aviso se Debug. Aliases GetAccountBalance, AddAccountBalance, RemoveAccountBalance apontam para operações de jogador.","en":"All six providers use banking/factory.lua on server; client returns {}. GetResourceName() returns name. GetPlayerAccountBalance(player,accountType?) and GetJobAccountBalance(account) convert result with tonumber or 0. AddPlayerAccountBalance/RemovePlayerAccountBalance(player,accountType,amount,reason?) also accept (player,amount,reason), using bank. External providers ignore accountType; framework uses accountType or bank. AddJobAccountBalance/RemoveJobAccountBalance(account,amount,reason?) forward reason or pr_bridge. Factory mutations return result ~= false, including true when result is nil; this does not establish balance change. External exports protected by pcall; errors log warning if Debug. GetAccountBalance, AddAccountBalance, RemoveAccountBalance alias player operations."}},
      {"id":"adapter-banking-providers","title":{"pt":"Banking — mapeamentos por provider","en":"Banking — provider mappings"},"text":{"pt":"Ordem dos três exports em cada grupo: consultar/adicionar/remover. Renewed-Banking: getAccountMoney/addAccountMoney/removeAccountMoney para jogador e job. qb-banking: GetAccountBalance/AddMoney/RemoveMoney para ambos. okokBanking e fd_banking: GetAccount/AddMoney/RemoveMoney para ambos. kartik-banking: GetAccountBalance/AddAccountBalance/RemoveAccountBalance para ambos. tgiann-bank: GetAccountBalance/AddMoney/RemoveMoney para jogador; GetJobAccountBalance/AddJobMoney/RemoveJobMoney para job. A factory converte saldo diretamente com tonumber; não extrai campos de tabelas. Default: jogador usa factory framework; job usa Renewed quando estado contém start, saldo tonumber ou 0, mutações exigem retorno exatamente true; caso contrário usa factory framework. GetResourceName retorna Renewed-Banking ou framework. A factory framework procura Bridge.framework pelo nome público do método; não aplica a tabela de mapeamento de exports nesse ramo. Ausência de método pode produzir nil; preserve o contrato observado.","en":"Order of three exports in each group: read/add/remove. Renewed-Banking: getAccountMoney/addAccountMoney/removeAccountMoney for player and job. qb-banking: GetAccountBalance/AddMoney/RemoveMoney for both. okokBanking and fd_banking: GetAccount/AddMoney/RemoveMoney for both. kartik-banking: GetAccountBalance/AddAccountBalance/RemoveAccountBalance for both. tgiann-bank: GetAccountBalance/AddMoney/RemoveMoney for player; GetJobAccountBalance/AddJobMoney/RemoveJobMoney for job. Factory converts balance directly with tonumber; does not extract table fields. Default: player uses framework factory; job uses Renewed when state contains start, balance tonumber or 0, mutations require exactly true; otherwise framework factory. GetResourceName returns Renewed-Banking or framework. Framework factory looks up Bridge.framework by public method name; it does not apply export mapping table in that branch. Missing method may yield nil; preserve observed contract."}},
      {"id":"adapter-notification-contracts","title":{"pt":"Notificações — contratos e normalização","en":"Notifications — contracts and normalization"},"text":{"pt":"Client Notify(data); server Notify(src,data). okok, mythic, pnotify, hud17 e codem aceitam tabela ou convertem valor para description=tostring(data); message=description ou title ou vazio, type padrão info, duration padrão 5000. Retornam true após despacho, não confirmação de exibição. GetResourceName() retorna nome exato. okokNotify: Alert(title,message,duration,kind) client export/server evento okokNotify:Alert. mythic_notify: DoCustomHudText(kind,message,duration) client, evento mythic_notify:client:SendAlert server com {type,text,length}; info vira inform. pNotify: SendNotification({text,type,timeout}) export/evento. 17mov_Hud: ShowNotification(message,kind,title,duration) export/evento; warning vira error. codem-notification: evento Create(message,kind,title,duration) em ambos contextos; warning vira error, title pode ser nil.","en":"Client Notify(data); server Notify(src,data). okok, mythic, pnotify, hud17 and codem accept table or convert value to description=tostring(data); message=description or title or empty, type defaults info, duration defaults 5000. Return true after dispatch, not display confirmation. GetResourceName() returns exact name. okokNotify: Alert(title,message,duration,kind) client export/server okokNotify:Alert event. mythic_notify: DoCustomHudText(kind,message,duration) client, mythic_notify:client:SendAlert server event with {type,text,length}; info becomes inform. pNotify: SendNotification({text,type,timeout}) export/event. 17mov_Hud: ShowNotification(message,kind,title,duration) export/event; warning becomes error. codem-notification: Create(message,kind,title,duration) event in both contexts; warning becomes error, title may be nil."}},
      {"id":"adapter-notification-native","title":{"pt":"Notificações — Ox, ESX, QB e default","en":"Notifications — Ox, ESX, QB and default"},"text":{"pt":"Ox: Notify(data) emite ox_lib:notify local; server Notify(src,data) emite mesmo evento ao cliente; sem retorno explícito. ESX client exige title ou description, altera inform para info na tabela e chama ShowNotification(description ou title,type ou info,duration ou 5000); server envia esx:showNotification com title e description concatenados, sem type/duration. QB client altera inform para info e chama Functions.Notify({text=description,caption=title},type,duration); server QBCore:Notify com texto concatenado, type padrão inform, duração 5000. ESX/QB sem retorno explícito. Default client exige title ou description e usa feed nativo, priorizando title; sem retorno explícito. Default server Notify(source,data) exige source numérico positivo e tabela, retorna false se inválido, senão emite bridge:notify e retorna true; NotifyPlayer alias por chamada; NotifyAll(data) exige tabela e envia para -1, retorna boolean.","en":"Ox: Notify(data) emits local ox_lib:notify; server Notify(src,data) emits same event to client; no explicit return. ESX client requires title or description, changes inform to info in table and calls ShowNotification(description or title,type or info,duration or 5000); server sends esx:showNotification with concatenated title and description, without type/duration. QB client changes inform to info and calls Functions.Notify({text=description,caption=title},type,duration); server QBCore:Notify with concatenated text, type defaults inform, duration 5000. ESX/QB no explicit return. Default client requires title or description and uses native feed, prioritizing title; no explicit return. Default server Notify(source,data) requires positive numeric source and table, returns false if invalid, otherwise emits bridge:notify and returns true; NotifyPlayer forwards call; NotifyAll(data) requires table and sends to -1, returns boolean."}},
      {"id":"adapter-menus-contracts","title":{"pt":"Menus — Ox e fallback","en":"Menus — Ox and fallback"},"text":{"pt":"Ox client encaminha retorno dos exports registerContext(context), showContext(id), hideContext(onExit), getOpenContextMenu(), registerMenu(data,cb), showMenu(id,startIndex), hideMenu(onExit), inputDialog(heading,rows,options), alertDialog(data,timeout) através dos métodos PascalCase correspondentes. Retornos dependem do export, não são convertidos pelo adapter. Default RegisterContext(context) guarda tabela com id ou lista de contextos com id e retorna false; ShowContext(id) notifica indisponibilidade usando título registrado e retorna false. HideContext, RegisterMenu, ShowMenu, HideMenu retornam false; ShowMenu também notifica. GetOpenContextMenu retorna nil; InputDialog e AlertDialog notificam e retornam nil. Notificação depende de Bridge.notify.Notify disponível. Ambos servers retornam {}; Ox registra detecção. Este fallback não é o host NUI nativo.","en":"Ox client forwards export returns from registerContext(context), showContext(id), hideContext(onExit), getOpenContextMenu(), registerMenu(data,cb), showMenu(id,startIndex), hideMenu(onExit), inputDialog(heading,rows,options), alertDialog(data,timeout) via corresponding PascalCase methods. Returns depend on export, not converted by adapter. Default RegisterContext(context) stores table with id or list of contexts with id and returns false; ShowContext(id) notifies unavailability using registered title and returns false. HideContext, RegisterMenu, ShowMenu, HideMenu return false; ShowMenu also notifies. GetOpenContextMenu returns nil; InputDialog and AlertDialog notify and return nil. Notification depends on available Bridge.notify.Notify. Both servers return {}; Ox logs detection. This fallback is not the native NUI host."}},
      {"id":"adapter-textui","title":{"pt":"Text UI — contratos por provider","en":"Text UI — provider contracts"},"text":{"pt":"Todos expõem GetResourceName(), Show(text), Hide(), aliases show/hide no client; server retorna {}. Default usa Bridge.drawtext.show/hide; Ox usa showTextUI/hideTextUI; JG DrawText/HideText; Okok Open(text,'lightgrey','right',false)/Close; Codem OpenTextUI(text,'thema-1')/CloseTextUI; Brutal Open(text,'gray',1,'right')/Close. Todos repassam retorno, exceto CD que emite cd_drawtextui:ShowUI ('show',text) ou HideUI e retorna true. GetResourceName retorna nome exato do resource ou default.","en":"All expose GetResourceName(), Show(text), Hide(), aliases show/hide on client; server returns {}. Default uses Bridge.drawtext.show/hide; Ox uses showTextUI/hideTextUI; JG DrawText/HideText; Okok Open(text,'lightgrey','right',false)/Close; Codem OpenTextUI(text,'thema-1')/CloseTextUI; Brutal Open(text,'gray',1,'right')/Close. All forward return values except CD, which emits cd_drawtextui:ShowUI ('show',text) or HideUI and returns true. GetResourceName returns exact resource name or default."}},
      {"id":"adapter-progress","title":{"pt":"Progressbar — contratos e ciclo de vida","en":"Progressbar — contracts and lifecycle"},"text":{"pt":"Native: progressBar(data)/progressCircle(data) retornam false se ocupado ou duração inválida, nil se ped já interrompido, true ao concluir, false ao cancelar; erros internos são relançados após cleanup. data.duration em ms, label, position, color, canCancel, useWhileDead, allowRagdoll/Cuffed/Falling/Swimming, disable={mouse,move,sprint,car,combat}, anim={dict,clip,blendIn,blendOut,duration,flag,playbackRate,lockX,lockY,lockZ} ou {scenario,playEnter}, prop único ou lista. Props rejeitam ped/veículo e dimensão acima de 2.5; streaming timeout 10000. progressActive() boolean; cancelProgress(force,owner) sem retorno, respeita owner e canCancel salvo force=true. Cleanup restaura invBusy, animação e props; resource stop cancela. doProgressbar/doProgressCircle(duration,label,anim?) convertem anim[1]/[2], habilitam cancelamento e bloqueiam movimento. Ox/QBX: mesmas duas funções legadas exigem anim indexável, retornam boolean por truthiness do export; círculo usa Config.OxCirclePosition. QB/ESX: somente doProgressbar(duration,label,anim), sem retorno externo; callbacks internos retornam true/false, não ao chamador. Default ambas funções retornam false. Servidores não implementam operações de progresso; QB retorna variável progress sem declaração local no arquivo.","en":"Native: progressBar(data)/progressCircle(data) return false when busy or invalid duration, nil if ped already interrupted, true on completion, false on cancellation; internal errors rethrow after cleanup. data.duration in ms, label, position, color, canCancel, useWhileDead, allowRagdoll/Cuffed/Falling/Swimming, disable={mouse,move,sprint,car,combat}, anim={dict,clip,blendIn,blendOut,duration,flag,playbackRate,lockX,lockY,lockZ} or {scenario,playEnter}, single prop or list. Props reject ped/vehicle models and dimensions above 2.5; streaming timeout 10000. progressActive() boolean; cancelProgress(force,owner) no return, respects owner and canCancel unless force=true. Cleanup restores invBusy, animation and props; resource stop cancels. doProgressbar/doProgressCircle(duration,label,anim?) convert anim[1]/[2], enable cancellation and block movement. Ox/QBX: both legacy methods require indexable anim, return boolean based on export truthiness; circle uses Config.OxCirclePosition. QB/ESX: only doProgressbar(duration,label,anim), no outer return; internal callbacks return true/false, not to caller. Default both methods return false. Server files implement no progress operations; QB returns progress variable without local declaration in file."}},
      {"id":"adapter-minigames","title":{"pt":"Minigames — Skill Check e providers","en":"Minigames — Skill Check and providers"},"text":{"pt":"Default SkillCheck(difficulties,keys,options) aguarda boolean, false se ocupado/cancelado/timeout; presets easy 72/0.8, medium 50/1, hard 34/1.3 (areaSize/speedMultiplier); custom limita área 10–90 e velocidade 0.15–5. Default rounds easy,easy,hard e teclas w,a,s,d; timeout padrão 60000 mínimo 3000, encerramento de segurança +1000ms; label e position opcionais. CancelSkillCheck() retorna true se ativo, false senão; SkillCheckActive() boolean; aliases lowerCamelCase. Start(config,mode) seleciona dificultMinigame.vehiParked ou vehiCarjack, difficulties/difficulty e keys. Ox Start usa lib.skillCheck, defaults iguais, retorna ==true; seleção legada usa difficulty singular. Mhacking Start seleciona dados legados e game minúsculo: lockpick/chopping/pincracker/roofrunning/thermite/terminal → exports Lockpick/Chopping/PinCracker/RoofRunning/Thermite/Terminal(data); retorna ==true ou false para jogo desconhecido. Todos servers retornam {}.","en":"Default SkillCheck(difficulties,keys,options) awaits boolean, false if busy/cancelled/timeout; presets easy 72/0.8, medium 50/1, hard 34/1.3 (areaSize/speedMultiplier); custom clamps area 10–90 and speed 0.15–5. Default rounds easy,easy,hard and keys w,a,s,d; timeout default 60000 minimum 3000, safety close +1000ms; optional label and position. CancelSkillCheck() returns true if active, false otherwise; SkillCheckActive() boolean; lowerCamelCase aliases. Start(config,mode) selects dificultMinigame.vehiParked or vehiCarjack, difficulties/difficulty and keys. Ox Start uses lib.skillCheck, same defaults, returns ==true; legacy selection uses singular difficulty. Mhacking Start selects legacy data and lowercase game: lockpick/chopping/pincracker/roofrunning/thermite/terminal → exports Lockpick/Chopping/PinCracker/RoofRunning/Thermite/Terminal(data); returns ==true or false for unknown game. All servers return {}."}},
      {"id":"adapter-glitch","title":{"pt":"Glitch — catálogo de jogos","en":"Glitch — game catalog"},"text":{"pt":"Start(config,mode) seleciona vehiParked/vehiCarjack em dificultMinigame; game padrão Lockpick, nomes case-sensitive. Prefere glitch-minigames iniciado, depois glitch-minigame; lança erro se indisponível. Retorna true apenas se export retorna true, false para jogo desconhecido. HoldZone usa E e converte timeLimit de ms para segundos com mínimo 3. PlasmaDrilling limita difficulty 1–10 (padrão 5), carrega scaleform VAULT_LASER com timeout 10000, libera scaleform e relança erro. Mapeamento completo abaixo.","en":"Start(config,mode) selects vehiParked/vehiCarjack in dificultMinigame; default game Lockpick, case-sensitive names. Prefers started glitch-minigames, then glitch-minigame; raises error if unavailable. Returns true only if export returns true, false for unknown game. HoldZone uses E and converts timeLimit from ms to seconds with minimum 3. PlasmaDrilling clamps difficulty 1–10 (default 5), loads VAULT_LASER scaleform with timeout 10000, releases scaleform and rethrows errors. Full mapping below."},"code":"BarHit → StartBarHitGame(data.rounds, data.speed, data.zoneSize, data.maxFailures, data.timeLimit)\nSkillCheck → StartSkillCheckGame(data.speed, data.timeLimit, data.zoneSize, data.perfectZoneSize, data.maxFailures, data.randomizeZone)\nNumberUp → StartNumberUpGame(data.count, data.timeLimit, data.gridCols, data.maxMistakes)\nComboInput → StartComboInputGame(data.rounds, data.comboLength, data.timePerCombo, data.maxFailures, data.lengthIncrease)\nHoldZone → StartHoldZoneGame(\"E\", data.rounds, data.speed, data.zoneSize, data.perfectZoneSize, data.maxFailures, math.max(3, math.floor(((data.timeLimit or 10000) / 1000))))\nWireConnect → StartWireConnectGame(data.wireCount, data.timeLimit)\nSimonSays → StartSimonSaysGame(data.rounds, data.flashSpeed, data.flashGap, data.timeLimit, data.maxMistakes)\nAimTest → StartAimTestGame(data.targetsToHit, data.maxMisses, data.targetLifetime, data.targetSize, data.timeLimit)\nCircleClick → StartCircleClickGame(data.rounds, data.rotationSpeed, data.targetZoneSize, data.maxFailures, data.speedIncrease, data.randomizeDirection)\nLockpick → StartLockpickGame(data.rounds, data.sweetSpotSize, data.maxFailures, data.shakeRange, data.lockTime)\nKeymash → StartSurgeOverride(data.keyPressValue, data.decayRate)\nUntangle → StartUntangleGame(data.nodeCount, data.timeLimit)\nPairs → StartPairsGame(data.gridSize, data.timeLimit, data.maxAttempts)\nMemoryColors → StartMemoryColorsGame(data.gridSize, data.memorizeTime, data.answerTime, data.rounds)\nFingerprint → StartFingerprintGame(data.timeLimit, data.showAlignedCount, data.showCorrectIndicator)\nCodeCrack → StartCodeCrackGame(data.timeLimit, data.digitCount, data.maxAttempts)\nFirewallPulse → StartFirewallPulse(data.requiredHacks, data.initialSpeed, data.maxSpeed, data.timeLimit)\nBackdoorSequence → StartBackdoorSequence(data.totalStages, data.keysPerStage, data.timeLimit)\nRhythm → StartCircuitRhythm(data.lanes, data.noteSpeed, data.noteSpawnRate, data.requiredNotes, data.maxWrongKeys, data.maxMissedNotes)\nMemory → StartMemoryGame(data.gridSize, data.squareCount, data.rounds, data.showTime, data.maxWrongPresses)\nSequenceMemory → StartSequenceMemoryGame(data.gridSize, data.rounds, data.showTime, data.delayBetween, data.maxWrongPresses)\nVerbalMemory → StartVerbalMemoryGame(data.maxStrikes, data.wordsToShow, data.wordDuration)\nNumberedSequence → StartNumberedSequenceGame(data.gridSize, data.sequenceLength, data.rounds, data.showTime, data.guessTime, data.maxWrongPresses)\nSymbolSearch → StartSymbolSearchGame(data.gridSize, data.shiftInterval, data.timeLimit, data.minKeyLength, data.maxKeyLength)\nVarHack → StartVarHack(data.blocks, data.speed)\nPipePressure → StartPipePressureGame(data.gridSize, data.timeLimit)\nWordCrack → StartWordCrackGame(data.timeLimit, data.wordLength, data.maxAttempts)\nBalance → StartBalanceGame(data.timeLimit, data.driftSpeed, data.sensitivity, data.greenZoneWidth, data.yellowZoneWidth, data.driftRandomness, data.maxDangerTime)\nBruteForce → StartBruteForce(data.numLives)\nDataCrack → StartDataCrack(data.difficulty)\nCircuitBreaker → StartCircuitBreaker(data.levelNumber, data.difficultyLevel, data.delayStartMs, data.minFailureDelayTimeMs, data.maxFailureDelayTimeMs, data.disconnectChance, data.disconnectCheckRateMs, data.minReconnectTimeMs, data.maxReconnectTimeMs)\nFleecaDrilling → StartDrilling()\nPlasmaDrilling → StartPlasmaDrilling(difficulty)"},
      {"id":"adapter-target-common","title":{"pt":"Target — API comum e Ox","en":"Target — common API and Ox"},"text":{"pt":"Ox client: disableTargeting(state) sem retorno explícito; addGlobalOption/Object/Ped/Player/Vehicle(options), removeGlobalOption/Object/Ped/Player/Vehicle(optionNames), addModel(models,options), removeModel(models,optionNames), addEntity(netIds,options), removeEntity(netIds,optionNames), addLocalEntity(entities,options), removeLocalEntity(entities,optionNames), addSphereZone/addBoxZone/addPolyZone(parameters), removeZone(id) repassam retornos dos exports homônimos. Server retorna {}. Default client/server retornam {}.","en":"Ox client: disableTargeting(state) has no explicit return; addGlobalOption/Object/Ped/Player/Vehicle(options), removeGlobalOption/Object/Ped/Player/Vehicle(optionNames), addModel(models,options), removeModel(models,optionNames), addEntity(netIds,options), removeEntity(netIds,optionNames), addLocalEntity(entities,options), removeLocalEntity(entities,optionNames), addSphereZone/addBoxZone/addPolyZone(parameters), removeZone(id) forward corresponding export returns. Server returns {}. Default client/server return {}."}},
      {"id":"adapter-target-qb","title":{"pt":"Target — QB Target","en":"Target — QB Target"},"text":{"pt":"Mesmas assinaturas comuns do Ox. disableTargeting inverte estado em AllowTargeting; add/removeGlobalOption apenas avisam indisponibilidade. Demais operações globais, modelo e entidades encaminham para Add/RemoveGlobal*, Add/RemoveTargetModel e Add/RemoveTargetEntity, sem retorno explícito. Net IDs resolvidos para handles, com helper timeout 1000 quando disponível. Opções são modificadas in-place: num, item=items, action chama onSelect({entity,coords,distance}), canInteract limita distance por opção; export/event/serverEvent/command não são executados pelos trechos TODO do adapter. Distância deve ser numérica. Zonas retornam ID numérico local: sphere usa AddCircleZone e mescla centros a menos de 1 unidade, box usa size e rotation com altura padrão 2, poly usa menor Z e thickness padrão 4. removeZone(id) resolve nome, sem retorno. Server {}.","en":"Same common signatures as Ox. disableTargeting inverts state in AllowTargeting; add/removeGlobalOption only warn unavailable. Other global, model and entity operations forward to Add/RemoveGlobal*, Add/RemoveTargetModel and Add/RemoveTargetEntity, no explicit return. Net IDs resolved to handles, helper timeout 1000 when available. Options modified in-place: num, item=items, action calls onSelect({entity,coords,distance}), canInteract limits distance per option; export/event/serverEvent/command are not executed by adapter TODO branches. Distance must be numeric. Zones return local numeric ID: sphere uses AddCircleZone and merges centers less than 1 unit apart, box uses size and rotation with default height 2, poly uses lowest Z and default thickness 4. removeZone(id) resolves name, no return. Server {}."}},
      {"id":"adapter-target-core-focus","title":{"pt":"Target — Core Focus","en":"Target — Core Focus"},"text":{"pt":"GetResourceName() retorna core_focus; disableTargeting() false; não declara add/removeGlobalOption. Operações globais Object/Ped/Player/Vehicle, model, entity e localEntity repassam retornos de exports QB-style. Copia opções superficialmente, num padrão índice, job fallback groups, serverEvent vira type=server/event; event vira type=client; onSelect recebe {entity} se action ausente. Distância global mínima 1.5. Net IDs inexistentes ignorados. Zonas sphere/box/poly retornam índice numérico, nomes automáticos pr_sphere_/pr_box_/pr_poly_; box usa size.z, rotation padrão 0; poly expande min/max Z por metade de thickness padrão 4. removeZone(id) aceita índice ou nome, retorna export ou false. Server {}.","en":"GetResourceName() returns core_focus; disableTargeting() false; no add/removeGlobalOption declared. Global Object/Ped/Player/Vehicle, model, entity and localEntity operations forward QB-style export returns. Shallow copies options, num defaults index, job falls back groups, serverEvent becomes type=server/event; event becomes type=client; onSelect receives {entity} if action absent. Minimum global distance 1.5. Missing net IDs ignored. Sphere/box/poly zones return numeric index, automatic pr_sphere_/pr_box_/pr_poly_ names; box uses size.z, rotation defaults 0; poly expands min/max Z by half thickness default 4. removeZone(id) accepts index or name, returns export or false. Server {}."}},
      {"id":"adapter-target-native","title":{"pt":"Target — PR Bridge Native","en":"Target — PR Bridge Native"},"text":{"pt":"GetResourceName() retorna pr_bridge em client/server ativo. Client repassa retornos de todos exports comuns, incluindo disableTargeting(value); adicionais isActive(), addGlobalPickup(options), removeGlobalPickup(names), addPickupType(pickupTypes,options), removePickupType(pickupTypes,names), addPickup(pickups,options), removePickup(pickups,names), inspectModels(models), zoneExists(id), removeZone(id,suppressWarning), getTargetOptions(entity,entityType,model,pickup,pickupType). add/removePickup, Entity e LocalEntity convertem handles de pickup válidos em descritores __prPickupDescriptor com pickup,entity,netId,networked,model,pickupType,coords; valores não reconhecidos passam intactos em lista. O adapter não normaliza retornos do runtime; server expõe apenas GetResourceName. Quando inativo retorna tabela vazia.","en":"GetResourceName() returns pr_bridge on active client/server. Client forwards all common export returns including disableTargeting(value); additional isActive(), addGlobalPickup(options), removeGlobalPickup(names), addPickupType(pickupTypes,options), removePickupType(pickupTypes,names), addPickup(pickups,options), removePickup(pickups,names), inspectModels(models), zoneExists(id), removeZone(id,suppressWarning), getTargetOptions(entity,entityType,model,pickup,pickupType). add/removePickup, Entity and LocalEntity convert valid pickup handles into __prPickupDescriptor with pickup,entity,netId,networked,model,pickupType,coords; unrecognized values pass unchanged in list. Adapter does not normalize runtime returns; server exposes only GetResourceName. When inactive returns empty table."}},
      {"id":"adapter-inventory-factory","title":{"pt":"Inventários — factory de compatibilidade","en":"Inventories — compatibility factory"},"text":{"pt":"Client: GetResourceName(), GetItemCount(item,metadata,strict) converte número ou count/amount de tabela, fallback 0; HasItem(item,count,metadata,strict) aceita true ou compara quantidade, fallback GetItemCount; GetPlayerItems() ou {}, alias GetPlayerInventory; GetImagePath(item) concatena caminho, alias getInventoryImg. Server: AddItem/RemoveItem(inv,item,count,metadata,slot) retornam true se export retorna true ou número; CanCarryItem(inv,item,count,metadata) aceita nil ou true; GetItemCount/HasItem acrescentam inv; GetItem(inv,item,metadata), GetItemBySlot(inv,slot,metadata) repassam até três valores (resultado, extra, nome do export); GetInventory(inv) ou {}; ClearInventory(inv,keep), SetMetadata(inv,slot,metadata), RegisterStash(id,label,slots,maxWeight,owner,groups,coords), OpenStash(source,id) retornam resultado ~=false. RegisterStash guarda configuração local; AddStashItems(id,items) percorre name/item,count/amount,metadata/info,slot e agrega boolean; GetStashItems(id) usa GetInventory; ClearStash remove registro e limpa inventário. Items(item) repassa invoke; GetItemLabel usa label/name/item; GetImagePath concatena caminho. Aliases GetItemByName, GetInventoryItems, ClearPlayerInventory, SetItemMetadata, getInventoryImg. invoke tenta nomes configurados via pcall até primeira chamada sem erro, inclusive nil. Aliases são referências capturadas na factory, não necessariamente acompanham overrides posteriores.","en":"Client: GetResourceName(), GetItemCount(item,metadata,strict) converts number or table count/amount, fallback 0; HasItem(item,count,metadata,strict) accepts true or compares quantity, fallback GetItemCount; GetPlayerItems() or {}, alias GetPlayerInventory; GetImagePath(item) concatenates path, alias getInventoryImg. Server: AddItem/RemoveItem(inv,item,count,metadata,slot) return true if export returns true or number; CanCarryItem(inv,item,count,metadata) accepts nil or true; GetItemCount/HasItem add inv; GetItem(inv,item,metadata), GetItemBySlot(inv,slot,metadata) forward up to three values (result, extra, export name); GetInventory(inv) or {}; ClearInventory(inv,keep), SetMetadata(inv,slot,metadata), RegisterStash(id,label,slots,maxWeight,owner,groups,coords), OpenStash(source,id) return result ~=false. RegisterStash stores local config; AddStashItems(id,items) iterates name/item,count/amount,metadata/info,slot and aggregates boolean; GetStashItems(id) uses GetInventory; ClearStash removes registration and clears inventory. Items(item) forwards invoke; GetItemLabel uses label/name/item; GetImagePath concatenates path. Aliases GetItemByName, GetInventoryItems, ClearPlayerInventory, SetItemMetadata, getInventoryImg. invoke tries configured names via pcall until first non-error call, including nil. Aliases are captured factory references and do not necessarily follow later overrides."}},
      {"id":"adapter-inventory-ak47-core","title":{"pt":"Inventários — AK47 e Core","en":"Inventories — AK47 and Core"},"text":{"pt":"AK47 client GetItemCount usa GetAmount(item,metadata,strict==true), HasItem usa HasItems(item)==true ignorando count, GetPlayerItems/Label repassam com fallback, imagem web/build/images. Server AddItem(src,item,count,metadata,slot) reordena slot antes de metadata, RemoveItem ignora metadata, ambos ~=false; CanCarryItem usa CanAddItem==true; GetItemCount usa GetAmount; HasItem aceita quantidade numérica ou true; GetItem usa GetItem com strict boolean; GetInventory usa GetInventoryItems; ClearInventory(src) chama ClearInventory(src,src) e true; SetMetadata usa SetItemInfo~=false; RegisterStash cria type=stash, slots 50, maxWeight 50000 padrão; OpenStash usa OpenInventory~=false; Items/Label exports; imagem verifica png/webp ou vazio. Core client usa getItemCount, hasItem(item,count), getInventory, label=item, html/img. Server AddItem usa addItem(src,item,count,metadata)~=false; RemoveItem, ClearInventory(src,src), SetMetadata retornam true após chamada; CanCarryItem usa canCarry==true; GetItemCount/GetItem/GetItemBySlot/GetInventory usam exports lowerCamelCase; HasItem==true; RegisterStash guarda config e true; OpenStash usa openInventory(src,id,'stash',slots ou 30,maxWeight ou 50000,true,nil,false), true; Items usa getItemsList, label fallback item, imagem png/webp ou vazio. Métodos não sobrescritos herdam factory.","en":"AK47 client GetItemCount uses GetAmount(item,metadata,strict==true), HasItem uses HasItems(item)==true ignoring count, GetPlayerItems/Label forward with fallback, image web/build/images. Server AddItem(src,item,count,metadata,slot) reorders slot before metadata, RemoveItem ignores metadata, both ~=false; CanCarryItem uses CanAddItem==true; GetItemCount uses GetAmount; HasItem accepts numeric quantity or true; GetItem uses GetItem with boolean strict; GetInventory uses GetInventoryItems; ClearInventory(src) calls ClearInventory(src,src) and true; SetMetadata uses SetItemInfo~=false; RegisterStash creates type=stash, defaults slots 50, maxWeight 50000; OpenStash uses OpenInventory~=false; Items/Label exports; image checks png/webp or empty. Core client uses getItemCount, hasItem(item,count), getInventory, label=item, html/img. Server AddItem uses addItem(src,item,count,metadata)~=false; RemoveItem, ClearInventory(src,src), SetMetadata return true after call; CanCarryItem uses canCarry==true; GetItemCount/GetItem/GetItemBySlot/GetInventory use lowerCamelCase exports; HasItem==true; RegisterStash stores config and true; OpenStash uses openInventory(src,id,'stash',slots or 30,maxWeight or 50000,true,nil,false), true; Items uses getItemsList, label fallback item, image png/webp or empty. Non-overridden methods inherit factory."}},
      {"id":"adapter-inventory-jaksam-ps","title":{"pt":"Inventários — Jaksam e PS","en":"Inventories — Jaksam and PS"},"text":{"pt":"Jaksam client GetItemCount usa getTotalItemAmount, HasItem compara count, GetPlayerItems usa getInventory, label/imagem exports. Server AddItem/RemoveItem(src,item,count,metadata,slot) ~=false; CanCarryItem/HasItem ==true; GetItemCount usa getTotalItemAmount(src,item,nil,true); GetInventory ou {}; ClearInventory/SetMetadata (setItemMetadataInSlot) ~=false; RegisterStash transforma groups lista em mapa allowedJobs, owner em isPrivate, slots em maxSlots; OpenStash forceOpenInventory~=false; Items usa getStaticItem/getStaticItemsList, label/imagem exports. PS client conta itens em QB PlayerData, HasItem export==true, GetPlayerItems QB, label Shared.Items, imagem html/images. Server AddItem reordena slot/metadata, RemoveItem ignora metadata, ambos ~=false; CanCarryItem sempre true; GetItemCount soma amount em PlayerData, HasItem export==true; GetItem/GetItemBySlot exports; GetInventory PlayerData ou {}; ClearInventory, SetMetadata, RegisterStash retornam false; OpenStash chama OpenInventory('stash',id,nil,src) e true; Items Shared.Items, label fallback item, imagem png/webp ou vazio.","en":"Jaksam client GetItemCount uses getTotalItemAmount, HasItem compares count, GetPlayerItems uses getInventory, label/image exports. Server AddItem/RemoveItem(src,item,count,metadata,slot) ~=false; CanCarryItem/HasItem ==true; GetItemCount uses getTotalItemAmount(src,item,nil,true); GetInventory or {}; ClearInventory/SetMetadata (setItemMetadataInSlot) ~=false; RegisterStash converts groups list to allowedJobs map, owner to isPrivate, slots to maxSlots; OpenStash forceOpenInventory~=false; Items uses getStaticItem/getStaticItemsList, label/image exports. PS client counts QB PlayerData items, HasItem export==true, GetPlayerItems QB, label Shared.Items, image html/images. Server AddItem reorders slot/metadata, RemoveItem ignores metadata, both ~=false; CanCarryItem always true; GetItemCount sums amount in PlayerData, HasItem export==true; GetItem/GetItemBySlot exports; GetInventory PlayerData or {}; ClearInventory, SetMetadata, RegisterStash return false; OpenStash calls OpenInventory('stash',id,nil,src) and true; Items Shared.Items, label fallback item, image png/webp or empty."}},
      {"id":"adapter-inventory-tgiann-default","title":{"pt":"Inventários — Tgiann e fallback framework","en":"Inventories — Tgiann and framework fallback"},"text":{"pt":"Tgiann client GetItemCount encaminha metadata e strict==true; HasItem(item,count) ==true; GetPlayerItems ou {}; label=item, imagem inventory_images/images. Server AddItem/RemoveItem reordenam slot antes de metadata e retornam true após chamada; AddItem inclui false final. CanCarryItem/HasItem ==true; GetItemCount(src,item) ou 0; GetItem/GetItemBySlot aceitam metadata; GetInventory usa GetPlayerItems; ClearInventory true; SetMetadata consulta slot, false se ausente, senão SetItemData(src,item.name,slot,metadata) e true; RegisterStash/OpenStash retornam true após export; GetStashItems usa GetSecondaryInventoryItems('stash',id) ou {}; Items ou {}; label export ou item, imagem png/webp ou vazio. Default captura métodos nativos do framework na inicialização. Client GetResourceName=framework, GetItemCount ou 0, HasItem usa método nativo==true ou compara contagem, GetPlayerItems ou {}. Server AddItem/RemoveItem delegam nativo ou Player.Functions, fallback false; GetItem nativo ou GetItemByName; GetItemCount nativo ou count/amount ou 0; HasItem compara; CanCarryItem usa expressão nativeCarry and result or true (false também cai em true); GetInventory nativo ou PlayerData.items ou {}; ClearInventory/SetMetadata exigem método nativo e resultado ~=false; Items nativo ou nil; GetItemLabel label ou item. Default não declara operações de stash.","en":"Tgiann client GetItemCount forwards metadata and strict==true; HasItem(item,count) ==true; GetPlayerItems or {}; label=item, image inventory_images/images. Server AddItem/RemoveItem reorder slot before metadata and return true after call; AddItem includes final false. CanCarryItem/HasItem ==true; GetItemCount(src,item) or 0; GetItem/GetItemBySlot accept metadata; GetInventory uses GetPlayerItems; ClearInventory true; SetMetadata checks slot, false if missing, otherwise SetItemData(src,item.name,slot,metadata) and true; RegisterStash/OpenStash return true after export; GetStashItems uses GetSecondaryInventoryItems('stash',id) or {}; Items or {}; label export or item, image png/webp or empty. Default captures native framework methods at initialization. Client GetResourceName=framework, GetItemCount or 0, HasItem uses native method==true or compares count, GetPlayerItems or {}. Server AddItem/RemoveItem delegate native or Player.Functions, fallback false; GetItem native or GetItemByName; GetItemCount native or count/amount or 0; HasItem compares; CanCarryItem uses nativeCarry and result or true (false also falls back to true); GetInventory native or PlayerData.items or {}; ClearInventory/SetMetadata require native method and result ~=false; Items native or nil; GetItemLabel label or item. Default declares no stash operations."}},
      {"id":"adapter-inventory-codem","title":{"pt":"Inventários — Codem / Minventory","en":"Inventories — Codem / Minventory"},"text":{"pt":"Client openInventory(invType,data) e closeInventory() emitem eventos codem-inventory:client:openInventory/closeInventory, sem retorno. Items(itemName?) consulta GetItemList; getCurrentWeapon() retorna nil; Search(search,item,metadata) soma amount por nome, GetItemCount delega Search; GetPlayerItems/getUserInventory/GetItemList/GetClientPlayerInventory repassam exports. Server AddItem(inv,item,count,metadata,slot,cb?) reordena slot/metadata, retorna resultado e chama cb; RemoveItem ignora metadata; GetItem(inv,item,metadata,returnsCount) usa GetItemsTotalAmount ou tenta GetItemByName/GetItemsByName via pcall; CanCarryItem tenta CanCarryItem/CanAddItem; GetItemCount ou 0; GetInventory(inv,source) repassa export. HasItem(source,items,amount), GetTotalWeight(items), GetItemBySlot(source,slot), CheckItemValid(source,name,count), GetItemLabel(itemname), GetStashItems(stashid) repassam retorno. SetItemBySlot, SaveInventory, LoadInventory, ClearInventory, UpdateStash, SetInventoryItems, SetItemMetadata despacham sem retorno. setPlayerInventory, forceOpenInventory e UpdateVehicle são vazios neste adapter. getInventoryImg usa nui://codem-inventory/html/images/. Minventory compartilha pasta codem, cujo export aponta para codem-inventory.","en":"Client openInventory(invType,data) and closeInventory() emit codem-inventory:client:openInventory/closeInventory events without return. Items(itemName?) reads GetItemList; getCurrentWeapon() returns nil; Search(search,item,metadata) sums amount by name, GetItemCount delegates Search; GetPlayerItems/getUserInventory/GetItemList/GetClientPlayerInventory forward exports. Server AddItem(inv,item,count,metadata,slot,cb?) reorders slot/metadata, returns result and calls cb; RemoveItem ignores metadata; GetItem(inv,item,metadata,returnsCount) uses GetItemsTotalAmount or tries GetItemByName/GetItemsByName via pcall; CanCarryItem tries CanCarryItem/CanAddItem; GetItemCount or 0; GetInventory(inv,source) forwards export. HasItem(source,items,amount), GetTotalWeight(items), GetItemBySlot(source,slot), CheckItemValid(source,name,count), GetItemLabel(itemname), GetStashItems(stashid) forward returns. SetItemBySlot, SaveInventory, LoadInventory, ClearInventory, UpdateStash, SetInventoryItems, SetItemMetadata dispatch without return. setPlayerInventory, forceOpenInventory and UpdateVehicle are empty in this adapter. getInventoryImg uses nui://codem-inventory/html/images/. Minventory shares codem folder, whose export points to codem-inventory."}},
      {"id":"adapter-inventory-origen","title":{"pt":"Inventários — Origen Inventory","en":"Inventories — Origen Inventory"},"text":{"pt":"Client Items/getItemInfo repassam Items; Search e GetItemCount retornam contagem ou 0; GetPlayerItems usa GetInventory ou {}; pesos retornam 0, getCurrentWeapon nil. openInventory, openNearbyInventory, closeInventory, useItem, useSlot, setStashTarget, giveItemToTarget, weaponWheel vazios; displayMetadata/DisplayMetadata usam marcador unavailable. Server forceOpenInventory(playerId,invType,data) extrai id para stash e repassa OpenInventory; AddItem(inv,item,count,metadata,slot,cb?) ignora slot, count padrão 1, retorna resultado e chama cb; RemoveItem repassa metadata/slot e retorna resultado ou false; GetItem retorna item ou contagem conforme returnsCount; CanCarryItem tenta dois nomes via pcall; GetItemCount ou 0; GetInventory usa getInventory. RegisterUsableItem(item,cb,options?) valida argumentos, registra CreateUseableItem via pcall, retorna sucesso do pcall; callback normaliza itemData.name, protege callback e retorna false em erro. CreateUsableItem delega. setItemMetadata(src,slot,metadata) despacha setMetadata sem retorno; setPlayerInventory e UpdateVehicle vazios. getInventoryImg usa nui://origen_inventory/html/images/.","en":"Client Items/getItemInfo forward Items; Search and GetItemCount return count or 0; GetPlayerItems uses GetInventory or {}; weights return 0, getCurrentWeapon nil. openInventory, openNearbyInventory, closeInventory, useItem, useSlot, setStashTarget, giveItemToTarget, weaponWheel empty; displayMetadata/DisplayMetadata use unavailable marker. Server forceOpenInventory(playerId,invType,data) extracts id for stash and forwards OpenInventory; AddItem(inv,item,count,metadata,slot,cb?) ignores slot, count defaults 1, returns result and calls cb; RemoveItem forwards metadata/slot and returns result or false; GetItem returns item or count depending on returnsCount; CanCarryItem tries two names via pcall; GetItemCount or 0; GetInventory uses getInventory. RegisterUsableItem(item,cb,options?) validates arguments, registers CreateUseableItem via pcall, returns pcall success; callback normalizes itemData.name, protects callback and returns false on error. CreateUsableItem delegates. setItemMetadata(src,slot,metadata) dispatches setMetadata without return; setPlayerInventory and UpdateVehicle empty. getInventoryImg uses nui://origen_inventory/html/images/."}},
      {"id":"adapter-inventory-quasar","title":{"pt":"Inventários — QS Inventory","en":"Inventories — QS Inventory"},"text":{"pt":"Client openInventory(invType,data) abre via evento server, stash extrai id e emite SetCurrentStash; openNearbyInventory abre padrão. Items(itemName?) consulta GetItemList; getCurrentWeapon, GetItemList, GetWeaponList, isInventoryOpen (inInventory), CheckIfInventoryBlocked repassam exports; Search(search,item,metadata) usa item ou search, GetItemCount ou 0; GetPlayerItems usa getUserInventory; pesos 0. weaponWheel, setInventoryDisabled, RegisterStash(id,slots,weight), setInClothing despacham sem retorno; closeInventory/useItem/useSlot/setStashTarget/giveItemToTarget vazios; displayMetadata/DisplayMetadata unavailable. Server forceOpenInventory emite SetCurrentStash e inventory:server:OpenInventory ao cliente; UpdateVehicle chama UpdateVehiclePlate; AddItem(inv,item,count,metadata,slot,cb?) reordena slot/metadata e retorna resultado com callback; RemoveItem idem sem callback. GetItem percorre inventário, retorna primeiro item ou soma amount conforme returnsCount; CanCarryItem ignora metadata; GetItemCount usa GetItemTotalAmount ou 0; GetInventory, GetWeaponAttachmentItems, GetItemLabel, GetTotalUsedSlots repassam exports. RegisterUsableItem valida item/cb e existência de CreateUsableItem, retorna sucesso pcall; callback normaliza itemData e protege chamada, sem repassar retorno; CreateUsableItem delega. SetItemMetadata, RegisterStash(source,id,slots,weight), ClearOtherInventory(type,id) sem retorno; AddItemIntoStash(id,item,amount,slot,metadata,slots,maxWeight), RemoveItemIntoStash(id,item,amount,slot,slots,maxWeight), GetStashItems(id) repassam retorno. setPlayerInventory vazio; imagem nui://qs-inventory/html/images/.","en":"Client openInventory(invType,data) opens via server event, stash extracts id and emits SetCurrentStash; openNearbyInventory opens default. Items(itemName?) reads GetItemList; getCurrentWeapon, GetItemList, GetWeaponList, isInventoryOpen (inInventory), CheckIfInventoryBlocked forward exports; Search(search,item,metadata) uses item or search, GetItemCount or 0; GetPlayerItems uses getUserInventory; weights 0. weaponWheel, setInventoryDisabled, RegisterStash(id,slots,weight), setInClothing dispatch without return; closeInventory/useItem/useSlot/setStashTarget/giveItemToTarget empty; displayMetadata/DisplayMetadata unavailable. Server forceOpenInventory emits SetCurrentStash and inventory:server:OpenInventory to client; UpdateVehicle calls UpdateVehiclePlate; AddItem(inv,item,count,metadata,slot,cb?) reorders slot/metadata and returns result with callback; RemoveItem same without callback. GetItem iterates inventory, returns first item or sums amount depending on returnsCount; CanCarryItem ignores metadata; GetItemCount uses GetItemTotalAmount or 0; GetInventory, GetWeaponAttachmentItems, GetItemLabel, GetTotalUsedSlots forward exports. RegisterUsableItem validates item/cb and existence of CreateUsableItem, returns pcall success; callback normalizes itemData and protects call, without forwarding return; CreateUsableItem delegates. SetItemMetadata, RegisterStash(source,id,slots,weight), ClearOtherInventory(type,id) no return; AddItemIntoStash(id,item,amount,slot,metadata,slots,maxWeight), RemoveItemIntoStash(id,item,amount,slot,slots,maxWeight), GetStashItems(id) forward returns. setPlayerInventory empty; image nui://qs-inventory/html/images/."}},
      {"id":"adapter-inventory-ox","title":{"pt":"Inventários — Ox Inventory","en":"Inventories — Ox Inventory"},"text":{"pt":"Client: Items, getCurrentWeapon, Search, GetItemCount, GetPlayerItems, GetPlayerWeight, GetPlayerMaxWeight e GetSlotIdWithItem/GetSlotIdsWithItem/GetSlotWithItem/GetSlotsWithItem repassam retornos nativos. openInventory, openNearbyInventory, closeInventory, useItem, useSlot, setStashTarget, displayMetadata, giveItemToTarget e weaponWheel despacham sem retorno. Server: AddItem(inv,item,count,metadata,slot,cb) repassa todos argumentos e retornos; RemoveItem retorna primeiro resultado ou false. GetItem, CanCarryItem/Amount/Weight, CanSwapItem, GetItemCount, GetItemSlots, GetSlot, GetSlotForItem, quatro consultas de slot, GetEmptySlot, GetContainerFromSlot, GetInventory/Items, Search, CreateTemporaryStash, CustomDrop, CreateDropFromPlayer, GetCurrentWeapon repassam retornos. setPlayerInventory, forceOpenInventory, UpdateVehicle, SetMaxWeight, SetSlotCount, InspectInventory, ConfiscateInventory, ReturnInventory, ClearInventory, RegisterStash, SetDurability, SetMetadata não retornam explicitamente. RegisterShop(title,data,coords,groups) normaliza inventory/items, name, slots, locations e groups, retorna true após despacho. RegisterHook(event,callback,options) valida tipos e retorna export ou nil. Imagens nui://ox_inventory/web/images/.","en":"Client: Items, getCurrentWeapon, Search, GetItemCount, GetPlayerItems, GetPlayerWeight, GetPlayerMaxWeight and GetSlotIdWithItem/GetSlotIdsWithItem/GetSlotWithItem/GetSlotsWithItem forward native returns. openInventory, openNearbyInventory, closeInventory, useItem, useSlot, setStashTarget, displayMetadata, giveItemToTarget and weaponWheel dispatch without return. Server: AddItem(inv,item,count,metadata,slot,cb) forwards all arguments and returns; RemoveItem returns first result or false. GetItem, CanCarryItem/Amount/Weight, CanSwapItem, GetItemCount, GetItemSlots, GetSlot, GetSlotForItem, four slot queries, GetEmptySlot, GetContainerFromSlot, GetInventory/Items, Search, CreateTemporaryStash, CustomDrop, CreateDropFromPlayer, GetCurrentWeapon forward returns. setPlayerInventory, forceOpenInventory, UpdateVehicle, SetMaxWeight, SetSlotCount, InspectInventory, ConfiscateInventory, ReturnInventory, ClearInventory, RegisterStash, SetDurability, SetMetadata have no explicit return. RegisterShop(title,data,coords,groups) normalizes inventory/items, name, slots, locations and groups, returns true after dispatch. RegisterHook(event,callback,options) validates types and returns export or nil. Images nui://ox_inventory/web/images/."}},
      {"id":"adapter-inventory-ox-usable","title":{"pt":"Inventários — Ox — itens utilizáveis","en":"Inventories — Ox — itens utilizáveis"},"text":{"pt":"RegisterUsableItem(item,cb,options?) valida nome e callback; cancelUse padrão true; deduplicação source:item:slot por 750ms. Registra fallback framework salvo disableFrameworkFallback e hooks useItem/usingItem salvo disableInventoryHook. Retorna boolean de registro, não resultado de uso. Callback protegido por pcall, normaliza name/slot, repassa resultado não nil; nil vira false quando cancelUse. options.debug ativa logs.","en":"RegisterUsableItem(item,cb,options?) validates name and callback; cancelUse defaults true; source:item:slot deduplication for 750ms. Registers framework fallback unless disableFrameworkFallback and useItem/usingItem hooks unless disableInventoryHook. Returns registration boolean, not use result. Callback protected by pcall, normalizes name/slot, forwards non-nil result; nil becomes false when cancelUse. options.debug enables logs."}},
      {"id":"adapter-inventory-qb","title":{"pt":"Inventários — QB Inventory","en":"Inventories — QB Inventory"},"text":{"pt":"Client openInventory(invType,data) emite eventos; stash usa id, weight e slots. openNearbyInventory/closeInventory emitem eventos. Items consulta Shared.Items; Search('count',item,metadata) usa GetItemCount (1/0 por HasItem), outros modos retornam HasItem. GetPlayerItems usa PlayerData.items ou {}; peso 0, máximo 120000; consultas de slot retornam nil ou {}; getCurrentWeapon nil; displayMetadata unavailable; useItem/useSlot/setStashTarget/giveItemToTarget/weaponWheel vazios. GetResourceName, GetItemInfo, HasItem, GetImagePath e getInventoryImg são helpers. Server detecta versão pelo primeiro dígito >=2. forceOpenInventory diferencia stash/trunk/glovebox/shop e versão antiga; UpdateVehicle migra inventários na versão nova, antiga usa transação SQL e retorna true; integração jg-mechanic opcional. AddItem(inv,item,count,metadata,slot,cb) aceita stash string, valida capacidade de jogador na versão nova, emite ItemBox e retorna resultado; RemoveItem rejeita string, retorna resultado ou false. GetItem retorna item ou amount; CanCarryItem string/versão antiga true, nova CanAddItem; GetItemCount amount ou 0; GetInventory repassa export. ClearInventory remove registro, versão antiga false, nova true; RegisterStash guarda weight/slots sem retorno. GetItemBySlot retorna tabela normalizada ou {}; GetItemInfo retorna definição normalizada ou {}; AddStashItems retorna resultado da última adição ou false; AddTrunkItems cria trunk se ausente, espera 1000ms e retorna true após despachos; HasItem e OpenShop repassam retorno (legado shop ausente false). RegisterShop retorna true se já registrado, nil após criar; OpenPlayerInventory sem retorno. getInventoryImg escolhe qbx_inventory iniciado ou qb-inventory. setPlayerInventory vazio.","en":"Client openInventory(invType,data) emits events; stash uses id, weight and slots. openNearbyInventory/closeInventory emit events. Items reads Shared.Items; Search('count',item,metadata) uses GetItemCount (1/0 by HasItem), other modes return HasItem. GetPlayerItems uses PlayerData.items or {}; weight 0, max 120000; slot queries return nil or {}; getCurrentWeapon nil; displayMetadata unavailable; useItem/useSlot/setStashTarget/giveItemToTarget/weaponWheel empty. GetResourceName, GetItemInfo, HasItem, GetImagePath and getInventoryImg are helpers. Server detects version by first digit >=2. forceOpenInventory distinguishes stash/trunk/glovebox/shop and old version; UpdateVehicle migrates inventories on new version, old uses SQL transaction and returns true; optional jg-mechanic integration. AddItem(inv,item,count,metadata,slot,cb) accepts string stash, validates player capacity on new version, emits ItemBox and returns result; RemoveItem rejects string, returns result or false. GetItem returns item or amount; CanCarryItem string/old version true, new CanAddItem; GetItemCount amount or 0; GetInventory forwards export. ClearInventory removes registration, old false, new true; RegisterStash stores weight/slots without return. GetItemBySlot returns normalized table or {}; GetItemInfo returns normalized definition or {}; AddStashItems returns last addition result or false; AddTrunkItems creates missing trunk, waits 1000ms and returns true after dispatches; HasItem and OpenShop forward returns (missing legacy shop false). RegisterShop returns true if registered, nil after creation; OpenPlayerInventory no return. getInventoryImg selects started qbx_inventory or qb-inventory. setPlayerInventory empty."}},
      {"id":"adapter-inventory-compatibility","title":{"pt":"Inventários — Compatibilidade de inventários","en":"Inventories — Compatibilidade de inventários"},"text":{"pt":"Server instala AddItems, RefreshItems, CreatePickup via compat_services e GetCompatibilityCapabilities retorna available/provider por método. Ox com framework qbx possui candidatos automáticos forge-core CompatAddItems/CompatRefreshItems. Ox AddItems exige SetItemDefinition customizado, ignora existentes, retorna true,count ou false,reason,count; apenas runtime. CreatePickup valida nome/count inteiro positivo e item conhecido, usa coords/bucket explícitos ou jogador, delega CustomDrop. QB AddItems exige framework qb e exports AddItems/GetCoreObject; normaliza type=item, unique=stack==false e imagem; retorna true,0 se nada novo ou retorno nativo. Client instala displayMetadata/DisplayMetadata e diagnóstico de capacidade, preservando declaração nativa válida.","en":"Server installs AddItems, RefreshItems, CreatePickup through compat_services and GetCompatibilityCapabilities returns available/provider per method. Ox with qbx framework has automatic forge-core CompatAddItems/CompatRefreshItems candidates. Ox AddItems requires custom SetItemDefinition, skips existing items, returns true,count or false,reason,count; runtime only. CreatePickup validates name/positive integer count and known item, uses explicit coords/bucket or player, delegates CustomDrop. QB AddItems requires qb framework and AddItems/GetCoreObject exports; normalizes type=item, unique=stack==false and image; returns true,0 if nothing new or native return. Client installs displayMetadata/DisplayMetadata and capability diagnostics, preserving valid native declaration."}},
      {"id":"adapter-inventory-forge","title":{"pt":"Inventários — Forge / Ox — contratos privados","en":"Inventories — Forge / Ox — contratos privados"},"text":{"pt":"Integração customizada, não pressupõe Ox stock. forge_bridge_factory exige protocolo forge-inventory-core/1 e autoridade forge-core; Install retorna true ou false,problem; Close restaura métodos próprios e retorna limpeza sem pendências; Progress informa fase/listeners/timers/pending; Describe lista métodos/eventos/protocolo. Métodos instalados UseItem, setPlayerData, syncInventory, hasLicense, buyLicense, isPlayerBoss, getOwnedVehicleId; compra retorna false,already_have/can_not_afford ou true,have_purchased; veículo usa state vehicleid ou consulta por placa. forge_operations separa Public (PR) e Raw (custom Ox), preserva múltiplos retornos, exige execução forge-core e geração atual; fechado retorna nil,inventory_operations_closed. Open/Close/Progress/IsReady/ResourceState/ReadShopFile e Raw.searchCountRaw/searchSlotsRaw. forge_provider controla hooks próprios e oito métodos Set/Disable/Remove/HasItemDefinition e Set/Disable/Remove/HasWeaponItem; RegisterHook preserva retorno, RemoveHooks exige ID explícito próprio, Close revoga callbacks, Progress relata resíduos e pendências; Items/InventoryReady/InventoryState/Check/Open. forge_control expõe Control(operation,generation,instance), Describe, GetOwnedHookSnapshot, State, Native. APIs privadas não equivalem a exports públicos do PR Bridge.","en":"Customized integration, does not assume stock Ox. forge_bridge_factory requires forge-inventory-core/1 protocol and forge-core authority; Install returns true or false,problem; Close restores owned methods and returns clean with no pending calls; Progress reports phase/listeners/timers/pending; Describe lists methods/events/protocol. Installed methods UseItem, setPlayerData, syncInventory, hasLicense, buyLicense, isPlayerBoss, getOwnedVehicleId; purchase returns false,already_have/can_not_afford or true,have_purchased; vehicle uses state vehicleid or plate query. forge_operations separates Public (PR) and Raw (custom Ox), preserves multiple returns, requires forge-core execution and current generation; closed returns nil,inventory_operations_closed. Open/Close/Progress/IsReady/ResourceState/ReadShopFile and Raw.searchCountRaw/searchSlotsRaw. forge_provider controls owned hooks and eight Set/Disable/Remove/HasItemDefinition and Set/Disable/Remove/HasWeaponItem methods; RegisterHook preserves return, RemoveHooks requires explicit owned ID, Close revokes callbacks, Progress reports residuals and pending calls; Items/InventoryReady/InventoryState/Check/Open. forge_control exposes Control(operation,generation,instance), Describe, GetOwnedHookSnapshot, State, Native. Private APIs are not equivalent to public PR Bridge exports."}},
      {"id":"adapter-framework-default","title":{"pt":"Framework — Standalone","en":"Framework — Standalone"},"text":{"pt":"Client GetPlayer retorna nome nativo e gênero Male/Female; GetMoney retorna 0; GetJobInfo/GetPlayerJob retornam estrutura vazia com grade 0; GetPlayerData {}, PlayerHasJob false; IsPlayerLoaded passa a true em playerSpawned. Server GetCoords(source,withHeading) retorna vector3 ou vec4 com heading.","en":"Client GetPlayer returns native name and Male/Female gender; GetMoney returns 0; GetJobInfo/GetPlayerJob return empty structure with grade 0; GetPlayerData {}, PlayerHasJob false; IsPlayerLoaded becomes true on playerSpawned. Server GetCoords(source,withHeading) returns vector3 or vec4 with heading."}},
      {"id":"adapter-framework-custom","title":{"pt":"Framework — Custom","en":"Framework — Custom"},"text":{"pt":"Template de extensão: GetResourceName custom; consultas de jogador/identificador/metadados retornam nil ou estruturas vazias; dinheiro e contagem 0, mutações false. Client GetClosestPlayer retorna índice e distância ou -1,-1; GetClosestVehicle retorna handle e distância ou -1; Notify/ShowTextUI/HideTextUI delegam adapters. Server GetCoords retorna nil se ped 0; GetAllPlayers retorna IDs numéricos; RegisterCallback registra via PRCore.callback e retorna true se disponível. Aliases de dinheiro, identidade e metadata preservados. Métodos de inventário, armas e veículos são contratos de extensão, não operações implementadas.","en":"Extension template: GetResourceName custom; player/identifier/metadata queries return nil or empty structures; money and count 0, mutations false. Client GetClosestPlayer returns index and distance or -1,-1; GetClosestVehicle returns handle and distance or -1; Notify/ShowTextUI/HideTextUI delegate adapters. Server GetCoords returns nil for ped 0; GetAllPlayers returns numeric IDs; RegisterCallback registers through PRCore.callback and returns true if available. Money, identity and metadata aliases preserved. Inventory, weapon and vehicle methods are extension contracts, not implemented operations."}},
      {"id":"adapter-framework-nd","title":{"pt":"Framework — ND Core","en":"Framework — ND Core"},"text":{"pt":"Client GetPlayer normaliza fullname/firstname/lastname/dob/gender; GetMoney cash/bank e black via black_money ou cash; GetJobInfo/GetPlayerJob normalizam rank e label; PlayerHasJob compara nome sem caixa e grade mínima; IsPlayerLoaded verifica objeto. Server getPlayerFromId/GetPlayer/GetPlayerFromId usam NDCore:getPlayer; GetPlayerFromIdentifier procura identifier/id; GetIdentifier, getPlayerSourceFromPlayer, getPlayerName/GetPlayerName, DOB/Sex e aliases extraem identidade. GetCoords nil se ped 0. SetPlayerJob retorna boolean, grade padrão 0; SetPlayerDuty tenta setDuty/setJobDuty ou false,invalid_player/duty_unavailable. PlayerHasJob server compara nome exato; GetJobCount filtra jogadores; GetAllPlayers retorna objetos; grupo user. Metadata usa setMetadata/setData, retorna boolean. Dinheiro mapeia money para cash, leitura 0 fallback, mutações addMoney/deductMoney/removeMoney ou Functions, reason pr_bridge; aliases de contas. RegisterUsableItem false; eventos ND:characterLoaded/Unloaded encaminham lifecycle PR Bridge.","en":"Client GetPlayer normalizes fullname/firstname/lastname/dob/gender; GetMoney cash/bank and black via black_money or cash; GetJobInfo/GetPlayerJob normalize rank and label; PlayerHasJob compares case-insensitive name and minimum grade; IsPlayerLoaded checks object. Server getPlayerFromId/GetPlayer/GetPlayerFromId use NDCore:getPlayer; GetPlayerFromIdentifier searches identifier/id; GetIdentifier, getPlayerSourceFromPlayer, getPlayerName/GetPlayerName, DOB/Sex and aliases extract identity. GetCoords nil for ped 0. SetPlayerJob returns boolean, grade defaults 0; SetPlayerDuty tries setDuty/setJobDuty or false,invalid_player/duty_unavailable. Server PlayerHasJob compares exact name; GetJobCount filters players; GetAllPlayers returns objects; group user. Metadata uses setMetadata/setData, returns boolean. Money maps money to cash, reads default 0, mutations addMoney/deductMoney/removeMoney or Functions, reason pr_bridge; account aliases. RegisterUsableItem false; ND:characterLoaded/Unloaded forward PR Bridge lifecycle."}},
      {"id":"adapter-framework-ox","title":{"pt":"Framework — Ox Core","en":"Framework — Ox Core"},"text":{"pt":"Client GetPlayer normaliza identidade via player.get; GetPlayerData retorna objeto Ox; cash usa item money, bank 0, black usa black_money ou money; jobs via getGroupByType('job'), PlayerHasJob compara nome sem caixa e grade mínima, IsPlayerLoaded verifica objeto. Server RegisterCallback delega PRCore.callback sem retorno; GetPlayer/GetPlayerData/getPlayerFromId retornam objeto; GetPlayerFromIdentifier procura charId/stateId; GetIdentifier charId; getPlayerSourceFromPlayer source; getPlayerName Unknown se ausente; GetCoords vector3/4. getPlayerMoney consulta itens money/black_money ou 0; addPlayerMoney apenas cash/money, sem retorno. getPlayerJob retorna campo solicitado ou {name,grade}; GetPlayerJob normaliza label/gradeLabel ou nil. SetPlayerJob tenta setGroup/addGroup via pcall, retorna boolean,result ou false,error; SetPlayerDuty usa player.set('onduty',boolean) ou false,reason; PlayerHasJob compara nome sem caixa e grade mínima.","en":"Client GetPlayer normalizes identity through player.get; GetPlayerData returns Ox object; cash uses money item, bank 0, black uses black_money or money; jobs via getGroupByType('job'), PlayerHasJob compares case-insensitive name and minimum grade, IsPlayerLoaded checks object. Server RegisterCallback delegates PRCore.callback without return; GetPlayer/GetPlayerData/getPlayerFromId return object; GetPlayerFromIdentifier searches charId/stateId; GetIdentifier charId; getPlayerSourceFromPlayer source; getPlayerName Unknown if missing; GetCoords vector3/4. getPlayerMoney reads money/black_money items or 0; addPlayerMoney only cash/money, no return. getPlayerJob returns requested field or {name,grade}; GetPlayerJob normalizes label/gradeLabel or nil. SetPlayerJob tries setGroup/addGroup via pcall, returns boolean,result or false,error; SetPlayerDuty uses player.set('onduty',boolean) or false,reason; PlayerHasJob compares case-insensitive name and minimum grade."}},
      {"id":"adapter-framework-tmc","title":{"pt":"Framework — TMC","en":"Framework — TMC"},"text":{"pt":"Resource core; client GetPlayer/GetPlayerData retornam PlayerData, IsPlayerLoaded delega, GetMoney mapeia money para cash e fallback 0; GetJobInfo/GetPlayerJob usam job ou jobs[1], retornam nil se ausente; PlayerHasJob nome sem caixa e grade mínima; getPlayerMetadata consulta metadata. Server GetPlayer/getPlayerFromId usam Functions.GetPlayer(tonumber(source)); GetPlayerData, GetIdentifier citizenid, getPlayerName, DOB/Sex extraem dados; GetCoords vector3/4. getPlayerJob/GetPlayerJob retornam campo ou estrutura; SetPlayerJob/SetPlayerDuty protegem chamada via pcall e retornam boolean e detalhe ou false,invalid_player; PlayerHasJob como client. getPlayerMoney fallback 0; add/removePlayerMoney delegam Functions com reason pr_bridge ou false; setPlayerMetadata tenta SetMetaData/SetMeta, getPlayerMetadata lê chave; grupo user, RegisterUsableItem false.","en":"Resource core; client GetPlayer/GetPlayerData return PlayerData, IsPlayerLoaded delegates, GetMoney maps money to cash and defaults 0; GetJobInfo/GetPlayerJob use job or jobs[1], nil if missing; PlayerHasJob case-insensitive name and minimum grade; getPlayerMetadata reads metadata. Server GetPlayer/getPlayerFromId use Functions.GetPlayer(tonumber(source)); GetPlayerData, GetIdentifier citizenid, getPlayerName, DOB/Sex extract data; GetCoords vector3/4. getPlayerJob/GetPlayerJob return field or structure; SetPlayerJob/SetPlayerDuty protect calls via pcall and return boolean and detail or false,invalid_player; PlayerHasJob as client. getPlayerMoney defaults 0; add/removePlayerMoney delegate Functions with reason pr_bridge or false; setPlayerMetadata tries SetMetaData/SetMeta, getPlayerMetadata reads key; group user, RegisterUsableItem false."}},
      {"id":"adapter-framework-esx","title":{"pt":"Framework — ESX Legacy","en":"Framework — ESX Legacy"},"text":{"pt":"Client GetPlayer normaliza firstName/lastName/dateofbirth/sex; GetPlayerData retorna PlayerData; GetMoney lê accounts.Money/Bank/Black; GetJobInfo normaliza grade e label, GetPlayerJob retorna job, PlayerHasJob compara nome sem caixa e grade mínima; IsPlayerLoaded delega ESX; getPlayerMetadata lê chave ou nil; toggleOutfit usa esx_skin e skinchanger, sem retorno. Server RegisterCallback/RegisterUsableItem delegam ESX sem retorno; GetWeapon usa adapter ou count do item; GetIdentifier, getPlayerFromId, GetPlayerFromIdentifier, getPlayerSourceFromPlayer, getPlayerName, getPlayerDOB/getPlayerSex extraem identidade; altura '/'; GetCoords vector3/4; GetPlayer retorna xPlayer, GetPlayerData usa get() ou objeto. getPlayerJob retorna campo ou job; SetPlayerJob retorna boolean,result via pcall; SetPlayerDuty usa set('onduty',boolean) ou false,reason; PlayerHasJob compara grade mínima. getPlayerMoney lê money/bank/black_money ou 0; add/removePlayerMoney e setPlayerMetadata despacham sem retorno; getPlayerMetadata usa getMeta; sociedade via esx_society/esx_addonaccount. GetOwnedVehicleOwner/Data consultam owned_vehicles e retornam owner/{props} ou nil; Delete/InsertOwnedVehicle despacham SQL sem retorno; GetPlayerNameByIdentifier consulta jogador ou users, fallback Unknown.","en":"Client GetPlayer normalizes firstName/lastName/dateofbirth/sex; GetPlayerData returns PlayerData; GetMoney reads accounts.Money/Bank/Black; GetJobInfo normalizes grade and label, GetPlayerJob returns job, PlayerHasJob compares case-insensitive name and minimum grade; IsPlayerLoaded delegates ESX; getPlayerMetadata reads key or nil; toggleOutfit uses esx_skin and skinchanger without return. Server RegisterCallback/RegisterUsableItem delegate ESX without return; GetWeapon uses adapter or item count; GetIdentifier, getPlayerFromId, GetPlayerFromIdentifier, getPlayerSourceFromPlayer, getPlayerName, getPlayerDOB/getPlayerSex extract identity; height '/'; GetCoords vector3/4; GetPlayer returns xPlayer, GetPlayerData uses get() or object. getPlayerJob returns field or job; SetPlayerJob returns boolean,result through pcall; SetPlayerDuty uses set('onduty',boolean) or false,reason; PlayerHasJob compares minimum grade. getPlayerMoney reads money/bank/black_money or 0; add/removePlayerMoney and setPlayerMetadata dispatch without return; getPlayerMetadata uses getMeta; society via esx_society/esx_addonaccount. GetOwnedVehicleOwner/Data query owned_vehicles and return owner/{props} or nil; Delete/InsertOwnedVehicle dispatch SQL without return; GetPlayerNameByIdentifier queries player or users, fallback Unknown."}},
      {"id":"adapter-framework-qb","title":{"pt":"Framework — QBCore","en":"Framework — QBCore"},"text":{"pt":"Client GetPlayer normaliza charinfo, GetPlayerData nativo, GetMoney cash/bank e black como cash; GetJobInfo grade.level/name, GetPlayerJob job ou nil; PlayerHasJob suporta grade numérica/tabela; IsPlayerLoaded verifica PlayerData não nil; getCharacterName retorna {first,last}; getPlayerMetadata lê metadata; toggleOutfit usa qb-clothing. Server RegisterCallback/CreateCallback e RegisterUsableItem/CreateUseableItem sem retorno; GetWeapon usa Inventory ou amount; GetIdentifier citizenid, getPlayerFromId/GetPlayer, GetPlayerFromIdentifier por citizenid, getPlayerSourceFromPlayer, nome/DOB/sexo m/f, altura '/', GetCoords vector3/4, GetPlayerData PlayerData ou nil. getPlayerMetadata/setPlayerMetadata usam metadata/SetMeta; sociedade qb-banking; CreateWeaponData retorna adapter ou data, Add/RemoveWeapon delegam adapter ou Functions. getItemByName(name) referencia xPlayer no corpo original. getPlayerGroup concatena chaves de permissões ou user. getPlayerJob retorna apenas campo reconhecido; GetPlayerJob retorna job. SetPlayerJob/SetPlayerDuty retornam boolean,detalhe via pcall; PlayerHasJob grade mínima. getPlayerMoney mapeia money/cash, bank, black_money/blackmoney; add/removePlayerMoney sem retorno. InventoryManagement valid/label/count/weight retornam dados, add/remove despacham. GetOwnedVehicleOwner/Data retornam citizenid/{props} ou nil; DeleteOwnedVehicle exclui ou state=2 conforme DreamCore.DeleteVehicle; InsertOwnedVehicle valida jogador/JSON, resolve modelo Shared.Vehicles ou state=0; sem retorno. GetPlayerNameByIdentifier online/SQL ou Unknown.","en":"Client GetPlayer normalizes charinfo, GetPlayerData native, GetMoney cash/bank and black as cash; GetJobInfo grade.level/name, GetPlayerJob job or nil; PlayerHasJob supports numeric/table grade; IsPlayerLoaded checks non-nil PlayerData; getCharacterName returns {first,last}; getPlayerMetadata reads metadata; toggleOutfit uses qb-clothing. Server RegisterCallback/CreateCallback and RegisterUsableItem/CreateUseableItem without return; GetWeapon uses Inventory or amount; GetIdentifier citizenid, getPlayerFromId/GetPlayer, GetPlayerFromIdentifier by citizenid, getPlayerSourceFromPlayer, name/DOB/sex m/f, height '/', GetCoords vector3/4, GetPlayerData PlayerData or nil. getPlayerMetadata/setPlayerMetadata use metadata/SetMeta; society qb-banking; CreateWeaponData returns adapter or data, Add/RemoveWeapon delegate adapter or Functions. getItemByName(name) references xPlayer in original body. getPlayerGroup joins permission keys or user. getPlayerJob returns recognized field only; GetPlayerJob returns job. SetPlayerJob/SetPlayerDuty return boolean,detail through pcall; PlayerHasJob minimum grade. getPlayerMoney maps money/cash, bank, black_money/blackmoney; add/removePlayerMoney without return. InventoryManagement valid/label/count/weight return data, add/remove dispatch. GetOwnedVehicleOwner/Data return citizenid/{props} or nil; DeleteOwnedVehicle deletes or state=2 depending on DreamCore.DeleteVehicle; InsertOwnedVehicle validates player/JSON, resolves Shared.Vehicles model or state=0; no return. GetPlayerNameByIdentifier online/SQL or Unknown."}},
      {"id":"adapter-framework-qbx","title":{"pt":"Framework — QBX / Qbox","en":"Framework — QBX / Qbox"},"text":{"pt":"Client currentPlayerData prioriza cache playerData e sessão qbx_core; sessão explicitamente não autenticada retorna {}; fallback QBX.PlayerData atualizado por eventos load/unload, job/gang/duty/groups/status/money. GetPlayer normaliza charinfo ou {}; GetPlayerData retorna snapshot; GetMoney cash/bank, black via item ou cash; GetJobInfo {} se ausente, GetPlayerJob job; PlayerHasJob grade mínima; IsPlayerLoaded exige citizenid/identifier, IsSessionReady consulta export via pcall e exige true; getPlayerMetadata nil se ausente; toggleOutfit qb-clothing. Server RegisterCallback PRCore.callback, RegisterUsableItem CreateUseableItem sem retorno. GetPlayer/GetPlayerData/getPlayerFromId/GetPlayerFromIdentifier/GetOfflinePlayer delegam objeto/dados; GetIdentifier citizenid, source/nome/DOB/sexo, altura '/', coords vector3/4. Metadata SetMetaData sem retorno. GetPlayerStatus retorna valor ou nil,error; Set/AddPlayerStatus boolean ou false,error; aliases minúsculos. HasPermission exige true via pcall; grupo user. GetWeapon/getItemByName/CreateWeaponData/AddWeapon/RemoveWeapon preferem adapter e fallback Functions. Sociedade Renewed-Banking. getPlayerJob retorna campo, GetPlayerJob job; SetPlayerJob e Add/RemovePlayerTo/FromJob/Gang, SetPlayerPrimaryJob/Gang exigem sucesso exatamente true e retornam detalhe; SetPlayerDuty aceita resultado diferente de false. PlayerHasJob server verifica jobs múltiplos ou job atual. get/add/removePlayerMoney mapeiam money para cash e black_money para blackmoney, reason Unknown, retornos nativos. takeMoney tenta cash depois bank sem combinar saldos, retorna boolean; addMoney sem retorno. InventoryManagement valid true, label item, count amount/0, weight 0, add/remove sem retorno. Veículos player_vehicles: owner citizenid, data {props}, delete/insert SQL sem retorno; insert exige jogador e JSON plate/model. GetPlayerNameByIdentifier online/SQL ou Unknown.","en":"Client currentPlayerData prioritizes playerData cache and qbx_core session; explicitly unauthenticated session returns {}; fallback QBX.PlayerData updated by load/unload, job/gang/duty/groups/status/money events. GetPlayer normalizes charinfo or {}; GetPlayerData returns snapshot; GetMoney cash/bank, black via item or cash; GetJobInfo {} if missing, GetPlayerJob job; PlayerHasJob minimum grade; IsPlayerLoaded requires citizenid/identifier, IsSessionReady queries export through pcall and requires true; getPlayerMetadata nil if missing; toggleOutfit qb-clothing. Server RegisterCallback PRCore.callback, RegisterUsableItem CreateUseableItem without return. GetPlayer/GetPlayerData/getPlayerFromId/GetPlayerFromIdentifier/GetOfflinePlayer delegate object/data; GetIdentifier citizenid, source/name/DOB/sex, height '/', coords vector3/4. Metadata SetMetaData without return. GetPlayerStatus returns value or nil,error; Set/AddPlayerStatus boolean or false,error; lowercase aliases. HasPermission requires true through pcall; group user. GetWeapon/getItemByName/CreateWeaponData/AddWeapon/RemoveWeapon prefer adapter and Functions fallback. Society Renewed-Banking. getPlayerJob returns field, GetPlayerJob job; SetPlayerJob and Add/RemovePlayerTo/FromJob/Gang, SetPlayerPrimaryJob/Gang require exact true and return detail; SetPlayerDuty accepts result other than false. Server PlayerHasJob checks multiple jobs or current job. get/add/removePlayerMoney map money to cash and black_money to blackmoney, reason Unknown, native returns. takeMoney tries cash then bank without combining balances, returns boolean; addMoney no return. InventoryManagement valid true, label item, count amount/0, weight 0, add/remove no return. Vehicles player_vehicles: owner citizenid, data {props}, delete/insert SQL without return; insert requires player and JSON plate/model. GetPlayerNameByIdentifier online/SQL or Unknown."}},
      {"id":"adapter-framework-forge","title":{"pt":"Framework — Forge — fachada e contratos","en":"Framework — Forge — fachada e contratos"},"text":{"pt":"Entradas client/server exigem contexto correto e ActiveBridges.frameworks=forge. facade usa consumer_schema.normalized por contexto; aliases compartilham função canônica. GetResourceName retorna forge-core sem solicitar objeto; demais operações chamam forgeConsumerService.Ensure e forgeNormalizedFacade[canonical], preservando retornos e erros. profile lê kernel/pr_integration/operational_profile.lua do forge-core sob demanda; política e boot epoch pertencem ao Forge. native_api_schema separa framework server, core client/server, inventory server e native GetCoreObject somente com contracts.qb=true. Não confundir fachada normalizada com API nativa ou assumir equivalência integral QBX.","en":"Client/server entries require correct context and ActiveBridges.frameworks=forge. facade uses consumer_schema.normalized by context; aliases share canonical function. GetResourceName returns forge-core without requesting object; other operations call forgeConsumerService.Ensure and forgeNormalizedFacade[canonical], preserving returns and errors. profile reads forge-core kernel/pr_integration/operational_profile.lua on demand; policy and boot epoch belong to Forge. native_api_schema separates server framework, client/server core, server inventory and native GetCoreObject only with contracts.qb=true. Do not confuse normalized facade with native API or assume full QBX equivalence."}},
      {"id":"adapter-forge-factories","title":{"pt":"Forge — Factories client/server","en":"Forge — Client/server factories"},"text":{"pt":"Factories preparados recebem portas explícitas, não detectam nem instalam providers automaticamente. Client exige view.PlayerData, namespace de cache, isCurrent, readSessionReady e portas de eventos; sessão autenticada=false retorna {}, cache playerData precede view. Eventos QB/QBX atualizam snapshot, status, job, gang, duty, groups e dinheiro. GetMoney(kind) aceita cash/bank/black, black usa item black_money positivo ou cash; tipo desconhecido nil. IsSessionReady exige true via pcall. Server encapsula core/native e portas opcionais inventory/banking/db/callback, preservando múltiplos retornos e propagando erros. Ambos expõem Framework, Close() true e Progress() {phase,pending,complete}; chamadas externas após fechamento retornam nil. Close não implica pending=0. OperationalReady=false é propriedade do factory preparado, não prova de disponibilidade operacional.","en":"Prepared factories receive explicit ports, do not detect or install providers automatically. Client requires view.PlayerData, cache namespace, isCurrent, readSessionReady and event ports; authenticated=false session returns {}, cached playerData precedes view. QB/QBX events update snapshot, status, job, gang, duty, groups and money. GetMoney(kind) accepts cash/bank/black, black uses positive black_money item count or cash; unknown kind nil. IsSessionReady requires true through pcall. Server scopes core/native and optional inventory/banking/db/callback ports, preserving multiple returns and propagating errors. Both expose Framework, Close() true and Progress() {phase,pending,complete}; external calls after closure return nil. Close does not imply pending=0. OperationalReady=false is a prepared factory property, not proof of operational availability."},"code":"client_factory.lua\nGetPlayer()\nGetPlayerData()\nGetMoney(kind)\nGetJobInfo()\nGetPlayerJob()\nPlayerHasJob(name,grade)\nIsPlayerLoaded()\nIsSessionReady()\ngetPlayerMetadata(key)\ntoggleOutfit(wear,outfits)\n\nserver_factory.lua\nRegisterCallback(name, cb)\nGetWeapon(source, name)\nGetIdentifier(source)\ngetPlayerFromId(source)\nGetPlayerFromIdentifier(identifier)\nGetOfflinePlayer(identifier)\ngetPlayerSourceFromPlayer(Player)\ngetPlayerName(source)\ngetPlayerHeight(source)\nGetCoords(source, withHeading)\ngetPlayerDOB(source)\ngetPlayerSex(source)\ngetPlayerMetadata(source, meta)\nsetPlayerMetadata(source, meta, value)\nGetPlayerStatus(source, status)\nSetPlayerStatus(source, status, value)\nAddPlayerStatus(source, status, amount)\naddSocietyBalance(job, amount)\nremoveSocietyBalance(job, amount)\nRegisterUsableItem(item, cb)\nGetPlayer(source)\nGetPlayerData(source)\nHasPermission(source, permissions)\ngetItemByName(source, name)\nCreateWeaponData(source, data, weaponData)\nRemoveWeapon(source, data)\nAddWeapon(source, data)\ngetPlayerGroup(source)\ngetPlayerJob(source, dataType)\nGetPlayerJob(source)\nSetPlayerJob(source, jobName, grade)\nSetPlayerDuty(source, onDuty)\nAddPlayerToJob(citizenid, jobName, grade)\nRemovePlayerFromJob(citizenid, jobName)\nSetPlayerPrimaryJob(citizenid, jobName)\nAddPlayerToGang(citizenid, gangName, grade)\nRemovePlayerFromGang(citizenid, gangName)\nSetPlayerPrimaryGang(citizenid, gangName)\nPlayerHasJob(source, jobName, grade)\ngetPlayerMoney(source, moneyWallet)\naddPlayerMoney(source, moneyWallet, amount, reason)\nremovePlayerMoney(source, moneyWallet, amount, reason)\nInventoryManagement(source, data)\nGetOwnedVehicleOwner(plate)\nGetOwnedVehicleData(plate)\nDeleteOwnedVehicle(plate)\nInsertOwnedVehicle(plate, owner, vehicle)\nGetPlayerNameByIdentifier(identifier)\ntakeMoney(src, amount, reason)\naddMoney(src, amount, account, reason)"},
      {"id":"adapter-forge-normalization","title":{"pt":"Forge — Normalização Forge","en":"Forge — Normalization"},"text":{"pt":"normalization_factory exige side client/server, framework, core, native, resourceName e isCurrent. Preserva métodos existentes, complementa aliases de identidade, status, contas e metadata. GetVehiclesByHash converte modelo numérico ou joaat; GetVehicleData rejeita tipos não string/number. SetVehiclePersistence valida entidade e retorna resultado diferente de false. GetAllPlayers retorna IDs numéricos; fallback GetJobCount conta job exato com onduty diferente de false. Client GetPlayerName fallback retorna tabela de nomes; GetClosestPlayer retorna índice/distância ou -1,-1; GetClosestVehicle usa raio 100 e retorna handle/distância ou 0,-1; Notify e TextUI delegam portas. Inventário externo pode fornecer GetItemCount/HasItem. Close true; Progress indica drenagem; aliases compartilham wrapper.","en":"normalization_factory requires client/server side, framework, core, native, resourceName and isCurrent. Preserves existing methods, supplements identity, status, account and metadata aliases. GetVehiclesByHash converts numeric model or joaat; GetVehicleData rejects non-string/number types. SetVehiclePersistence validates entity and returns result other than false. GetAllPlayers returns numeric IDs; fallback GetJobCount counts exact job with onduty other than false. Client GetPlayerName fallback returns name table; GetClosestPlayer returns index/distance or -1,-1; GetClosestVehicle uses radius 100 and returns handle/distance or 0,-1; Notify and TextUI delegate ports. External inventory may supply GetItemCount/HasItem. Close true; Progress reports draining; aliases share wrapper."}},
      {"id":"adapter-forge-native-proxy","title":{"pt":"Forge — Proxy nativo e identidade","en":"Forge — Native proxy and identity"},"text":{"pt":"native_api_factory começa allocated; Prepare valida ForgePrDescribe: protocolo forge-pr-native/1, authority forge-core, side, generation não vazia e igualdade exata de grupos/métodos esperados. Retorna true ou false,problem; falha fecha proxy. Wrappers exigem prepared e geração corrente, chamam ForgePrCall(generation,group,name,...), preservam retornos. Close retorna pending==0; Progress informa phase,pending,complete. identity.Probe exige resource started e metadata forge_kernel_bootstrap=owned/1; retorna prova {framework,authority,publicResource,protocol,operationalReady=false} ou nil,reason. legacy_transport restrito ao resource pr_bridge encaminha Status/Describe/DescribeQB/Call/CallQB aos endpoints Forge, sem traduzir contratos.","en":"native_api_factory starts allocated; Prepare validates ForgePrDescribe: forge-pr-native/1 protocol, forge-core authority, side, nonempty generation and exact expected groups/methods. Returns true or false,problem; failure closes proxy. Wrappers require prepared and current generation, call ForgePrCall(generation,group,name,...), preserve returns. Close returns pending==0; Progress reports phase,pending,complete. identity.Probe requires started resource and forge_kernel_bootstrap=owned/1 metadata; returns proof {framework,authority,publicResource,protocol,operationalReady=false} or nil,reason. legacy_transport restricted to pr_bridge resource forwards Status/Describe/DescribeQB/Call/CallQB to Forge endpoints without translating contracts."}},
      {"id":"adapter-forge-inventory-core","title":{"pt":"Forge — Contrato Forge para inventário","en":"Forge — Inventory core contract"},"text":{"pt":"inventory_core_factory exige consumer ox_inventory customizado, identity, isCurrent, isReady e cinco funções core: GetPlayer, GetPlayersData, CanUseItem, GetGroups, IsGradeBoss. Core usa chamadas com self; valida identidade, prontidão e referência original dos handlers a cada chamada, preserva retornos e propaga erro. Check retorna true se validação passa; Describe retorna protocol forge-inventory-core/1, authority forge-core e métodos; Close retorna pending==0; Progress informa drenagem. Não representa uma versão QBX nem um export público genérico.","en":"inventory_core_factory requires customized ox_inventory consumer, identity, isCurrent, isReady and five core functions: GetPlayer, GetPlayersData, CanUseItem, GetGroups, IsGradeBoss. Core uses self calls; validates identity, readiness and original handler references on each call, preserves returns and propagates errors. Check returns true if validation passes; Describe returns forge-inventory-core/1 protocol, forge-core authority and methods; Close returns pending==0; Progress reports draining. It does not represent a QBX version or generic public export."}},
      {"id":"adapter-compat-esx","title":{"pt":"Compatibilidade — ESX","en":"Compatibility — ESX"},"text":{"pt":"A fachada ESX não cria um segundo core. Se es_extended original estiver starting/started, o host não instala a fachada. Caso contrário, getESXObject resolve o resource consumidor, verifica frameworkRouting.assertAllowed e mantém uma instância por owner. shared, client/server e callbacks compõem a API; load/loadJson/require executam no contexto do consumidor. O import inicializa ESX.PlayerData e PlayerLoaded, sincroniza eventos esx:setPlayerData, esx:playerLoaded e esx:onPlayerLogout com validação da origem. Transporte de callbacks usa timeout 10000 ms, rejeição de erros e limite de 64 solicitações por janela de 10000 ms no host.","en":"The ESX facade does not create a second core. If original es_extended is starting/started, the host does not install the facade. Otherwise getESXObject resolves the consumer resource, checks frameworkRouting.assertAllowed and maintains one instance per owner. shared, client/server and callbacks compose the API; load/loadJson/require execute in consumer context. The import initializes ESX.PlayerData and PlayerLoaded, synchronizes esx:setPlayerData, esx:playerLoaded and esx:onPlayerLogout with origin validation. Callback transport uses a 10000 ms timeout, error rejection and a host budget of 64 requests per 10000 ms window."}},
      {"id":"adapter-compat-qb","title":{"pt":"Compatibilidade — QBCore","en":"Compatibility — QBCore"},"text":{"pt":"getQBCoreObject(filters?) retorna objeto nativo em QB/QBX; QBX exige qbx:enablebridge diferente de false. Em Forge usa forge_host, sem criar segundo objeto QB. Nos demais backends habilitados, cria fachada por resource, compõe shared/client/server/callbacks e atualiza shared, players e snapshot ao consultar. filters é lista de chaves e retorna tabela filtrada; sem filters retorna objeto completo. O import global QBCore é opcional e atualiza PlayerData por evento com origem validada. Host rejeita conflito com core original e exige reinício quando destino muda. Callback transport tem timeout 10000 ms e orçamento 64/10000 ms.","en":"getQBCoreObject(filters?) returns native object on QB/QBX; QBX requires qbx:enablebridge other than false. On Forge uses forge_host without creating a second QB object. On other enabled backends creates per-resource facade, composes shared/client/server/callbacks and refreshes shared, players and snapshot on access. filters is a list of keys and returns a filtered table; without filters returns full object. Optional global QBCore import updates PlayerData through origin-validated event. Host rejects original core conflicts and requires restart when destination changes. Callback transport has 10000 ms timeout and 64/10000 ms budget."}},
      {"id":"adapter-compat-qbx","title":{"pt":"Compatibilidade — QBX no Forge","en":"Compatibility — QBX on Forge"},"text":{"pt":"Host executa em pr_bridge e publica exports qbx_core do catálogo por contexto. Cada chamada exige caller externo identificado, aguarda ingressOpen=true e stage>=6, consulta a cada 25 ms, timeout forge:activationTimeout padrão 120000 ms, faixa 1000–600000. Valida protocolo forge-qbx-compat/1, authority forge-core, side, generation e conjunto exato de nomes; extensão QB usa forge-qbx-qb/1, SetField apenas server com qbx:enablebridge=true. Revalida ao mudar generation. Stop de forge-core/pr_bridge encerra host. Import consumer inicializa pr_lib se necessário, instala portas revisadas e reutiliza delivery forge-qbx-consumer/1; lib, playerdata e utils executam no ambiente do consumidor. Não há espera ou probe automático na inicialização do host.","en":"Host runs in pr_bridge and publishes context-specific qbx_core catalog exports. Each call requires identified external caller, waits for ingressOpen=true and stage>=6, polls every 25 ms, forge:activationTimeout defaults to 120000 ms, range 1000–600000. Validates forge-qbx-compat/1 protocol, forge-core authority, side, generation and exact name set; QB extension uses forge-qbx-qb/1, SetField only on server with qbx:enablebridge=true. Revalidates when generation changes. forge-core/pr_bridge stop closes host. Consumer import initializes pr_lib if necessary, installs reviewed ports and reuses forge-qbx-consumer/1 delivery; lib, playerdata and utils execute in consumer environment. No automatic wait or probe during host startup."}},
      {"id":"adapter-compat-routing","title":{"pt":"Compatibilidade — Portabilidade e seleção","en":"Compatibility — Portability and selection"},"text":{"pt":"frameworkRouting.getActive() retorna backend ou default; isNative(name) aceita aliases canonicalizados e QB sobre QBX. select(supported) prioriza backend exato independentemente da ordem, depois contrato nativo, depois primeira fachada ESX/QB permitida; retorna nil sem compatibilidade. assertAllowed(source,owner) lê metadata pr_bridge_framework e bloqueia fachada alternativa quando consumidor declara suporte nativo selecionado; não bloqueia owner ausente/pr_bridge. forget(owner) limpa cache de declarações. Scripts ESX sobre QB são cenário válido quando selecionam fachada habilitada, sem necessidade de modificar exemplos existentes.","en":"frameworkRouting.getActive() returns backend or default; isNative(name) accepts canonicalized aliases and QB on QBX. select(supported) prioritizes exact backend regardless of list order, then native contract, then first allowed ESX/QB facade; returns nil without compatibility. assertAllowed(source,owner) reads pr_bridge_framework metadata and blocks alternative facade when consumer declares selected native support; does not block missing owner/pr_bridge. forget(owner) clears declaration cache. ESX scripts on QB are a valid scenario when selecting an enabled facade, without changing existing examples."}},
      {"id":"compat-catalog-esx","title":{"pt":"Catálogo de compatibilidade — ESX","en":"Compatibility catalog — ESX"},"text":{"pt":"239 declarações extraídas do catálogo original, incluindo contextos e referências. Presença no catálogo não garante implementação nativa ou disponibilidade no backend.","en":"239 declarations extracted from the original catalog, including contexts and references. Catalog presence does not guarantee native implementation or backend availability."},"table":{"headers":["Context / Contexto","Method / Método","Reference / Referência"],"rows":[["shared","AssertType","shared/modules/validation.lua"],["shared","Await","shared/compat.lua"],["shared","ClearTimeout","shared/compat.lua"],["shared","DumpTable","shared/modules/debug.lua"],["shared","GetConfig","shared/modules/config.lua"],["shared","GetRandomString","shared/modules/random.lua"],["shared","GetWeapon","shared/modules/weapons.lua"],["shared","GetWeaponComponent","shared/modules/weapons.lua"],["shared","GetWeaponFromHash","shared/modules/weapons.lua"],["shared","GetWeaponLabel","shared/modules/weapons.lua"],["shared","GetWeaponList","shared/modules/weapons.lua"],["shared","IsFunctionReference","shared/modules/validation.lua"],["shared","IsValidLocaleString","shared/modules/validation.lua"],["shared","Math.GetHeadingFromCoords","shared/compat.lua"],["shared","Math.GroupDigits","shared/compat.lua"],["shared","Math.Random","shared/compat.lua"],["shared","Math.Round","shared/compat.lua"],["shared","Math.Trim","shared/compat.lua"],["shared","Round","shared/modules/debug.lua"],["shared","SetTimeout","shared/compat.lua"],["shared","Table.Clone","shared/compat.lua"],["shared","Table.Concat","shared/compat.lua"],["shared","Table.Filter","shared/compat.lua"],["shared","Table.Find","shared/compat.lua"],["shared","Table.FindIndex","shared/compat.lua"],["shared","Table.IndexOf","shared/compat.lua"],["shared","Table.Join","shared/compat.lua"],["shared","Table.LastIndexOf","shared/compat.lua"],["shared","Table.Map","shared/compat.lua"],["shared","Table.Reverse","shared/compat.lua"],["shared","Table.Set","shared/compat.lua"],["shared","Table.SizeOf","shared/compat.lua"],["shared","Table.Sort","shared/compat.lua"],["shared","Table.TableContains","shared/compat.lua"],["shared","Table.ToArray","shared/compat.lua"],["shared","Table.Wipe","shared/compat.lua"],["shared","ValidateType","shared/modules/validation.lua"],["shared","load","imports.lua"],["shared","loadJson","imports.lua"],["shared","require","imports.lua"],["client","Streaming.RequestModel","client/compat.lua"],["client","Streaming.RequestStreamedTextureDict","client/compat.lua"],["client","Streaming.RequestNamedPtfxAsset","client/compat.lua"],["client","Streaming.RequestAnimSet","client/compat.lua"],["client","Streaming.RequestAnimDict","client/compat.lua"],["client","Streaming.RequestWeaponAsset","client/compat.lua"],["client","Scaleform.ShowFreemodeMessage","client/compat.lua"],["client","Scaleform.ShowBreakingNews","client/compat.lua"],["client","Scaleform.ShowPopupWarning","client/compat.lua"],["client","Scaleform.ShowTrafficMovie","client/compat.lua"],["client","Scaleform.Utils.RequestScaleformMovie","client/compat.lua"],["client","Scaleform.Utils.RunMethod","client/compat.lua"],["client","AwaitServerCallback","client/modules/callback.lua"],["client","CancelProgressbar","client/modules/ui/notifications.lua"],["client","CloseContext","client/modules/ui/context.lua"],["client","CreatePointInternal","client/compat.lua"],["client","DisableSpawnManager","client/modules/player/spawn.lua"],["client","DoesClientCallbackExist","client/modules/callback.lua"],["client","DrawMissionText","client/modules/ui/notifications.lua"],["client","Game.DeleteObject","client/compat.lua"],["client","Game.DeleteVehicle","client/compat.lua"],["client","Game.GetClosestEntity","client/compat.lua"],["client","Game.GetClosestObject","client/compat.lua"],["client","Game.GetClosestPed","client/compat.lua"],["client","Game.GetClosestPlayer","client/compat.lua"],["client","Game.GetClosestVehicle","client/compat.lua"],["client","Game.GetObjects","client/compat.lua"],["client","Game.GetPedMugshot","client/compat.lua"],["client","Game.GetPeds","client/compat.lua"],["client","Game.GetPlayers","client/compat.lua"],["client","Game.GetPlayersInArea","client/compat.lua"],["client","Game.GetRaycastResult","client/compat.lua"],["client","Game.GetVehicleInDirection","client/compat.lua"],["client","Game.GetVehicleProperties","client/compat.lua"],["client","Game.GetVehicles","client/compat.lua"],["client","Game.GetVehiclesInArea","client/compat.lua"],["client","Game.IsRaycastActive","client/compat.lua"],["client","Game.IsSpawnPointClear","client/compat.lua"],["client","Game.IsVehicleEmpty","client/compat.lua"],["client","Game.SetVehicleProperties","client/compat.lua"],["client","Game.SpawnLocalObject","client/compat.lua"],["client","Game.SpawnLocalVehicle","client/compat.lua"],["client","Game.SpawnObject","client/compat.lua"],["client","Game.SpawnVehicle","client/compat.lua"],["client","Game.StopRaycasting","client/compat.lua"],["client","Game.Teleport","client/compat.lua"],["client","Game.Utils.DrawText3D","client/modules/game/utils.lua"],["client","GetAccount","client/modules/player/data.lua"],["client","GetInteractKey","client/compat.lua"],["client","GetPlayerData","client/modules/player/data.lua"],["client","GetVehicleType","client/modules/game/vehicle_types.lua"],["client","GetVehicleTypeClient","client/modules/game/vehicle_types.lua"],["client","HashString","client/modules/game/utils.lua"],["client","HidePointInternal","client/compat.lua"],["client","HideUI","client/modules/ui/notifications.lua"],["client","IsPlayerLoaded","client/modules/player/data.lua"],["client","OpenContext","client/modules/ui/context.lua"],["client","Point","client/compat.lua"],["client","PreviewContext","client/modules/ui/context.lua"],["client","Progressbar","client/modules/ui/notifications.lua"],["client","RefreshContext","client/modules/ui/context.lua"],["client","RegisterClientCallback","client/modules/callback.lua"],["client","RegisterInput","client/compat.lua"],["client","RegisterInteraction","client/compat.lua"],["client","RemoveInteraction","client/compat.lua"],["client","RemovePointInternal","client/compat.lua"],["client","SearchInventory","client/modules/player/data.lua"],["client","SecureNetEvent","client/modules/core/events.lua"],["client","SetPlayerData","client/modules/player/data.lua"],["client","ShowAdvancedNotification","client/modules/ui/notifications.lua"],["client","ShowFloatingHelpNotification","client/modules/ui/notifications.lua"],["client","ShowHelpNotification","client/modules/ui/notifications.lua"],["client","ShowInventory","client/modules/player/data.lua"],["client","ShowNotification","client/modules/ui/notifications.lua"],["client","SpawnPlayer","client/modules/player/spawn.lua"],["client","TextUI","client/modules/ui/notifications.lua"],["client","TriggerServerCallback","client/modules/callback.lua"],["client","UI.Menu.Close","client/modules/ui/menu.lua"],["client","UI.Menu.CloseAll","client/modules/ui/menu.lua"],["client","UI.Menu.GetOpened","client/modules/ui/menu.lua"],["client","UI.Menu.GetOpenedMenus","client/modules/ui/menu.lua"],["client","UI.Menu.Open","client/modules/ui/menu.lua"],["client","UI.Menu.RegisterType","client/modules/ui/menu.lua"],["client","UI.ShowInventoryItemNotification","client/modules/ui/inventory.lua"],["server","AddItems","server/modules/items/registry.lua"],["server","AwaitClientCallback","server/modules/callback.lua"],["server","CreateExtendedVehicle","server/modules/vehicle/extended.lua"],["server","CreateJob","server/modules/createJob.lua"],["server","CreatePickup","server/modules/inventory/pickups.lua"],["server","DiscordLog","server/modules/logging/discord.lua"],["server","DiscordLogFields","server/modules/logging/discord.lua"],["server","DoesJobExist","server/modules/jobs/registry.lua"],["server","DoesServerCallbackExist","server/modules/callback.lua"],["server","ExtendedPlayers","imports.lua"],["server","GetExtendedPlayers","server/modules/player/lookup.lua"],["server","GetExtendedVehicleFromPlate","server/modules/vehicle/extended.lua"],["server","GetIdentifier","server/modules/player/identity.lua"],["server","GetItemLabel","server/modules/items/registry.lua"],["server","GetItems","server/modules/items/registry.lua"],["server","GetJobs","server/modules/jobs/registry.lua"],["server","GetNumPlayers","server/modules/player/lookup.lua"],["server","GetPlayerFromId","server/modules/player/lookup.lua"],["server","GetPlayerFromIdentifier","server/modules/player/lookup.lua"],["server","GetPlayerIdFromIdentifier","server/modules/player/lookup.lua"],["server","GetPlayers","server/modules/player/lookup.lua"],["server","GetUsableItems","server/modules/items/usable.lua"],["server","GetVehicleType","server/modules/vehicle/types.lua"],["server","IsPlayerLoaded","server/modules/player/lookup.lua"],["server","OneSync.GetClosestObject","server/compat.lua"],["server","OneSync.GetClosestPed","server/compat.lua"],["server","OneSync.GetClosestPlayer","server/compat.lua"],["server","OneSync.GetClosestVehicle","server/compat.lua"],["server","OneSync.GetObjectsInArea","server/compat.lua"],["server","OneSync.GetPedsInArea","server/compat.lua"],["server","OneSync.GetPlayersInArea","server/compat.lua"],["server","OneSync.GetVehiclesInArea","server/compat.lua"],["server","OneSync.SpawnObject","server/modules/onesync.lua"],["server","OneSync.SpawnPed","server/modules/onesync.lua"],["server","OneSync.SpawnPedInVehicle","server/modules/onesync.lua"],["server","OneSync.SpawnVehicle","server/modules/onesync.lua"],["server","Player","imports.lua"],["server","RefreshItems","server/modules/items/registry.lua"],["server","RefreshJob","server/modules/jobs/registry.lua"],["server","RefreshJobs","server/modules/jobs/registry.lua"],["server","RegisterCommand","server/modules/commands/register.lua"],["server","RegisterPlayerFunctionOverrides","server/modules/player/overrides.lua"],["server","RegisterServerCallback","server/modules/callback.lua"],["server","RegisterUsableItem","server/modules/items/usable.lua"],["server","SetPlayerFunctionOverride","server/modules/player/overrides.lua"],["server","Trace","server/modules/core/debug.lua"],["server","TriggerClientCallback","server/modules/callback.lua"],["server","TriggerClientEvent","server/modules/core/network.lua"],["server","UseItem","server/modules/items/usable.lua"],["player","getPlayerId","server/classes/player/base.lua"],["player","addAccountMoney","server/classes/player/accounts.lua"],["player","addInventoryItem","server/classes/player/inventory.lua"],["player","addMoney","server/classes/player/accounts.lua"],["player","addWeapon","server/classes/player/weapons.lua"],["player","addWeaponAmmo","server/classes/player/weapons.lua"],["player","addWeaponComponent","server/classes/player/weapons.lua"],["player","beginAccountOperation","server/classes/player/accounts.lua"],["player","beginAccountShutdown","server/classes/player/accounts.lua"],["player","canCarryItem","server/classes/player/inventory.lua"],["player","canSwapItem","server/classes/player/inventory.lua"],["player","clearMeta","server/classes/player/metadata.lua"],["player","endAccountOperation","server/classes/player/accounts.lua"],["player","executeCommand","server/classes/player/base.lua"],["player","get","server/classes/player/base.lua"],["player","getAccount","server/classes/player/accounts.lua"],["player","getAccounts","server/classes/player/accounts.lua"],["player","getCoords","server/classes/player/base.lua"],["player","getGroup","server/classes/player/base.lua"],["player","getIdentifier","server/classes/player/base.lua"],["player","getInventory","server/classes/player/inventory.lua"],["player","getInventoryItem","server/classes/player/inventory.lua"],["player","getJob","server/classes/player/job.lua"],["player","getLoadout","server/classes/player/weapons.lua"],["player","getMaxWeight","server/classes/player/inventory.lua"],["player","getMeta","server/classes/player/metadata.lua"],["player","getMoney","server/classes/player/accounts.lua"],["player","getName","server/classes/player/base.lua"],["player","getPendingAccountOperations","server/classes/player/accounts.lua"],["player","getPlayTime","server/classes/player/base.lua"],["player","getSSN","server/classes/player/base.lua"],["player","getSource","server/classes/player/base.lua"],["player","getWeapon","server/classes/player/weapons.lua"],["player","getWeaponTint","server/classes/player/weapons.lua"],["player","getWeight","server/classes/player/inventory.lua"],["player","hasItem","server/classes/player/inventory.lua"],["player","hasWeapon","server/classes/player/weapons.lua"],["player","hasWeaponComponent","server/classes/player/weapons.lua"],["player","isAdmin","server/classes/player/base.lua"],["player","isCurrent","server/classes/player/base.lua"],["player","isPaycheckEnabled","server/classes/player/base.lua"],["player","kick","server/classes/player/base.lua"],["player","refreshJob","server/classes/player/job.lua"],["player","removeAccountMoney","server/classes/player/accounts.lua"],["player","removeInventoryItem","server/classes/player/inventory.lua"],["player","removeMoney","server/classes/player/accounts.lua"],["player","removeWeapon","server/classes/player/weapons.lua"],["player","removeWeaponAmmo","server/classes/player/weapons.lua"],["player","removeWeaponComponent","server/classes/player/weapons.lua"],["player","set","server/classes/player/base.lua"],["player","setAccountMoney","server/classes/player/accounts.lua"],["player","setCoords","server/classes/player/base.lua"],["player","setGroup","server/classes/player/base.lua"],["player","setInventoryItem","server/classes/player/inventory.lua"],["player","setJob","server/classes/player/job.lua"],["player","setMaxWeight","server/classes/player/inventory.lua"],["player","setMeta","server/classes/player/metadata.lua"],["player","setMoney","server/classes/player/accounts.lua"],["player","setName","server/classes/player/base.lua"],["player","setWeaponTint","server/classes/player/weapons.lua"],["player","showAdvancedNotification","server/classes/player/notifications.lua"],["player","showHelpNotification","server/classes/player/notifications.lua"],["player","showNotification","server/classes/player/notifications.lua"],["player","togglePaycheck","server/classes/player/base.lua"],["player","triggerEvent","server/classes/player/base.lua"],["player","updateWeaponAmmo","server/classes/player/weapons.lua"]]}},
      {"id":"compat-catalog-qb","title":{"pt":"Catálogo de compatibilidade — QB","en":"Compatibility catalog — QB"},"text":{"pt":"282 declarações extraídas do catálogo original, incluindo contextos e referências. Presença no catálogo não garante implementação nativa ou disponibilidade no backend.","en":"282 declarations extracted from the original catalog, including contexts and references. Catalog presence does not guarantee native implementation or backend availability."},"table":{"headers":["Context / Contexto","Method / Método","Reference / Referência"],"rows":[["server","AddGang","server/exports.lua"],["server","AddGangs","server/exports.lua"],["server","AddItem","server/exports.lua"],["server","AddItems","server/exports.lua"],["server","AddJob","server/exports.lua"],["server","AddJobs","server/exports.lua"],["server","AddPermission","server/functions.lua"],["server","AddPlayerField","server/player.lua"],["server","AddPlayerMethod","server/player.lua"],["server","CanUseItem","server/functions.lua"],["server","CreateAccountNumber","server/player.lua"],["server","CreateAutomobile","server/functions.lua"],["server","CreateCallback","server/functions.lua"],["server","CreatePhoneNumber","server/player.lua"],["server","CreateUseableItem","server/functions.lua"],["server","CreateVehicle","server/functions.lua"],["server","GetBucketObjects","server/functions.lua"],["server","GetClosestObject","server/functions.lua"],["server","GetClosestPed","server/functions.lua"],["server","GetClosestPlayer","server/functions.lua"],["server","GetClosestVehicle","server/functions.lua"],["server","GetCoords","server/functions.lua"],["server","GetCoreVersion","server/exports.lua"],["server","GetDatabaseInfo","server/functions.lua"],["server","GetDutyCount","server/functions.lua"],["server","GetEntitiesInBucket","server/functions.lua"],["server","GetIdentifier","server/functions.lua"],["server","GetOfflinePlayerByCitizenId","server/functions.lua"],["server","GetPermission","server/functions.lua"],["server","GetPlayer","server/functions.lua"],["server","GetPlayerByAccount","server/functions.lua"],["server","GetPlayerByCharInfo","server/functions.lua"],["server","GetPlayerByCitizenId","server/functions.lua"],["server","GetPlayerByLicense","server/functions.lua"],["server","GetPlayerByPhone","server/functions.lua"],["server","GetPlayers","server/functions.lua"],["server","GetPlayersByJob","server/functions.lua"],["server","GetPlayersInBucket","server/functions.lua"],["server","GetPlayersOnDuty","server/functions.lua"],["server","GetQBPlayers","server/functions.lua"],["server","GetSource","server/functions.lua"],["server","HasItem","server/functions.lua"],["server","HasPermission","server/functions.lua"],["server","IsLicenseInUse","server/functions.lua"],["server","IsOptin","server/functions.lua"],["server","IsPlayerBanned","server/functions.lua"],["server","IsWhitelisted","server/functions.lua"],["server","Kick","server/functions.lua"],["server","Notify","server/functions.lua"],["server","RemoveGang","server/exports.lua"],["server","RemoveItem","server/exports.lua"],["server","RemoveJob","server/exports.lua"],["server","RemovePermission","server/functions.lua"],["server","SetEntityBucket","server/functions.lua"],["server","SetField","server/exports.lua"],["server","SetMethod","server/exports.lua"],["server","SetPlayerBucket","server/functions.lua"],["server","SpawnVehicle","server/functions.lua"],["server","ToggleOptin","server/functions.lua"],["server","TriggerClientCallback","server/functions.lua"],["server","UpdateGang","server/exports.lua"],["server","UpdateItem","server/exports.lua"],["server","UpdateJob","server/exports.lua"],["server","UseItem","server/functions.lua"],["client","AttachProp","client/functions.lua"],["client","CreateClientCallback","client/functions.lua"],["client","DeleteVehicle","client/functions.lua"],["client","DrawText","client/functions.lua"],["client","DrawText3D","client/functions.lua"],["client","GetBoneDistance","client/functions.lua"],["client","GetCardinalDirection","client/functions.lua"],["client","GetClosestBone","client/functions.lua"],["client","GetClosestObject","client/functions.lua"],["client","GetClosestPed","client/functions.lua"],["client","GetClosestPlayer","client/functions.lua"],["client","GetClosestVehicle","client/functions.lua"],["client","GetCoords","client/functions.lua"],["client","GetCurrentTime","client/functions.lua"],["client","GetGroundHash","client/functions.lua"],["client","GetGroundZCoord","client/functions.lua"],["client","GetName","client/functions.lua"],["client","GetObjects","client/functions.lua"],["client","GetPeds","client/functions.lua"],["client","GetPlate","client/functions.lua"],["client","GetPlayerData","client/functions.lua"],["client","GetPlayers","client/functions.lua"],["client","GetPlayersFromCoords","client/functions.lua"],["client","GetStreetNametAtCoords","client/functions.lua"],["client","GetVehicleLabel","client/functions.lua"],["client","GetVehicleProperties","client/functions.lua"],["client","GetVehicles","client/functions.lua"],["client","GetZoneAtCoords","client/functions.lua"],["client","HasItem","client/functions.lua"],["client","IsWearingGloves","client/functions.lua"],["client","LoadAnimSet","client/functions.lua"],["client","LoadModel","client/functions.lua"],["client","LoadParticleDictionary","client/functions.lua"],["client","LookAtEntity","client/functions.lua"],["client","Notify","client/functions.lua"],["client","PlayAnim","client/functions.lua"],["client","Progressbar","client/functions.lua"],["client","RequestAnimDict","client/functions.lua"],["client","SetVehicleProperties","client/functions.lua"],["client","SpawnClear","client/functions.lua"],["client","SpawnVehicle","client/functions.lua"],["client","StartParticleAtCoord","client/functions.lua"],["client","StartParticleOnEntity","client/functions.lua"],["client","TriggerCallback","client/functions.lua"],["shared","ChangeVehicleExtra","shared/functions.lua"],["shared","FirstToUpper","shared/functions.lua"],["shared","IsFunction","shared/functions.lua"],["shared","RandomInt","shared/functions.lua"],["shared","RandomStr","shared/functions.lua"],["shared","Round","shared/functions.lua"],["shared","SetDefaultVehicleExtras","shared/functions.lua"],["shared","SplitStr","shared/functions.lua"],["shared","Trim","shared/functions.lua"],["player","AddField","server/player.lua"],["player","AddItem","inventory compatibility extension"],["player","AddMethod","server/player.lua"],["player","AddMoney","server/player.lua"],["player","AddRep","server/player.lua"],["player","ClearInventory","inventory compatibility extension"],["player","GetItemByName","inventory compatibility extension"],["player","GetItemBySlot","inventory compatibility extension"],["player","GetItemsByName","inventory compatibility extension"],["player","GetMetaData","server/player.lua"],["player","GetMoney","server/player.lua"],["player","GetName","server/player.lua"],["player","GetPlayerData","server/player.lua"],["player","GetRep","server/player.lua"],["player","HasItem","server/player.lua"],["player","Logout","server/player.lua"],["player","Notify","server/player.lua"],["player","RemoveItem","inventory compatibility extension"],["player","RemoveMoney","server/player.lua"],["player","RemoveRep","server/player.lua"],["player","Save","server/player.lua"],["player","SetGang","server/player.lua"],["player","SetInventory","inventory compatibility extension"],["player","SetJob","server/player.lua"],["player","SetJobDuty","server/player.lua"],["player","SetMetaData","server/player.lua"],["player","SetMoney","server/player.lua"],["player","SetPlayerData","server/player.lua"],["player","UpdateClient","server/player.lua"],["player","UpdatePlayerData","server/player.lua"],["root","Debug","server/debug.lua"],["root","ShowError","server/debug.lua"],["root","ShowSuccess","server/debug.lua"],["commands","Add","server/commands.lua"],["commands","Refresh","server/commands.lua"],["exports.server","AddGang","server/exports.lua"],["exports.server","AddGangs","server/exports.lua"],["exports.server","AddItem","server/exports.lua"],["exports.server","AddItems","server/exports.lua"],["exports.server","AddJob","server/exports.lua"],["exports.server","AddJobs","server/exports.lua"],["exports.server","AddPermission","server/functions.lua"],["exports.server","AddPlayerField","server/player.lua"],["exports.server","AddPlayerMethod","server/player.lua"],["exports.server","CanUseItem","server/functions.lua"],["exports.server","CreateAccountNumber","server/player.lua"],["exports.server","CreateAutomobile","server/functions.lua"],["exports.server","CreateCallback","server/functions.lua"],["exports.server","CreatePhoneNumber","server/player.lua"],["exports.server","CreateUseableItem","server/functions.lua"],["exports.server","CreateVehicle","server/functions.lua"],["exports.server","ExploitBan","server/exports.lua"],["exports.server","GetBucketObjects","server/functions.lua"],["exports.server","GetClosestObject","server/functions.lua"],["exports.server","GetClosestPed","server/functions.lua"],["exports.server","GetClosestPlayer","server/functions.lua"],["exports.server","GetClosestVehicle","server/functions.lua"],["exports.server","GetCoords","server/functions.lua"],["exports.server","GetCoreVersion","server/exports.lua"],["exports.server","GetDatabaseInfo","server/functions.lua"],["exports.server","GetDutyCount","server/functions.lua"],["exports.server","GetEntitiesInBucket","server/functions.lua"],["exports.server","GetIdentifier","server/functions.lua"],["exports.server","GetOfflinePlayerByCitizenId","server/player.lua"],["exports.server","GetOfflinePlayerByLicense","server/player.lua"],["exports.server","GetPermission","server/functions.lua"],["exports.server","GetPlayer","server/player.lua"],["exports.server","GetPlayerByAccount","server/functions.lua"],["exports.server","GetPlayerByCharInfo","server/functions.lua"],["exports.server","GetPlayerByCitizenId","server/player.lua"],["exports.server","GetPlayerByLicense","server/player.lua"],["exports.server","GetPlayerByPhone","server/functions.lua"],["exports.server","GetPlayers","server/functions.lua"],["exports.server","GetPlayersByJob","server/functions.lua"],["exports.server","GetPlayersInBucket","server/functions.lua"],["exports.server","GetPlayersOnDuty","server/functions.lua"],["exports.server","GetQBPlayers","server/functions.lua"],["exports.server","GetSource","server/functions.lua"],["exports.server","HasItem","server/functions.lua"],["exports.server","HasPermission","server/functions.lua"],["exports.server","IsLicenseInUse","server/functions.lua"],["exports.server","IsOptin","server/functions.lua"],["exports.server","IsPlayerBanned","server/functions.lua"],["exports.server","IsWhitelisted","server/functions.lua"],["exports.server","Kick","server/functions.lua"],["exports.server","Notify","server/functions.lua"],["exports.server","RemoveGang","server/exports.lua"],["exports.server","RemoveItem","server/exports.lua"],["exports.server","RemoveJob","server/exports.lua"],["exports.server","RemovePermission","server/functions.lua"],["exports.server","SetEntityBucket","server/functions.lua"],["exports.server","SetField","server/exports.lua"],["exports.server","SetMethod","server/exports.lua"],["exports.server","SetPlayerBucket","server/functions.lua"],["exports.server","SpawnVehicle","server/functions.lua"],["exports.server","ToggleOptin","server/functions.lua"],["exports.server","TriggerClientCallback","server/functions.lua"],["exports.server","UpdateGang","server/exports.lua"],["exports.server","UpdateItem","server/exports.lua"],["exports.server","UpdateJob","server/exports.lua"],["exports.server","UseItem","server/functions.lua"],["exports.client","AttachProp","client/functions.lua"],["exports.client","ChangeText","client/drawtext.lua"],["exports.client","CreateClientCallback","client/functions.lua"],["exports.client","DeleteVehicle","client/functions.lua"],["exports.client","DrawText","client/drawtext.lua"],["exports.client","DrawText3D","client/functions.lua"],["exports.client","GetBoneDistance","client/functions.lua"],["exports.client","GetCardinalDirection","client/functions.lua"],["exports.client","GetClosestBone","client/functions.lua"],["exports.client","GetClosestObject","client/functions.lua"],["exports.client","GetClosestPed","client/functions.lua"],["exports.client","GetClosestPlayer","client/functions.lua"],["exports.client","GetClosestVehicle","client/functions.lua"],["exports.client","GetCoords","client/functions.lua"],["exports.client","GetCurrentTime","client/functions.lua"],["exports.client","GetGroundHash","client/functions.lua"],["exports.client","GetGroundZCoord","client/functions.lua"],["exports.client","GetName","client/functions.lua"],["exports.client","GetObjects","client/functions.lua"],["exports.client","GetPeds","client/functions.lua"],["exports.client","GetPlate","client/functions.lua"],["exports.client","GetPlayerData","client/functions.lua"],["exports.client","GetPlayers","client/functions.lua"],["exports.client","GetPlayersFromCoords","client/functions.lua"],["exports.client","GetStreetNametAtCoords","client/functions.lua"],["exports.client","GetVehicleLabel","client/functions.lua"],["exports.client","GetVehicleProperties","client/functions.lua"],["exports.client","GetVehicles","client/functions.lua"],["exports.client","GetZoneAtCoords","client/functions.lua"],["exports.client","HasItem","client/functions.lua"],["exports.client","HideText","client/drawtext.lua"],["exports.client","IsWearingGloves","client/functions.lua"],["exports.client","KeyPressed","client/drawtext.lua"],["exports.client","LoadAnimSet","client/functions.lua"],["exports.client","LoadModel","client/functions.lua"],["exports.client","LoadParticleDictionary","client/functions.lua"],["exports.client","LookAtEntity","client/functions.lua"],["exports.client","Notify","client/functions.lua"],["exports.client","PlayAnim","client/functions.lua"],["exports.client","Progressbar","client/functions.lua"],["exports.client","RequestAnimDict","client/functions.lua"],["exports.client","SetVehicleProperties","client/functions.lua"],["exports.client","SpawnClear","client/functions.lua"],["exports.client","SpawnVehicle","client/functions.lua"],["exports.client","StartParticleAtCoord","client/functions.lua"],["exports.client","StartParticleOnEntity","client/functions.lua"],["exports.client","TriggerCallback","client/functions.lua"],["exports.shared","GetCoreObject","shared/main.lua"],["exports.shared","GetShared","shared/main.lua"],["lifecycle","CheckPlayerData","server/player.lua"],["lifecycle","CreateCitizenId","server/player.lua"],["lifecycle","CreateFingerId","server/player.lua"],["lifecycle","CreatePlayer","server/player.lua"],["lifecycle","CreateSerialNumber","server/player.lua"],["lifecycle","CreateWalletId","server/player.lua"],["lifecycle","DeleteCharacter","server/player.lua"],["lifecycle","ForceDeleteCharacter","server/player.lua"],["lifecycle","GetOfflinePlayer","server/player.lua"],["lifecycle","GetOfflinePlayerByLicense","server/player.lua"],["lifecycle","GetPlayerByLicense","server/player.lua"],["lifecycle","Login","server/player.lua"],["lifecycle","Logout","server/player.lua"],["lifecycle","Save","server/player.lua"],["lifecycle","SaveOffline","server/player.lua"]]}},
      {"id":"compat-catalog-qbx","title":{"pt":"Catálogo de compatibilidade — QBX","en":"Compatibility catalog — QBX"},"text":{"pt":"129 declarações extraídas do catálogo original, incluindo contextos e referências. Presença no catálogo não garante implementação nativa ou disponibilidade no backend.","en":"129 declarations extracted from the original catalog, including contexts and references. Catalog presence does not guarantee native implementation or backend availability."},"table":{"headers":["Context / Contexto","Method / Método","Reference / Referência"],"rows":[["server","GetCharacterSlotSettings","Forge gateway"],["server","SetCharacterSlotSettings","Forge gateway"],["server","GetCharacterSlotState","Forge gateway"],["server","CanUnlockCharacterSlots","Forge gateway"],["server","UnlockCharacterSlots","Forge gateway"],["server","SetCharacterSlotUnlocked","Forge gateway"],["server","GetSource","Forge gateway"],["server","GetUserId","Forge gateway"],["server","GetPlayer","Forge gateway"],["server","GetPlayerByCitizenId","Forge gateway"],["server","GetPlayerByUserId","Forge gateway"],["server","GetPlayerByPhone","Forge gateway"],["server","GetQBPlayers","Forge gateway"],["server","GetDutyCountJob","Forge gateway"],["server","GetDutyCountType","Forge gateway"],["server","GetBucketObjects","Forge gateway"],["server","SetPlayerBucket","Forge gateway"],["server","SetEntityBucket","Forge gateway"],["server","GetPlayersInBucket","Forge gateway"],["server","GetEntitiesInBucket","Forge gateway"],["server","CreateUseableItem","Forge gateway"],["server","CanUseItem","Forge gateway"],["server","IsWhitelisted","Forge gateway"],["server","AddPermission","Forge gateway"],["server","RemovePermission","Forge gateway"],["server","HasPermission","Forge gateway"],["server","GetPermission","Forge gateway"],["server","IsOptin","Forge gateway"],["server","ToggleOptin","Forge gateway"],["server","IsPlayerBanned","Forge gateway"],["server","Notify","Forge gateway"],["server","GetCoreVersion","Forge gateway"],["server","ExploitBan","Forge gateway"],["server","HasPrimaryGroup","Forge gateway"],["server","HasGroup","Forge gateway"],["server","GetGroups","Forge gateway"],["server","GetPlayersData","Forge gateway"],["server","SearchPlayers","Forge gateway"],["server","IsGradeBoss","Forge gateway"],["server","GetGroupMembers","Forge gateway"],["server","DeleteVehicle","Forge gateway"],["server","CreateJob","Forge gateway"],["server","CreateJobs","Forge gateway"],["server","RemoveJob","Forge gateway"],["server","CreateGangs","Forge gateway"],["server","RemoveGang","Forge gateway"],["server","GetJobs","Forge gateway"],["server","GetGangs","Forge gateway"],["server","GetJob","Forge gateway"],["server","GetGang","Forge gateway"],["server","UpsertJobData","Forge gateway"],["server","UpsertGangData","Forge gateway"],["server","UpsertJobGrade","Forge gateway"],["server","UpsertGangGrade","Forge gateway"],["server","RemoveJobGrade","Forge gateway"],["server","RemoveGangGrade","Forge gateway"],["server","CreateSessionId","Forge gateway"],["server","GetVehicleClass","Forge gateway"],["server","SetVehicles","Forge gateway"],["server","SetVehicleCatalog","Forge gateway"],["server","GetVehiclesByName","Forge gateway"],["server","GetVehiclesByHash","Forge gateway"],["server","GetVehiclesByCategory","Forge gateway"],["server","GetWeapons","Forge gateway"],["server","GetLocations","Forge gateway"],["server","Login","Forge gateway"],["server","GetOfflinePlayer","Forge gateway"],["server","SetJob","Forge gateway"],["server","SetJobDuty","Forge gateway"],["server","SetPlayerPrimaryJob","Forge gateway"],["server","AddPlayerToJob","Forge gateway"],["server","RemovePlayerFromJob","Forge gateway"],["server","SetGang","Forge gateway"],["server","SetPlayerPrimaryGang","Forge gateway"],["server","AddPlayerToGang","Forge gateway"],["server","RemovePlayerFromGang","Forge gateway"],["server","Logout","Forge gateway"],["server","CreatePlayer","Forge gateway"],["server","Save","Forge gateway"],["server","SaveOffline","Forge gateway"],["server","SaveAllPlayers","Forge gateway"],["server","SetPlayerData","Forge gateway"],["server","UpdatePlayerData","Forge gateway"],["server","SetMetadata","Forge gateway"],["server","GetMetadata","Forge gateway"],["server","SetCharInfo","Forge gateway"],["server","AddMoney","Forge gateway"],["server","RemoveMoney","Forge gateway"],["server","SetMoney","Forge gateway"],["server","GetMoney","Forge gateway"],["server","DeleteCharacter","Forge gateway"],["server","GenerateUniqueIdentifier","Forge gateway"],["server","IsPlayerLoaded","Forge gateway"],["server","GetCachedState","Forge gateway"],["server","GetStatus","Forge gateway"],["server","GetStatusSnapshot","Forge gateway"],["server","SetStatus","Forge gateway"],["server","AddStatus","Forge gateway"],["server","AddStatuses","Forge gateway"],["server","EnablePersistence","Forge gateway"],["server","DisablePersistence","Forge gateway"],["server","CreateWeapons","Forge gateway"],["server","RemoveWeapon","Forge gateway"],["server","GetManagedWeapons","Forge gateway"],["server","HasWeapon","Forge gateway"],["client","PublishClientContext","Forge gateway"],["client","RefreshClientContext","Forge gateway"],["client","Notify","Forge gateway"],["client","GetPlayerData","Forge gateway"],["client","HasPrimaryGroup","Forge gateway"],["client","HasGroup","Forge gateway"],["client","GetGroups","Forge gateway"],["client","GetJobs","Forge gateway"],["client","GetGangs","Forge gateway"],["client","GetJob","Forge gateway"],["client","GetGang","Forge gateway"],["client","GetVehiclesByName","Forge gateway"],["client","GetVehiclesByHash","Forge gateway"],["client","GetVehiclesByCategory","Forge gateway"],["client","GetWeapons","Forge gateway"],["client","GetLocations","Forge gateway"],["client","IsPlayerLoaded","Forge gateway"],["client","GetCachedState","Forge gateway"],["client","GetStatus","Forge gateway"],["client","GetStatusSnapshot","Forge gateway"],["client","SetStatus","Forge gateway"],["client","AddStatus","Forge gateway"],["client","AddStatuses","Forge gateway"],["client","FlushStatusSnapshot","Forge gateway"]]}},
      {"id":"compat-callback-contracts","title":{"pt":"Compatibilidade — callbacks e diagnóstico","en":"Compatibility — callbacks and diagnostics"},"text":{"pt":"ESX RegisterServerCallback(name,handler) e RegisterClientCallback(name,handler) registram por owner, sem retorno explícito; nomes até 128 caracteres, prefixo __pr_esx: reservado. TriggerClientCallback(id,name,cb,...) e TriggerServerCallback(name,cb,...) exigem callback; AwaitClientCallback(id,name,...) e AwaitServerCallback(name,...) retornam valores do transporte. DoesServerCallbackExist/DoesClientCallbackExist retornam boolean. QB Functions.CreateCallback/CreateClientCallback exigem nome não vazio até 128, prefixo __pr_qb: reservado; TriggerClientCallback(name,target,...) e TriggerCallback(name,...) detectam callback opcional ou aguardam retorno; server TriggerCallback(name,source,reply,...) invoca handler local. Ambos preservam múltiplos valores, aceitam primeira resposta e rejeitam timeout de 10000 ms. ESX GetCompatibilityReport retorna mapa adapted/delegated/unsupported, incluindo xPlayer no server; métodos ausentes recebem handler explícito unsupported. QB GetCompatibilityCapabilities consulta contrato do destino; GetCompatibilityReport combina adapted/delegated/unsupported. Catálogo não equivale a garantia de suporte.","en":"ESX RegisterServerCallback(name,handler) and RegisterClientCallback(name,handler) register per owner without explicit return; names up to 128 characters, reserved __pr_esx: prefix. TriggerClientCallback(id,name,cb,...) and TriggerServerCallback(name,cb,...) require callback; AwaitClientCallback(id,name,...) and AwaitServerCallback(name,...) return transport values. DoesServerCallbackExist/DoesClientCallbackExist return boolean. QB Functions.CreateCallback/CreateClientCallback require nonempty name up to 128, reserved __pr_qb: prefix; TriggerClientCallback(name,target,...) and TriggerCallback(name,...) detect optional callback or await return; server TriggerCallback(name,source,reply,...) invokes local handler. Both preserve multiple values, accept first reply and reject 10000 ms timeout. ESX GetCompatibilityReport returns adapted/delegated/unsupported map including server xPlayer; missing methods receive explicit unsupported handler. QB GetCompatibilityCapabilities queries destination contract; GetCompatibilityReport combines adapted/delegated/unsupported. Catalog does not guarantee support."}},
      {"id":"compat-player-session","title":{"pt":"Sessão xPlayer","en":"xPlayer session"},"text":{"pt":"GetPlayerFromId resolve source inteiro positivo; ausência retorna nil. Wrapper vincula backend, citizenid, epoch e revisão de overrides. isCurrent() retorna boolean via pcall. getSource/getPlayerId retornam source; getIdentifier retorna citizenid; getName usa metadata.prCompatDisplayName ou framework. getGroup/isAdmin delegam. triggerEvent(name,...), kick(reason?), executeCommand(command) despacham sem retorno explícito. get(key) retorna cópia de variável auxiliar; set(key,value) atualiza variável de sessão e evento, não carteira nativa. Invalidação incrementa epoch e libera wrapper; métodos antigos rejeitam sessão obsoleta. Propriedades serializáveis são snapshots atualizados na consulta.","en":"GetPlayerFromId resolves positive integer source; missing player returns nil. Wrapper binds backend, citizenid, epoch and override revision. isCurrent() returns boolean through pcall. getSource/getPlayerId return source; getIdentifier returns citizenid; getName uses metadata.prCompatDisplayName or framework. getGroup/isAdmin delegate. triggerEvent(name,...), kick(reason?), executeCommand(command) dispatch without explicit return. get(key) returns auxiliary variable copy; set(key,value) updates session variable and event, not native wallet. Invalidation increments epoch and releases wrapper; old methods reject stale sessions. Serializable properties are snapshots refreshed on lookup."}},
      {"id":"compat-player-accounts","title":{"pt":"Contas e empregos xPlayer","en":"xPlayer accounts and jobs"},"text":{"pt":"getAccount(name) retorna {name,money,label,round=true}; getAccounts(minimal?) retorna lista ou mapa nome→saldo. getMoney() usa money. addAccountMoney/removeAccountMoney(name,value,reason?) delegam saldo e retornos; setAccountMoney usa SetPlayerAccountMoney ou Functions.SetMoney. addMoney/removeMoney/setMoney usam conta money. Motivo padrão esx-compat. getJob()/refreshJob() normalizam job; setJob(name,grade,duty?) retorna false,reason se falhar, senão resultado da mudança de duty quando fornecida ou resultado do job.","en":"getAccount(name) returns {name,money,label,round=true}; getAccounts(minimal?) returns list or name-to-balance map. getMoney() uses money. addAccountMoney/removeAccountMoney(name,value,reason?) delegate balance and returns; setAccountMoney uses SetPlayerAccountMoney or Functions.SetMoney. addMoney/removeMoney/setMoney use money account. Default reason esx-compat. getJob()/refreshJob() normalize job; setJob(name,grade,duty?) returns false,reason on failure, otherwise duty result when supplied or job result."}},
      {"id":"compat-player-inventory","title":{"pt":"Inventário xPlayer","en":"xPlayer inventory"},"text":{"pt":"getInventory(minimal?) retorna lista agregada por nome ou mapa de contagens positivas. getInventoryItem(name) retorna nil sem definição ou {name,label,weight,count,usable,rare=false,canRemove=true}. addInventoryItem/removeInventoryItem(name,count) delegam. setInventoryItem(name,count) aplica diferença, retorna true se igual. hasItem(name) retorna item,count quando positivo ou false. getWeight/getMaxWeight leem inventário; setMaxWeight(value), canCarryItem(name,count), canSwapItem(a,ac,b,bc) delegam. Operações de armas são instaladas separadamente; métodos ausentes no catálogo são explicitamente unsupported.","en":"getInventory(minimal?) returns list aggregated by name or positive count map. getInventoryItem(name) returns nil without definition or {name,label,weight,count,usable,rare=false,canRemove=true}. addInventoryItem/removeInventoryItem(name,count) delegate. setInventoryItem(name,count) applies difference, returns true if equal. hasItem(name) returns item,count when positive or false. getWeight/getMaxWeight read inventory; setMaxWeight(value), canCarryItem(name,count), canSwapItem(a,ac,b,bc) delegate. Weapon operations are installed separately; missing catalog methods are explicitly unsupported."}},
      {"id":"compat-player-metadata","title":{"pt":"Metadados e coordenadas xPlayer","en":"xPlayer metadata and coordinates"},"text":{"pt":"getMeta(key?,sub?) retorna cópia do valor, tabela inteira ou subconjunto por lista. setMeta(key,value,sub?) exige chave string e valor não nil; com sub, value é subchave e sub é valor. clearMeta(key,sub?) remove chave inteira ou subchaves. Mutações delegam setPlayerMetadata. getCoords(vector?,heading?) retorna vector3/vector4 ou tabela x,y,z,heading opcional. setCoords(p) exige x/y/z numéricos, retorna false se ped=0, sem retorno explícito após sucesso; aceita w/heading. showNotification/showAdvancedNotification/showHelpNotification encaminham eventos ESX.","en":"getMeta(key?,sub?) returns copied value, whole table or subset by list. setMeta(key,value,sub?) requires string key and non-nil value; with sub, value is subkey and sub is value. clearMeta(key,sub?) removes whole key or subkeys. Mutations delegate setPlayerMetadata. getCoords(vector?,heading?) returns vector3/vector4 or x,y,z table with optional heading. setCoords(p) requires numeric x/y/z, returns false if ped=0, no explicit success return; accepts w/heading. showNotification/showAdvancedNotification/showHelpNotification forward ESX events."}},
      {"id":"compat-player-qb-player","title":{"pt":"Objeto Player QBCore","en":"QBCore Player object"},"text":{"pt":"Wrapper exige source inteiro positivo e snapshot citizenid; retorna nil se ausente. PlayerData é cópia, Offline=false. Métodos do catálogo delegam C.method(name,source,...) preservando múltiplos retornos e atualizando snapshot. GetPlayerData() retorna cópia atual; GetName() usa live.name ou charinfo; UpdateClient()/UpdatePlayerData() atualizam snapshot e evento sem retorno explícito. AddMethod(name,handler) exige função e nome livre, não sobrescreve método autoritativo; AddField(name,value) exige campo livre e copia valor apenas na fachada. releasePlayer invalida wrapper; chamadas antigas rejeitam mudança de backend ou sessão. Métodos delegados não garantem suporte no destino.","en":"Wrapper requires positive integer source and citizenid snapshot; returns nil if missing. PlayerData is a copy, Offline=false. Catalog methods delegate C.method(name,source,...) preserving multiple returns and refreshing snapshot. GetPlayerData() returns current copy; GetName() uses live.name or charinfo; UpdateClient()/UpdatePlayerData() refresh snapshot and event without explicit return. AddMethod(name,handler) requires callable and unused name, cannot overwrite authoritative method; AddField(name,value) requires unused field and copies value only into facade. releasePlayer invalidates wrapper; old calls reject backend or session changes. Delegated methods do not guarantee destination support."}},
      {"id":"compat-utils-esx-shared","title":{"pt":"ESX — utilitários Shared","en":"ESX — Shared utilities"},"text":{"pt":"SetTimeout(delay,cb) retorna ID local; ClearTimeout(id) cancela execução sem retorno. Await(cb,message,timeout) delega waitFor. Round/Math.Round(n,decimals), Math.GroupDigits(n) delegam biblioteca; Math.Trim(s) remove espaços externos; Math.Random(a?,b?) usa 1 e 10; Math.GetHeadingFromCoords(a,b) retorna graus módulo 360. GetRandomString(n) usa gerador de strings; DumpTable(value) retorna JSON. ValidateType(value,...) retorna true ou false,mensagem; sem tipos retorna true. AssertType lança erro ou retorna true. IsFunctionReference verifica callable; IsValidLocaleString(s,digits?) aceita letras e underscore, opcionalmente dígitos. GetConfig(key?) retorna configuração compatível ou cópia da chave.","en":"SetTimeout(delay,cb) returns local ID; ClearTimeout(id) cancels execution without return. Await(cb,message,timeout) delegates waitFor. Round/Math.Round(n,decimals), Math.GroupDigits(n) delegate library; Math.Trim(s) strips outer whitespace; Math.Random(a?,b?) defaults to 1 and 10; Math.GetHeadingFromCoords(a,b) returns degrees modulo 360. GetRandomString(n) uses string generator; DumpTable(value) returns JSON. ValidateType(value,...) returns true or false,message; no types returns true. AssertType raises or returns true. IsFunctionReference checks callable; IsValidLocaleString(s,digits?) accepts letters and underscore, optionally digits. GetConfig(key?) returns compatibility settings or copied key."}},
      {"id":"compat-utils-esx-table","title":{"pt":"ESX — operações de tabelas","en":"ESX — table operations"},"text":{"pt":"Table.SizeOf(t) conta chaves; Set(t) retorna mapa valor→true. IndexOf/LastIndexOf(t,v) retornam índice ou -1; Find(t,f) retorna primeiro valor ou nil; FindIndex(t,f) retorna índice ou -1. Filter(t,f) preserva chaves e chama f(v,k); Map(t,f) percorre array e chama f(v,i). Reverse(t) retorna array invertido; Clone(t) copia; Concat(a,b) copia a e acrescenta array b; Join(t,separator?) retorna string, separador padrão vírgula. TableContains(t,v) boolean; Sort(t,f?) retorna iterador chave,valor ordenado por chaves, comparador f(t,a,b). ToArray(t) coleta valores sem ordem garantida; Wipe(t) remove chaves in-place, sem retorno.","en":"Table.SizeOf(t) counts keys; Set(t) returns value-to-true map. IndexOf/LastIndexOf(t,v) return index or -1; Find(t,f) returns first value or nil; FindIndex(t,f) returns index or -1. Filter(t,f) preserves keys and calls f(v,k); Map(t,f) traverses array and calls f(v,i). Reverse(t) returns reversed array; Clone(t) copies; Concat(a,b) copies a and appends array b; Join(t,separator?) returns string, comma default. TableContains(t,v) boolean; Sort(t,f?) returns key,value iterator ordered by keys, comparator f(t,a,b). ToArray(t) collects values without guaranteed order; Wipe(t) clears keys in-place without return."}},
      {"id":"compat-utils-qb-shared","title":{"pt":"QBCore — Shared e catálogos","en":"QBCore — Shared and catalogs"},"text":{"pt":"Shared.IsFunction verifica callable; Trim(value) converte para string ou nil; FirstToUpper(value) usa gsub na primeira letra minúscula, preservando retornos Lua; Round(value,decimals?) usa floor escalado. RandomStr/RandomInt(length) retornam strings de letras/dígitos, comprimento inteiro 0–4096. SplitStr(text,delimiter) usa padrão Lua, rejeita delimitador vazio ou correspondência vazia, preserva segmentos vazios. GetShared(namespace,item?) atualiza Items, Jobs, Gangs, VehicleHashes, Vehicles e retorna tabela ou item; client exceto Items usa cache/RPC de 10000 ms. Debug imprime se habilitado; ShowError/ShowSuccess imprimem mensagem. Métodos Shared ausentes delegam C.missing.","en":"Shared.IsFunction checks callable; Trim(value) converts to string or nil; FirstToUpper(value) uses gsub on first lowercase letter, preserving Lua returns; Round(value,decimals?) uses scaled floor. RandomStr/RandomInt(length) return letter/digit strings, integer length 0–4096. SplitStr(text,delimiter) uses Lua pattern, rejects empty delimiter or empty match, preserves empty segments. GetShared(namespace,item?) refreshes Items, Jobs, Gangs, VehicleHashes, Vehicles and returns table or item; client except Items uses cache/10000 ms RPC. Debug prints if enabled; ShowError/ShowSuccess print message. Missing Shared methods delegate C.missing."}},
      {"id":"compat-utils-onesync","title":{"pt":"ESX — OneSync e entidades","en":"ESX — OneSync and entities"},"text":{"pt":"GetPlayersInArea/GetClosestPlayer(source,radius?,ignore?,bucket?) aceitam source ou coordenadas, raio padrão 100, ignore mapa por ID; retornam lista ou entrada {id,ped=netId,coords,dist}, vazio {} sem resultado. Closest exclui source. GetPedsInArea/GetObjectsInArea/GetVehiclesInArea(coords,radius?,filter?) retornam lista de netIds, filtro por hash; peds excluem jogadores. GetClosestPed/Object/Vehicle(coords,filter?) retornam netId,distância,coords; ausência 0,100,vector3(0,0,0). SpawnObject(model,p,h,cb?), SpawnPed(model,p,h,cb?), SpawnPedInVehicle(model,vehicle,seat,cb?), SpawnVehicle(model,p,h,properties,cb?,kind?) retornam netId via await ou callback; callback recebe false em falha, await rejeita. Criação aguarda existência até 5000 ms; falha limpa entidade. Veículo usa server setter, orphan mode 2 e aguarda aplicação de propriedades até 5000 ms; kind pode ocupar posição cb como string. Encerramento do consumidor cancela operação.","en":"GetPlayersInArea/GetClosestPlayer(source,radius?,ignore?,bucket?) accept source or coordinates, default radius 100, ignore map by ID; return list or entry {id,ped=netId,coords,dist}, empty {} without result. Closest excludes source. GetPedsInArea/GetObjectsInArea/GetVehiclesInArea(coords,radius?,filter?) return netId list, hash filter; peds exclude players. GetClosestPed/Object/Vehicle(coords,filter?) return netId,distance,coords; missing 0,100,vector3(0,0,0). SpawnObject(model,p,h,cb?), SpawnPed(model,p,h,cb?), SpawnPedInVehicle(model,vehicle,seat,cb?), SpawnVehicle(model,p,h,properties,cb?,kind?) return netId through await or callback; callback receives false on failure, await rejects. Creation waits for existence up to 5000 ms; failure cleans entity. Vehicle uses server setter, orphan mode 2 and waits for property application up to 5000 ms; kind can occupy cb position as string. Consumer closure cancels operation."}},
      {"id":"compat-client-game","title":{"pt":"ESX — entidades client-side","en":"ESX — client-side entities"},"text":{"pt":"Game.GetObjects/Peds/Vehicles(onlyOthers?) retornam handles do pool; GetClosestObject/Ped/Vehicle(position?,models?) retornam handle,distância ou -1,-1. GetClosestEntity(entities,isPlayerEntities,position?,modelFilter?) retorna elemento original e distância. GetPlayers retorna índices ativos; GetClosestPlayer(position?) retorna índice,distância; GetPlayersInArea/GetVehiclesInArea(position,radius) retornam listas. IsSpawnPointClear e IsVehicleEmpty retornam boolean. StopRaycasting(ray) encerra se ativo; IsRaycastActive retorna boolean; GetRaycastResult retorna resultado ou nil. GetPedMugshot(ped,transparent?) aguarda 5000 ms, retorna handle,txd ou nil e libera falha. DrawText3D(p,text,size?,font?) usa 0.35 e 4. GetVehicleInDirection retorna veículo,coords ou nil. Teleport(entity,p,cb?) aplica heading opcional; DeleteVehicle/DeleteObject sem retorno explícito. Get/SetVehicleProperties delegam biblioteca.","en":"Game.GetObjects/Peds/Vehicles(onlyOthers?) return pool handles; GetClosestObject/Ped/Vehicle(position?,models?) return handle,distance or -1,-1. GetClosestEntity(entities,isPlayerEntities,position?,modelFilter?) returns original element and distance. GetPlayers returns active indices; GetClosestPlayer(position?) returns index,distance; GetPlayersInArea/GetVehiclesInArea(position,radius) return lists. IsSpawnPointClear and IsVehicleEmpty return boolean. StopRaycasting(ray) stops active ray; IsRaycastActive returns boolean; GetRaycastResult returns result or nil. GetPedMugshot(ped,transparent?) waits 5000 ms, returns handle,txd or nil and releases failure. DrawText3D(p,text,size?,font?) defaults 0.35 and 4. GetVehicleInDirection returns vehicle,coords or nil. Teleport(entity,p,cb?) applies optional heading; DeleteVehicle/DeleteObject have no explicit return. Get/SetVehicleProperties delegate library."}},
      {"id":"compat-client-streaming","title":{"pt":"ESX — streaming e spawn","en":"ESX — streaming and spawn"},"text":{"pt":"Streaming.RequestModel/RequestAnimDict/RequestAnimSet/RequestStreamedTextureDict/RequestNamedPtfxAsset/RequestWeaponAsset(asset,cb?) delegam streaming com 5000 ms; falha nil, sucesso asset carregado ou retorno de cb(asset). Model/WeaponAsset string pode ser convertido em hash. Game.SpawnVehicle/SpawnLocalVehicle(model,p,h,cb) e SpawnObject/SpawnLocalObject(model,p,cb) executam thread, callback recebe handle ou nil, sem retorno síncrono; variante Local não usa rede. Libera modelo após criação; encerra se consumidor fechado. GetVehicleTypeClient/GetVehicleType(model) retornam bike,boat,heli,plane ou automobile.","en":"Streaming.RequestModel/RequestAnimDict/RequestAnimSet/RequestStreamedTextureDict/RequestNamedPtfxAsset/RequestWeaponAsset(asset,cb?) delegate streaming with 5000 ms; failure nil, success loaded asset or cb(asset) return. Model/WeaponAsset strings may convert to hash. Game.SpawnVehicle/SpawnLocalVehicle(model,p,h,cb) and SpawnObject/SpawnLocalObject(model,p,cb) run in thread, callback receives handle or nil, no synchronous return; Local variant is non-networked. Releases model after creation; stops if consumer closed. GetVehicleTypeClient/GetVehicleType(model) return bike,boat,heli,plane or automobile."}},
      {"id":"compat-client-scaleform","title":{"pt":"ESX — Scaleform","en":"ESX — Scaleform"},"text":{"pt":"Utils.RequestScaleformMovie(name) retorna handle ou lança erro após falha de carregamento (5000 ms). Utils.RunMethod(handle,method,wantsReturn,...) aceita handle ou nome, parâmetros string/boolean/number; retorna handle ou handle,returnHandle. ShowFreemodeMessage(title,message,seconds), ShowBreakingNews(title,message,bottom,seconds), ShowPopupWarning(title,message,bottom,seconds), ShowTrafficMovie(seconds) exibem fullscreen por segundos finitos não negativos, sem retorno explícito. Liberação de handles após exibição ou encerramento do consumidor.","en":"Utils.RequestScaleformMovie(name) returns handle or raises on load failure (5000 ms). Utils.RunMethod(handle,method,wantsReturn,...) accepts handle or name, string/boolean/number parameters; returns handle or handle,returnHandle. ShowFreemodeMessage(title,message,seconds), ShowBreakingNews(title,message,bottom,seconds), ShowPopupWarning(title,message,bottom,seconds), ShowTrafficMovie(seconds) display fullscreen for finite nonnegative seconds, without explicit return. Handles released after display or consumer closure."}},
      {"id":"compat-client-weapons","title":{"pt":"ESX — catálogo de armas virtuais","en":"ESX — virtual weapon catalog"},"text":{"pt":"GetWeaponList(byHash?) retorna lista ordenada ou mapa por hash de itens ativos; GetWeapon(name) retorna índice,definição ou erro; GetWeaponFromHash(hash) retorna definição ou nil; GetWeaponLabel(name) retorna label; GetWeaponComponent(name,component) retorna cópia ou nil. xPlayer.getLoadout(minimal?) retorna lista ou mapa por nome; getWeapon(name) índice,entrada ou nil; hasWeapon boolean. Mutações de armas virtuais exigem schema ox_inventory verificado e seleção inequívoca de slot; addWeapon/removeWeapon delegam inventário, duplicidade retorna false. updateWeaponAmmo/addWeaponAmmo/removeWeaponAmmo, setWeaponTint, addWeaponComponent/removeWeaponComponent validam metadados e retornam boolean; getWeaponTint retorna índice ou 0; hasWeaponComponent boolean. Itens arremessáveis não usam política de munição de arma de fogo. Componentes exigem mapeamento de item ativo e hash verificado; ambiguidades geram erro explícito. Nenhum catálogo cria estado de inventário por si só.","en":"GetWeaponList(byHash?) returns sorted list or hash map of active items; GetWeapon(name) returns index,definition or error; GetWeaponFromHash(hash) returns definition or nil; GetWeaponLabel(name) returns label; GetWeaponComponent(name,component) returns copy or nil. xPlayer.getLoadout(minimal?) returns list or name map; getWeapon(name) index,entry or nil; hasWeapon boolean. Virtual weapon mutations require verified ox_inventory schema and unambiguous slot selection; addWeapon/removeWeapon delegate inventory, duplicates return false. updateWeaponAmmo/addWeaponAmmo/removeWeaponAmmo, setWeaponTint, addWeaponComponent/removeWeaponComponent validate metadata and return boolean; getWeaponTint returns index or 0; hasWeaponComponent boolean. Throwable items do not use firearm ammo policy. Components require verified active item and hash mapping; ambiguity raises explicit error. Catalogs do not create inventory state."}},
      {"id":"compat-ui-menu","title":{"pt":"ESX — menus e contexto","en":"ESX — menus and context"},"text":{"pt":"UI.Menu.RegisterType(kind,open,close) registra callbacks. GetOpened(kind,namespace,name) retorna menu ou nil; GetOpenedMenus() lista menus. Open(kind,namespace,name,data,submit,cancel,change,onClose) retorna objeto menu, com ID por owner/namespace/name. Tipos default/list usam interface PR; dialog usa input assíncrono; tipos customizados usam callbacks registrados. close(), update(query,values), setElement(i,key,value), setElements(elements), setTitle(title), removeElement(query), refresh() manipulam objeto; alterações de dados não implicam refresh automático. Submit/change recebem {current,elements},menu; dialog submit recebe {value},menu. Close(kind,namespace,name,cancel?) e CloseAll(cancel?) encerram menus; cancel opcional chama callback. OpenContext(position,elements,select,close) adapta elementos e retorna menu; position não é utilizado nesta implementação. CloseContext() encerra; RefreshContext(elements) substitui elementos e atualiza se aberto.","en":"UI.Menu.RegisterType(kind,open,close) registers callbacks. GetOpened(kind,namespace,name) returns menu or nil; GetOpenedMenus() lists menus. Open(kind,namespace,name,data,submit,cancel,change,onClose) returns menu object with owner/namespace/name ID. Default/list use PR interface; dialog uses asynchronous input; custom types use registered callbacks. close(), update(query,values), setElement(i,key,value), setElements(elements), setTitle(title), removeElement(query), refresh() manipulate object; data changes do not imply automatic refresh. Submit/change receive {current,elements},menu; dialog submit receives {value},menu. Close(kind,namespace,name,cancel?) and CloseAll(cancel?) close menus; optional cancel invokes callback. OpenContext(position,elements,select,close) adapts elements and returns menu; position is unused in this implementation. CloseContext() closes; RefreshContext(elements) replaces elements and refreshes if open."}},
      {"id":"compat-ui-points","title":{"pt":"ESX — pontos e interações","en":"ESX — points and interactions"},"text":{"pt":"CreatePointInternal(coords,distance,hidden,enter,leave,inside) exige distância positiva e callbacks válidos, retorna ID incremental. enter/leave sem argumentos; inside recebe distância atual. RemovePointInternal(id) remove sem onExit; HidePointInternal(id,hidden) atualiza visibilidade; IDs ausentes ignorados. Point(properties) retorna objeto copiado com handle, delete() e toggle(hidden?) (sem argumento inverte estado). RegisterInteraction(name,onPress,condition?) registra por owner, condição padrão true; primeira inscrição cria keybind E e evento xLib:interact. Dispatch executa condições e callbacks protegidos por pcall. RemoveInteraction(name) remove apenas registro do owner; GetInteractKey() retorna tecla atual ou E. Cleanup remove pontos e interações do owner.","en":"CreatePointInternal(coords,distance,hidden,enter,leave,inside) requires positive distance and valid callbacks, returns incremental ID. enter/leave take no arguments; inside receives current distance. RemovePointInternal(id) removes without onExit; HidePointInternal(id,hidden) updates visibility; missing IDs ignored. Point(properties) returns copied object with handle, delete() and toggle(hidden?) (no argument toggles state). RegisterInteraction(name,onPress,condition?) registers per owner, default condition true; first registration creates E keybind and xLib:interact event. Dispatch runs conditions and callbacks under pcall. RemoveInteraction(name) removes only owner registration; GetInteractKey() returns current key or E. Cleanup removes owner points and interactions."}},
      {"id":"compat-ui-ui","title":{"pt":"ESX — interface e estado client","en":"ESX — client interface and state"},"text":{"pt":"IsPlayerLoaded() boolean; GetPlayerData() cópia; SetPlayerData(key,value) altera preview client e emite evento, não escreve dinheiro/metadata server. GetAccount(name) cópia ou nil; SearchInventory(items,count?) retorna item/contagem para string ou mapa para lista; contagem ausente 0. ShowInventory() delega openInventory('player'); HashString usa joaat. SecureNetEvent(name,handler) aceita origem servidor 65535 ou pr_bridge. ShowNotification(message,kind,duration,title,position) delega Notify, info→inform; ShowAdvancedNotification(sender,subject,message) usa 5000 ms. ShowHelpNotification(message,thisFrame,beep,duration) usa native help, thisFrame não utilizado, duração padrão -1. ShowFloatingHelpNotification(message,p), DrawMissionText(message,time?) (5000 ms) usam natives. TextUI(text,style)/HideUI() delegam interface. Progressbar(message,length,options?) executa thread, chama onFinish ou onCancel conforme resultado; sem retorno síncrono. CancelProgressbar() delega cancelamento. DisableSpawnManager() desativa auto spawn se iniciado. RegisterInput(command,label,group,key,onPress,onRelease) registra comandos +/- e key mapping, group padrão keyboard.","en":"IsPlayerLoaded() boolean; GetPlayerData() copy; SetPlayerData(key,value) changes client preview and emits event, not server money/metadata. GetAccount(name) copy or nil; SearchInventory(items,count?) returns item/count for string or map for list; missing count 0. ShowInventory() delegates openInventory('player'); HashString uses joaat. SecureNetEvent(name,handler) accepts server origin 65535 or pr_bridge. ShowNotification(message,kind,duration,title,position) delegates Notify, info→inform; ShowAdvancedNotification(sender,subject,message) uses 5000 ms. ShowHelpNotification(message,thisFrame,beep,duration) uses native help, thisFrame unused, default duration -1. ShowFloatingHelpNotification(message,p), DrawMissionText(message,time?) (5000 ms) use natives. TextUI(text,style)/HideUI() delegate interface. Progressbar(message,length,options?) runs thread, calls onFinish or onCancel according to result; no synchronous return. CancelProgressbar() delegates cancellation. DisableSpawnManager() disables auto spawn if started. RegisterInput(command,label,group,key,onPress,onRelease) registers +/- commands and key mapping, default group keyboard."}},
      {"id":"compat-ui-extensions","title":{"pt":"ESX — extensões delegadas","en":"ESX — delegated extensions"},"text":{"pt":"GetCompatibilityCapabilities() retorna mapas framework/inventory. PreviewContext(...) delega. SpawnPlayer(skin,coords,callback) copia dados, entrega callback no máximo uma vez enquanto owner ativo, preserva retornos e propaga erro. CreateJob(name,label,grades,kind) normaliza tabela. RefreshJob/RefreshJobs/RefreshItems/CreateExtendedVehicle/GetExtendedVehicleFromPlate/DiscordLog/DiscordLogFields delegam argumentos e retornos. AddItems(items) valida nome/label/peso, padrão weight=1 e stack=true. CreatePickup(kind,name,count,label,source,components,tint,coords,bucket) valida jogador, normaliza item_standard/item_account/item_weapon virtual; conta exige mapeamento configurado; não remove item novamente. RegisterPlayerFunctionOverrides(index,overrides) inclui owner; SetPlayerFunctionOverride(index) delega. Disponibilidade depende do contrato ativo.","en":"GetCompatibilityCapabilities() returns framework/inventory maps. PreviewContext(...) delegates. SpawnPlayer(skin,coords,callback) copies data, delivers callback at most once while owner active, preserves returns and propagates error. CreateJob(name,label,grades,kind) normalizes table. RefreshJob/RefreshJobs/RefreshItems/CreateExtendedVehicle/GetExtendedVehicleFromPlate/DiscordLog/DiscordLogFields delegate arguments and returns. AddItems(items) validates name/label/weight, defaults weight=1 and stack=true. CreatePickup(kind,name,count,label,source,components,tint,coords,bucket) validates player, normalizes virtual item_standard/item_account/item_weapon; account requires configured mapping; does not remove item again. RegisterPlayerFunctionOverrides(index,overrides) includes owner; SetPlayerFunctionOverride(index) delegates. Availability depends on active contract."}},
      {"id":"compat-runtime-esx-server","title":{"pt":"ESX — consultas e registros server","en":"ESX — server queries and registries"},"text":{"pt":"Player(id) resolve string como identificador, número como source. GetPlayers() lista sources numéricos; GetPlayerFromIdentifier/GetPlayerIdFromIdentifier/GetIdentifier retornam jogador, source ou identificador, nil se ausente. IsPlayerLoaded(id) boolean. GetExtendedPlayers(key,value,minimal?) retorna lista de wrappers ou sources; value tabela agrupa por valor; job compara nome. ExtendedPlayers usa minimal=false; GetNumPlayers retorna contagem ou mapa de contagens. GetItems copia catálogo; GetItemLabel(name) label ou nil. RegisterUsableItem(name,cb) registra por owner e encaminha cb(id,name,item,...); GetUsableItems mapa nome→true; UseItem(id,name,...) exige jogador e contagem positiva, retorna callback ou false. GetJobs(jobType?) normaliza grades com chaves string; DoesJobExist(name,grade) boolean.","en":"Player(id) resolves string as identifier, number as source. GetPlayers() lists numeric sources; GetPlayerFromIdentifier/GetPlayerIdFromIdentifier/GetIdentifier return player, source or identifier, nil if missing. IsPlayerLoaded(id) boolean. GetExtendedPlayers(key,value,minimal?) returns wrappers or sources; table value groups by value; job compares name. ExtendedPlayers uses minimal=false; GetNumPlayers returns count or count map. GetItems copies catalog; GetItemLabel(name) label or nil. RegisterUsableItem(name,cb) registers per owner and forwards cb(id,name,item,...); GetUsableItems name→true map; UseItem(id,name,...) requires player and positive count, returns callback or false. GetJobs(jobType?) normalizes grades with string keys; DoesJobExist(name,grade) boolean."}},
      {"id":"compat-runtime-esx-command","title":{"pt":"ESX — comandos e persistência","en":"ESX — commands and persistence"},"text":{"pt":"RegisterCommand(names,groups,cb,allowConsole,suggestion) aceita nomes/grupos únicos ou listas, valida permissões e converte argumentos number/player/playerId/string; me resolve source. Callback recebe xPlayer ou nil, mapa de argumentos e função de erro. Trace(message) imprime apenas Debug. TriggerClientEvent(name,players,...) aceita source ou lista. SavePlayer(id,cb?) retorna false se ausente, senão resultado da persistência do destino e chama cb sem argumentos. GetVehicleType(model,player?,cb?) consulta catálogo ou callback client, retorna tipo ou chama cb(kind); erro se modelo desconhecido e sem jogador.","en":"RegisterCommand(names,groups,cb,allowConsole,suggestion) accepts single names/groups or lists, checks permissions and converts number/player/playerId/string arguments; me resolves source. Callback receives xPlayer or nil, argument map and error function. Trace(message) prints only in Debug. TriggerClientEvent(name,players,...) accepts source or list. SavePlayer(id,cb?) returns false if missing, otherwise destination persistence result and calls cb without arguments. GetVehicleType(model,player?,cb?) queries catalog or client callback, returns type or calls cb(kind); error if unknown model and no player."}},
      {"id":"compat-runtime-qb-client","title":{"pt":"QBCore — utilitários Client","en":"QBCore — Client utilities"},"text":{"pt":"Functions.GetPlayerData(cb?) retorna snapshot copiado ou chama cb; GetName() concatena charinfo. GetCoords(entity) vector4. GetVehicles/GetObjects/GetPlayers retornam pools/índices; GetPeds(ignore?) exclui handles da lista. GetPlayersFromCoords(coords?,radius?) raio padrão 5; GetClosestPlayer(coords?) exclui jogador local; GetClosestVehicle/Object/Ped(coords?,ignore?) retornam handle,distância ou -1,-1. LoadModel/RequestAnimDict/LoadAnimSet/LoadParticleDictionary(value,timeout?) retornam hash/asset ou erro. Get/SetVehicleProperties delegam; GetPlate(entity) trim; DeleteVehicle sem retorno explícito. SpawnVehicle(model,callback,coords?,networked?,warp?) exige callback, timeout modelo 5000 ms, rede padrão true; callback(entity) ou callback(nil,'model_unavailable'/'spawn_failed'). SpawnClear(coords,radius?) boolean, raio 5. Progressbar(name,label,duration,useWhileDead,cancel,disable,animation,prop,propTwo,finish,aborted) adapta opções e executa thread; chama finish/aborted se owner ativo, sem retorno síncrono. Q.DrawText/ChangeText/HideText/KeyPressed delegam drawtext.","en":"Functions.GetPlayerData(cb?) returns copied snapshot or calls cb; GetName() concatenates charinfo. GetCoords(entity) vector4. GetVehicles/GetObjects/GetPlayers return pools/indices; GetPeds(ignore?) excludes listed handles. GetPlayersFromCoords(coords?,radius?) default radius 5; GetClosestPlayer(coords?) excludes local player; GetClosestVehicle/Object/Ped(coords?,ignore?) return handle,distance or -1,-1. LoadModel/RequestAnimDict/LoadAnimSet/LoadParticleDictionary(value,timeout?) return hash/asset or error. Get/SetVehicleProperties delegate; GetPlate(entity) trims; DeleteVehicle no explicit return. SpawnVehicle(model,callback,coords?,networked?,warp?) requires callback, model timeout 5000 ms, network defaults true; callback(entity) or callback(nil,'model_unavailable'/'spawn_failed'). SpawnClear(coords,radius?) boolean, radius 5. Progressbar(name,label,duration,useWhileDead,cancel,disable,animation,prop,propTwo,finish,aborted) adapts options and runs thread; calls finish/aborted if owner active, no synchronous return. Q.DrawText/ChangeText/HideText/KeyPressed delegate drawtext."}},
      {"id":"compat-runtime-qb-server","title":{"pt":"QBCore — registros e consultas Server","en":"QBCore — Server registries and queries"},"text":{"pt":"Functions.GetPlayers() lista sources; GetQBPlayers() mapa source→Player. GetPlayerByCitizenId/License/CharInfo/Phone/Account retornam wrapper ou nil. GetIdentifier(source,kind?) padrão license; GetSource(identifier) source ou 0. GetPlayersByJob(name,onDuty?)/GetPlayersOnDuty(name) retornam lista,contagem; GetDutyCount retorna contagem. Kick(source,reason?) valida jogador; GetCoords(entity) vector4. CreateUseableItem(name,handler) aceita função ou tabela cb/callback, registra por owner e retorna resultado; CanUseItem(name) copia registro; UseItem(source,item) exige slot real e valida item atual, retorna callback ou false. AddItem(name,data) retorna false,item_exists se duplicado; AddItems(items) normaliza nome e stack a partir de unique. AddJob(name,data) retorna false,job_exists ou resultado do framework; AddJobs(jobs) interrompe em false,reason ou retorna true. Q.Player lifecycle delega; Save(source) usa wrapper. Q.Commands.Add(name,help,args,required,callback,permission,...) valida owner, permissões e quantidade; Refresh(source) atualiza sugestões do chat. Métodos restantes delegam contrato ativo.","en":"Functions.GetPlayers() lists sources; GetQBPlayers() source→Player map. GetPlayerByCitizenId/License/CharInfo/Phone/Account return wrapper or nil. GetIdentifier(source,kind?) defaults license; GetSource(identifier) source or 0. GetPlayersByJob(name,onDuty?)/GetPlayersOnDuty(name) return list,count; GetDutyCount returns count. Kick(source,reason?) validates player; GetCoords(entity) vector4. CreateUseableItem(name,handler) accepts function or cb/callback table, registers per owner and returns result; CanUseItem(name) copies registration; UseItem(source,item) requires actual slot and validates live item, returns callback or false. AddItem(name,data) returns false,item_exists if duplicate; AddItems(items) normalizes name and stack from unique. AddJob(name,data) returns false,job_exists or framework result; AddJobs(jobs) stops on false,reason or returns true. Q.Player lifecycle delegates; Save(source) uses wrapper. Q.Commands.Add(name,help,args,required,callback,permission,...) validates owner, permissions and count; Refresh(source) updates chat suggestions. Remaining methods delegate active contract."}},
      {"id":"compat-qbx-import-lifecycle","title":{"pt":"QBX — ciclo de vida dos imports","en":"QBX — import lifecycle"},"text":{"pt":"A factory recebe ambiente, lado, identidade externa, package/require e portas explícitas. Install() publica ForgeQbxConsumerPorts uma única vez, retorna true ou false,motivo em repetição; conflitos de identidade/publicação geram erro. Close() revoga publicação própria e retorna se não há chamadas pendentes. Progress() retorna phase,pending,publicationRemaining,consumerCleanupOwned,complete. Chamadas operacionais exigem instalação e readiness; helpers locais exigem instalação válida. Preserva múltiplos retornos e propaga erros. PlayerData.Initialize() apenas client, retorna true na primeira inicialização e false nas seguintes; View.PlayerData é visão privada, atualizada por eventos legados, não autoridade do core.","en":"Factory receives environment, side, external identity, package/require and explicit ports. Install() publishes ForgeQbxConsumerPorts once, returns true or false,reason on repetition; identity/publication conflicts raise. Close() revokes own publication and returns whether no calls remain. Progress() returns phase,pending,publicationRemaining,consumerCleanupOwned,complete. Operational calls require installation and readiness; local helpers require valid installation. Preserves multiple returns and propagates errors. PlayerData.Initialize() client only, returns true on first initialization and false thereafter; View.PlayerData is a private view updated by legacy events, not core authority."}},
      {"id":"compat-qbx-lib-contracts","title":{"pt":"QBX — contratos dos helpers importados","en":"QBX — imported helper contracts"},"text":{"pt":"string.trim/capitalize retornam string; math.round(num,decimalPlaces?) retorna número; table.size(tbl) conta chaves; table.mapBySubfield(tbl,subfield) agrupa entradas com subcampo truthy; array.contains(arr,val) boolean. getVehiclePlate(vehicle) retorna placa aparada ou nil; generateRandomPlate(pattern?) usa padrão ........ e uppercase, sem garantia de unicidade. getCardinalDirection(entity) retorna North/West/South/East. spawnVehicle(params) server retorna netId,handle, usa model,spawnSource,warp,props,bucket; valida ownership e propriedades, até três tentativas de aplicação, habilita persistência. playAudio(target,params) server retorna boolean, exige pr_3dsound iniciado, range padrão 5. drawText2d/3d(params) client desenham por frame, escala .35 e fonte 4. getEntityAndNetIdFromBagName(bagName) aguarda até 10000 ms e retorna entity,netId ou 0,0 se entidade inválida. Módulos legados dependem das portas explícitas, não constituem core independente.","en":"string.trim/capitalize return string; math.round(num,decimalPlaces?) returns number; table.size(tbl) counts keys; table.mapBySubfield(tbl,subfield) groups entries with truthy subfield; array.contains(arr,val) boolean. getVehiclePlate(vehicle) returns trimmed plate or nil; generateRandomPlate(pattern?) defaults to ........ and uppercase, no uniqueness guarantee. getCardinalDirection(entity) returns North/West/South/East. spawnVehicle(params) server returns netId,handle, uses model,spawnSource,warp,props,bucket; validates ownership and properties, up to three property application attempts, enables persistence. playAudio(target,params) server returns boolean, requires started pr_3dsound, default range 5. drawText2d/3d(params) client draw per frame, scale .35 and font 4. getEntityAndNetIdFromBagName(bagName) waits up to 10000 ms and returns entity,netId or 0,0 if invalid entity. Legacy modules depend on explicit ports, not a standalone core."}},
      {"id":"compat-qbx-import-index-lib","title":{"pt":"QBX — índice de assinaturas lib","en":"QBX — lib signature index"},"text":{"pt":"Declarações extraídas do módulo legado original. A disponibilidade depende do lado e das portas instaladas; índice não implica ativação automática.","en":"Declarations extracted from original legacy module. Availability depends on side and installed ports; index does not imply automatic activation."},"table":{"headers":["Method / Método","Parameters / Parâmetros"],"rows":[["qbx.string.trim","str"],["qbx.string.capitalize","str"],["qbx.math.round","num, decimalPlaces"],["qbx.table.size","tbl"],["qbx.table.mapBySubfield","tble, subfield"],["qbx.array.contains","arr, val"],["qbx.getVehiclePlate","vehicle"],["qbx.generateRandomPlate","pattern"],["qbx.getCardinalDirection","entity"],["qbx.spawnVehicle","params"],["qbx.playAudio","target, params"],["qbx.drawText2d","params"],["qbx.drawText3d","params"],["qbx.getEntityAndNetIdFromBagName","bagName"],["qbx.entityStateHandler","keyFilter, cb"],["qbx.deleteVehicle","vehicle"],["qbx.getVehicleDisplayName","vehicle"],["qbx.getVehicleMakeName","vehicle"],["qbx.getVehicleModName","vehicle, modType, modIndex"],["qbx.getVehicleLiveryName","vehicle, liveryIndex"],["qbx.getStreetName","coords"],["qbx.getZoneName","coords"],["qbx.setVehicleExtra","vehicle, extra, enable"],["qbx.resetVehicleExtras","vehicle"],["qbx.setVehicleExtras","vehicle, extras"],["qbx.isWearingGloves",""],["qbx.isWearingDuffelbag",""],["qbx.loadAudioBank","audioBank, timeout"],["qbx.playAudio","params"]]}},
      {"id":"compat-qbx-import-index-utils","title":{"pt":"QBX — índice de assinaturas utils","en":"QBX — utils signature index"},"text":{"pt":"Declarações extraídas do módulo legado original. A disponibilidade depende do lado e das portas instaladas; índice não implica ativação automática.","en":"Declarations extracted from original legacy module. Availability depends on side and installed ports; index does not imply automatic activation."},"table":{"headers":["Method / Método","Parameters / Parâmetros"],"rows":[["GetCoordsFromEntity","entity"],["GetPlate","vehicle"],["CommaValue","num"],["string.split","str, delimiter"],["string.trim","str"],["string.firstToUpper","str"],["math.round","value, numDecimalPlaces"],["RandomLetter","length"],["RandomNumber","length"],["RandomNumberOrLetter","length"],["GenerateRandomPlate","pattern"],["MapTableBySubfield","subfield, table"],["SpawnVehicle","source, model, coords, warp, props"],["KickWithReason","source, reason, setKickReason, deferrals"],["IsLicenseInUse","license"],["HasItem","source, items, amount"],["DrawText2D","text, coords, width, height, scale, font, r, g, b, a"],["DrawText3D","text, coords, scale, font, r, g, b, a"],["GetEntityAndNetIdFromBagName","bagName"],["EntityStateHandler","keyFilter, cb"],["HasItem","items, amount"],["PlayAnim","animDict, animName, upperbodyOnly, duration"],["GetEntities","pool, ignoreList"],["GetVehicles","ignoreList"],["GetObjects","ignoreList"],["GetPeds","ignoreList"],["GetPickups","ignoreList"],["GetPlayersInScope","ignoreList"],["GetClosestEntity","entities, coords"],["GetClosestPed","coords, ignoreList"],["GetClosestVehicle","coords, ignoreList"],["GetClosestObject","coords, ignoreList"],["DeleteVehicle","vehicle"],["GetClosestPlayer","coords, maxDistance"],["GetPlayersFromCoords","coords, distance"],["GetClosestBone","entity, list"],["GetBoneDistance","entity, boneType, bone"],["AttachProp","ped, model, boneId, x, y, z, xR, yR, zR, vertex"],["GetVehicleDisplayName","vehicle"],["GetVehicleMakeName","vehicle"],["IsVehicleSpawnClear","coords, radius"],["StartParticleAtCoord","dict, ptName, looped, coords, rot, scale, alpha, color, duration"],["StartParticleOnEntity","dict, ptName, looped, entity, bone, offset, rot, scale, alpha, color, evolution, duration"],["GetStreetNameAtCoords","coords"],["GetZoneAtCoords","coords"],["GetCardinalDirection","entity"],["GetCurrentTime",""],["GetGroundZCoord","coords"],["ChangeVehicleExtra","vehicle, extra, enable"],["SetVehicleExtras","vehicle, extras"],["IsWearingGloves",""],["LoadAudioBank","audioBank, timeout"],["PlayAudio","audioName, audioRef, returnSoundId, entity, coords, range"],["api.Initialize",""]]}},
      {"id":"compat-qbx-authority-contract","title":{"pt":"QBX — contratos de autoridade e retorno","en":"QBX — authority and return contracts"},"text":{"pt":"As operações de personagens (Login, CreatePlayer, DeleteCharacter, slots), grupos (HasGroup, HasPrimaryGroup, GetGroups), empregos e gangs (SetJob, SetGang, AddPlayerToJob/Gang, RemovePlayerFromJob/Gang), metadados, dinheiro, status e persistência são encaminhadas ao Forge por transport.Call(generation,name,caller,...). O host não implementa esses contratos de negócio nem normaliza seus retornos: preserva argumentos e múltiplos retornos do destino. SetField é extensão QB publicada somente server quando qbx:enablebridge é exatamente true. O caller deve ser identificado e externo a qbx_core. A superfície é validada integralmente por nome, lado, protocolo, autoridade e geração; falha de ativação ou timeout gera erro. Os tipos de retorno específicos dependem da implementação Forge, não podem ser inferidos do catálogo de nomes.","en":"Character operations (Login, CreatePlayer, DeleteCharacter, slots), groups (HasGroup, HasPrimaryGroup, GetGroups), jobs and gangs (SetJob, SetGang, AddPlayerToJob/Gang, RemovePlayerFromJob/Gang), metadata, money, status and persistence are forwarded to Forge through transport.Call(generation,name,caller,...). The host neither implements business contracts nor normalizes returns: it preserves destination arguments and multiple returns. SetField is a QB extension published server-only when qbx:enablebridge is exactly true. Caller must be identified and external to qbx_core. Surface is fully validated by name, side, protocol, authority and generation; activation failure or timeout raises. Specific return types depend on Forge implementation and cannot be inferred from the name catalog."}},
      {"id":"compat-qbx-entry-contract","title":{"pt":"QBX — entrega e encerramento do consumidor","en":"QBX — consumer delivery and shutdown"},"text":{"pt":"consumer(entry) inicializa pr_lib se necessário, instala portas e reutiliza escopo __forge_qbx_consumer_delivery107 com protocolo forge-qbx-consumer/1. Start() prepara e instala delivery e registra onResourceStop; retorna true ou false,motivo, não repetível. ExecuteEntry(name) exige escopo válido e instalado, preserva retornos múltiplos, fecha e propaga erro em falha ou perda de identidade. Close() retorna boolean de limpeza completa, remove listener e namespace próprio quando seguro. Progress() retorna phase,pending,stopRemaining,registrationUncertain,delivery,complete. OperationalReady=false identifica escopo de importação, não autoridade operacional do core.","en":"consumer(entry) initializes pr_lib if needed, installs ports and reuses __forge_qbx_consumer_delivery107 scope with forge-qbx-consumer/1 protocol. Start() prepares and installs delivery and registers onResourceStop; returns true or false,reason, not repeatable. ExecuteEntry(name) requires valid installed scope, preserves multiple returns, closes and propagates errors on failure or identity loss. Close() returns cleanup completion boolean, removes listener and own namespace when safe. Progress() returns phase,pending,stopRemaining,registrationUncertain,delivery,complete. OperationalReady=false identifies import scope, not operational core authority."}},
      {id:'routing-matrix',title:{pt:'Roteamento e migração de frameworks',en:'Framework routing and migration'},text:{pt:'Na versão 1.4.16, aliases do manifest não representam frameworks nativos adicionais. O roteador prioriza o backend exato, depois a compatibilidade QB nativa em QBX; somente depois considera fachadas ESX/QB habilitadas.',en:'In 1.4.16, manifest aliases do not represent additional native frameworks. Routing prefers the exact backend, then native QB compatibility on QBX, and only then enabled ESX/QB facades.'},table:{headers:['Backend','Native route','Compatibility'],rows:[['QBX','qbx','qb (native compatibility)'],['QBCore','qb','ESX facade if enabled'],['ESX','esx','QB facade if enabled'],['Forge','forge','ESX / QB facade if enabled']]},note:{pt:'A matriz descreve seleção de rota, não cobertura integral de exports. Desative os provides correspondentes ao executar os recursos originais. Declare pr_bridge_framework no manifest do consumidor para permitir a validação de conflitos.',en:'This matrix describes routing, not complete export coverage. Disable corresponding provides when running original resources. Declare pr_bridge_framework in the consumer manifest to enable conflict validation.'},code:`-- fxmanifest.lua
pr_bridge_framework 'qbx'
pr_bridge_framework 'qb'
pr_bridge_framework 'esx'

-- consumer: select exactly one adapter
local route = pr_lib.frameworkRouting.select({ 'qbx', 'qb', 'esx' })
if not route then return end
print(route)`},
      {"id":"doorlock-provider-contracts","title":{"pt":"Doorlock — contrato de integração e registro","en":"Doorlock — integration and registration contract"},"text":{"pt":"Módulos bridge/doorlock/client.lua e server.lua retornam uma tabela api; as seis declarações abaixo são métodos dessa tabela, não exports FiveM registrados nesses arquivos. A integração usa ox_doorlock e, no servidor, pr_lib.database.query. Os exemplos são chamadas sobre a tabela api já carregada pelo consumidor, não novos imports nem testes executados.","en":"Modules bridge/doorlock/client.lua and server.lua return an api table; the six declarations below are methods on that table, not FiveM exports registered in these files. Integration uses ox_doorlock and, server-side, pr_lib.database.query. Examples call the api table already loaded by the consumer; they are not new imports or executed tests."},"bullets":{"pt":["Client snapshot(): sem parâmetros; retorna resultado de pr_lib.callback.await('ox_doorlock:getDoors', 15000). Exemplo: local doors = api.snapshot().","Client ensureRegistration(ids): lista de IDs; inicia thread sem retorno explícito. Aguarda 200 ms, consulta snapshot, registra folhas com hash, coords e model ainda não registradas; ignora slide/rotate. Aguarda física por até 5 s por folha. Evento ox_doorlock:setState só atualiza cache para source 65535 e IDs rastreados; revisão mais recente prevalece sobre snapshot. Exemplo: api.ensureRegistration({12}).","Server getByName(name): nome da porta; delega getDoorFromName(name). catalog(): sem parâmetros; delega getAllDoors(). Ambos retornam resultado do provider ou nil, erro. Exemplos: local door, err = api.getByName('house_12'); local doors = api.catalog().","Server ensure(name, definition, group, access): nome, tabela de geometria, grupo e tabela opcional access.groups. Porta existente de outro grupo retorna nil, door_owned_by_other_group; caso contrário editDoor preserva geometria/tipo, define grupo e distância 80 e, se access informado, substitui grupos e limpa demais credenciais. Retorna ID existente ou resultado de createDoor. Para nova porta, consulta banco para evitar duplicação durante startup; erros missing_door_geometry, database_unavailable e provider_loading. Clona geometria, converte coords/rotation/slideDirection e closed/open em vetores, calcula centro de duas folhas, remove id, define state=1, distance=80, maxDistance padrão 2.5. Exemplo para porta existente: local id, err = api.ensure('house_12', nil, 'housing_12', {groups={police=0}}).","Server setState(name, locked): nome e valor truthy para trancar (1), false/nil para destrancar (0). Dispara evento local ox_doorlock:setState e relê porta para confirmar; retorna true ou false, erro (door_not_found, door_state_not_applied ou erro propagado). Exemplo: local ok, err = api.setState('house_12', true).","Helper privado invoke(method, ...): exige ox_doorlock iniciado, usa pcall e preserva argumentos nil com table.pack/unpack; retorna primeiro resultado do export ou nil, provider_unavailable/erro textual. Não há aliases declarados nesses dois arquivos."],"en":["Client snapshot(): no parameters; returns pr_lib.callback.await('ox_doorlock:getDoors', 15000) result. Example: local doors = api.snapshot().","Client ensureRegistration(ids): list of IDs; starts a thread with no explicit return. Waits 200 ms, fetches snapshot, registers unregistered leaves with hash, coords and model; skips slide/rotate. Waits up to 5 s per leaf for physics. ox_doorlock:setState only updates cache for source 65535 and tracked IDs; newer revision overrides snapshot. Example: api.ensureRegistration({12}).","Server getByName(name): door name; delegates to getDoorFromName(name). catalog(): no parameters; delegates to getAllDoors(). Both return provider result or nil, error. Examples: local door, err = api.getByName('house_12'); local doors = api.catalog().","Server ensure(name, definition, group, access): name, geometry table, group and optional access.groups table. Existing door owned by another group returns nil, door_owned_by_other_group; otherwise editDoor preserves geometry/type, sets group and distance 80 and, when access is supplied, replaces groups and clears other credentials. Returns existing ID or createDoor result. New doors require a database check to prevent duplicates during startup; errors include missing_door_geometry, database_unavailable and provider_loading. Clones geometry, converts coords/rotation/slideDirection and closed/open to vectors, computes two-leaf midpoint, removes id, sets state=1, distance=80 and default maxDistance 2.5. Existing-door example: local id, err = api.ensure('house_12', nil, 'housing_12', {groups={police=0}}).","Server setState(name, locked): name and truthy value to lock (1), false/nil to unlock (0). Dispatches local ox_doorlock:setState event and rereads door to confirm; returns true or false, error (door_not_found, door_state_not_applied or propagated error). Example: local ok, err = api.setState('house_12', true).","Private helper invoke(method, ...): requires started ox_doorlock, uses pcall and preserves nil arguments with table.pack/unpack; returns first export result or nil, provider_unavailable/error string. No aliases are declared in these two files."]},"note":{"pt":"Cobertura estática: 2 módulos, 6 métodos públicos da tabela, 1 helper de integração privado; blobs client 7b577407c7305b7c44cfbda40c7b5ab0e5c9af37 e server 00a94a0b497baf971374ba24d3e4fa714e95c523. Sem validação runtime.","en":"Static coverage: 2 modules, 6 public table methods, 1 private integration helper; client blob 7b577407c7305b7c44cfbda40c7b5ab0e5c9af37 and server blob 00a94a0b497baf971374ba24d3e4fa714e95c523. Runtime not validated."}},
      {"id":"emotes-progression-version-contracts","title":{"pt":"Emotes, progressão compartilhada e verificação de versão","en":"Emotes, shared progression and version checking"},"text":{"pt":"Emotes retorna uma tabela api; progressão define PRProgression (P é referência local), sem threads, armazenamento ou eventos de rede. Nenhum dos dois registra exports ou aliases públicos próprios. Os exemplos pressupõem módulos já carregados e não foram executados no FiveM. bridge/version.lua é inicialização server: aguarda 5000 ms e, se Config.VersionCheck e pr_lib.versionCheck estiverem disponíveis, chama pr_lib.versionCheck('Pierremoraes-ofc/pr_bridge'); não declara API pública.","en":"Emotes returns an api table; progression defines PRProgression (P is a local reference), with no threads, storage or network events. Neither registers its own exports or public aliases. Examples assume modules are loaded and were not executed in FiveM. bridge/version.lua is server initialization: waits 5000 ms and, if Config.VersionCheck and pr_lib.versionCheck are available, calls pr_lib.versionCheck('Pierremoraes-ofc/pr_bridge'); declares no public API."},"bullets":{"pt":["api.play(command) [client]: Comando de emote; retorna false se scully_emotemenu não iniciado, senão chama playEmoteByCommand e retorna true; erros do export propagam. Exemplo: api.play('wave')","api.beginSession(models) [client]: Lista opcional de nomes de modelos; retorna tabela ped, models (hashes joaat), baseline (objetos existentes). Exemplo: local session = api.beginSession({})","api.finishSession(session) [client]: Sessão criada anteriormente; sem retorno explícito. Idempotente por finished; cancela emote se emoteStarted e recurso iniciado, com pcall; remove apenas objetos novos, existentes, de modelo permitido e anexados ao ped original. Exemplo: api.finishSession(session)","P.number(value) [shared]: Converte via tonumber; retorna número finito ou nil, rejeitando NaN e infinitos. Exemplo: local n = P.number('12')","P.round(value) [shared]: Número; retorna floor(value * 10000 + 0.5) / 10000. Exemplo: local n = P.round(1.23456)","P.copy(value) [shared]: Valor; copia recursivamente valores de tabelas, preserva chaves; demais tipos retornados diretamente. Não trata ciclos. Exemplo: local copy = P.copy({xp=10})","P.session(values, token, now) [shared]: Tabela inicial, token e instante; retorna ledger com cópia de values, ack/budgets vazios, dirty=false, revision=0, token textual com serial local e started=now. Exemplo: local s = P.session({xp=0}, 'player', 0)","P.change(session, name, delta, maximum) [shared]: Ledger, chave, delta numérico e limite; altera valor entre zero e maximum, arredonda, marca dirty e incrementa revisão se mudou; retorna delta efetivo. Exemplo: local delta = P.change(s, 'xp', 5, 100)","P.packet(session) [shared]: Ledger; retorna token, revision e cópias de values e ack. Exemplo: local packet = P.packet(s)","P.accept(session, packet, resolve, now) [shared]: Ledger, pacote com token/counters, função resolve(name) e tempo em ms. Valida lote inteiro antes de mutar; máximo 256 entradas, ganhos/perdas finitos de 0 a 1e12, regras client/gains/losses, rate por minuto e maximum. Contadores cumulativos evitam reaplicar retries; retorna true, mapa de deltas efetivos ou false, motivo invalid_session, invalid_batch, invalid_amount, client_gain_disabled:nome, direction_disabled:nome ou delta_limit:nome. Reconhece inclusive deltas limitados e incrementa revisão adicional quando há mudanças. Exemplo: local ok, applied = P.accept(s, {token=s.token,counters={xp={gain=2,loss=0}}}, function() return {client=true,rate=10,maximum=100} end, 0)","P.client() [shared]: Sem parâmetros; retorna values, counters, ack vazios e revision=-1. Exemplo: local c = P.client()","P.receive(client, packet, maximum) [shared]: Estado cliente, pacote autoritativo, função maximum(name); rejeita formato inválido ou revisão antiga, reinicia contadores em novo token, copia valores/ack e reaplica pendências locais limitadas; retorna boolean. Exemplo: local ok = P.receive(c, P.packet(s), function() return 100 end)","P.clientChange(client, name, delta, maximum) [shared]: Estado cliente, chave, delta e limite; retorna false, not_loaded sem token ou false, invalid_amount se delta inválido; atualiza valor limitado e contadores cumulativos a partir do ack; retorna true, delta efetivo. Exemplo: local ok, actual = P.clientChange(c, 'xp', 2, 100)","P.snapshot(client) [shared]: Estado cliente; retorna nil sem token, senão token e cópia dos counters. Exemplo: local pending = P.snapshot(c)"],"en":["api.play(command) [client]: Emote command; returns false if scully_emotemenu is not started, otherwise calls playEmoteByCommand and returns true; export errors propagate. Example: api.play('wave')","api.beginSession(models) [client]: Optional model-name list; returns table with ped, models (joaat hashes), baseline (existing objects). Example: local session = api.beginSession({})","api.finishSession(session) [client]: Previously created session; no explicit return. Idempotent via finished; cancels emote if emoteStarted and resource started, using pcall; removes only new, existing objects of allowed models attached to original ped. Example: api.finishSession(session)","P.number(value) [shared]: Converts via tonumber; returns finite number or nil, rejecting NaN and infinities. Example: local n = P.number('12')","P.round(value) [shared]: Number; returns floor(value * 10000 + 0.5) / 10000. Example: local n = P.round(1.23456)","P.copy(value) [shared]: Value; recursively copies table values, preserves keys; other types returned directly. Does not handle cycles. Example: local copy = P.copy({xp=10})","P.session(values, token, now) [shared]: Initial table, token and timestamp; returns ledger with copied values, empty ack/budgets, dirty=false, revision=0, textual token with local serial and started=now. Example: local s = P.session({xp=0}, 'player', 0)","P.change(session, name, delta, maximum) [shared]: Ledger, key, numeric delta and cap; clamps value between zero and maximum, rounds, marks dirty and increments revision on change; returns actual delta. Example: local delta = P.change(s, 'xp', 5, 100)","P.packet(session) [shared]: Ledger; returns token, revision and copies of values and ack. Example: local packet = P.packet(s)","P.accept(session, packet, resolve, now) [shared]: Ledger, packet with token/counters, resolve(name) function and time in ms. Validates whole batch before mutation; up to 256 entries, finite gains/losses from 0 to 1e12, client/gains/losses rules, per-minute rate and maximum. Cumulative counters avoid replaying retries; returns true, actual delta map or false, reason invalid_session, invalid_batch, invalid_amount, client_gain_disabled:name, direction_disabled:name or delta_limit:name. Acknowledges even clamped deltas and adds a revision when changes exist. Example: local ok, applied = P.accept(s, {token=s.token,counters={xp={gain=2,loss=0}}}, function() return {client=true,rate=10,maximum=100} end, 0)","P.client() [shared]: No parameters; returns empty values, counters, ack and revision=-1. Example: local c = P.client()","P.receive(client, packet, maximum) [shared]: Client state, authoritative packet, maximum(name) function; rejects invalid format or stale revision, resets counters on new token, copies values/ack and reapplies clamped local pending changes; returns boolean. Example: local ok = P.receive(c, P.packet(s), function() return 100 end)","P.clientChange(client, name, delta, maximum) [shared]: Client state, key, delta and cap; returns false, not_loaded without token or false, invalid_amount for invalid delta; updates clamped value and cumulative counters based on ack; returns true, actual delta. Example: local ok, actual = P.clientChange(c, 'xp', 2, 100)","P.snapshot(client) [shared]: Client state; returns nil without token, otherwise token and copy of counters. Example: local pending = P.snapshot(c)"]},"note":{"pt":"Cobertura estática por assinatura: 3 métodos em bridge/emotes/client.lua (f42723ddceb14edecd062d03a376515f6ff63bd1), 11 em shared/progression.lua (a19a2ac5fc565cc81a1040257c645db98c6165c8), zero em bridge/version.lua (e83b659aa85d170a7673f01ebd3fb8ed3bfe8703).","en":"Static signature coverage: 3 methods in bridge/emotes/client.lua (f42723ddceb14edecd062d03a376515f6ff63bd1), 11 in shared/progression.lua (a19a2ac5fc565cc81a1040257c645db98c6165c8), zero in bridge/version.lua (e83b659aa85d170a7673f01ebd3fb8ed3bfe8703)."}},
      {id:'modules',title:{pt:'Famílias de API',en:'API families'},cards:[['Framework','Player, groups, jobs, money, identifiers and framework normalization.'],['Inventory','Items, slots, metadata, stashes and provider normalization.'],['Database','Queries, inserts, updates, transactions and normalized results.'],['UI','Context, input, progress, notify, text UI, metadata and menus.'],['Target / Interact','Entities, models, zones, pickups, LOS/wall handling and interaction ownership.'],['Developer Toolkit','Cache, callbacks, commands, keybinds, locale, files, DUI, streaming, gizmo and native helpers.']]},
      {id:'ox',title:{pt:'Compatibilidade ox_lib / ox_target',en:'ox_lib / ox_target compatibility'},text:{pt:'A linha 1.4.x incorporou a compatibilidade ox diretamente ao PR Bridge. O manifest fornece as identidades ox_lib e ox_target e a borda de compatibilidade traduz chamadas legadas para implementações PR quando possível.',en:'The 1.4.x line integrated ox compatibility directly into PR Bridge. The manifest provides ox_lib and ox_target identities and adapts legacy calls into PR implementations where possible.'},code:`shared_script '@ox_lib/init.lua'
dependency 'ox_lib'
dependency 'ox_target'

lib.registerContext({...})
exports.ox_target:addLocalEntity(entity, options)`},
      {
  "id": "nui-host",
  "title": {
    "pt": "Arquitetura NUI e ciclo de vida",
    "en": "NUI architecture and lifecycle"
  },
  "text": {
    "pt": "O resource pr_bridge é o proprietário do ui_page. O host encaminha mensagens action/data para o renderer Svelte ou Vue; o Studio utiliza Svelte temporariamente. Resources consumidores devem usar a API pública, não depender dos callbacks internos do host.",
    "en": "The pr_bridge resource owns the ui_page. Its host forwards action/data messages to the Svelte or Vue renderer; Studio temporarily uses Svelte. Consumers should use the public API rather than depend on internal host callbacks."
  },
  "cards": [
    [
      "Context",
      "context:select, context:hover, context:close, context:back"
    ],
    [
      "Menu",
      "menu:selected, menu:side, menu:check, menu:confirm, menu:close"
    ],
    [
      "Dialogs",
      "alert:result, alert:close, input:submit, input:close"
    ],
    [
      "Skill Check",
      "skillcheck:result — token, boolean, reason"
    ],
    [
      "Radial",
      "radial:select, radial:back, radial:close"
    ],
    [
      "Studio",
      "studio:save, studio:close, ui:ready"
    ]
  ],
  "note": {
    "pt": "Callbacks de interface não constituem autorização server-side. O Studio envia solicitações ao servidor com revisão, aguarda resposta por até 8 segundos e reaplica o tema após sucesso. ui:ready restaura a configuração e atualiza overlays após remontagem. ApplyVisualConfig recebe registros explicitamente; não existe observador genérico de cache para distribuição automática.",
    "en": "UI callbacks do not constitute server-side authorization. Studio sends revision-aware requests to the server, waits up to eight seconds, and reapplies the theme on success. ui:ready restores configuration and refreshes overlays after remounting. ApplyVisualConfig receives explicitly delivered records; no generic cache observer distributes them automatically."
  }
},
      {
  "id": "migration-guide",
  "title": {
    "pt": "Migração e diagnóstico",
    "en": "Migration and troubleshooting"
  },
  "steps": {
    "pt": [
      "Identifique o framework e os providers realmente iniciados.",
      "Configure os adapters e desative provides que conflitam com recursos originais.",
      "Importe @pr_bridge/init.lua nos consumidores novos e selecione apenas uma rota de framework.",
      "Migre uma categoria por vez e valide assinaturas, retornos e contexto client/server.",
      "Teste callbacks, persistência, permissões e interfaces em ambiente de homologação."
    ],
    "en": [
      "Identify the actual running framework and providers.",
      "Configure adapters and disable provides that conflict with original resources.",
      "Import @pr_bridge/init.lua in new consumers and select exactly one framework route.",
      "Migrate one category at a time and validate signatures, returns and client/server context.",
      "Test callbacks, persistence, permissions and interfaces in a staging environment."
    ]
  },
  "note": {
    "pt": "Não presuma equivalência integral com ox_lib ou ox_target. Verifique o contrato de cada função e o adapter ativo. A presença de um alias não comprova a disponibilidade de todas as operações.",
    "en": "Do not assume full equivalence with ox_lib or ox_target. Verify each function contract and the active adapter. An alias does not establish support for every operation."
  }
},
      {id:'callbacks',title:{pt:'Callbacks e segurança',en:'Callbacks & security'},text:{pt:'O runtime possui callbacks legacy e secure, preserva múltiplos retornos inclusive posições nil e pode aplicar controle de ambiente, rate-limit/contratos e autorização. Comandos e ACE também são normalizados.',en:'Runtime supports legacy and secure callbacks, preserves multi-return values including nil positions, and can apply environment/rate-limit/authorization rules. Commands and ACE are normalized as well.'}},
      {id:'persistence',title:{pt:'Persistência e runtime',en:'Persistence & runtime'},text:{pt:'A v1.4.2 reforçou persistência JSON com backup/recovery, locks locais, batch writes e tentativa de restauração. O bridge também centraliza cache de resource state e sincronização de preferências/configuração.',en:'v1.4.2 hardened JSON persistence with backup/recovery, local locks, batch writes and restoration attempts. It also centralizes resource-state caching and synchronized configuration.'}},
      {id:'integration',title:{pt:'Integração de um resource',en:'Consumer integration'},code:`-- fxmanifest.lua
shared_scripts {
    '@pr_bridge/init.lua',
}

-- consumer.lua
local player = pr_lib.framework.getPlayer(source)
local result = pr_lib.db.query('SELECT * FROM vehicles WHERE owner = ?', { owner })
pr_lib.notify(source, {
    title = 'Example',
    description = 'Running through PR Bridge'
})`},
      {"id":"providers","title":{"pt":"Providers e Expansão","en":"Providers and Expansion"},"text":{"pt":"O PR Bridge 1.4.16 separa contratos públicos (`pr_lib.*`) de adaptadores selecionados por categoria. Para ampliar a base, mapeie o recurso de destino em ConfigBridge e implemente o adapter na pasta correspondente, mantendo a mesma assinatura e os mesmos retornos do contrato. A ordem da lista define prioridade; um provider instalado não significa que todas as funções são suportadas.","en":"PR Bridge 1.4.16 keeps stable public contracts (`pr_lib.*`) separate from provider-specific adapters. Map the resource in ConfigBridge and implement an adapter matching the public signature and return contract. List order defines priority; a started provider does not imply full API coverage."},"cards":[["Frameworks","QBX, QB, ESX, ND, Ox, TMC e adaptadores customizados; dados, identidade, jobs e sessões."],["Inventários","Ox, QB, PS, TGIANN, Core, Quasar e outros; itens, metadata, stash e compatibilidade."],["Banco de dados","OxMySQL, ghmattimysql e mysql-async; consultas normalizadas no servidor."],["Alvos e UI","Target nativo, Ox, QB, Core Focus; menus, notificações, progressbars, text UI."],["Serviços externos","Banco/sociedade, telefone, clima, combustível e chaves de veículos."],["Compatibilidade","Aliases ox_lib, ox_target, es_extended, qb-core e qbx_core exigem cuidado com provides estáticos."]],"cardsEn":[["Frameworks","QBX, QB, ESX, ND, Ox, TMC, and custom adapters for player data, identity, jobs, and sessions."],["Inventories","Ox, QB, PS, TGIANN, Core, Quasar, and others: items, metadata, stashes, and compatibility."],["Databases","OxMySQL, ghmattimysql, and mysql-async with normalized server-side queries."],["Targeting and UI","Native Target, Ox, QB, and Core Focus: menus, notifications, progress bars, and text UI."],["External services","Banking/societies, phones, weather, fuel, and vehicle keys."],["Compatibility","Static aliases for ox_lib, ox_target, es_extended, qb-core and qbx_core must be managed carefully."]],"note":{"pt":"Regra importante: Config.Framework define o backend nativo; Config.compatFramework seleciona o destino da fachada ESX. Config.compatServices declara operações auxiliares ausentes no provider. Não substitua AddItems (registro de definições) por AddItem (entrega ao jogador), nem trate um fallback não suportado como sucesso.","en":"Important: Config.Framework selects the native backend; Config.compatFramework selects the ESX facade destination. Config.compatServices adds genuinely missing service operations. AddItems (definition registration) is not AddItem (player inventory delivery); unsupported operations should not report fake success."}},
      {"id":"provider-appearance","title":{"pt":"Forge Appearance: integração por provider","en":"Forge Appearance: provider integration"},"text":{"pt":"A versão 1.4.8 expõe pr_lib.appearance como uma fachada lazy que encaminha operações a forge-appearance quando o resource está iniciado. A fachada não implementa visual, tatuagens ou salvamento por conta própria; ela delega aos exports reais do provider. getProvider() retorna o nome do resource ou nil; demais métodos retornam nil, 'appearance_provider_unavailable' se estiver ausente. As assinaturas dos métodos delegados pertencem ao contrato de forge-appearance.","en":"Version 1.4.8 exposes pr_lib.appearance as a lazy facade for forge-appearance. The bridge does not implement appearance rendering or persistence itself; it forwards calls to the provider. getProvider() returns the resource name or nil; other methods return nil, 'appearance_provider_unavailable' when missing. Forwarded method signatures belong to forge-appearance."},"code":"-- client.lua: verifique a existência antes de solicitar a aparência\nlocal provider = pr_lib.appearance.getProvider()\nprint('Provider:', provider)\n\nif provider then\n    local ped = PlayerPedId()\n    local result, err = pr_lib.appearance.getPedAppearance(ped)\n    print('Appearance:', result, err)\nend","note":{"pt":"No catálogo, filtre pelo módulo appearance e pelas tags provider, client e server. Operações de tatuagem, roupas e customização dependem da versão dos exports do forge-appearance.","en":"Filter the catalog by appearance/provider and client/server. Tattoos, outfits and customization depend on the installed forge-appearance exports."}},
      {"id":"provider-library","title":{"pt":"Biblioteca canônica e coleções reutilizáveis","en":"Canonical library and reusable collections"},"text":{"pt":"A camada pr_lib.library carrega módulos sob demanda, sem importar ox_lib nem inicializar adapters desnecessários. pr_lib.collections expõe classes de array, map, set, heap, lru, ringbuffer e selector. Objetos são construídos com :new e seus métodos de instância usam dois-pontos; para operações pontuais, consulte as tags da classe correspondente no catálogo.","en":"pr_lib.library lazily loads modules without importing ox_lib or initializing unrelated adapters. pr_lib.collections provides array, map, set, heap, lru, ringbuffer and selector classes. Instances use :new and colon method invocation; use the catalog's class tags for individual methods."},"code":"-- shared.lua: construir uma coleção e consumir seu resultado\nlocal list = pr_lib.collections.array:new(10, 20, 30)\nlocal filtered = list:filter(function(item)\n    return item >= 20\nend)\nprint('Array filtrado:', filtered)\n\nlocal registry = pr_lib.collections.map:new({ online = true })\nlocal result = registry:get('online')\nprint('Status registrado:', result)","note":{"pt":"A API de classes não deve ser confundida com um export FiveM separado. Métodos pertencem a instâncias criadas a partir da biblioteca do consumidor.","en":"These classes are not standalone FiveM exports; methods belong to objects built from the consumer-owned library."}},
      {"id":"provider-selection","title":{"pt":"Detecção e prioridade de providers","en":"Provider discovery and priority"},"text":{"pt":"O bridge lê ConfigBridge.<categoria> na ordem apresentada e identifica o primeiro recurso elegível. Para customizar, insira uma entrada com resource e folder correspondentes ao nome do recurso FiveM e à pasta real do adapter. Prefira garantir que o provider carregou antes do bridge.","en":"Provider selection reads ConfigBridge.<category> in order. Each entry has resource (FiveM resource) and folder (adapter path); add a compatible adapter and order entries by preference. Start dependencies before the bridge."},"code":"-- bridge/config.lua (trecho ilustrativo de configuração)\nConfigBridge.frameworks = {\n    { resource = 'qbx_core', folder = 'qbx' },\n    { resource = 'qb-core', folder = 'qb' },\n    { resource = 'es_extended', folder = 'esx' },\n    { resource = 'meu_framework', folder = 'custom' },\n}\n\nConfigBridge.inventories = {\n    { resource = 'ox_inventory', folder = 'ox' },\n    { resource = 'qb-inventory', folder = 'qb' },\n}\n\n-- Config.Framework = 'auto'   -- backend nativo\n-- Config.Database = 'auto'  -- provider SQL\n-- Config.Target = 'native'  -- target embutido","steps":{"pt":["Identifique qual categoria o serviço expõe (framework, inventory, banking, target, weather etc).","Implemente o contrato exigido em bridge/<categoria>/<folder>/client.lua e/ou server.lua, conforme o contexto.","Cadastre { resource, folder } em ConfigBridge e defina a prioridade.","Inicie o recurso provider antes do pr_bridge; confirme no console/F8 a seleção.","Teste cada método usado pelo consumidor, inclusive falha do provider e reinício."],"en":["Identify the provider category.","Implement the required contract in bridge/<category>/<folder>/client.lua and/or server.lua.","Add { resource, folder } in ConfigBridge with suitable priority.","Start the provider before pr_bridge and verify selection.","Test every consumed method, missing-provider cases and restarts."]}},
      {"id":"provider-framework","title":{"pt":"Framework: chamadas, parâmetros e retornos","en":"Framework: calls, parameters and returns"},"text":{"pt":"Os métodos de framework mudam de contexto: funções de jogador no servidor recebem source; chamadas ao personagem local no client normalmente não recebem source. A saída pode ser nil se o jogador não está ativo, o provider não possui dado ou o adaptador não implementa a operação. Use sempre os contratos de GetPlayer e GetPlayerData do provider efetivo.","en":"Framework calls depend on execution side: server operations typically receive source, whereas local client queries generally do not. A result may be nil when the player is unavailable or a provider cannot supply the operation."},"code":"-- server.lua: consulta explícita ao jogador do evento\nRegisterCommand('bridge_player', function(source)\n    if source <= 0 then return end\n\n    local result = pr_lib.framework.GetPlayer(source)\n    print('GetPlayer:', result)\n\n    if result then\n        local data = pr_lib.framework.GetPlayerData(source)\n        print('GetPlayerData:', data and json.encode(data) or 'nil')\n    end\nend, false)\n\n-- client.lua: sem source de outro jogador\nlocal result = pr_lib.framework.GetPlayer()\nprint('GetPlayer (client):', result)"},
      {"id":"provider-inventory","title":{"pt":"Inventários: funções e semântica de itens","en":"Inventory contracts and item semantics"},"text":{"pt":"O inventário escolhido é independente do framework. Para listar/adicionar/remover itens, use os métodos padronizados disponíveis para o provider ativo. Diferenças de metadata, capacidade, slots e itens registráveis exigem normalização; não force ox_inventory apenas porque o recurso está instalado.","en":"Inventory selection is independent from framework selection. Item listing, insertion and removal must use supported normalized methods for the active provider. Metadata, capacity, slots and definition registration require careful adaptation; do not silently use Ox for another selected backend."},"code":"-- server.lua: chamada pela fachada de framework, com source válido\nRegisterCommand('bridge_item', function(source)\n    if source <= 0 then return end\n\n    local item = 'water'\n    local quantity = 1\n    local allowed = pr_lib.framework.CanCarryItem(source, item, quantity)\n    print('Pode carregar:', allowed)\n\n    if allowed then\n        local result = pr_lib.framework.AddItem(source, item, quantity)\n        print('Item adicionado:', result)\n    end\nend, false)","note":{"pt":"O exemplo utiliza métodos do framework, sujeito à implementação do adapter. No catálogo de API, filtre `inventory` e `server` para encontrar métodos próprios do inventário com as assinaturas respectivas.","en":"This example uses framework adapter methods and depends on backend support. Filter the API catalog by `inventory` and `server` for inventory-specific signatures."}},
      {"id":"provider-facades","title":{"pt":"Fachadas ESX/QB/QBX e mapeamento de compatibilidade","en":"ESX/QB/QBX facades and routing"},"text":{"pt":"Em 1.4.8, fxmanifest.lua declara aliases estáticos (`provide`) para ox_lib, ox_target, es_extended, qb-core e qbx_core. Esses aliases não podem ser ligados/desligados por Lua em runtime. Ao utilizar os recursos originais, remova/comente o alias correspondente no manifest, evitando que duas implementações disputem a mesma identidade. A fachada ESX é parcial e retorna falhas explícitas para contratos sem equivalente.","en":"The 1.4.8 manifest statically declares `provide` identities for ox_lib, ox_target, es_extended, qb-core and qbx_core. Lua runtime settings cannot remove those aliases. Disable conflicting provides when running the originals. The ESX facade is partial and reports unsupported contracts explicitly."},"code":"-- bridge/config.lua — destino do compat ESX\nConfig.compatFramework = 'forge' -- automático / backend nativo detectado\nConfig.compatQBCore = true\nConfig.compatESXAccounts = { money = 'cash', bank = 'bank' }\nConfig.compatESXComponentItems = {}\n\n-- server.lua: seleção de contrato específico para consumidor\nlocal selected = pr_lib.frameworkRouting.select({ 'qb', 'esx' })\nprint('Rota selecionada:', selected)","note":{"pt":"Consulte `bridge/frameworks/COMPAT.md` e `bridge/compat/FRAMEWORK_ROUTING.md` no repositório. `GetResourceState` isolado não distingue necessariamente um alias `provide` de um core real.","en":"Refer to `bridge/frameworks/COMPAT.md` and `bridge/compat/FRAMEWORK_ROUTING.md`. `GetResourceState` alone cannot reliably distinguish a `provide` alias from a real core."}},
      {"id":"provider-services","title":{"pt":"Operações ausentes: compatServices","en":"Missing operations: compatServices"},"text":{"pt":"Para operações sem equivalente real, Config.compatServices permite delegar a um serviço auxiliar explicitamente configurado por {resource, export}. false desativa o serviço. O contrato exige que o export implementado tenha os mesmos parâmetros, retorno e comportamento esperado, inclusive permissões, persistência e side effects. O bridge não transforma uma operação inexistente em sucesso.","en":"When the native backend lacks an operation, Config.compatServices can delegate to a declared {resource, export} service. `false` disables an operation. The supplied export must implement the expected signature, return values, authorization and persistence; the bridge must not pretend an unsupported operation succeeded."},"code":"-- bridge/config.lua — exemplo de provider auxiliar\nConfig.compatServices = {\n    frameworks = {\n        -- Exemplo: habilite somente se o export existir\n        -- CreateJob = { resource = 'meu_servico', export = 'CreateJob' },\n        -- getPlayTime = false,\n    },\n    inventories = {\n        -- AddItems = { resource = 'meu_inventario', export = 'RegisterDefinitions' },\n    },\n}\n\n-- Garantia: AddItems registra DEFINIÇÕES; AddItem entrega item ao player.","steps":{"pt":["Localize a operação não suportada e seu contrato em bridge/frameworks/COMPAT.md.","Implemente um export real com os parâmetros e retornos esperados.","Aponte Config.compatServices para o recurso/exports ou defina false.","Teste indisponibilidade e reinício do serviço, sem respostas de sucesso falsas."],"en":["Locate the unsupported operation in bridge/frameworks/COMPAT.md.","Implement a real export matching parameters and return values.","Map it in Config.compatServices or disable it with false.","Test missing/restarted services and avoid false success."]}},
      {"id":"provider-target","title":{"pt":"Target nativo e expansão por adapters","en":"Native Target and adapter expansion"},"text":{"pt":"A opção Config.Target = 'native' utiliza o target embutido. ConfigBridge.targets ainda permite Ox, QB e Core Focus, conforme providers iniciados. As opções de interação dependem do contrato addLocalEntity/addBoxZone do provider selecionado, inclusive distância, grupos, bones, filtros e callbacks. Controle o ciclo de vida das zonas/entidades no stop do consumidor.","en":"Config.Target = 'native' selects the built-in target. ConfigBridge.targets can route to Ox, QB or Core Focus based on availability. Interaction options vary by provider and require matching distance/groups/bones/filter/callback contracts. Clean up registered zones and entities on consumer shutdown."},"code":"-- client.lua: constrói zona de interação e mantém seu handle\nlocal zoneId = pr_lib.target.addBoxZone({\n    name = 'garage:desk',\n    coords = vector3(-56.0, -1096.0, 26.4),\n    size = vector3(2.0, 2.0, 2.0),\n    rotation = 25.0,\n    debug = false,\n    options = {{\n        name = 'garage:open',\n        label = 'Abrir garagem',\n        icon = 'fa-solid fa-car',\n        onSelect = function(data)\n            print('Interação selecionada:', data and data.entity)\n        end\n    }}\n})\nprint('Zona criada:', zoneId)"},
      {"id":"provider-database","title":{"pt":"Database e tratamento de retorno","en":"Database and return handling"},"text":{"pt":"As APIs SQL são server-side e o driver é selecionado por Config.Database (auto ou provider explícito), com adaptadores oxmysql, ghmattimysql e mysql-async. Distingua query (linhas), single (linha), scalar (valor), insert (id) e update (linhas afetadas), e use placeholders com parâmetros para evitar interpolação SQL.","en":"SQL APIs are server-side. Config.Database selects auto or a specific adapter (oxmysql, ghmattimysql, mysql-async). Distinguish rows, single row, scalar, inserted ID, and affected row count; always parameterize queries."},"code":"-- server.lua: consulta parametrizada\nlocal plate = 'ABC1234'\nlocal rows = pr_lib.db.query(\n    'SELECT plate, owner FROM player_vehicles WHERE plate = ?',\n    { plate }\n)\nprint('Linhas encontradas:', rows and #rows or 0)\n\nlocal single = pr_lib.db.single(\n    'SELECT plate FROM player_vehicles WHERE plate = ?',\n    { plate }\n)\nprint('Registro:', single and single.plate or 'nil')","note":{"pt":"Nomes de tabela e campos dependem do banco da sua base. Este exemplo não cria tabelas nem presume que player_vehicles exista em qualquer framework.","en":"Table names depend on your server schema; this does not create tables or assume player_vehicles exists everywhere."}},
      {"id":"provider-availability","title":{"pt":"Disponibilidade, contexto e limites","en":"Availability, context and limitations"},"text":{"pt":"Nem todo método existe em todo adapter. A página Catálogo da API indica contexto, parâmetros, tags e caminho do módulo. Prefira consultar o retorno real e tratar nil/false. APIs opt-in (emotes, prison, police, doorlock) precisam de import explícito: aparecer no catálogo não significa que o módulo seja inicializado automaticamente.","en":"Not every provider supports every method. The API Catalog lists context, parameters, tags and source. Handle nil/false and import opt-in modules explicitly (emotes, prison, police, doorlock); listing an API does not mean it loads automatically."},"code":"-- Exemplo: módulo opt-in server-side\nlocal doorlock = pr_lib.loadModule('@pr_bridge/bridge/doorlock/server')\nif doorlock and type(doorlock.catalog) == 'function' then\n    local result = doorlock.catalog()\n    print('Catálogo de portas:', result and json.encode(result) or 'nil')\nend\n\n-- Exemplo: contrato normalizado e resultado explícito\nlocal result = pr_lib.framework.GetPlayer()\nprint('GetPlayer:', result)","note":{"pt":"A função `GetPlayer()` sem source é usada no cliente; a versão do servidor recebe source. Filtros de tags preservam termos cadastrados e combinam todas as tags selecionadas (lógica AND).","en":"`GetPlayer()` without source is the client form; the server version needs source. Tag filters keep the documented terms and require all selected tags (AND)."}}
    ]
  },

  pr_mileage: {
    "name": "PR Mileage",
    "code": "pr_mileage",
    "repo": "https://github.com/Pierremoraes-ofc/pr_mileage",
    "category": {
      "pt": "Hobby • Vehicle Simulation",
      "en": "Hobby • Vehicle Simulation"
    },
    "lead": {
      "pt": "Simulador veicular de odômetro, histórico mecânico e desgaste progressivo para FiveM. O sistema mede a distância realmente percorrida, mantém o odômetro em banco/State Bag, registra cada peça por placa com quilometragem de instalação e durabilidade própria e transforma o desgaste em sintomas físicos, visuais e mecânicos.",
      "en": "FiveM vehicle simulator for odometer data, mechanical history and progressive component wear. It measures actual traveled distance, keeps mileage in database/State Bags, records each installed part by plate with installation mileage and individual durability, and turns wear into physical, visual and mechanical symptoms."
    },
    "facts": [
      [
        "Version",
        "2.3.2"
      ],
      [
        "Parts",
        "62"
      ],
      [
        "Wear effects",
        "16"
      ],
      [
        "Runtime",
        "DB + State Bags"
      ],
      [
        "Mileage loop",
        "1 s"
      ],
      [
        "Wear loop",
        "5 s"
      ],
      [
        "Frameworks",
        "ND / ox_core / ESX / QBX / QB"
      ]
    ],
    "sections": [
      {
        "id": "overview",
        "title": {
          "pt": "Visão geral",
          "en": "Overview"
        },
        "text": {
          "pt": "O PR Mileage não trata quilometragem apenas como um número para HUD. O odômetro é a base de uma camada de simulação mecânica: o veículo acumula distância, a quilometragem fica disponível em runtime pela State Bag vehicleMileage, peças registradas guardam em que KM foram instaladas e a vida restante é calculada a partir do uso real do carro.",
          "en": "PR Mileage does not treat mileage as a HUD-only number. Odometer data drives a mechanical simulation layer: the vehicle accumulates real distance, runtime mileage is exposed through the vehicleMileage State Bag, installed parts remember the odometer at installation and remaining life is derived from actual use."
        },
        "cards": [
          [
            "Odômetro real",
            "Distância é calculada pelo deslocamento entre coordenadas sucessivas do veículo, não por um contador artificial de tempo."
          ],
          [
            "State Bag",
            "vehicleMileage replica o odômetro atual para HUDs, peças e outros resources sem polling SQL contínuo."
          ],
          [
            "Peças por placa",
            "vehicle_parts mantém uma linha por plate + part com stage, installed_km, durability, installer e datas."
          ],
          [
            "Durabilidade individual",
            "Cada instalação sorteia uma vida útil entre durability.min e durability.max."
          ],
          [
            "Sintomas progressivos",
            "Uma peça pode apresentar vários sintomas em diferentes percentuais de vida restante."
          ],
          [
            "Física e imersão",
            "Falhas podem alterar handling, direção, motor, pneus, luzes, RPM, câmera, partículas e forças físicas."
          ]
        ]
      },
      {
        "id": "architecture",
        "title": {
          "pt": "Arquitetura do sistema",
          "en": "System architecture"
        },
        "text": {
          "pt": "O resource separa rastreamento do odômetro, persistência de peças e aplicação dos sintomas. Essa divisão evita salvar desgaste de cada peça a cada tick: o desgaste é derivado de vehicle_km - installed_km.",
          "en": "The resource separates odometer tracking, part persistence and symptom application. This avoids saving every component wear value every tick: wear is derived from vehicle_km - installed_km."
        },
        "code": "VEÍCULO EM MOVIMENTO\n        ↓\nclient/client.lua\nmede distância real\n        ↓\nState Bag: vehicleMileage\n        ↓\nserver/server.lua\nDB (veículo do player) / RAM (veículo de rua)\n        ↓\nclient/cl_parts.lua\ncarrega vehicle_parts\n        ↓\ncurrent_km = vehicle_km - installed_km\n        ↓\nclient/cl_wear.lua\nresolve sintoma ativo\n        ↓\nhandling / motor / partículas / pneus / direção / câmera"
      },
      {
        "id": "installation",
        "title": {
          "pt": "Instalação e dependências",
          "en": "Installation & dependencies"
        },
        "text": {
          "pt": "O fxmanifest atual declara oxmysql e ox_lib como dependências. main.lua detecta automaticamente o framework ativo para descobrir a tabela de veículos e a coluna de proprietário.",
          "en": "The current fxmanifest declares oxmysql and ox_lib as dependencies. main.lua automatically detects the active framework to determine the owned-vehicle table and owner column."
        },
        "table": {
          "headers": [
            "Framework detectado",
            "Tabela de veículos",
            "Coluna do proprietário"
          ],
          "rows": [
            [
              "ND_Core",
              "player_vehicles",
              "citizenid"
            ],
            [
              "ox_core",
              "vehicles",
              "charId"
            ],
            [
              "es_extended",
              "owned_vehicles",
              "owner"
            ],
            [
              "qbx-core",
              "player_vehicles",
              "citizenid"
            ],
            [
              "qb-core",
              "player_vehicles",
              "citizenid"
            ],
            [
              "Fallback",
              "player_vehicles",
              "citizenid"
            ]
          ]
        },
        "code": "ensure oxmysql\nensure ox_lib\nensure pr_mileage"
      },
      {
        "id": "odometer",
        "title": {
          "pt": "Como o odômetro é calculado",
          "en": "How the odometer is calculated"
        },
        "text": {
          "pt": "O loop do odômetro roda a cada segundo, apenas para o motorista. A distância em metros entre a posição anterior e a atual é convertida para quilômetros. O sistema só soma distância quando o veículo está com todas as rodas no chão e fora d'água.",
          "en": "The odometer loop runs once per second and only for the driver. Distance in meters between previous and current position is converted to kilometers. Distance only accumulates while the vehicle is on all wheels and outside water."
        },
        "steps": {
          "pt": [
            "Verifica se existe veículo em cache e se o player ocupa o banco do motorista.",
            "Ignora classes configuradas em Config.IgnoredClasses.",
            "Resolve a origem da placa: DB para veículo persistente, RAM para veículo de rua ou nova placa.",
            "Calcula #(lastLocation - GetEntityCoords(vehicle)).",
            "Converte metros para quilômetros.",
            "Atualiza vehicleMileage quando o valor arredondado para 0,1 km muda.",
            "Envia novo save ao servidor quando a diferença atinge Config.SaveThreshold."
          ],
          "en": [
            "Verify cached vehicle and driver seat.",
            "Skip classes configured in Config.IgnoredClasses.",
            "Resolve plate origin: DB, street RAM or a new plate.",
            "Calculate #(lastLocation - GetEntityCoords(vehicle)).",
            "Convert meters into kilometers.",
            "Update vehicleMileage whenever the 0.1 km rounded value changes.",
            "Save server-side when Config.SaveThreshold is reached."
          ]
        },
        "code": "local dist = #(lastLocation - GetEntityCoords(vehicle))\ncurrentMileage = currentMileage + (dist / 1000.0)\n\nlocal rounded = tonumber(string.format('%.1f', currentMileage))\nEntity(vehicle).state:set('vehicleMileage', rounded, true)"
      },
      {
        "id": "persistence",
        "title": {
          "pt": "DB, State Bags e veículos de rua",
          "en": "DB, State Bags & street vehicles"
        },
        "text": {
          "pt": "Veículos pertencentes a players salvam mileage na tabela detectada do framework. Veículos de rua, que não existem nessa tabela, recebem histórico temporário em RAM no servidor. A State Bag mantém o valor mais recente na entity e o SQL possui proteção contra regressão de odômetro.",
          "en": "Player-owned vehicles persist mileage in the framework vehicle table. Street vehicles not present there keep session history in server RAM. The State Bag carries the latest entity value and SQL prevents odometer regression."
        },
        "table": {
          "headers": [
            "Camada",
            "Responsabilidade",
            "Persistência"
          ],
          "rows": [
            [
              "vehicles.mileage",
              "Odômetro de veículos registrados",
              "Banco"
            ],
            [
              "vehicleMileage",
              "Odômetro atual da entity",
              "State Bag replicada"
            ],
            [
              "worldVehicles",
              "KM de placas sem registro persistente",
              "RAM do servidor"
            ],
            [
              "vehicle_parts",
              "Histórico de peças instaladas",
              "Banco"
            ]
          ]
        },
        "note": {
          "pt": "writeToDB() só atualiza quando o novo mileage é maior que o salvo. Isso evita que um client com estado antigo faça o odômetro voltar.",
          "en": "writeToDB() only updates when the new mileage is greater than the stored value, preventing stale clients from rolling the odometer backward."
        }
      },
      {
        "id": "fresh-street",
        "title": {
          "pt": "Veículo zero KM e quilometragem de rua",
          "en": "Zero-KM & street mileage"
        },
        "text": {
          "pt": "Veículos marcados como fresh começam em 0 km. Placas novas que não pertencem a player recebem uma quilometragem aleatória por classe, tornando carros de rua mais críveis. Hooks atuais incluem eventos de ESX garages, compra ESX, QBCore spawn, qb-garages, ox_garage e o evento pr_mileage:fresh.",
          "en": "Vehicles marked fresh start at 0 km. New street plates receive class-based randomized mileage for believable world vehicles. Current hooks include ESX garages/purchase, QBCore spawn, qb-garages, ox_garage and pr_mileage:fresh."
        },
        "code": "-- marcar manualmente a entity recém-entregue\nexports['pr_mileage']:markFresh(vehicle)\n\n-- alternativa\nTriggerEvent('pr_mileage:fresh', vehicle)\n\n-- server: zerar a placa persistente\nexports['pr_mileage']:resetMileage(plate)"
      },
      {
        "id": "wear-math",
        "title": {
          "pt": "Matemática do desgaste",
          "en": "Wear mathematics"
        },
        "text": {
          "pt": "A tabela vehicle_parts não precisa receber atualização contínua do desgaste. Basta registrar a quilometragem da instalação e a durabilidade total. O estado atual é reconstruído usando o odômetro do carro.",
          "en": "vehicle_parts does not need continuous wear writes. It stores installation mileage and total durability; current condition is reconstructed from vehicle odometer."
        },
        "code": "current_km   = floor(vehicle_km) - floor(installed_km)\nremaining_km = max(durability - current_km, 0)\nratio        = remaining_km / durability\npercent      = ratio * 100",
        "table": {
          "headers": [
            "Exemplo",
            "Valor"
          ],
          "rows": [
            [
              "Odômetro atual",
              "80.000 km"
            ],
            [
              "Peça instalada em",
              "60.000 km"
            ],
            [
              "KM rodados pela peça",
              "20.000 km"
            ],
            [
              "Durabilidade sorteada",
              "50.000 km"
            ],
            [
              "KM restantes",
              "30.000 km"
            ],
            [
              "Vida restante",
              "60%"
            ]
          ]
        }
      },
      {
        "id": "status",
        "title": {
          "pt": "Status e thresholds",
          "en": "Status & thresholds"
        },
        "text": {
          "pt": "WearConfig separa o status de saúde da aplicação física de sintomas. Com a configuração atual, 100% é Boa, entre 30% e abaixo de 100% é Razoável e abaixo de 30% é Ruim.",
          "en": "WearConfig separates health labels from physical symptom activation. With the current settings, 100% is Good, 30% to below 100% is Fair and below 30% is Bad."
        },
        "table": {
          "headers": [
            "Faixa",
            "Status",
            "Efeitos físicos"
          ],
          "rows": [
            [
              "100%",
              "Boa",
              "Não"
            ],
            [
              "30% até 99,9%",
              "Razoável",
              "Não"
            ],
            [
              "Abaixo de 30%",
              "Ruim",
              "Pode ativar sintomas"
            ]
          ]
        },
        "note": {
          "pt": "O resolver atual de sintomas só considera definições cujo threshold seja menor que 0.30. Portanto, um sintoma definido em threshold = 0.40 pode existir como informação de configuração, mas não será aplicado fisicamente pelo cl_wear.lua atual.",
          "en": "The current symptom resolver only considers definitions with threshold below 0.30. A symptom configured at threshold = 0.40 may exist in configuration, but current cl_wear.lua will not physically apply it."
        }
      },
      {
        "id": "parts-catalog",
        "title": {
          "pt": "Catálogo atual de 62 peças",
          "en": "Current 62-part catalog"
        },
        "text": {
          "pt": "config/parts_consumable.lua contém 62 definições. O catálogo mistura sensores, consumíveis, manutenção, suspensão, pneus, freios, turbo e componentes especiais.",
          "en": "config/parts_consumable.lua contains 62 definitions spanning sensors, consumables, maintenance, suspension, tyres, brakes, turbo and special components."
        },
        "table": {
          "headers": [
            "Grupo",
            "Exemplos"
          ],
          "rows": [
            [
              "Sensores",
              "sensor_maf, sensor_map, sensor_iat, sensor_tps, sensor_ckp, sensor_cmp, sensor_ect, sensor_o2_pre, sensor_egt"
            ],
            [
              "Motor/manutenção",
              "oleo_motor, filtro_oleo, filtro_ar, filtro_combustivel, vela_ignicao, bobina_ignicao, correia_dentada"
            ],
            [
              "Arrefecimento",
              "bomba_agua, mangueiras_radiador, ventoinha_airforce_fan_quebrada"
            ],
            [
              "Suspensão",
              "amortecedor, mola, bucha, bandeja, pivo, barra_estabilizadora, bieleta"
            ],
            [
              "Pneus",
              "tire_common, tire_street, tire_sport, tire_race, tire_semislick, tire_slick, tire_drift, tire_touring"
            ],
            [
              "Freios",
              "brake_level_1..4, disco_freio, fluido_freio, pastilha_freio"
            ],
            [
              "Performance",
              "turbo_garret_1..4, nitro_kit, bobina_pro_race"
            ]
          ]
        }
      },
      {
        "id": "create-part",
        "title": {
          "pt": "Criando uma peça do zero",
          "en": "Creating a part from scratch"
        },
        "text": {
          "pt": "Para participar do desgaste interno, a peça precisa existir em Parts.Items. labelItem é o nome humano, durability define a faixa de vida útil em KM e symptoms descreve os estados de falha. O stage não fica na definição: ele é informado quando a peça é instalada.",
          "en": "To participate in internal wear simulation, a part must exist in Parts.Items. labelItem is the human label, durability defines its KM service-life range and symptoms describes failure states. stage is supplied at installation rather than stored in the definition."
        },
        "code": "Parts.Items['filtro_ar_premium'] = {\n    labelItem = 'Filtro de Ar Premium',\n\n    -- A vida final é sorteada no momento da instalação\n    durability = {\n        min = 18000,\n        max = 26000\n    },\n\n    symptoms = {}\n}"
      },
      {
        "id": "symptom-basic",
        "title": {
          "pt": "Criando um sintoma para uma peça",
          "en": "Creating a symptom"
        },
        "text": {
          "pt": "threshold representa a porcentagem RESTANTE que ativa o sintoma. Ex.: 0.25 significa 25% de vida restante ou menos. Como o resolver atual só aplica thresholds abaixo de 0.30, use valores como 0.25, 0.15, 0.05 para sintomas físicos.",
          "en": "threshold represents REMAINING life ratio. 0.25 means 25% life remaining or less. Since the current resolver only applies thresholds below 0.30, values such as 0.25, 0.15 and 0.05 are appropriate for physical symptoms."
        },
        "code": "Parts.Items['filtro_ar_premium'] = {\n    labelItem = 'Filtro de Ar Premium',\n    durability = { min = 18000, max = 26000 },\n\n    symptoms = {\n        {\n            threshold = 0.25, -- ativa com <= 25% restante\n            label = 'Filtro saturado',\n            effects = {\n                {\n                    type = 'shake_cam',\n                    params = {\n                        type = 'ROAD_VIBRATION_SHAKE',\n                        speed = 40,\n                        intensity = 0.04\n                    }\n                },\n                {\n                    type = 'stall',\n                    params = { chance = 0.03 }\n                }\n            }\n        }\n    }\n}"
      },
      {
        "id": "symptom-progressive",
        "title": {
          "pt": "Exemplo de falha progressiva em 3 estágios",
          "en": "Three-stage progressive failure"
        },
        "text": {
          "pt": "Uma peça pode ter vários sintomas. O resolver escolhe o sintoma ativo mais severo compatível com a vida restante. No exemplo, a mangueira começa vazando levemente em 25%, piora em 12% e chega à condição crítica em 4%.",
          "en": "A part may contain multiple symptoms. The resolver selects the most severe active symptom compatible with remaining life. This hose starts leaking at 25%, worsens at 12% and becomes critical at 4%."
        },
        "code": "Parts.Items['mangueira_coolant_custom'] = {\n    labelItem = 'Mangueira de Arrefecimento Reforçada',\n    durability = { min = 45000, max = 70000 },\n\n    symptoms = {\n        {\n            threshold = 0.25,\n            label = 'Pequeno vazamento de arrefecimento',\n            effects = {\n                { type = 'particle', params = {\n                    dict = 'core',\n                    name = 'ent_sht_steam',\n                    bone = Parts.VehicleBones.motor,\n                    scale = 0.30\n                }},\n                { type = 'engine_health', params = { value = 800 } }\n            }\n        },\n        {\n            threshold = 0.12,\n            label = 'Vazamento severo',\n            effects = {\n                { type = 'particle', params = {\n                    dict = 'core',\n                    name = 'ent_amb_smoke_engine',\n                    bone = Parts.VehicleBones.motor,\n                    scale = 0.55\n                }},\n                { type = 'engine_health', params = { value = 500 } },\n                { type = 'stall', params = { chance = 0.08 } }\n            }\n        },\n        {\n            threshold = 0.04,\n            label = 'Mangueira rompida — superaquecimento crítico',\n            effects = {\n                { type = 'particle', params = {\n                    dict = 'core',\n                    name = 'ent_amb_smoke_engine',\n                    bone = Parts.VehicleBones.motor,\n                    scale = 0.85\n                }},\n                { type = 'engine_health', params = { value = 180 } },\n                { type = 'stall', params = { chance = 0.35 } }\n            }\n        }\n    }\n}"
      },
      {
        "id": "symptom-brakes",
        "title": {
          "pt": "Exemplo — freio perdendo eficiência",
          "en": "Example — brake degradation"
        },
        "text": {
          "pt": "handling_float permite degradar propriedades reais do CHandlingData. O exemplo reduz fBrakeForce somente acima da velocidade configurada e combina vibração para tornar a falha perceptível.",
          "en": "handling_float can degrade real CHandlingData properties. This example reduces fBrakeForce only above the configured speed and adds camera vibration for perceptible feedback."
        },
        "code": "Parts.Items['pastilha_ceramica_custom'] = {\n    labelItem = 'Pastilha Cerâmica Custom',\n    durability = { min = 28000, max = 42000 },\n    symptoms = {\n        {\n            threshold = 0.25,\n            label = 'Frenagem perdendo eficiência',\n            effects = {\n                { type = 'handling_float', params = {\n                    field = 'fBrakeForce',\n                    value = 0.52,\n                    speed = 10\n                }},\n                { type = 'shake_cam', params = {\n                    type = 'ROAD_VIBRATION_SHAKE',\n                    intensity = 0.04,\n                    speed = 40\n                }}\n            }\n        },\n        {\n            threshold = 0.06,\n            label = 'Pastilha no limite',\n            effects = {\n                { type = 'handling_float', params = {\n                    field = 'fBrakeForce',\n                    value = 0.30,\n                    speed = 5\n                }}\n            }\n        }\n    }\n}"
      },
      {
        "id": "symptom-tyre",
        "title": {
          "pt": "Exemplo — pneu com perda de estabilidade e estouro",
          "en": "Example — tyre instability & blowout"
        },
        "text": {
          "pt": "Pneus podem combinar handling, força lateral e tyre_burst. Quando wheel é nil, o applier escolhe uma roda aleatória entre 0 e 3.",
          "en": "Tyres can combine handling changes, lateral force and tyre_burst. When wheel is nil the applier selects a random wheel from 0 to 3."
        },
        "code": "Parts.Items['tire_endurance_custom'] = {\n    labelItem = 'Pneu Endurance',\n    durability = { min = 55000, max = 80000 },\n    symptoms = {\n        {\n            threshold = 0.20,\n            label = 'Aderência reduzida',\n            effects = {\n                { type = 'handling_float', params = {\n                    field = 'fTractionLossMult',\n                    value = 1.30,\n                    speed = 30\n                }},\n                { type = 'lateral_force', params = {\n                    value = 0.08,\n                    speed = 60\n                }}\n            }\n        },\n        {\n            threshold = 0.03,\n            label = 'Carcaça comprometida',\n            effects = {\n                { type = 'tyre_burst', params = { wheel = nil } },\n                { type = 'lateral_force', params = {\n                    value = 0.20,\n                    speed = 25\n                }}\n            }\n        }\n    }\n}"
      },
      {
        "id": "effects-reference",
        "title": {
          "pt": "Referência dos 16 efeitos",
          "en": "16-effect reference"
        },
        "table": {
          "headers": [
            "Effect",
            "Parâmetros principais",
            "Resultado"
          ],
          "rows": [
            [
              "particle",
              "dict, name, bone, scale, offset",
              "Partícula loopada presa ao bone do veículo"
            ],
            [
              "engine_health",
              "value",
              "Limita a saúde do motor ao valor configurado"
            ],
            [
              "power_mult",
              "value",
              "Multiplicador/integração de potência; toggle global atual false"
            ],
            [
              "torque_mult",
              "value",
              "Multiplicador/integração de torque; toggle global atual false"
            ],
            [
              "undriveable",
              "value",
              "Torna o veículo dirigível ou não"
            ],
            [
              "engine_on",
              "value",
              "Liga/desliga o motor"
            ],
            [
              "shake_cam",
              "type, intensity, speed",
              "Vibração de câmera acima de velocidade mínima"
            ],
            [
              "apply_force",
              "x, y, z, random, intensity, speed",
              "Aplica micro-forças/trancos no veículo"
            ],
            [
              "handling_float",
              "field, value, speed",
              "Altera um float do CHandlingData"
            ],
            [
              "tyre_burst",
              "wheel",
              "Estoura uma roda específica ou aleatória"
            ],
            [
              "vehicle_lights",
              "state",
              "Controla faróis 0/1/2"
            ],
            [
              "indicator",
              "left, right",
              "Controla indicadores/setas"
            ],
            [
              "rpm_override",
              "value",
              "Força RPM usando integração interna/externa"
            ],
            [
              "stall",
              "chance",
              "Chance por tick de o motor morrer e tentar religar"
            ],
            [
              "steering_scale",
              "value",
              "Limita escala/ângulo da direção"
            ],
            [
              "lateral_force",
              "value, speed",
              "Força lateral constante para simular desalinhamento"
            ]
          ]
        },
        "note": {
          "pt": "WearConfig.Effects permite desligar qualquer tipo globalmente. No código atual power_mult e torque_mult vêm false para evitar conflito com outros sistemas de performance.",
          "en": "WearConfig.Effects can globally disable any effect type. Current code ships power_mult and torque_mult as false to avoid conflicts with other performance systems."
        }
      },
      {
        "id": "bones",
        "title": {
          "pt": "Bones para partículas e sintomas",
          "en": "Vehicle bones for effects"
        },
        "text": {
          "pt": "Parts.VehicleBones centraliza aliases para bones GTA. Em vez de repetir strings, sintomas podem apontar para Parts.VehicleBones.motor, escape, roda, suspensão, porta, farol, tanque, volante etc.",
          "en": "Parts.VehicleBones centralizes GTA bone aliases. Symptoms can reference Parts.VehicleBones.motor, exhaust, wheels, suspension, doors, headlights, fuel cap, steering wheel and more."
        },
        "code": "{ type = 'particle', params = {\n    dict = 'core',\n    name = 'ent_sht_steam',\n    bone = Parts.VehicleBones.motor,\n    scale = 0.45,\n    offset = vector3(0.0, 0.0, 0.05)\n}}"
      },
      {
        "id": "install-part",
        "title": {
          "pt": "Instalando e substituindo uma peça",
          "en": "Installing & replacing a part"
        },
        "text": {
          "pt": "installPart usa UPSERT por plate + part. Se a mesma peça já existe na placa, stage, installed_km, durability, citizen_id e installed_at são renovados. A durabilidade é sorteada novamente a cada instalação.",
          "en": "installPart performs an upsert by plate + part. Reinstalling the same part renews stage, installed_km, durability, citizen_id and installed_at. Durability is rolled again on each installation."
        },
        "code": "-- SERVER — recomendado para oficina, concessionária ou sistema autoritativo\nlocal plate = 'ABC1234'\nlocal currentKm = exports['pr_mileage']:getMileageByPlate(plate) or 0\n\nlocal ok = exports['pr_mileage']:installPart(\n    plate,\n    'pastilha_freio',\n    1,          -- stage\n    currentKm,  -- KM da instalação\n    mechanicId  -- citizen/identifier ou nil\n)\n\n-- CLIENT — usa automaticamente placa/KM do veículo atual\nexports['pr_mileage']:installPart('pastilha_freio', 1, mechanicId)\nexports['pr_mileage']:reloadParts()"
      },
      {
        "id": "workshop",
        "title": {
          "pt": "Exemplo de integração com oficina",
          "en": "Workshop integration example"
        },
        "text": {
          "pt": "A oficina deve validar distância/permissão/item e consumir a peça no próprio resource. Depois, chame installPart server-side com o KM atual. Isso mantém a regra mecânica no PR Mileage e a economia/inventário no sistema da oficina.",
          "en": "The workshop should validate distance/permission/item and consume inventory in its own resource. Then call server-side installPart with current mileage, leaving mechanical simulation in PR Mileage and economy/inventory in the workshop."
        },
        "code": "-- server.lua da oficina\nlocal function replacePart(source, plate, itemName, stage)\n    -- 1. Valide o player, item, veículo e proximidade no seu resource.\n    -- 2. Remova/consuma o item da oficina.\n\n    local vehicleKm = exports['pr_mileage']:getMileageByPlate(plate)\n    if vehicleKm == false then return false, 'mileage_not_found' end\n\n    local installerId = GetPlayerIdentifierByType(tostring(source), 'license')\n\n    local installed = exports['pr_mileage']:installPart(\n        plate,\n        itemName,\n        stage or 1,\n        vehicleKm,\n        installerId\n    )\n\n    return installed == true\nend"
      },
      {
        "id": "dealership-kit",
        "title": {
          "pt": "Função de kit de fábrica para concessionária",
          "en": "Factory-kit helper for dealerships"
        },
        "text": {
          "pt": "O PR Mileage não expõe um export nativo chamado installKit. O padrão abaixo é uma função de integração para ser criada no resource da concessionária usando exports oficiais do PR Mileage. Ela zera o veículo novo e instala todas as peças em 0 km.",
          "en": "PR Mileage does not expose a native installKit export. The pattern below is a helper you add to the dealership resource using official PR Mileage exports. It resets a brand-new vehicle and installs every factory component at 0 km."
        },
        "code": "-- server.lua da concessionária\nlocal FactoryKits = {\n    economy = {\n        { part = 'oleo_motor',         stage = 1 },\n        { part = 'filtro_oleo',        stage = 1 },\n        { part = 'filtro_ar',          stage = 1 },\n        { part = 'filtro_combustivel', stage = 1 },\n        { part = 'vela_ignicao',       stage = 1 },\n        { part = 'bobina_ignicao',     stage = 1 },\n        { part = 'correia_dentada',    stage = 1 },\n        { part = 'bomba_agua',         stage = 1 },\n        { part = 'tire_common',        stage = 1 },\n        { part = 'disco_freio',        stage = 1 },\n        { part = 'pastilha_freio',     stage = 1 },\n        { part = 'fluido_freio',       stage = 1 },\n    },\n\n    sport = {\n        { part = 'oleo_motor',      stage = 1 },\n        { part = 'filtro_oleo',     stage = 1 },\n        { part = 'filtro_ar',       stage = 1 },\n        { part = 'vela_ignicao',    stage = 1 },\n        { part = 'bobina_ignicao',  stage = 1 },\n        { part = 'tire_sport',      stage = 2 },\n        { part = 'brake_level_2',   stage = 2 },\n        { part = 'disco_freio',     stage = 2 },\n        { part = 'pastilha_freio',  stage = 2 },\n        { part = 'fluido_freio',    stage = 2 },\n    }\n}\n\nlocal function installFactoryKit(plate, kitName, ownerId)\n    local kit = FactoryKits[kitName]\n    if not kit then return false, 'invalid_kit' end\n\n    -- IMPORTANTE: a concessionária deve ter INSERTado a placa no banco antes.\n    exports['pr_mileage']:resetMileage(plate)\n\n    for _, entry in ipairs(kit) do\n        local ok = exports['pr_mileage']:installPart(\n            plate,\n            entry.part,\n            entry.stage or 1,\n            0,       -- veículo sai de fábrica em 0 km\n            ownerId\n        )\n\n        if not ok then\n            return false, entry.part\n        end\n    end\n\n    return true\nend"
      },
      {
        "id": "dealership-flow",
        "title": {
          "pt": "Fluxo completo de compra 0 KM",
          "en": "Complete zero-KM purchase flow"
        },
        "steps": {
          "pt": [
            "A concessionária gera/valida a placa.",
            "Salva o veículo e o proprietário na tabela do framework.",
            "Escolhe o kit de fábrica pela versão/modelo.",
            "Chama resetMileage(plate).",
            "Instala cada peça com installPart(..., installed_km = 0).",
            "Spawna a entity para o comprador.",
            "No client, chama markFresh(vehicle) ou TriggerEvent('pr_mileage:fresh', vehicle).",
            "O primeiro tick reconhece o veículo como fresh/owned, zera o odômetro e replica vehicleMileage = 0."
          ],
          "en": [
            "Dealership generates/validates the plate.",
            "Persist vehicle ownership in the framework table.",
            "Choose a factory kit by model/trim.",
            "Call resetMileage(plate).",
            "Install every part with installed_km = 0.",
            "Spawn the entity for the buyer.",
            "Client calls markFresh(vehicle) or pr_mileage:fresh.",
            "The first tick recognizes the fresh owned vehicle, resets odometer and replicates vehicleMileage = 0."
          ]
        },
        "code": "-- server após salvar a compra\nlocal ok, failedPart = installFactoryKit(newPlate, 'sport', buyerCitizenId)\nif not ok then\n    print(('Falha ao preparar kit: %s'):format(failedPart))\nend\n\n-- client quando a entity foi criada/entregue\nexports['pr_mileage']:markFresh(vehicle)"
      },
      {
        "id": "model-kits",
        "title": {
          "pt": "Kit diferente por modelo ou categoria",
          "en": "Kits by model or category"
        },
        "text": {
          "pt": "A concessionária pode mapear cada modelo para um pacote. Isso permite que um compacto saia com componentes comuns e um esportivo já nasça com pneu sport e freio de stage maior.",
          "en": "Dealerships can map each model to a package so compacts leave with common components while sports models ship with sport tyres and higher-stage brakes."
        },
        "code": "local ModelKit = {\n    blista = 'economy',\n    prairie = 'economy',\n    sultan = 'sport',\n    elegy = 'sport'\n}\n\nlocal kitName = ModelKit[vehicleModel] or 'economy'\nlocal ok, err = installFactoryKit(plate, kitName, buyerCitizenId)"
      },
      {
        "id": "used-car",
        "title": {
          "pt": "Concessionária de usados",
          "en": "Used-car dealership"
        },
        "text": {
          "pt": "Em carro usado, não zere o odômetro e não instale peça nova com installed_km = 0. Pegue o KM atual da placa e use esse valor para qualquer componente substituído no momento da venda. Assim um veículo de 120.000 km pode receber uma pastilha nova com 0 km de uso.",
          "en": "For used cars, do not reset mileage and do not install a new part with installed_km = 0. Read current plate mileage and use it for any component replaced at sale time, allowing a 120,000 km vehicle to receive a brand-new zero-wear brake pad."
        },
        "code": "local vehicleKm = exports['pr_mileage']:getMileageByPlate(plate)\nif vehicleKm == false then return end\n\n-- veículo tem 120.000 km, mas a peça começa nova AGORA\nexports['pr_mileage']:installPart(\n    plate,\n    'pastilha_freio',\n    1,\n    vehicleKm,\n    sellerOrMechanicId\n)"
      },
      {
        "id": "statebag-integration",
        "title": {
          "pt": "Integrando HUD, painel e telemetria",
          "en": "HUD/dashboard integration"
        },
        "text": {
          "pt": "vehicleMileage é o contrato mais barato para consumo em runtime. Outros scripts podem ler a State Bag da entity sem consultar SQL a cada frame. Os exports convertem para milhas quando Config.Unit = miles.",
          "en": "vehicleMileage is the cheapest runtime contract. Other resources can read the entity State Bag without querying SQL every frame. Exports convert to miles when Config.Unit = miles."
        },
        "code": "local vehicle = GetVehiclePedIsIn(PlayerPedId(), false)\nif vehicle ~= 0 then\n    local rawKm = Entity(vehicle).state.vehicleMileage\n    local displayKm = exports['pr_mileage']:getMileageByEntity(vehicle)\n\n    SendNUIMessage({\n        action = 'odometer',\n        rawKilometers = rawKm,\n        displayValue = displayKm,\n        unit = exports['pr_mileage']:getUnit()\n    })\nend"
      },
      {
        "id": "external-parts",
        "title": {
          "pt": "Usando peças de outro resource",
          "en": "External parts provider"
        },
        "text": {
          "pt": "Se outro script já possui seu próprio banco/estado de peças, o PR Mileage pode consumir uma tabela externa apenas para calcular desgaste e aplicar sintomas. A chave do partName precisa corresponder a Parts.Items para herdar os sintomas.",
          "en": "If another resource already owns part persistence/state, PR Mileage can consume an external table only for wear calculations and symptoms. partName must match Parts.Items to inherit its symptom definition."
        },
        "code": "-- tabela estática\nexports['pr_mileage']:setExternalParts({\n    ['pastilha_freio'] = {\n        installed_km = 32000,\n        durability = 40000,\n        stage = 1\n    }\n})\n\n-- provider dinâmico\nexports['pr_mileage']:setExternalParts(function()\n    return MyMechanicState.parts\nend)\n\n-- desmontar integração\nexports['pr_mileage']:clearExternalParts()"
      },
      {
        "id": "handling-integration",
        "title": {
          "pt": "Convivendo com stance/handling externo",
          "en": "External stance/handling integration"
        },
        "text": {
          "pt": "config/func_exported.lua funciona como uma ponte para servidores que já possuem outro resource alterando RPM, handling, potência, torque ou suspensão. Cada função possui um boolean que permite trocar a implementação nativa por exports externos.",
          "en": "config/func_exported.lua acts as a bridge for servers already using another resource to modify RPM, handling, power, torque or suspension. Each function has a boolean that can switch from native behavior to external exports."
        },
        "table": {
          "headers": [
            "Hook",
            "Uso"
          ],
          "rows": [
            [
              "Exported.rpmOverride",
              "Substituir SetVehicleCurrentRpm"
            ],
            [
              "Exported.handlingFloat",
              "Substituir SetVehicleHandlingFloat"
            ],
            [
              "Exported.powerMult",
              "Substituir SetVehicleCheatPowerIncrease"
            ],
            [
              "Exported.torqueMult",
              "Substituir fDriveInertia"
            ],
            [
              "Exported.setOriginalHandling",
              "Restaurar o handling por outro resource"
            ],
            [
              "Exported.resetPartsInstalled",
              "Restaurar componentes/stance customizados"
            ]
          ]
        },
        "note": {
          "pt": "O arquivo atual já contém uma chamada de exemplo para pr_stance dentro de Exported.handlingFloat. Ao adaptar, mantenha somente a integração que realmente existe no seu servidor.",
          "en": "The current file already contains an example pr_stance call inside Exported.handlingFloat. When adapting it, keep only integrations that actually exist on your server."
        }
      },
      {
        "id": "scanner",
        "title": {
          "pt": "Scanner OBD / diagnóstico",
          "en": "OBD scanner / diagnostics"
        },
        "text": {
          "pt": "O repositório contém um módulo de scanner com DUI, prop, câmera, interação com bonnet, leitura de mileage e GetVehicleParts. Ele prepara labels, percentuais/status e telemetria como body health, engine health, fuel e velocidade teórica.",
          "en": "The repository contains a DUI scanner module with prop/camera interaction at the bonnet, mileage lookup and GetVehicleParts. It prepares labels, percentage/status and telemetry such as body health, engine health, fuel and theoretical top speed."
        },
        "cards": [
          [
            "DisplayMode",
            "progress mostra percentual; stats usa StatusLabels/StatusThresholds."
          ],
          [
            "ScanDuration",
            "Config.Scanner.ScanDuration controla a duração da animação/tela de loading."
          ],
          [
            "Blacklist",
            "Config.BacklistItemDesgaste remove peças específicas da lista diagnóstica."
          ],
          [
            "Targets",
            "Código do scanner tenta ox_target, depois qb-target e por fim interação [E]."
          ],
          [
            "DUI",
            "O resultado é desenhado em uma textura ligada ao prop do scanner."
          ],
          [
            "Telemetria",
            "Pode mostrar placa, modelo, body/engine health, fuel e top speed."
          ]
        ],
        "note": {
          "pt": "O fxmanifest.lua v2.3.2 atual não lista scanner/scanner.lua ou scanner/camera.lua em client_scripts. Portanto, os arquivos existem no repositório, mas não são carregados pelo manifest mostrado na main atual sem integração adicional.",
          "en": "Current v2.3.2 fxmanifest does not list scanner/scanner.lua or scanner/camera.lua in client_scripts. The source files exist, but they are not loaded by the current main manifest without additional integration."
        }
      },
      {
        "id": "server-api",
        "title": {
          "pt": "API server-side",
          "en": "Server-side API"
        },
        "table": {
          "headers": [
            "Export",
            "Uso"
          ],
          "rows": [
            [
              "getMileageByPlate(plate)",
              "Obtém o odômetro pela placa na unidade configurada."
            ],
            [
              "getMileageByEntity(entity)",
              "Lê vehicleMileage da State Bag da entity."
            ],
            [
              "getUnit() / GetUnit()",
              "Retorna kilometers ou miles."
            ],
            [
              "GetMileage(plate)",
              "Retorna mileage + unidade."
            ],
            [
              "plateExists(plate)",
              "Verifica se a placa pertence à tabela persistente."
            ],
            [
              "plateRegistered(plate)",
              "Verifica se há mileage conhecido em DB/RAM."
            ],
            [
              "resetMileage(plate)",
              "Zera odômetro em DB ou RAM."
            ],
            [
              "setMileage(plate, value)",
              "Define odômetro na unidade configurada."
            ],
            [
              "getTopMileage(limit)",
              "Ranking de maior quilometragem persistente."
            ],
            [
              "getPlayerVehiclesMileage(source|identifier)",
              "Lista veículos/KM do owner."
            ],
            [
              "getWorldVehicles()",
              "Snapshot dos veículos de rua em RAM."
            ],
            [
              "GetPartsPercent(plate, part, vehicleKm)",
              "Percentual restante da peça."
            ],
            [
              "GetPartsMileage(plate, part, vehicleKm)",
              "KM restantes da peça."
            ],
            [
              "GetPartsStatus(plate, part, vehicleKm)",
              "Boa/Razoável/Ruim."
            ],
            [
              "GetParts(plate, part, vehicleKm)",
              "Objeto completo da peça."
            ],
            [
              "GetVehicleParts(plate, vehicleKm)",
              "Todas as peças da placa."
            ],
            [
              "installPart(plate, part, stage, vehicleKm, citizenId)",
              "Instala/substitui peça."
            ],
            [
              "removePart(plate, part)",
              "Remove peça."
            ]
          ]
        }
      },
      {
        "id": "client-api",
        "title": {
          "pt": "API client-side",
          "en": "Client-side API"
        },
        "table": {
          "headers": [
            "Export",
            "Uso"
          ],
          "rows": [
            [
              "getMileage()",
              "KM do veículo que o player está dirigindo."
            ],
            [
              "getMileageByEntity(entity)",
              "Mileage de qualquer entity veículo local."
            ],
            [
              "getMileageByPlate(plate)",
              "Prioriza State Bag; fallback para callback server."
            ],
            [
              "GetMileage(plate)",
              "Alias que também retorna unidade."
            ],
            [
              "getVehiclePlate()",
              "Placa do veículo atual."
            ],
            [
              "getCurrentVehicle()",
              "Handle da entity atual."
            ],
            [
              "getVehicleClass()",
              "Classe numérica GTA."
            ],
            [
              "getVehicleClassName()",
              "Nome amigável da classe."
            ],
            [
              "isDriving()",
              "Confirma banco do motorista."
            ],
            [
              "isOwnedVehicle()",
              "Indica se a origem resolvida é persistente."
            ],
            [
              "markFresh(vehicle)",
              "Marca a entity como veículo 0 km."
            ],
            [
              "resetCurrentMileage()",
              "Zera veículo atual e sincroniza."
            ],
            [
              "GetPartsPercent(part)",
              "Percentual da peça carregada."
            ],
            [
              "GetPartsMileage(part)",
              "KM restantes."
            ],
            [
              "GetPartsStatus(part)",
              "Status da peça."
            ],
            [
              "GetParts(part)",
              "Info completa."
            ],
            [
              "GetVehicleParts()",
              "Todas as peças carregadas."
            ],
            [
              "installPart(part, stage, citizenId)",
              "Instala no veículo atual."
            ],
            [
              "removePart(part)",
              "Remove do veículo atual."
            ],
            [
              "reloadParts()",
              "Recarrega peças do banco."
            ],
            [
              "setExternalParts(source)",
              "Adiciona provider externo."
            ],
            [
              "clearExternalParts()",
              "Remove provider externo."
            ],
            [
              "getCurrentPlate()",
              "Placa rastreada pelo módulo de peças."
            ],
            [
              "startWearEffects(callback)",
              "Usa um estado externo no motor de sintomas."
            ],
            [
              "stopWearEffects()",
              "Interrompe efeitos externos."
            ],
            [
              "applyEffect(type, params, partName)",
              "Aplica um effect manualmente."
            ],
            [
              "stopPartParticle(partName)",
              "Para partícula de uma peça."
            ],
            [
              "getPartDefinition(partName)",
              "Retorna Parts.Items[partName]."
            ],
            [
              "getAllParts()",
              "Retorna o catálogo completo."
            ]
          ]
        }
      },
      {
        "id": "part-object",
        "title": {
          "pt": "Objeto retornado por GetParts",
          "en": "GetParts return object"
        },
        "code": "{\n    id = 42,\n    plate = 'ABC1234',\n    part = 'pastilha_freio',\n    stage = 1,\n    installed_km = 60000,\n    durability = 40000,\n    current_km = 20000,\n    remaining_km = 20000,\n    percent = 50.0,\n    status = 'Razoável',\n    citizen_id = 'installer-id',\n    installed_at = '2026-10-13 12:30:00'\n}"
      },
      {
        "id": "commands",
        "title": {
          "pt": "Comandos de teste e manutenção",
          "en": "Test & maintenance commands"
        },
        "table": {
          "headers": [
            "Comando",
            "Objetivo"
          ],
          "rows": [
            [
              "/km",
              "Mostra o mileage do veículo atual."
            ],
            [
              "/kmplaca [placa]",
              "Consulta uma placa."
            ],
            [
              "/installpeca [nome] [stage]",
              "Instala peça no veículo atual para teste/manutenção."
            ],
            [
              "/removepeca [nome]",
              "Remove uma peça."
            ],
            [
              "/reloadpecas",
              "Recarrega peças persistidas."
            ],
            [
              "/pecas",
              "Lista estado das peças carregadas."
            ],
            [
              "/givescanner / /scantest / /scanstop",
              "Ferramentas presentes no módulo scanner."
            ]
          ]
        }
      },
      {
        "id": "performance",
        "title": {
          "pt": "Performance e boas práticas",
          "en": "Performance & best practices"
        },
        "text": {
          "pt": "A arquitetura evita loops pesados e escrita contínua de cada peça. O odômetro amostra 1 vez por segundo; WearConfig.TickInterval é 5000 ms; State Bags servem leituras em runtime; current_km é derivado; e efeitos são limpos/restaurados ao trocar de veículo ou quando deixam de ser aplicáveis.",
          "en": "The architecture avoids heavy loops and constant per-part writes. Odometer samples once per second; WearConfig.TickInterval is 5000 ms; State Bags serve runtime reads; current_km is derived; and effects are cleaned/restored when switching vehicles or when no longer applicable."
        },
        "cards": [
          [
            "1 s",
            "Tick do odômetro apenas quando há veículo/motorista válido."
          ],
          [
            "5 s",
            "Tick padrão do motor de desgaste."
          ],
          [
            "1 km",
            "SaveThreshold padrão para mileage server-side."
          ],
          [
            "Derived state",
            "current_km e remaining_km são calculados, não persistidos a cada tick."
          ],
          [
            "State Bag",
            "Outros scripts leem mileage sem abrir SQL por frame."
          ],
          [
            "Cleanup",
            "Partículas, shake e handling são restaurados no ciclo de limpeza."
          ]
        ]
      }
    ]
  },
  pr_carkeys: {
    "name": "PR Car Keys",
    "code": "pr_carkeys",
    "repo": "https://github.com/Pierremoraes-ofc/pr_carkeys",
    "category": {
      "pt": "Hobby • Vehicle Access & Keys",
      "en": "Hobby • Vehicle Access & Keys"
    },
    "lead": {
      "pt": "Sistema físico e persistente de chaves veiculares para FiveM, com identidade individual por barcode, tipos de chave permanentes e temporários, bolsas, ignição real, hotwire, carjack, confisco policial, expiração automática, som 3D, bloqueio de portas e validação server-side. O banco persiste a configuração de cada chave e State Bags sincronizam estados do veículo em runtime.",
      "en": "Physical and persistent vehicle-key system for FiveM with per-key barcode identity, permanent and temporary key types, key bags, real ignition flow, hotwire, carjack, police seizure, automatic expiration, 3D lock audio, door-lock control and server-side validation. Database rows persist each key configuration while State Bags synchronize vehicle runtime state."
    },
    "facts": [
      [
        "Version",
        "1.3.1"
      ],
      [
        "Key types",
        "4"
      ],
      [
        "Bags",
        "10 / 25 slots"
      ],
      [
        "Frameworks",
        "QB / QBX / ESX / ox_core / ND"
      ],
      [
        "Inventories",
        "ox_inventory / qb-inventory"
      ],
      [
        "Databases",
        "oxmysql / ghmattimysql / mysql-async"
      ],
      [
        "Runtime",
        "DB + State Bags"
      ]
    ],
    "sections": [
      {
        "id": "overview",
        "title": {
          "pt": "Visão geral",
          "en": "Overview"
        },
        "text": {
          "pt": "PR Car Keys trata cada chave como um objeto físico independente. Duas chaves da mesma placa podem ter barcodes, alcance, som, configuração de motor, tipo e expiração diferentes. O acesso a um veículo é determinado pela chave física, chaves temporárias registradas, chave deixada na ignição e regras operacionais como acesso policial.",
          "en": "PR Car Keys treats each key as an independent physical object. Two keys for the same plate can have different barcodes, range, lock sound, engine behavior, type and expiration. Vehicle access is determined by physical keys, registered temporary access, keys left in ignition and operational rules such as police access."
        },
        "cards": [
          [
            "Barcode único",
            "Cada via física possui um identificador próprio; cópias da mesma placa continuam sendo objetos distintos."
          ],
          [
            "Persistência",
            "A tabela pr_carkeys armazena configuração individual de cada barcode."
          ],
          [
            "Runtime seguro",
            "Validação de acesso ao banco do motorista e ao motor é feita server-side."
          ],
          [
            "Ignition state",
            "A chave pode sair do inventário e ficar fisicamente registrada no veículo enquanto o motor permanece ligado."
          ],
          [
            "Bolsas",
            "Chaves podem viver em stashes individuais de bolsas sem perder barcode/configuração."
          ],
          [
            "Gameplay",
            "Hotwire, carjack e confisco policial integram acesso temporário, animações e minigames."
          ]
        ]
      },
      {
        "id": "architecture",
        "title": {
          "pt": "Arquitetura",
          "en": "Architecture"
        },
        "text": {
          "pt": "O sistema separa persistência de chaves, estado temporário de acesso e estado da entity. O banco guarda identidade/configuração; estruturas server-side mantêm chaves temporárias e ignição; o client mantém um cache local de acesso e reage aos estados replicados do veículo.",
          "en": "The system separates persistent key data, temporary access and entity state. The database stores identity/configuration; server-side structures track temporary keys and ignition; the client keeps local access cache and reacts to replicated vehicle state."
        },
        "code": "ITEM / BAG\n   ↓ barcode\npr_carkeys table\n   ↓\nserver cache + validation\n   ↓\nTempKeys / VehiclesWithKeyInside\n   ↓\nclient VehicleState\n   ↓\nlock / engine / hotwire / carjack\n   ↓\nState Bags (ex.: doorslockstate / rev states)"
      },
      {
        "id": "installation",
        "title": {
          "pt": "Instalação e providers",
          "en": "Installation & providers"
        },
        "text": {
          "pt": "O fxmanifest importa @pr_bridge/init.lua e mantém ox_lib opcional/recomendado para menus, progressbars e minigames. Framework, SQL e inventory podem ser detectados automaticamente ou forçados no config.",
          "en": "The fxmanifest imports @pr_bridge/init.lua and keeps ox_lib optional/recommended for menus, progress bars and minigames. Framework, SQL and inventory providers can be auto-detected or forced in config."
        },
        "table": {
          "headers": [
            "Camada",
            "Valores suportados/configuráveis"
          ],
          "rows": [
            [
              "Framework",
              "auto, qb-core, qbx_core/qbx-core, es_extended, ox_core, ND_Core"
            ],
            [
              "Inventory",
              "auto, ox_inventory, qb-inventory"
            ],
            [
              "SQL",
              "auto, oxmysql, ghmattimysql, mysql-async"
            ],
            [
              "UI/minigame",
              "ox_lib opcional/recomendado"
            ],
            [
              "3D audio",
              "pr_3dsound opcional"
            ]
          ]
        },
        "code": "ensure pr_bridge\nensure pr_carkeys\n\n-- Config\nConfig.Framework = 'auto'\nConfig.Inventory = 'auto'\nConfig.SQL = 'auto'"
      },
      {
        "id": "database",
        "title": {
          "pt": "Banco de dados",
          "en": "Database"
        },
        "text": {
          "pt": "Cada barcode ocupa uma linha em pr_carkeys. Isso significa que configuração e expiração pertencem à chave específica e não apenas ao veículo.",
          "en": "Each barcode occupies one row in pr_carkeys. Configuration and expiration therefore belong to the specific key rather than only to the vehicle."
        },
        "table": {
          "headers": [
            "Campo",
            "Função"
          ],
          "rows": [
            [
              "barcode",
              "Identidade única da via física."
            ],
            [
              "citizenid",
              "Dono/portador associado no registro."
            ],
            [
              "plate",
              "Veículo associado."
            ],
            [
              "key_type",
              "permanent, temporary ou single_use."
            ],
            [
              "sound",
              "Som configurado para lock/unlock."
            ],
            [
              "motor",
              "Se destrancar deve ligar o motor."
            ],
            [
              "level",
              "original ou copy."
            ],
            [
              "distance",
              "Alcance do sinal da chave."
            ],
            [
              "expires_at",
              "Timestamp de expiração quando aplicável."
            ],
            [
              "created_at",
              "Data de criação."
            ]
          ]
        }
      },
      {
        "id": "key-types",
        "title": {
          "pt": "Tipos de chave",
          "en": "Key types"
        },
        "text": {
          "pt": "Config.KeyTypes define quatro itens físicos. keyType representa o comportamento de persistência e level diferencia original de cópia.",
          "en": "Config.KeyTypes defines four physical items. keyType represents persistence behavior while level distinguishes original from copy."
        },
        "table": {
          "headers": [
            "Item",
            "Tipo",
            "Nível",
            "Uso"
          ],
          "rows": [
            [
              "carkey_permanent",
              "permanent",
              "original",
              "Chave original permanente."
            ],
            [
              "carkey_copy",
              "permanent",
              "copy",
              "Cópia permanente de uma chave existente."
            ],
            [
              "carkey_temp",
              "temporary",
              "copy",
              "Chave temporária com expiração opcional."
            ],
            [
              "carkey_single",
              "single_use",
              "copy",
              "Chave avulsa/single-use conforme fluxo configurado."
            ]
          ]
        }
      },
      {
        "id": "metadata",
        "title": {
          "pt": "Metadata e identidade física",
          "en": "Physical metadata & identity"
        },
        "text": {
          "pt": "A metadata do item carrega o barcode e dados usados para apresentação/lookup. O barcode é o elo entre item, banco e configurações da chave. Essa modelagem permite duas cópias da mesma placa com comportamentos diferentes.",
          "en": "Item metadata carries the barcode plus presentation/lookup data. Barcode links inventory item, database row and key configuration. This model allows two copies for the same plate to behave differently."
        },
        "code": "metadata = {\n    barcode = 'K3Y9A8C2...',\n    plate = 'ABC1234',\n    label = 'Placa: ABC1234\\nTipo: permanent\\nSerial: K3Y9A8C2...',\n    owner = 'Citizen Name' -- quando showOwner estiver habilitado\n}"
      },
      {
        "id": "key-config",
        "title": {
          "pt": "Configuração individual da chave",
          "en": "Per-key configuration"
        },
        "text": {
          "pt": "As propriedades sound, motor e distance são editáveis individualmente por barcode. O servidor usa whitelist de campos para impedir edição arbitrária da row.",
          "en": "sound, motor and distance are editable per barcode. Server-side field whitelisting prevents arbitrary database-field edits."
        },
        "table": {
          "headers": [
            "Campo",
            "Exemplo",
            "Efeito"
          ],
          "rows": [
            [
              "sound",
              "tranca_1",
              "Seleciona o som usado ao acionar a chave."
            ],
            [
              "motor",
              "0 / 1",
              "Pode ligar o motor automaticamente ao destrancar."
            ],
            [
              "distance",
              "8.0",
              "Define até onde a chave encontra/aciona o veículo."
            ]
          ]
        }
      },
      {
        "id": "key-menu",
        "title": {
          "pt": "Menu de configuração da chave",
          "en": "Key configuration menu"
        },
        "text": {
          "pt": "client/cl_menu.lua monta um contexto por barcode. A tela exibe informações da chave e permite trocar som, ativar/desativar motor ao destrancar e alterar distância sem recriar a chave.",
          "en": "client/cl_menu.lua builds one context per barcode. It displays key information and lets users change sound, toggle engine-on-unlock and change range without recreating the key."
        },
        "code": "-- fluxo conceitual\nBolsa / item\n   ↓\nGerenciar chave\n   ↓\npr_carkeys_key_<barcode>\n   ├─ Som\n   ├─ Motor ao destrancar\n   ├─ Distância\n   └─ Registro / barcode"
      },
      {
        "id": "sound-config",
        "title": {
          "pt": "Som de tranca 3D",
          "en": "3D lock audio"
        },
        "text": {
          "pt": "Quando pr_3dsound está iniciado, o lock/unlock pode tocar um som server-side audível por players próximos. Config.Sound define raio, volume, som padrão e lista de arquivos.",
          "en": "When pr_3dsound is running, lock/unlock can play server-side audio heard by nearby players. Config.Sound defines radius, volume, default sound and available files."
        },
        "code": "Config.Sound = {\n    radius = 8.0,\n    volume = 0.8,\n    soundDefault = 'tranca_1',\n    sounds = {\n        { id = 'tranca_1', label = 'Som Padrao', file = 'tranca_1.ogg' },\n        { id = 'tranca_2', label = 'Som Alternativo', file = 'tranca_2.ogg' }\n    }\n}\n\n-- arquivos esperados pelo pr_3dsound:\n-- pr_3dsound/html/sounds/pr_carkeys/tranca_1.ogg"
      },
      {
        "id": "lock-flow",
        "title": {
          "pt": "Fluxo de trancar/destrancar",
          "en": "Lock/unlock flow"
        },
        "text": {
          "pt": "Ao usar uma chave, o client envia barcode e referência do veículo; o servidor valida a row/expiração, resolve os dados da chave e devolve a configuração efetiva. O client encontra o veículo dentro da distância da chave, toca animação, altera locks e sincroniza o estado.",
          "en": "When a key is used, the client sends barcode and vehicle reference; the server validates the row/expiration, resolves key data and returns effective configuration. The client finds the vehicle within key range, plays the animation, changes locks and synchronizes state."
        },
        "steps": {
          "pt": [
            "Item contém barcode.",
            "Client encontra o veículo pela plate dentro da distância padrão.",
            "Server busca o barcode no cache/banco.",
            "Server rejeita chave expirada.",
            "Server devolve plate, distance, sound, motor e key_type.",
            "Client aplica animação e alterna lock state.",
            "Estado é sincronizado server-side e doorslockstate é replicado.",
            "pr_3dsound toca o feedback quando disponível."
          ],
          "en": [
            "Inventory item contains barcode.",
            "Client finds vehicle by plate within default range.",
            "Server resolves barcode from cache/database.",
            "Expired keys are rejected.",
            "Server returns plate, distance, sound, motor and key_type.",
            "Client plays key animation and toggles door locks.",
            "Server synchronizes state and replicates doorslockstate.",
            "pr_3dsound plays feedback when available."
          ]
        }
      },
      {
        "id": "statebags",
        "title": {
          "pt": "State Bags e sincronização",
          "en": "State Bags & synchronization"
        },
        "text": {
          "pt": "A persistência da chave não é feita em cache apenas. DB guarda a chave; State Bags carregam estados runtime do veículo, como doorslockstate e estados temporários usados no efeito de rev/skip ped. Isso separa persistência de identidade da sincronização da entity.",
          "en": "Key persistence is not cache-only. Database stores the key while State Bags carry vehicle runtime state such as doorslockstate and temporary rev/skip-ped states. This separates persistent identity from entity synchronization."
        },
        "code": "-- Exemplo utilizado pelo resource\nSetVehicleDoorsLocked(vehicle, state)\nEntity(vehicle).state:set('doorslockstate', state, true)\n\n-- Estados temporários de efeito também podem ser replicados:\nEntity(vehicle).state:set('pr_carkeys_revving', true, true)"
      },
      {
        "id": "engine-security",
        "title": {
          "pt": "Motor e validação server-side",
          "en": "Engine & server-side validation"
        },
        "text": {
          "pt": "Ligar/desligar motor exige validação de acesso antes de aceitar a ação. Além do toggle manual, existe um watchdog que observa uma transição OFF→ON e consulta validateKeyAccess; se o player não tiver acesso, o motor é desligado novamente.",
          "en": "Starting/stopping the engine requires access validation. In addition to manual toggle, a watchdog observes OFF→ON transitions and checks validateKeyAccess; unauthorized starts are immediately cancelled."
        },
        "code": "local hasAccess = pr_lib.callback.await(\n    'pr_carkeys:server:validateKeyAccess',\n    false,\n    plate\n)\n\nif not hasAccess then\n    SetVehicleEngineOn(vehicle, false, true, true)\n    return\nend"
      },
      {
        "id": "key-in-vehicle",
        "title": {
          "pt": "Chave na ignição",
          "en": "Key in ignition"
        },
        "text": {
          "pt": "Quando Config.KeyInVehicle.enabled está ativo, ligar o veículo desloca a chave física para o registro de ignição. O servidor procura o item real no inventário ou dentro de bolsas, remove a via correta pelo barcode e registra VehiclesWithKeyInside.",
          "en": "With Config.KeyInVehicle.enabled, starting a vehicle moves the physical key into ignition state. The server locates the real item in inventory or bags, removes the exact barcode and registers VehiclesWithKeyInside."
        },
        "code": "VehiclesWithKeyInside[vehNetId] = {\n    plate = plate,\n    barcode = barcode,\n    citizenid = citizenid,\n    itemName = itemName,\n    fromStash = stashId,\n    fromBagItem = bagItemName\n}"
      },
      {
        "id": "engine-exit",
        "title": {
          "pt": "Sair com motor ligado",
          "en": "Leaving with engine running"
        },
        "text": {
          "pt": "Com keepVehicleEngineOn=true, o motor pode permanecer ligado ao sair. A chave continua no carro; outro player que entrar no banco do motorista pode receber indicação de chave disponível e pegá-la. Ao desligar, o sistema tenta reconstruir/devolver a chave ao inventário ou bolsa correspondente.",
          "en": "With keepVehicleEngineOn=true, engine may remain running after exit. The key stays in the vehicle; another driver can be notified that a key is available and pick it up. When engine stops, the system reconstructs/returns the key to inventory or its originating bag."
        },
        "table": {
          "headers": [
            "Config",
            "Padrão",
            "Função"
          ],
          "rows": [
            [
              "enabled",
              "true",
              "Ativa o conceito de chave física na ignição."
            ],
            [
              "keepVehicleEngineOn",
              "true",
              "Mantém motor ligado após sair."
            ],
            [
              "pickupTime",
              "2000 ms",
              "Tempo para retirar a chave do veículo."
            ],
            [
              "pickupLabel",
              "Pegando chave do carro...",
              "Texto da progressbar."
            ]
          ]
        }
      },
      {
        "id": "bags",
        "title": {
          "pt": "Bolsas de chaves",
          "en": "Key bags"
        },
        "text": {
          "pt": "Cada bolsa recebe barcode próprio por lazy initialization. Esse barcode gera um stash exclusivo, portanto duas bolsas do mesmo item não compartilham conteúdo. O servidor consegue encontrar chaves dentro dessas bolsas durante validações e ignição.",
          "en": "Each bag receives its own barcode through lazy initialization. That barcode generates a unique stash, so two bags of the same item never share content. Server-side access checks and ignition logic can discover keys inside these bags."
        },
        "table": {
          "headers": [
            "Item",
            "Slots",
            "Peso",
            "Tempo de abertura"
          ],
          "rows": [
            [
              "carkey_bag",
              "10",
              "5000",
              "3000 ms"
            ],
            [
              "carkey_bag_large",
              "25",
              "15000",
              "4000 ms"
            ]
          ]
        }
      },
      {
        "id": "bag-flow",
        "title": {
          "pt": "Gerenciar bolsa",
          "en": "Bag management"
        },
        "text": {
          "pt": "Se KeyMetadata.openMenu estiver false, usar a bolsa abre o stash diretamente. Quando true, um menu permite escolher entre abrir o armazenamento e gerenciar as chaves. A listagem de gestão combina metadata do item com dados atuais do banco pelo barcode.",
          "en": "With KeyMetadata.openMenu=false, using a bag opens its stash directly. When enabled, users can choose between opening storage and managing contained keys. Management combines item metadata with current database data by barcode."
        },
        "code": "Config.Default.KeyMetadata = {\n    showOwner = true,\n    openMenu = true\n}\n\n-- Menu:\n-- Bolsa de Chaves\n-- ├─ Abrir bolsa\n-- └─ Gerenciar chaves\n--      └─ <barcode>\n--          ├─ Som\n--          ├─ Motor ao destrancar\n--          └─ Distância"
      },
      {
        "id": "original-key",
        "title": {
          "pt": "Emitindo chave original",
          "en": "Issuing an original key"
        },
        "text": {
          "pt": "BuyOriginalKey é o export apropriado para concessionárias, compra inicial ou emissão oficial. Se duration for omitido, cria uma chave permanente original; se duration for informado, cria uma chave temporária com expiração.",
          "en": "BuyOriginalKey is intended for dealerships, initial purchase or official issuance. Without duration it creates a permanent original key; with duration it creates an expiring temporary key."
        },
        "code": "-- server-side\nlocal result = exports['pr_carkeys']:BuyOriginalKey(\n    source,\n    'ABC1234'\n)\n\nif result.success then\n    print('barcode:', result.barcode)\nelse\n    print('reason:', result.reason)\nend"
      },
      {
        "id": "dealership",
        "title": {
          "pt": "Integração com concessionária",
          "en": "Dealership integration"
        },
        "text": {
          "pt": "O ponto correto é emitir a chave depois que a compra e a propriedade do veículo foram confirmadas. A concessionária continua responsável por pagamento/DB/spawn; PR Car Keys cria a via física e seu registro.",
          "en": "The key should be issued after vehicle purchase and ownership have been confirmed. The dealership remains responsible for payment/database/spawn; PR Car Keys creates the physical key and its persistent record."
        },
        "code": "-- server.lua da concessionária\nlocal function finalizeVehiclePurchase(src, plate, vehicleData)\n    -- 1. validar pagamento\n    -- 2. persistir veículo/owner no resource da concessionária/framework\n    -- 3. só depois emitir a chave\n\n    local key = exports['pr_carkeys']:BuyOriginalKey(src, plate)\n    if not key.success then\n        return false, key.reason\n    end\n\n    return true, {\n        plate = plate,\n        keyBarcode = key.barcode\n    }\nend"
      },
      {
        "id": "used-dealership",
        "title": {
          "pt": "Veículos usados e transferência",
          "en": "Used vehicles & transfer"
        },
        "text": {
          "pt": "Ao vender um veículo usado, a loja pode decidir se preserva as chaves existentes, revoga todas e cria uma nova original, ou copia uma chave válida. RemoveKeysForOwnerPlate existe para limpar chaves vinculadas ao proprietário/placa em fluxos de transferência.",
          "en": "For used-car sales, a dealership can preserve existing keys, revoke them and issue a new original, or copy a valid key. RemoveKeysForOwnerPlate exists for transfer/revocation flows."
        },
        "code": "-- Exemplo de transferência controlada\nexports['pr_carkeys']:RemoveKeysForOwnerPlate(oldOwnerId, plate)\n\nlocal newKey = exports['pr_carkeys']:BuyOriginalKey(newOwnerSource, plate)\nif not newKey.success then\n    return false, newKey.reason\nend"
      },
      {
        "id": "copy-key",
        "title": {
          "pt": "Copiando uma chave",
          "en": "Copying a key"
        },
        "text": {
          "pt": "CopyKey recebe o barcode original. A nova via ganha um barcode novo, level=copy e herda a placa. Chaves single_use não podem ser copiadas.",
          "en": "CopyKey receives the original barcode. The new physical copy gets a new barcode, level=copy and the same plate. single_use keys cannot be copied."
        },
        "code": "local result = exports['pr_carkeys']:CopyKey(\n    source,\n    originalBarcode\n)\n\nif result.success then\n    print(('Nova cópia: %s'):format(result.barcode))\nend"
      },
      {
        "id": "temporary-keys",
        "title": {
          "pt": "Chaves e acessos temporários",
          "en": "Temporary keys & access"
        },
        "text": {
          "pt": "O resource possui tanto acesso temporário em runtime quanto itens físicos temporários. GiveTempKey/RemoveTempKey manipulam acesso temporário; CreateTempKeyItem/CreateTimedKeyItem criam item físico quando o fluxo exige uma chave real.",
          "en": "The resource supports both runtime temporary access and physical temporary items. GiveTempKey/RemoveTempKey manage temporary access while CreateTempKeyItem/CreateTimedKeyItem create physical keys when the flow requires an actual item."
        },
        "code": "-- acesso temporário\nexports['pr_carkeys']:GiveTempKey(source, plate)\n\n-- remover acesso\nexports['pr_carkeys']:RemoveTempKey(source, plate)\n\n-- item físico temporário\nexports['pr_carkeys']:CreateTempKeyItem(source, plate)\n\n-- item com duração/expiração\nexports['pr_carkeys']:CreateTimedKeyItem(source, plate, durationSeconds)"
      },
      {
        "id": "timed-key",
        "title": {
          "pt": "Exemplo de valet / empréstimo por tempo",
          "en": "Timed valet / loan key example"
        },
        "text": {
          "pt": "Uma aplicação prática é criar uma chave temporizada para valet, locadora, oficina ou test-drive. A expiração é persistida no banco; o worker de expiration remove a chave do inventário/bolsa/ignição e elimina o registro.",
          "en": "Timed keys are useful for valet, rentals, workshops or test drives. Expiration is persisted; the expiration worker removes the key from inventory/bags/ignition and deletes its database row."
        },
        "code": "-- 30 minutos de test-drive\nlocal duration = 30 * 60\nlocal result = exports['pr_carkeys']:BuyOriginalKey(\n    source,\n    plate,\n    duration\n)\n\n-- ou use CreateTimedKeyItem quando o fluxo já possui acesso/runtime separado"
      },
      {
        "id": "expiration",
        "title": {
          "pt": "Expiração automática",
          "en": "Automatic expiration"
        },
        "text": {
          "pt": "server/sv_expiration.lua procura rows com expires_at vencido. Antes de apagar a row, tenta remover a chave da ignição, força desligamento quando necessário, procura o barcode em players online/inventários/bolsas e então invalida cache e banco.",
          "en": "server/sv_expiration.lua searches for expired expires_at rows. Before deleting the row it removes matching ignition state, forces engine shutdown when needed, searches online players/inventories/bags for the barcode, then invalidates cache and database."
        },
        "steps": {
          "pt": [
            "Localiza barcode expirado no banco.",
            "Verifica se está em VehiclesWithKeyInside.",
            "Se estiver, limpa ignição e força engine off.",
            "Tenta remover do driver/inventário/bolsas.",
            "Faz fallback procurando players online.",
            "Apaga row pr_carkeys.",
            "Invalida cache server-side."
          ],
          "en": [
            "Find expired barcode in database.",
            "Check VehiclesWithKeyInside.",
            "Clear ignition and force engine off if needed.",
            "Try driver/inventory/bag removal.",
            "Fallback scan through online players.",
            "Delete pr_carkeys row.",
            "Invalidate server cache."
          ]
        }
      },
      {
        "id": "hotwire",
        "title": {
          "pt": "Hotwire",
          "en": "Hotwire"
        },
        "text": {
          "pt": "Hotwire não concede acesso apenas porque o client venceu um minigame. O servidor cria uma sessão vinculada a source, netId e plate com expiração. O client roda o minigame pelo PR Bridge e a confirmação volta para validação server-side.",
          "en": "Hotwire does not grant access solely because the client wins a minigame. The server creates an expiring session bound to source, netId and plate. Client runs the PR Bridge minigame and success is returned for server-side validation."
        },
        "code": "driver seat sem chave\n    ↓\nrequestHotwireSession\n    ↓\n{ source, netId, plate, expires }\n    ↓\nPR Bridge minigame\n    ↓\nserver validates session/context\n    ↓\ntemporary key / ignition access"
      },
      {
        "id": "minigames",
        "title": {
          "pt": "Configuração de minigames",
          "en": "Minigame configuration"
        },
        "text": {
          "pt": "Config.Minigame separa parâmetros de veículo estacionado e carjack. O provider pode ser ox_lib, glitch-minigame ou mhacking; game define o minigame chamado pelo PR Bridge. O config já expõe parâmetros universais para diversas modalidades.",
          "en": "Config.Minigame separates parked-vehicle and carjack parameters. Provider can be ox_lib, glitch-minigame or mhacking; game selects the PR Bridge minigame. The config exposes universal parameters for many game modes."
        },
        "table": {
          "headers": [
            "Grupo",
            "Exemplos de parâmetros"
          ],
          "rows": [
            [
              "Core",
              "rounds, speed, timeLimit, maxFailures, zoneSize"
            ],
            [
              "Skill/Hold",
              "perfectZoneSize, randomizeZone, keys"
            ],
            [
              "Memory",
              "gridSize, memorizeTime, answerTime, maxAttempts"
            ],
            [
              "Aim",
              "targetsToHit, maxMisses, targetLifetime, targetSize"
            ],
            [
              "Sequence",
              "comboLength, totalStages, keysPerStage, sequenceLength"
            ],
            [
              "Circuit",
              "difficultyLevel, disconnectChance, reconnect timers"
            ],
            [
              "Rhythm",
              "lanes, noteSpeed, noteSpawnRate, requiredNotes"
            ]
          ]
        }
      },
      {
        "id": "carjack",
        "title": {
          "pt": "Carjack de NPC",
          "en": "NPC carjack"
        },
        "text": {
          "pt": "O módulo de carjack possui máquina de estados própria para alvo, rendição, reação, fuga, busca da chave e confisco policial. A chance de reação depende da categoria da arma e há blacklist de armas que não podem iniciar roubo.",
          "en": "The carjack module has its own state machine for target detection, surrender, reaction, escape, key search and police seizure. Reaction chance depends on weapon group and blacklisted weapons cannot start carjack."
        },
        "table": {
          "headers": [
            "Config",
            "Padrão atual"
          ],
          "rows": [
            [
              "aimDistance",
              "30.0"
            ],
            [
              "npcReactChance",
              "0.30"
            ],
            [
              "policeFleeChance",
              "0.30"
            ],
            [
              "minTime",
              "5000–7000 ms"
            ],
            [
              "cooldown",
              "5000–10000 ms"
            ],
            [
              "getPermKey",
              "false"
            ]
          ]
        }
      },
      {
        "id": "carjack-reaction",
        "title": {
          "pt": "Reação do NPC e chave perdida",
          "en": "NPC reaction & lost key"
        },
        "text": {
          "pt": "O NPC pode reagir dirigindo, sair, fugir ou manter a chave. O código mantém estado para fleeingPed/fleeingVehicle/fleeingPlate; quando a chave fica com o NPC, existe fluxo para procurar/saquear a chave posteriormente.",
          "en": "NPC can react by driving, exiting, fleeing or retaining the key. The code tracks fleeingPed/fleeingVehicle/fleeingPlate and includes a later search/loot flow when the NPC keeps the key."
        },
        "code": "fleeingPed\nfleeingVehicle\nfleeingPlate\ncanLootFleeKey\n    ↓\nplayer finds/loots key\n    ↓\npr_carkeys:client:carjackLootKeyResult"
      },
      {
        "id": "police",
        "title": {
          "pt": "Polícia e confisco",
          "en": "Police & seizure"
        },
        "text": {
          "pt": "Jobs policiais configurados podem receber acesso operacional. HasVehicleAccess retorna true para policiais autorizados; o carjack também possui fluxo específico de confisco de NPC e registro de chave temporária em ignição.",
          "en": "Configured police jobs receive operational access. HasVehicleAccess returns true for authorized officers; carjack also contains a dedicated NPC seizure flow and temporary ignition-key registration."
        },
        "code": "Config.Police = {\n    enabled = true,\n    jobs = { 'police', 'sheriff', 'swat' }\n}\n\nif exports['pr_carkeys']:IsPlayerPolice(source) then\n    -- acesso operacional\nend"
      },
      {
        "id": "blacklist",
        "title": {
          "pt": "Veículos que não exigem chave",
          "en": "Vehicles that need no key"
        },
        "text": {
          "pt": "Config.NoKeyNeeded permite excluir modelos do sistema. O config atual inclui bicicletas, evitando que o player precise de uma chave física para esse tipo de veículo.",
          "en": "Config.NoKeyNeeded excludes models from key enforcement. Current defaults include bicycles so those vehicles do not require physical keys."
        },
        "code": "Config.NoKeyNeeded = {\n    [joaat('bmx')] = true,\n    [joaat('cruiser')] = true,\n    [joaat('scorcher')] = true,\n    [joaat('tribike')] = true\n}"
      },
      {
        "id": "garage-spawn",
        "title": {
          "pt": "Spawn por garagem",
          "en": "Garage spawn"
        },
        "text": {
          "pt": "Quando um veículo é spawnado, o sistema precisa inicializar lock/engine/access sem confiar apenas no estado local anterior. A arquitetura usa callbacks e eventos de validação para impedir que um carro recém-spawnado permaneça ligado sem chave válida.",
          "en": "When a vehicle spawns, lock/engine/access must be initialized without trusting stale local state. The architecture uses validation callbacks/events to prevent a newly spawned car from staying running without valid access."
        },
        "note": {
          "pt": "O README ainda contém a anotação de bug 'ao spawnar veiculo ta iniciando ligado!'. O código atual possui validação de banco do motorista e watchdog de engine, mas a documentação não assume que esse bug esteja totalmente resolvido sem teste em runtime.",
          "en": "README still contains the bug note 'vehicle starts running on spawn'. Current code has driver-seat validation and an engine watchdog, but this documentation does not claim the bug is fully resolved without runtime validation."
        }
      },
      {
        "id": "integration-garage",
        "title": {
          "pt": "Exemplo de integração com garagem",
          "en": "Garage integration example"
        },
        "text": {
          "pt": "Uma garagem externa pode sincronizar lock state no spawn e usar HaveKey/HasVehicleAccess para decidir UX. Para ações sensíveis, prefira sempre a verificação server-side.",
          "en": "An external garage can synchronize lock state on spawn and use HaveKey/HasVehicleAccess for UX decisions. Sensitive actions should still rely on server-side validation."
        },
        "code": "-- server\nlocal hasAccess = exports['pr_carkeys']:HasVehicleAccess(source, plate)\nif not hasAccess then\n    exports['pr_carkeys']:SetLockState(vehicle, 2)\nelse\n    exports['pr_carkeys']:SetLockState(vehicle, 1)\nend\n\n-- client (apenas UX/local check)\nif exports['pr_carkeys']:HaveKey(plate) then\n    print('player possui acesso local para esta placa')\nend"
      },
      {
        "id": "api-server",
        "title": {
          "pt": "API server-side",
          "en": "Server-side API"
        },
        "table": {
          "headers": [
            "Export",
            "Uso"
          ],
          "rows": [
            [
              "BuyOriginalKey(src, plate, duration?)",
              "Cria/entrega chave original permanente ou temporizada."
            ],
            [
              "CopyKey(src, originalBarcode, duration?)",
              "Cria cópia física de uma chave existente."
            ],
            [
              "GiveTempKey(src, plate)",
              "Concede acesso temporário."
            ],
            [
              "RemoveTempKey(src, plate)",
              "Remove acesso temporário."
            ],
            [
              "CreateTempKeyItem(src, plate, ...)",
              "Cria item físico temporário."
            ],
            [
              "CreateTimedKeyItem(src, plate, duration, ...)",
              "Cria item físico com expiração."
            ],
            [
              "RemoveTempKeyItem(src, plate, ...)",
              "Remove item temporário."
            ],
            [
              "RemoveKeysForOwnerPlate(owner, plate)",
              "Revoga chaves de owner/plate."
            ],
            [
              "IsPlayerPolice(src)",
              "Verifica papel policial configurado."
            ],
            [
              "HasVehicleAccess(src, plate)",
              "Validação abrangente de acesso."
            ],
            [
              "SetLockState(vehicle, state)",
              "Aplica lock e replica doorslockstate."
            ],
            [
              "GiveKeys(src, vehicle)",
              "Compatibilidade: concede chave temporária pela entity."
            ],
            [
              "GetKeys(src)",
              "Retorna placas/chaves acessíveis ao player."
            ]
          ]
        }
      },
      {
        "id": "api-client",
        "title": {
          "pt": "API client-side",
          "en": "Client-side API"
        },
        "table": {
          "headers": [
            "Export",
            "Uso"
          ],
          "rows": [
            [
              "HaveKey(plate)",
              "Verifica qualquer acesso local conhecido para a placa."
            ],
            [
              "HavePermanentKey(plate)",
              "Verifica chave permanente em cache local."
            ],
            [
              "HaveTempKey(plate)",
              "Verifica acesso temporário em cache local."
            ]
          ]
        },
        "note": {
          "pt": "Esses exports client-side são úteis para UI e conveniência. Para autorizar ações server-side, use HasVehicleAccess no servidor ou os callbacks internos de validação.",
          "en": "Client exports are useful for UI/convenience. Server-sensitive authorization should use server HasVehicleAccess or internal validation callbacks."
        }
      },
      {
        "id": "qb-compat",
        "title": {
          "pt": "Compatibilidade com vehicle keys existentes",
          "en": "Compatibility with existing vehicle-key events"
        },
        "text": {
          "pt": "sv_vehicle.lua registra eventos de compatibilidade para ecossistemas existentes, incluindo qb-vehiclekeys e mm_carkeys. Isso facilita migrar scripts que já disparam eventos de aquisição/lock sem reescrever tudo imediatamente.",
          "en": "sv_vehicle.lua registers compatibility events for existing ecosystems, including qb-vehiclekeys and mm_carkeys, easing migration for scripts that already emit acquire/lock events."
        },
        "code": "qb-vehiclekeys:server:setVehLockState\nqb-vehiclekeys:server:AcquireVehicleKeys\nmm_carkeys:server:acquiretempvehiclekeys"
      },
      {
        "id": "create-key-event",
        "title": {
          "pt": "Criação avançada de uma chave",
          "en": "Advanced key creation"
        },
        "text": {
          "pt": "Internamente, createKey aceita plate, barcode, key_type, sound, motor, distance e duration. Em integrações externas é preferível usar BuyOriginalKey/CopyKey porque esses exports cuidam de geração única do barcode e entrega do item.",
          "en": "Internally createKey accepts plate, barcode, key_type, sound, motor, distance and duration. External integrations should prefer BuyOriginalKey/CopyKey because they handle unique barcode generation and item delivery."
        },
        "code": "-- Preferido\nlocal key = exports['pr_carkeys']:BuyOriginalKey(src, plate)\n\n-- Em vez de montar barcode manualmente via evento interno."
      },
      {
        "id": "cache",
        "title": {
          "pt": "Cache server-side",
          "en": "Server-side cache"
        },
        "text": {
          "pt": "As rows são mantidas em cache para reduzir queries repetidas por barcode. Operações de criação, edição, delete e expiração atualizam/invalida esse cache junto com o banco.",
          "en": "Rows are cached server-side to reduce repeated barcode lookups. Create, update, delete and expiration operations update/invalidate that cache along with database state."
        }
      },
      {
        "id": "security",
        "title": {
          "pt": "Segurança e autoridade",
          "en": "Security & authority"
        },
        "text": {
          "pt": "Os fluxos sensíveis não confiam apenas no client: hotwire usa sessão, engine valida acesso, lock é sincronizado, key-in-vehicle procura item físico real, expiração remove barcode e carjack faz validações de proximidade/contexto.",
          "en": "Sensitive flows do not trust the client alone: hotwire uses sessions, engine validates access, locks are synchronized, ignition searches for the real physical item, expiration removes the barcode and carjack checks proximity/context."
        },
        "bullets": {
          "pt": [
            "validateKeyAccess antes de permitir engine start.",
            "Watchdog OFF→ON desliga motor em tentativa não autorizada.",
            "Hotwire vincula sessão a source + netId + plate.",
            "Campos editáveis da chave são whitelisted.",
            "Barcode deve existir no banco/cache para uso normal.",
            "Expiração limpa inventário, bolsa, ignição, cache e row.",
            "HasVehicleAccess é a verificação server-side recomendada para integrações.",
            "Carjack/ações em veículo validam proximidade e entidade."
          ],
          "en": [
            "validateKeyAccess before engine start.",
            "OFF→ON watchdog cancels unauthorized starts.",
            "Hotwire session binds source + netId + plate.",
            "Editable key fields are whitelisted.",
            "Barcode must exist in database/cache for normal use.",
            "Expiration cleans inventory, bags, ignition, cache and database row.",
            "HasVehicleAccess is the recommended server-side integration check.",
            "Vehicle/carjack actions validate proximity and entity."
          ]
        }
      },
      {
        "id": "notifications",
        "title": {
          "pt": "Notificações e UX",
          "en": "Notifications & UX"
        },
        "text": {
          "pt": "Config.Notify centraliza mensagens como bolsa aberta, chave usada, veículo trancado, motor ligado, chave expirada, veículo não encontrado e sem permissão. Isso permite adequar o resource ao estilo visual do servidor sem mudar lógica.",
          "en": "Config.Notify centralizes messages for bag open, key use, lock, engine, expiration, missing vehicle and permission errors, allowing visual customization without changing core logic."
        }
      },
      {
        "id": "performance",
        "title": {
          "pt": "Performance e boas práticas",
          "en": "Performance & best practices"
        },
        "text": {
          "pt": "O desenho evita consultas SQL a cada frame. O client reconstrói cache em mudanças de inventário/player load, o servidor mantém cache por barcode e State Bags sincronizam locks/efeitos. Threads mais agressivas só ficam ativas em contextos específicos como banco do motorista ou carjack.",
          "en": "The design avoids per-frame SQL queries. Client cache rebuilds on inventory/player changes, server caches barcodes and State Bags synchronize locks/effects. Tighter loops only run in relevant contexts such as driver seat or carjack."
        },
        "cards": [
          [
            "Server cache",
            "Busca por barcode não depende de SQL em toda ação."
          ],
          [
            "Inventory hooks",
            "Rebuild ocorre quando inventário/player muda."
          ],
          [
            "State Bags",
            "Locks e efeitos runtime são replicados pela entity."
          ],
          [
            "Scoped loops",
            "Watchdogs reduzem frequência fora do contexto relevante."
          ],
          [
            "Bags indexed",
            "Cada bolsa possui stash derivado do próprio barcode."
          ],
          [
            "DB normalized",
            "Configuração individual fica em uma única row por barcode."
          ]
        ]
      }
    ]
  },
  pr_3dsound: {
    "name": "PR 3D Sound",
    "code": "pr_3dsound",
    "repo": "https://github.com/Pierremoraes-ofc/pr_3dsound",
    "category": {
      "pt": "Hobby • Spatial Audio",
      "en": "Hobby • Spatial Audio"
    },
    "lead": {
      "pt": "Engine de áudio espacial para FiveM com arquivos locais, URLs diretas, HLS, YouTube, SoundCloud, emitters persistentes, streaming por proximidade, attach em entities, sincronização autoritativa, HRTF real quando CORS permite, oclusão acústica e uma ponte separada para sons nativos do GTA.",
      "en": "Spatial audio engine for FiveM with local files, direct URLs, HLS, YouTube, SoundCloud, persistent emitters, proximity streaming, entity attachment, authoritative synchronization, real HRTF when CORS permits, acoustic occlusion and a separate bridge for GTA native sounds."
    },
    "facts": [
      [
        "Version",
        "4.0.0"
      ],
      [
        "Spatial",
        "WebAudio HRTF"
      ],
      [
        "Streaming",
        "Proximity + hysteresis"
      ],
      [
        "Sources",
        "Local / HTTP / HLS / YT / SC"
      ],
      [
        "Native",
        "GTA sound bridge"
      ],
      [
        "Server IDs",
        "> 100000"
      ]
    ],
    "sections": [
      {
        "id": "overview",
        "title": {
          "pt": "Visão geral",
          "en": "Overview"
        },
        "text": {
          "pt": "O PR 3D Sound separa reprodução local de áudio e estado compartilhado de emitters. Sons posicionais criados no servidor permanecem registrados mesmo quando ninguém está no raio. O servidor decide quem deve ouvir, qual timestamp cada listener deve receber e quando um som deve entrar ou sair do client.",
          "en": "PR 3D Sound separates local playback from shared emitter state. Server-created positional sounds remain registered even when nobody is inside their range. The server decides who should listen, which timestamp each listener receives and when a sound streams in or out."
        },
        "cards": [
          [
            "Áudio 2D",
            "Playback sem posição espacial para um player ou grupo elegível."
          ],
          [
            "Áudio 3D fixo",
            "Emitter persistente preso a coordenadas do mundo."
          ],
          [
            "Attach",
            "Emitter acompanha Network ID de veículo, objeto ou ped."
          ],
          [
            "HRTF",
            "PannerNode em modo HRTF para URL direta com WebAudio/CORS."
          ],
          [
            "Oclusão",
            "Raycast, veículo e MLO modulam volume e low-pass."
          ],
          [
            "Sincronização",
            "Pause, resume, seek, loop, volume e distância vivem no estado autoritativo."
          ]
        ]
      },
      {
        "id": "architecture",
        "title": {
          "pt": "Arquitetura",
          "en": "Architecture"
        },
        "text": {
          "pt": "A implementação combina Lua no client/server com NUI JavaScript. Lua cuida de estado, proximidade, entities, raycasts e regras; SoundPlayer.js faz a reprodução e espacialização no browser.",
          "en": "The implementation combines client/server Lua with JavaScript NUI. Lua handles state, proximity, entities, raycasts and rules; SoundPlayer.js performs playback and spatialization in the browser."
        },
        "code": "SERVER\n  Sounds{}\n  ├─ emitter state\n  ├─ listener set\n  ├─ timestamp / pause\n  ├─ proximity streaming\n  └─ routing bucket\n        ↓ client events\nCLIENT LUA\n  ├─ local registry\n  ├─ entity attachment\n  ├─ distance attenuation\n  ├─ raycast / vehicle / MLO occlusion\n  └─ listener position\n        ↓ SendNUIMessage\nNUI / SoundPlayer.js\n  ├─ Howler\n  ├─ HTMLAudioElement\n  ├─ HLS.js\n  ├─ YouTube / SoundCloud players\n  └─ WebAudio HRTF / filter / gain"
      },
      {
        "id": "installation",
        "title": {
          "pt": "Instalação",
          "en": "Installation"
        },
        "text": {
          "pt": "O resource é standalone. Basta garantir o ensure e deixar client/test_commands.lua desabilitado em produção. Arquivos locais ficam em html/sounds/ e podem ser organizados em subpastas.",
          "en": "The resource is standalone. Ensure it in server.cfg and keep client/test_commands.lua disabled in production. Local files live under html/sounds/ and may be organized into subfolders."
        },
        "code": "ensure pr_3dsound\n\n# client/test_commands.lua permanece comentado no fxmanifest em produção\n\n# estrutura sugerida\npr_3dsound/\n└── html/sounds/\n    ├── ambient/\n    │   └── city.ogg\n    ├── dealership/\n    │   └── showroom.mp3\n    └── pr_carkeys/\n        └── lock.ogg"
      },
      {
        "id": "sources",
        "title": {
          "pt": "Fontes de áudio suportadas",
          "en": "Supported audio sources"
        },
        "table": {
          "headers": [
            "Fonte",
            "3D",
            "HRTF real",
            "Seek/sync",
            "Observação"
          ],
          "rows": [
            [
              "Arquivo local",
              "Sim",
              "Howler/Panner",
              "Sim",
              "Servido pela própria NUI."
            ],
            [
              "URL direta MP3/OGG/WEBA",
              "Sim",
              "Sim, se CORS permitir",
              "Sim quando seekable",
              "Melhor opção para áudio espacial preciso."
            ],
            [
              "HLS (.m3u8)",
              "2D/3D",
              "Pode usar pipeline espacial",
              "Depende do stream",
              "HLS.js/MSE com retries limitados."
            ],
            [
              "YouTube",
              "2D/3D simulado",
              "Não",
              "Widget-dependent",
              "Iframe cross-origin impede PannerNode."
            ],
            [
              "SoundCloud",
              "2D/3D simulado",
              "Não",
              "Widget-dependent",
              "Iframe/widget cross-origin."
            ],
            [
              "GTA native audio",
              "Nativo",
              "Não aplicável",
              "Nativo",
              "Usa PlaySound* do jogo, separado do WebAudio."
            ]
          ]
        }
      },
      {
        "id": "local-files",
        "title": {
          "pt": "Arquivos locais",
          "en": "Local files"
        },
        "text": {
          "pt": "Play() server-side reproduz um arquivo dentro de html/sounds em coordenadas fixas. resourceName permite prefixar uma subpasta sem precisar concatenar manualmente no consumer.",
          "en": "Server-side Play() plays a file under html/sounds at fixed coordinates. resourceName can prefix a subfolder without manual path concatenation in the consumer."
        },
        "code": "-- html/sounds/dealership/showroom.ogg\nexports['pr_3dsound']:Play(\n    vector3(-55.2, -1097.7, 26.4),\n    'showroom.ogg',\n    0.75,            -- volume\n    35.0,            -- radius\n    'dealer_music',  -- uniqueId\n    'dealership',    -- resourceName / subpasta\n    true             -- loop\n)"
      },
      {
        "id": "url-2d",
        "title": {
          "pt": "URL 2D",
          "en": "2D URL"
        },
        "text": {
          "pt": "PlayUrl() cria uma fonte não-posicional. sourcePlayer = -1 torna todos os players elegíveis; um source específico restringe o som àquele player.",
          "en": "PlayUrl() creates non-positional playback. sourcePlayer = -1 makes all players eligible; a specific source limits playback to that player."
        },
        "code": "-- tocar apenas para o player\nexports['pr_3dsound']:PlayUrl(\n    source,\n    'ui_radio_preview',\n    'https://cdn.example.com/preview.mp3',\n    0.55,\n    false\n)\n\n-- tocar para todos\nexports['pr_3dsound']:PlayUrl(\n    -1,\n    'announcement',\n    'https://cdn.example.com/announcement.mp3',\n    0.8,\n    false\n)"
      },
      {
        "id": "url-3d",
        "title": {
          "pt": "URL 3D em posição fixa",
          "en": "Fixed-position 3D URL"
        },
        "text": {
          "pt": "PlayUrlPos() é o principal export para caixas de som, rádios ambientais, lojas, eventos e ambientes. O emitter continua existindo no servidor e novos listeners entram já sincronizados.",
          "en": "PlayUrlPos() is the primary export for speakers, ambient radios, stores, events and world audio. The emitter stays alive server-side and new listeners stream in already synchronized."
        },
        "code": "exports['pr_3dsound']:PlayUrlPos(\n    -1,\n    'radio_praca',\n    'https://cdn.example.com/radio.mp3',\n    0.8,\n    vector3(215.0, -810.0, 30.0),\n    45.0,\n    true\n)"
      },
      {
        "id": "routing-bucket",
        "title": {
          "pt": "Routing bucket",
          "en": "Routing bucket"
        },
        "text": {
          "pt": "PlayUrlPos aceita routingBucket opcional. Quando definido, apenas players no mesmo bucket são elegíveis. Em emitters attached, o servidor atualiza o bucket a partir da entity quando consegue resolvê-la.",
          "en": "PlayUrlPos accepts an optional routingBucket. When set, only players in the same bucket are eligible. Attached emitters refresh their bucket from the entity whenever the server can resolve it."
        },
        "code": "local bucket = GetPlayerRoutingBucket(source)\n\nexports['pr_3dsound']:PlayUrlPos(\n    -1,\n    'private_room_radio',\n    url,\n    0.7,\n    coords,\n    30.0,\n    true,\n    bucket\n)"
      },
      {
        "id": "attached",
        "title": {
          "pt": "Som preso a veículo/entity",
          "en": "Entity-attached sound"
        },
        "text": {
          "pt": "PlayUrlAttached() cria diretamente um emitter associado a um Network ID. O server acompanha as coordenadas e o client resolve/re-resolve a entity no scope do OneSync.",
          "en": "PlayUrlAttached() creates an emitter associated with a Network ID. The server follows coordinates and the client resolves/re-resolves the entity inside OneSync scope."
        },
        "code": "local netId = NetworkGetNetworkIdFromEntity(vehicle)\n\nexports['pr_3dsound']:PlayUrlAttached(\n    -1,\n    ('car_radio_%s'):format(netId),\n    'https://cdn.example.com/music.mp3',\n    0.8,\n    netId,\n    35.0,\n    true\n)"
      },
      {
        "id": "attach-existing",
        "title": {
          "pt": "Attach/Detach de um emitter existente",
          "en": "Attach/detach an existing emitter"
        },
        "text": {
          "pt": "AttachToEntity pode transformar um emitter já existente em attached e também aceita offset. DetachEntity captura a última posição conhecida e deixa o som parado naquele ponto.",
          "en": "AttachToEntity can convert an existing emitter into an attached emitter and accepts an offset. DetachEntity captures the last known position and leaves the sound playing at that location."
        },
        "code": "exports['pr_3dsound']:AttachToEntity(\n    'radio_praca',\n    NetworkGetNetworkIdFromEntity(vehicle),\n    { x = 0.0, y = -0.7, z = 0.4 }\n)\n\n-- mais tarde: o som continua nas últimas coords conhecidas\nexports['pr_3dsound']:DetachEntity('radio_praca')"
      },
      {
        "id": "car-radio",
        "title": {
          "pt": "Exemplo completo — rádio de veículo",
          "en": "Complete example — vehicle radio"
        },
        "text": {
          "pt": "Um sistema de rádio pode usar um ID determinístico por Network ID, manter loop e alterar volume/radius sem recriar o emitter. Ao destruir/desligar o rádio, Stop remove o emitter e todos os listeners.",
          "en": "A vehicle-radio system can use a deterministic ID per Network ID, keep looping and change volume/radius without recreating the emitter. Stop removes the emitter and all listeners."
        },
        "code": "local function startVehicleRadio(vehicle, url)\n    local netId = NetworkGetNetworkIdFromEntity(vehicle)\n    local soundId = ('radio:vehicle:%d'):format(netId)\n\n    exports['pr_3dsound']:PlayUrlAttached(\n        -1, soundId, url, 0.65, netId, 28.0, true\n    )\n\n    return soundId\nend\n\nlocal function setVehicleRadioVolume(soundId, volume)\n    exports['pr_3dsound']:SetVolume(soundId, volume)\nend\n\nlocal function stopVehicleRadio(soundId)\n    exports['pr_3dsound']:FadeOut(soundId, 700)\n    SetTimeout(750, function()\n        exports['pr_3dsound']:Stop(soundId)\n    end)\nend"
      },
      {
        "id": "shop-radio",
        "title": {
          "pt": "Exemplo — música ambiente em loja",
          "en": "Example — store ambience"
        },
        "text": {
          "pt": "Para lojas, concessionárias ou clubes, use emitter fixo, loop e uniqueId estável. A histerese evita play/stop constante quando o player fica exatamente na borda do raio.",
          "en": "For stores, dealerships or clubs, use a fixed emitter, loop and stable uniqueId. Hysteresis prevents repeated play/stop while a player stands around the radius edge."
        },
        "code": "local SHOP_RADIO = 'dealer:showroom:radio'\n\nexports['pr_3dsound']:PlayUrlPos(\n    -1,\n    SHOP_RADIO,\n    'https://cdn.example.com/showroom.ogg',\n    0.45,\n    vector3(-47.4, -1097.1, 26.4),\n    24.0,\n    true\n)\n\n-- horário de fechamento\nexports['pr_3dsound']:FadeOut(SHOP_RADIO, 1500)"
      },
      {
        "id": "hrtf",
        "title": {
          "pt": "Pipeline HRTF real",
          "en": "Real HRTF pipeline"
        },
        "text": {
          "pt": "Para URL direta 3D, SoundPlayer.js tenta criar HTMLAudioElement + MediaElementSource + PannerNode(HRTF) + low-pass + Gain. O Panner usa rolloffFactor 0 porque a atenuação de distância já é calculada no Lua; assim evita dupla queda de volume.",
          "en": "For direct 3D URLs, SoundPlayer.js attempts HTMLAudioElement + MediaElementSource + PannerNode(HRTF) + low-pass + Gain. Panner rolloffFactor is 0 because Lua already computes distance attenuation, avoiding double attenuation."
        },
        "code": "HTMLAudioElement\n      ↓\nMediaElementSource\n      ↓\nPannerNode\n  panningModel = 'HRTF'\n  distanceModel = 'linear'\n  rolloffFactor = 0\n      ↓\nBiquadFilter(lowpass)\n      ↓\nGainNode\n      ↓\nAudioContext.destination"
      },
      {
        "id": "cors",
        "title": {
          "pt": "CORS e fallback",
          "en": "CORS & fallback"
        },
        "text": {
          "pt": "Para conectar uma URL externa ao WebAudio, o host precisa permitir CORS. Sem isso, o resource tenta uma rota compatível de reprodução; distância/volume/oclusão ainda podem funcionar, mas o áudio não passa pelo PannerNode HRTF real.",
          "en": "To route an external URL through WebAudio, its host must allow CORS. Without it the resource attempts a compatible fallback path; distance/volume/occlusion can still work, but audio cannot use real HRTF PannerNode spatialization."
        },
        "code": "Access-Control-Allow-Origin: *\n\n# ou permita explicitamente a origem usada pela NUI"
      },
      {
        "id": "hls",
        "title": {
          "pt": "HLS / streams",
          "en": "HLS / streams"
        },
        "text": {
          "pt": "SoundPlayer.js detecta URLs HLS e usa HLS.js quando o CEF não fornece HLS nativo. O código possui retry limitado de erros de rede para evitar loop infinito de manifestLoadError. Streams live podem não aceitar seek.",
          "en": "SoundPlayer.js detects HLS URLs and uses HLS.js when CEF lacks native HLS support. Network retries are bounded to avoid infinite manifestLoadError loops. Live streams may not support seeking."
        },
        "code": "exports['pr_3dsound']:PlayUrlPos(\n    -1,\n    'live_station',\n    'https://stream.example.com/live/index.m3u8',\n    0.65,\n    vector3(0.0, 0.0, 72.0),\n    40.0,\n    true\n)"
      },
      {
        "id": "youtube-soundcloud",
        "title": {
          "pt": "YouTube e SoundCloud",
          "en": "YouTube & SoundCloud"
        },
        "text": {
          "pt": "Essas fontes usam iframe/widget cross-origin. O browser não permite capturar o áudio interno e conectar ao PannerNode. Elas continuam podendo receber volume por distância e oclusão simulada, mas não HRTF verdadeiro.",
          "en": "These sources use cross-origin iframe/widgets. The browser cannot capture their internal audio and connect it to PannerNode. They can still receive distance-based volume and simulated occlusion, but not true HRTF."
        },
        "note": {
          "pt": "Para caixas de som, rádio em carro ou ambientes onde direção espacial precisa ser convincente, prefira URL direta MP3/OGG/WEBA ou HLS compatível.",
          "en": "For speakers, vehicle radios or environments where directional audio matters, prefer direct MP3/OGG/WEBA URLs or compatible HLS."
        }
      },
      {
        "id": "streaming",
        "title": {
          "pt": "Streaming por proximidade",
          "en": "Proximity streaming"
        },
        "text": {
          "pt": "O servidor mantém Sounds{} e percorre players elegíveis em intervalo configurável. Para entrar, o player precisa estar dentro de radius; para sair, o limite vira radius + hysteresis, reduzindo flapping na borda.",
          "en": "The server maintains Sounds{} and evaluates eligible players at a configurable interval. Entering requires being within radius; exiting uses radius + hysteresis to reduce flapping at the edge."
        },
        "code": "entrar no áudio:\n  distance <= radius\n\njá está ouvindo:\n  permanece até distance > radius + hysteresis\n\n# defaults\npr_3dsound_stream_interval  = 1000 ms\npr_3dsound_stream_hysteresis = 8.0"
      },
      {
        "id": "late-join",
        "title": {
          "pt": "Late join e reentrada no raio",
          "en": "Late join & radius re-entry"
        },
        "text": {
          "pt": "Quando um listener recebe o emitter depois, buildOptions() envia startAt calculado pelo relógio autoritativo. Arquivos seekable retomam no ponto correspondente, em vez de começarem do zero.",
          "en": "When a listener receives an emitter later, buildOptions() sends an authoritative startAt. Seekable files resume at the corresponding position instead of restarting."
        },
        "code": "startAt = seekBase + ((GetGameTimer() - startedAt) / 1000)\n\n-- se pausado\nstartAt = pausedOffset"
      },
      {
        "id": "pause-sync",
        "title": {
          "pt": "Pause/Resume autoritativo",
          "en": "Authoritative pause/resume"
        },
        "text": {
          "pt": "Pause captura o offset atual e marca paused. Resume recria startedAt a partir desse offset. O client possui mensagens pauseAt/resumeAt para alinhar seek + estado de reprodução de forma atômica.",
          "en": "Pause captures current playback offset and marks the emitter paused. Resume rebuilds startedAt from that offset. Client supports pauseAt/resumeAt messages to atomically align seeking and playback state."
        },
        "code": "exports['pr_3dsound']:Pause('radio_praca')\n\n-- ... depois\nexports['pr_3dsound']:Resume('radio_praca')\n\n-- reposicionar playback\nexports['pr_3dsound']:SetTimestamp('radio_praca', 125.5)"
      },
      {
        "id": "controls",
        "title": {
          "pt": "Controles de emitter",
          "en": "Emitter controls"
        },
        "table": {
          "headers": [
            "Export",
            "Uso"
          ],
          "rows": [
            [
              "Pause(id)",
              "Pausa preservando offset autoritativo."
            ],
            [
              "Resume(id)",
              "Retoma do offset preservado."
            ],
            [
              "Stop(id)",
              "Remove um emitter."
            ],
            [
              "StopAll()",
              "Remove todos os emitters gerenciados."
            ],
            [
              "UpdateCoords(id, coords)",
              "Move emitter e remove attachment."
            ],
            [
              "SetVolume(id, volume)",
              "Altera volume base 0..1."
            ],
            [
              "SetVolumeMax(id, volume)",
              "Atualiza limite máximo enviado ao client."
            ],
            [
              "SetDistance(id, radius)",
              "Altera o raio e força reavaliação de listeners."
            ],
            [
              "SetLoop(id, bool)",
              "Atualiza loop."
            ],
            [
              "SetTimestamp(id, seconds)",
              "Reposiciona playback autoritativo."
            ],
            [
              "FadeIn(id, duration, targetVolume)",
              "Fade até o volume alvo."
            ],
            [
              "FadeOut(id, duration)",
              "Fade para zero; não equivale necessariamente a Stop."
            ],
            [
              "SoundExists(id)",
              "Verifica presença do uniqueId."
            ],
            [
              "GetAllSounds()",
              "Snapshot/estado dos emitters."
            ]
          ]
        }
      },
      {
        "id": "dynamic-movement",
        "title": {
          "pt": "Mover um emitter manualmente",
          "en": "Move an emitter manually"
        },
        "text": {
          "pt": "UpdateCoords é útil para fontes móveis que não possuem Network ID ou quando o consumer quer controlar o ponto manualmente. Ao chamar UpdateCoords em um emitter attached, o attachment é limpo.",
          "en": "UpdateCoords is useful for moving sources without a Network ID or when a consumer controls the position manually. Calling it on an attached emitter clears attachment."
        },
        "code": "CreateThread(function()\n    while exports['pr_3dsound']:SoundExists('drone_audio') do\n        local coords = getDronePosition()\n        exports['pr_3dsound']:UpdateCoords('drone_audio', coords)\n        Wait(250)\n    end\nend)"
      },
      {
        "id": "entity-grace",
        "title": {
          "pt": "Grace de entity no OneSync",
          "en": "OneSync entity grace"
        },
        "text": {
          "pt": "Um Network ID pode desaparecer temporariamente em troca de ownership/scope. O servidor mantém uma janela de graça antes de stream-out de listeners existentes; novos listeners aguardam a entity voltar a resolver.",
          "en": "A Network ID may disappear temporarily during ownership/scope transitions. The server keeps a grace window before streaming existing listeners out, while new listeners wait until the entity resolves again."
        },
        "table": {
          "headers": [
            "Convar",
            "Default",
            "Função"
          ],
          "rows": [
            [
              "pr_3dsound_entity_grace",
              "2500 ms",
              "Janela curta sem cortar listeners existentes."
            ],
            [
              "pr_3dsound_entity_timeout",
              "10000 ms",
              "Timeout maior para lifecycle de entity missing."
            ]
          ]
        }
      },
      {
        "id": "occlusion",
        "title": {
          "pt": "Oclusão acústica",
          "en": "Acoustic occlusion"
        },
        "text": {
          "pt": "O client combina raycast suavizado, estado de veículo e interiores/MLO. O multiplicador final reduz volume; em direct URL WebAudio também reduz a frequência do low-pass, deixando paredes e carrocerias perceptíveis como abafamento.",
          "en": "Client combines smoothed raycasts, vehicle state and interiors/MLO. The final multiplier attenuates volume; for direct WebAudio URLs it also lowers low-pass frequency, making walls and vehicle bodies sound muffled."
        },
        "table": {
          "headers": [
            "Situação",
            "Multiplicador atual"
          ],
          "rows": [
            [
              "Parede grossa",
              "0.20"
            ],
            [
              "Parede fina/heurística",
              "0.50"
            ],
            [
              "Fonte em veículo fechado",
              "0.15"
            ],
            [
              "Janela aberta/quebrada da fonte",
              "0.35"
            ],
            [
              "1 porta aberta da fonte",
              "0.60"
            ],
            [
              "2 portas abertas da fonte",
              "0.70"
            ],
            [
              "Porta-malas / 3+ portas",
              "1.00"
            ],
            [
              "Listener dentro de veículo fechado",
              "0.15"
            ],
            [
              "Janela listener aberta/quebrada",
              "0.50"
            ],
            [
              "Porta listener aberta",
              "0.85"
            ],
            [
              "MLO: dentro x fora",
              "0.55"
            ],
            [
              "MLO: interiores diferentes",
              "0.55 × 0.55"
            ]
          ]
        }
      },
      {
        "id": "occlusion-loop",
        "title": {
          "pt": "Raycast e suavização",
          "en": "Raycast & smoothing"
        },
        "text": {
          "pt": "O raycast não roda todo frame. CFG usa intervalo de 400 ms e smoothing 0.72 para evitar mudanças bruscas. Isso reduz custo e evita que uma parede cause volume serrilhado quando o player/câmera oscila.",
          "en": "Raycasts do not run every frame. CFG uses 400 ms interval and 0.72 smoothing to avoid abrupt transitions, reducing cost and jagged volume changes as player/camera moves."
        },
        "code": "RAYCAST_ENABLED     = true\nRAYCAST_INTERVAL_MS = 400\nRAYCAST_SMOOTH      = 0.72\nRAYCAST_FLAGS       = 1 + 8"
      },
      {
        "id": "vehicle-occlusion",
        "title": {
          "pt": "Som dentro e fora de veículos",
          "en": "Vehicle acoustic model"
        },
        "text": {
          "pt": "O código olha portas, janelas, porta-malas e se fonte/listener estão no mesmo veículo. Duas cabines fechadas recebem um piso específico para evitar volume excessivamente baixo por multiplicação dupla.",
          "en": "The code considers doors, windows, trunk and whether source/listener share the same vehicle. Two closed cabins use a floor value to avoid excessive attenuation from multiplying both sides."
        },
        "note": {
          "pt": "Se fonte e listener estão no mesmo veículo, a oclusão da carroceria é removida. Isso torna rádio interno coerente para ocupantes do mesmo carro.",
          "en": "If source and listener are inside the same vehicle, body occlusion is removed, which keeps in-car radio coherent for occupants."
        }
      },
      {
        "id": "mlo",
        "title": {
          "pt": "Interiores e MLO",
          "en": "Interiors & MLO"
        },
        "text": {
          "pt": "O client usa interior IDs e heurísticas de portal. Um listener dentro e fonte fora recebem atenuação; dois interiores diferentes recebem multiplicação mais forte; no mesmo interior, distâncias maiores podem aplicar portal multiplier.",
          "en": "The client uses interior IDs and portal heuristics. Inside/outside transitions attenuate sound, different interiors attenuate more heavily, and longer distances inside the same interior can apply portal multiplier."
        }
      },
      {
        "id": "client-local",
        "title": {
          "pt": "Áudio local client-side",
          "en": "Local client-side audio"
        },
        "text": {
          "pt": "Exports client-side criam sons apenas naquele client. Eles são ideais para UI, feedback privado e efeitos que não precisam de estado compartilhado.",
          "en": "Client exports create sounds only for that client. They are ideal for UI, private feedback and effects that do not require shared state."
        },
        "code": "-- arquivo local 3D no ponto atual do player\nlocal id = exports['pr_3dsound']:PlayLocal(\n    'ui/scan.ogg',\n    0.8,\n    12.0,\n    false\n)\n\n-- arquivo local 2D\nlocal id2 = exports['pr_3dsound']:PlayLocal2D('ui/click.ogg', 0.4, false)\n\n-- URL 3D local\nlocal id3 = exports['pr_3dsound']:PlayUrl3D(\n    'https://cdn.example.com/effect.mp3',\n    0.6,\n    20.0,\n    false\n)"
      },
      {
        "id": "client-attached",
        "title": {
          "pt": "Attach local client-side",
          "en": "Local client attachment"
        },
        "code": "local netId = NetworkGetNetworkIdFromEntity(vehicle)\n\nlocal localSoundId = exports['pr_3dsound']:PlayAttached(\n    'https://cdn.example.com/engine-whine.mp3',\n    0.45,\n    netId,\n    18.0,\n    true\n)\n\nexports['pr_3dsound']:SetVolume(localSoundId, 0.25)\nexports['pr_3dsound']:FadeOut(localSoundId, 800)"
      },
      {
        "id": "client-api",
        "title": {
          "pt": "API client-side",
          "en": "Client-side API"
        },
        "table": {
          "headers": [
            "Export",
            "Uso"
          ],
          "rows": [
            [
              "SoundExists(uniqueId)",
              "Verifica registro local."
            ],
            [
              "IsPlaying(uniqueId)",
              "Estado playing."
            ],
            [
              "IsPaused(uniqueId)",
              "Estado paused."
            ],
            [
              "GetInfo(uniqueId)",
              "Retorna estrutura do som local."
            ],
            [
              "GetAllSounds()",
              "Tabela de sons locais."
            ],
            [
              "PlayLocal(file, volume, radius, loop)",
              "Arquivo local 3D."
            ],
            [
              "PlayLocal2D(file, volume, loop)",
              "Arquivo local não-posicional."
            ],
            [
              "PlayUrl2D(url, volume, loop)",
              "URL 2D local."
            ],
            [
              "PlayUrl3D(url, volume, radius, loop)",
              "URL 3D local."
            ],
            [
              "PlayAttached(url, volume, netId, radius, loop)",
              "URL presa a entity no client."
            ],
            [
              "Stop(uniqueId)",
              "Para som local."
            ],
            [
              "Pause(uniqueId) / Resume(uniqueId)",
              "Controle local."
            ],
            [
              "SetVolume(uniqueId, volume)",
              "Volume local."
            ],
            [
              "SetDistance(uniqueId, dist)",
              "Raio local."
            ],
            [
              "FadeIn(uniqueId, duration, targetVolume)",
              "Fade local."
            ],
            [
              "FadeOut(uniqueId, duration)",
              "Fade local."
            ]
          ]
        }
      },
      {
        "id": "server-api",
        "title": {
          "pt": "API server-side",
          "en": "Server-side API"
        },
        "table": {
          "headers": [
            "Export",
            "Assinatura conceitual"
          ],
          "rows": [
            [
              "Play",
              "Play(coords, soundName, volume, radius, uniqueId, resourceName, loop)"
            ],
            [
              "PlayUrl",
              "PlayUrl(sourcePlayer, name, url, volume, loop)"
            ],
            [
              "PlayUrlPos",
              "PlayUrlPos(sourcePlayer, name, url, volume, coords, radius, loop, routingBucket)"
            ],
            [
              "PlayUrlAttached",
              "PlayUrlAttached(sourcePlayer, name, url, volume, entityNetId, radius, loop)"
            ],
            [
              "AttachToEntity",
              "AttachToEntity(uniqueId, entityNetId, offset)"
            ],
            [
              "DetachEntity",
              "DetachEntity(uniqueId)"
            ],
            [
              "Pause / Resume / Stop",
              "Controle por uniqueId."
            ],
            [
              "StopAll",
              "Remove todos os sons server-managed."
            ],
            [
              "UpdateCoords",
              "UpdateCoords(uniqueId, coords)"
            ],
            [
              "SetVolume / SetVolumeMax",
              "Volume base/limite."
            ],
            [
              "SetDistance",
              "SetDistance(uniqueId, radius)"
            ],
            [
              "SetLoop",
              "SetLoop(uniqueId, bool)"
            ],
            [
              "SetTimestamp",
              "SetTimestamp(uniqueId, seconds)"
            ],
            [
              "FadeIn / FadeOut",
              "Fades compartilhados."
            ],
            [
              "SoundExists / GetAllSounds",
              "Introspecção do registry."
            ]
          ]
        }
      },
      {
        "id": "native-overview",
        "title": {
          "pt": "Ponte de sons nativos GTA",
          "en": "GTA native sound bridge"
        },
        "text": {
          "pt": "client/native_sound.lua e server/native_sound.lua são independentes do WebAudio. Eles usam APIs nativas GTA para audioName/audioRef e podem tocar em entity ou coordenadas. Também aceitam sequência de nomes, audioBank, timeout, intervalo, range e regras de oclusão.",
          "en": "client/native_sound.lua and server/native_sound.lua are separate from WebAudio. They use GTA native audioName/audioRef APIs and can play from entities or coordinates. They also support name sequences, audioBank, timeout, interval, range and occlusion rules."
        }
      },
      {
        "id": "native-local",
        "title": {
          "pt": "Exemplo — som nativo local",
          "en": "Example — local native sound"
        },
        "code": "exports['pr_3dsound']:PlayLocalNativeSoundFromCoords({\n    audioName = 'NAV_UP_DOWN',\n    audioRef = 'HUD_FRONTEND_DEFAULT_SOUNDSET',\n    coords = GetEntityCoords(PlayerPedId()),\n    range = 20.0,\n    clientRangeCheck = true\n})"
      },
      {
        "id": "native-sequence",
        "title": {
          "pt": "Sequência de sons nativos",
          "en": "Native sound sequence"
        },
        "text": {
          "pt": "audioName pode ser string ou array. interval/delayBetweenSounds define o tempo entre elementos. retainSoundIds controla se IDs nativos precisam ser mantidos pelo helper.",
          "en": "audioName can be a string or array. interval/delayBetweenSounds sets spacing between items. retainSoundIds controls native sound ID retention."
        },
        "code": "exports['pr_3dsound']:PlayNativeSoundFromEntity({\n    entity = vehicle,\n    audioName = {\n        'NAV_UP_DOWN',\n        'SELECT'\n    },\n    audioRef = 'HUD_FRONTEND_DEFAULT_SOUNDSET',\n    interval = 250,\n    timeout = 2500,\n    retainSoundIds = false\n})"
      },
      {
        "id": "native-occlusion",
        "title": {
          "pt": "Oclusão nos sons nativos",
          "en": "Native-sound occlusion"
        },
        "text": {
          "pt": "Native audio não passa pelo low-pass do WebAudio. O helper pode fazer raycast antes de tocar e então silenciar, trocar audioName/audioRef ou pular a reprodução conforme a configuração.",
          "en": "Native audio does not pass through WebAudio low-pass. The helper may raycast before playback and then mute, swap audioName/audioRef or skip playback according to configuration."
        },
        "code": "exports['pr_3dsound']:PlayNativeSoundFromCoords({\n    audioName = 'BEEP_RED',\n    audioRef = 'DLC_HEIST_HACKING_SNAKE_SOUNDS',\n    coords = sourceCoords,\n    range = 35.0,\n    occlusion = true,\n    occlusionMode = 'mute',\n    skipOnOcclusion = true,\n\n    -- alternativa: trocar o som quando obstruído\n    occludedAudioName = 'NAV_UP_DOWN',\n    occludedAudioRef = 'HUD_FRONTEND_DEFAULT_SOUNDSET'\n})"
      },
      {
        "id": "native-shared",
        "title": {
          "pt": "Som nativo compartilhado",
          "en": "Shared native audio"
        },
        "text": {
          "pt": "Server exports ForAll selecionam listeners elegíveis. Para entity/coords, o server não precisa transmitir cegamente para todos: ele pode selecionar players por range. Requests client-side compartilhados também possuem limites de raio, distância e cooldown.",
          "en": "Server ForAll exports select eligible listeners. For entity/coords playback the server can select players by range instead of blindly broadcasting. Client shared requests also enforce radius, source-distance and cooldown limits."
        },
        "table": {
          "headers": [
            "Proteção",
            "Valor atual"
          ],
          "rows": [
            [
              "MAX_CLIENT_RADIUS",
              "80.0"
            ],
            [
              "MAX_CLIENT_SOURCE_DISTANCE",
              "80.0"
            ],
            [
              "CLIENT_REQUEST_COOLDOWN",
              "250 ms"
            ]
          ]
        }
      },
      {
        "id": "native-api",
        "title": {
          "pt": "Exports de áudio nativo",
          "en": "Native-audio exports"
        },
        "table": {
          "headers": [
            "Lado",
            "Exports"
          ],
          "rows": [
            [
              "Client",
              "PlaySound / PlaySoundFromEntity / PlaySoundFromCoords"
            ],
            [
              "Client aliases",
              "PlayNativeSound / PlayNativeSoundFromEntity / PlayNativeSoundFromCoords"
            ],
            [
              "Client local",
              "PlayLocalNativeSound / PlayLocalNativeSoundFromEntity / PlayLocalNativeSoundFromCoords"
            ],
            [
              "Client shared",
              "PlaySharedNativeSoundFromEntity / PlaySharedNativeSoundFromCoords"
            ],
            [
              "Server",
              "PlaySound / PlaySoundFromEntity / PlaySoundFromCoords"
            ],
            [
              "Server aliases",
              "PlayNativeSound / PlayNativeSoundFromEntity / PlayNativeSoundFromCoords"
            ],
            [
              "Server all",
              "PlaySoundForAll / PlaySoundFromEntityForAll / PlaySoundFromCoordsForAll"
            ],
            [
              "Server all aliases",
              "PlayNativeSoundForAll / PlayNativeSoundFromEntityForAll / PlayNativeSoundFromCoordsForAll"
            ]
          ]
        }
      },
      {
        "id": "security",
        "title": {
          "pt": "Segurança",
          "en": "Security"
        },
        "text": {
          "pt": "A forma recomendada de controlar áudio compartilhado é chamar exports server-side dentro de resources confiáveis. No código atual, eventos client→server de controle ficam bloqueados por padrão e só passam quando pr_3dsound_allow_client_events=1 ou o player possui a ACE configurada por pr_3dsound_client_ace.",
          "en": "Recommended shared-audio control uses server-side exports from trusted resources. Current code blocks client→server control events by default unless pr_3dsound_allow_client_events=1 or the player has the ACE configured by pr_3dsound_client_ace."
        },
        "code": "# default atual\nsetr pr_3dsound_allow_client_events 0\nsetr pr_3dsound_client_ace pr_3dsound.control\n\n# liberar somente uma identidade administrativa\nadd_ace identifier.license:SUA_LICENSE pr_3dsound.control allow"
      },
      {
        "id": "security-note",
        "title": {
          "pt": "README x código atual da ACE",
          "en": "README vs current ACE behavior"
        },
        "note": {
          "pt": "O README ainda cita pr_3dsound.broadcast em alguns trechos de compatibilidade/teste. O server/server.lua v4.0.0 atual usa CLIENT_ACE = pr_3dsound.control por padrão para guarded client events. Esta documentação segue o código atual.",
          "en": "The README still mentions pr_3dsound.broadcast in some compatibility/test sections. Current server/server.lua v4.0.0 defaults CLIENT_ACE to pr_3dsound.control for guarded client events. This documentation follows current code."
        }
      },
      {
        "id": "validation",
        "title": {
          "pt": "Validação de entrada",
          "en": "Input validation"
        },
        "text": {
          "pt": "O servidor limita name, URL, paths, volume e radius. URL precisa ser http/https e ter até 2048 chars; path local rejeita '..', paths absolutos e strings acima de 256 chars; unique name aceita até 128 chars; volume é clamped em 0..1 e radius em 1..MAX_RADIUS.",
          "en": "Server validates names, URLs, local paths, volume and radius. URL must be http/https and <= 2048 chars; local paths reject '..', absolute paths and >256 chars; names allow <=128 chars; volume is clamped to 0..1 and radius to 1..MAX_RADIUS."
        }
      },
      {
        "id": "convars",
        "title": {
          "pt": "Convars de runtime",
          "en": "Runtime convars"
        },
        "table": {
          "headers": [
            "Convar",
            "Default",
            "Uso"
          ],
          "rows": [
            [
              "pr_3dsound_stream_interval",
              "1000",
              "Intervalo mínimo de streaming server-side; código limita a >=200 ms."
            ],
            [
              "pr_3dsound_stream_hysteresis",
              "8.0",
              "Margem adicional para stream-out."
            ],
            [
              "pr_3dsound_max_radius",
              "1000.0",
              "Raio máximo aceito por emitter server-side."
            ],
            [
              "pr_3dsound_entity_timeout",
              "10000",
              "Timeout de entity missing."
            ],
            [
              "pr_3dsound_entity_grace",
              "2500",
              "Grace para ownership/scope."
            ],
            [
              "pr_3dsound_allow_client_events",
              "0",
              "Compatibilidade: libera eventos client→server."
            ],
            [
              "pr_3dsound_client_ace",
              "pr_3dsound.control",
              "ACE usada para autorização."
            ],
            [
              "pr_3dsound_debug",
              "0",
              "Debug client-side."
            ]
          ]
        }
      },
      {
        "id": "performance",
        "title": {
          "pt": "Performance e boas práticas",
          "en": "Performance & best practices"
        },
        "cards": [
          [
            "Server streaming",
            "O servidor decide quem precisa receber cada emitter em vez de mandar todos os sons para todos os players."
          ],
          [
            "Histerese",
            "Reduz criação/destruição repetitiva na borda do raio."
          ],
          [
            "Raycast 400 ms",
            "Oclusão não é recalculada por frame."
          ],
          [
            "Lua attenuation",
            "Distância fica no Lua; Panner não duplica rolloff."
          ],
          [
            "Entity retry",
            "Attach tolera scope/ownership transitório sem recriar o som imediatamente."
          ],
          [
            "Unique IDs",
            "IDs server-side internos começam acima de 100000 para não colidir com sons locais."
          ]
        ]
      },
      {
        "id": "production-patterns",
        "title": {
          "pt": "Padrões recomendados em produção",
          "en": "Production patterns"
        },
        "bullets": {
          "pt": [
            "Prefira exports server-side para qualquer áudio compartilhado.",
            "Use uniqueId determinístico por objeto lógico: radio:shop:12, radio:vehicle:<netId>, alarm:door:45.",
            "Use URL direta com CORS quando espacialização precisa ser convincente.",
            "Para YouTube/SoundCloud, trate HRTF como indisponível.",
            "Não use radius maior que o necessário; deixe proximity streaming trabalhar a seu favor.",
            "Não habilite client/test_commands.lua em produção.",
            "Aplique FadeOut antes de Stop quando quiser transição suave.",
            "Use AttachToEntity/PlayUrlAttached em vez de atualizar coords manualmente quando existir Network ID confiável.",
            "Use native sound bridge para sons GTA/UI onde WebAudio não é necessário."
          ],
          "en": [
            "Prefer server-side exports for shared audio.",
            "Use deterministic unique IDs per logical object.",
            "Use direct CORS-enabled URLs when convincing spatialization matters.",
            "Treat YouTube/SoundCloud HRTF as unavailable.",
            "Keep radius no larger than necessary.",
            "Do not enable client/test_commands.lua in production.",
            "FadeOut before Stop for smooth transitions.",
            "Prefer entity attachment when a reliable Network ID exists.",
            "Use native sound bridge for GTA/UI sounds when WebAudio is unnecessary."
          ]
        }
      }
    ]
  },
  pr_boombox: {
    name: 'PR Boombox',
    code: 'pr_boombox',
    repo: 'https://github.com/Pierremoraes-ofc/pr_boombox',
    category: { pt: 'Hobby • FiveM / Áudio 3D e mídia', en: 'Hobby • FiveM / 3D audio & media' },
    lead: {
      pt: 'Sistema de áudio 3D para FiveM com caixas de som físicas, uso por item, carry sincronizado, playlists persistentes por jogador, reprodução por URL, controle de volume, atalhos, suporte a veículos e integração opcional com o PR Sound System para distribuir a mesma música por vários alto-falantes instalados no carro.',
      en: 'FiveM 3D audio system with physical speakers, usable items, synchronized carry, per-player persistent playlists, URL playback, volume controls, hotkeys, vehicle playback and optional PR Sound System integration that distributes one track across multiple installed vehicle speakers.'
    },
    facts: [
      ['Version', '2.1.7'],
      ['Required', 'pr_bridge / pr_3dsound / ox_lib'],
      ['Playlist storage', 'SQL'],
      ['Playback engine', 'pr_3dsound'],
      ['Placement sync', 'Network entity + State Bags'],
      ['Configured boombox items', '10'],
      ['Default volume', '50%'],
      ['Volume range', '0–100'],
      ['Default open key', 'F7'],
      ['Play/Pause key', 'F9'],
      ['Stop key', 'F10'],
      ['Vehicle integration', 'Optional pr_soundSystem']
    ],
    sections: [
      {
        id:'overview',
        title:{pt:'Visão geral',en:'Overview'},
        text:{
          pt:'O PR Boombox transforma caixas de som em entidades reais do mundo: o item sai do inventário, o servidor cria um prop networked, grava identidade e estado em State Bags e o player pode abrir o player, carregar a caixa, colocá-la novamente no chão ou guardá-la de volta no inventário. A música é reproduzida via PR 3D Sound e a sessão é sincronizada para todos os clients.',
          en:'PR Boombox turns speakers into real world entities: the item leaves inventory, the server creates a networked prop, stores identity/state in State Bags, and the player can open the player, carry the speaker, place it back down or return it to inventory. Music is played through PR 3D Sound and the playback session is synchronized to all clients.'
        },
        bullets:{
          pt:[
            '10 itens/modelos de rádio configurados de fábrica.',
            'Distância sonora individual por modelo.',
            'Carry com bone, offset, rotação e animações configuráveis por item.',
            'Playlists e músicas persistentes no banco de dados.',
            'Play/Pause, Stop e volume sincronizados.',
            'Target via pr_bridge, com fallback por teclado quando target não estiver disponível.',
            'Reprodução em boombox, caixa carregada pelo player ou veículo.',
            'Integração opcional com pr_soundSystem para som automotivo multi-speaker.',
            'State Bags mantêm identidade, owner, item, distância e estado de carry da caixa.'
          ],
          en:[
            '10 preconfigured radio/speaker items.',
            'Per-model sound distance.',
            'Per-item carry bone, offset, rotation and animations.',
            'Persistent playlists and songs in SQL.',
            'Synchronized Play/Pause, Stop and volume.',
            'Target interaction through pr_bridge with keyboard fallback.',
            'Playback on a boombox, carried speaker or vehicle.',
            'Optional pr_soundSystem multi-speaker vehicle integration.',
            'State Bags store boombox identity, owner, item, distance and carried state.'
          ]
        }
      },
      {
        id:'runtime-architecture',
        title:{pt:'Arquitetura em runtime',en:'Runtime architecture'},
        table:{
          headers:['Arquivo','Responsabilidade'],
          rows:[
            ['fxmanifest.lua','Dependências e scripts realmente carregados.'],
            ['shared/config.lua','Itens, modelos, distâncias, carry, hotkeys e integração de áudio.'],
            ['shared/language.lua','Traduções pt-br / en-Usa / es.'],
            ['client/main.lua','Props, State Bags, target, carry, player de áudio e integração veicular.'],
            ['client/menu.lua','Menus ox_lib, playlists, músicas e controles do player.'],
            ['server/main.lua','Sessões, autoridade de props, playlists, SQL e usable items.'],
            ['server/version.lua','Verificação de versão no GitHub.'],
            ['pr_bridge','Fornece pr_lib: callback, DB, framework, inventory, notify e target.'],
            ['pr_3dsound','Engine de reprodução espacial usada pelo resource.']
          ]
        },
        note:{
          pt:'O repositório também contém shared/main.lua e shared/bridge.lua, mas eles não estão listados no fxmanifest 2.1.7. Portanto, a documentação considera pr_bridge como o bridge ativo em runtime e trata esses dois arquivos como código legado/auxiliar não carregado pela versão atual.',
          en:'The repository also contains shared/main.lua and shared/bridge.lua, but they are not listed in the 2.1.7 fxmanifest. This documentation therefore treats pr_bridge as the active runtime bridge and those files as legacy/helper code not loaded by the current version.'
        }
      },
      {
        id:'installation',
        title:{pt:'Instalação',en:'Installation'},
        text:{
          pt:'O fxmanifest declara três dependências obrigatórias. O PR Boombox também precisa de um provider SQL disponível através do pr_bridge para que playlists sejam persistidas.',
          en:'The fxmanifest declares three required dependencies. PR Boombox also needs an SQL provider available through pr_bridge for playlist persistence.'
        },
        code:"ensure ox_lib\nensure pr_bridge\nensure pr_3dsound\nensure pr_boombox\n\n-- opcional, para áudio multi-speaker em veículos\nensure pr_soundSystem"
      },
      {
        id:'database',
        title:{pt:'Banco de dados',en:'Database'},
        text:{
          pt:'Com PR.autoDb=true, server/main.lua cria automaticamente as duas tabelas que o fluxo atual usa: pr_boomboxplaylists e pr_boomboxsongs. O arquivo shared/database.sql também contém pr_boomboxsounds, porém o código 2.1.7 não consulta essa terceira tabela.',
          en:'With PR.autoDb=true, server/main.lua automatically creates the two tables used by the current flow: pr_boomboxplaylists and pr_boomboxsongs. shared/database.sql also defines pr_boomboxsounds, but 2.1.7 code does not query that third table.'
        },
        code:"PR.autoDb = true"
      },
      {
        id:'database-schema',
        title:{pt:'Schema das playlists',en:'Playlist schema'},
        table:{
          headers:['Tabela / Campo','Uso'],
          rows:[
            ['pr_boomboxplaylists.id','ID da playlist.'],
            ['pr_boomboxplaylists.user','Identifier/citizen/character resolvido pelo pr_bridge.'],
            ['pr_boomboxplaylists.playlist','Nome, até 50 caracteres.'],
            ['pr_boomboxplaylists.created_at','Timestamp de criação.'],
            ['pr_boomboxsongs.id','ID da música.'],
            ['pr_boomboxsongs.playlist_id','Playlist proprietária.'],
            ['pr_boomboxsongs.url','URL de áudio, até 255 caracteres.'],
            ['pr_boomboxsongs.name','Nome da música, até 150 caracteres.'],
            ['pr_boomboxsongs.author','Autor, até 50 caracteres.'],
            ['pr_boomboxsongs.maxDuration','Duração informada, em segundos.']
          ]
        }
      },
      {
        id:'items',
        title:{pt:'Itens de boombox configurados',en:'Configured boombox items'},
        table:{
          headers:['Item','Prop','Distância'],
          rows:[
            ['boombox_radio','prop_boombox_01','45'],
            ['boombox_radio_01','prop_boombox_01','45'],
            ['boombox_radio_03','prop_radio_01','15'],
            ['boombox_radio_04','v_res_mm_audio','25'],
            ['boombox_radio_06','v_res_fh_speakerdock','28'],
            ['boombox_radio_07','as_prop_as_speakerdock','28'],
            ['boombox_radio_08','v_ind_cs_hifi','21'],
            ['boombox_radio_09','sm_prop_smug_radio_01','19'],
            ['boombox_radio_10','v_res_j_radio','19'],
            ['boombox_radio_11','m24_1_prop_m41_radio_01a','31']
          ]
        }
      },
      {
        id:'add-item',
        title:{pt:'Como adicionar uma nova caixa de som',en:'How to add a new speaker'},
        text:{
          pt:'O item precisa existir no inventário e também em PR.bomboxItem. Quando PR.useItem=true, o servidor registra todos os nomes dessa tabela como usable item através do pr_bridge.',
          en:'The item must exist in the inventory and in PR.bomboxItem. With PR.useItem=true, the server registers every configured item name as a usable item through pr_bridge.'
        },
        code:"PR.bomboxItem['boombox_custom'] = {\n    prop = 'prop_boombox_01',\n    distance = 30,\n    Carry = {\n        bone = 57005,\n        offset = { x = 0.24, y = 0.04, z = -0.16 },\n        rotation = { x = -90.0, y = 0.0, z = 80.0 },\n        anim = {\n            dict = 'missheistdocksprep1hold_cellphone',\n            name = 'static',\n            flag = 49\n        },\n        pickupAnim = {\n            dict = 'pickup_object',\n            name = 'pickup_low',\n            duration = 1000,\n            flag = 50\n        }\n    }\n}"
      },
      {
        id:'use-item-flow',
        title:{pt:'Fluxo ao usar o item',en:'Usable item flow'},
        text:{
          pt:'O registro tenta primeiro pr_lib.inventory.RegisterUsableItem e também o adapter de framework. Um debounce de 750 ms evita callback duplicado do mesmo source/item/slot. Se o player já possui uma caixa colocada ou um placement pendente, o uso é recusado.',
          en:'Registration first tries pr_lib.inventory.RegisterUsableItem and also the framework adapter. A 750 ms debounce prevents duplicate callbacks for the same source/item/slot. If the player already has a placed speaker or pending placement, use is rejected.'
        },
        code:"usar item\n  ↓\nRemoveItem(source, item, 1, slot)\n  ↓\npendingPlacement[source] = item\n  ↓\nclient:placeProp\n  ↓\nserver:createProp\n  ↓\nnetwork entity + State Bags"
      },
      {
        id:'placement',
        title:{pt:'Criação e posicionamento da caixa',en:'Speaker creation and placement'},
        text:{
          pt:'O client calcula um ponto cerca de 1,2 m à frente do ped, mas a entidade é criada pelo servidor. Depois de obter o Network ID, o servidor congela o objeto, grava os State Bags e registra a caixa em playersPlaced[source].',
          en:'The client calculates a point roughly 1.2 m in front of the ped, but the entity itself is created by the server. Once a Network ID exists, the server freezes it, writes State Bags and registers the speaker in playersPlaced[source].'
        }
      },
      {
        id:'statebags',
        title:{pt:'State Bags da entidade',en:'Entity State Bags'},
        table:{
          headers:['State','Conteúdo'],
          rows:[
            ['pr_boombox','true — identifica entidade do sistema.'],
            ['pr_boombox_owner','Server ID do owner.'],
            ['pr_boombox_item','Nome do item que originou a caixa.'],
            ['pr_boombox_distance','Distância sonora configurada para o item.'],
            ['pr_boombox_carried','true/false conforme está sendo carregada.']
          ]
        }
      },
      {
        id:'carry',
        title:{pt:'Carry sincronizado',en:'Synchronized carry'},
        text:{
          pt:'Carry não cria outro prop. O mesmo objeto networked é descongelado e anexado ao bone do ped. O servidor altera pr_boombox_carried e transmite syncCarry para todos. Clients que recebem o State Bag também conseguem reconstruir o attach no owner correto.',
          en:'Carry does not create a second prop. The same networked object is unfrozen and attached to the ped bone. The server updates pr_boombox_carried and broadcasts syncCarry. Clients receiving the State Bag can also rebuild the attachment on the correct owner.'
        },
        code:"bone = 57005\noffset = { x = 0.24, y = 0.04, z = -0.16 }\nrotation = { x = -90.0, y = 0.0, z = 80.0 }"
      },
      {
        id:'carry-controls',
        title:{pt:'Controles ao carregar',en:'Carry controls'},
        table:{
          headers:['Controle','Ação'],
          rows:[
            ['E / control 38','Colocar a caixa novamente no chão.'],
            ['G / control 47','Guardar a caixa de volta no inventário.']
          ]
        },
        note:{
          pt:'O player não pode iniciar carry enquanto estiver dentro de um veículo.',
          en:'The player cannot start carry while inside a vehicle.'
        }
      },
      {
        id:'ownership',
        title:{pt:'Propriedade do prop',en:'Prop ownership'},
        text:{
          pt:'Carry, reposicionamento e pickup são validados no servidor contra playersPlaced[source]. Portanto, outro player pode ver o target, mas o servidor não autoriza mover ou guardar uma caixa que não pertence àquele source.',
          en:'Carry, repositioning and pickup are server-validated against playersPlaced[source]. Another player may see the target, but the server does not authorize moving or storing a speaker owned by another source.'
        }
      },
      {
        id:'pickup',
        title:{pt:'Guardar de volta no inventário',en:'Returning the speaker to inventory'},
        text:{
          pt:'pickupProp para a sessão ligada à entidade, remove playersPlaced[source], devolve o item configurado ao inventário quando PR.useItem=true, apaga a entidade no servidor e avisa todos os clients para limparem o prop local.',
          en:'pickupProp stops sessions bound to the entity, clears playersPlaced[source], returns the configured item when PR.useItem=true, deletes the entity server-side and tells all clients to clear local references.'
        }
      },
      {
        id:'target',
        title:{pt:'Target e fallback sem target',en:'Target and no-target fallback'},
        text:{
          pt:'Quando pr_lib.target.addModel está disponível, todos os props configurados recebem quatro ações. Sem target, o sistema usa TextUI e controles de teclado para a caixa própria colocada.',
          en:'When pr_lib.target.addModel is available, every configured prop receives four actions. Without a target adapter, the system falls back to TextUI and keyboard controls for the locally owned placed speaker.'
        },
        table:{
          headers:['Ação','Função'],
          rows:[
            ['Open music','Abre o menu e seleciona a caixa como output.'],
            ['Carry radio','Pega a caixa na mão.'],
            ['Place ground','Coloca a caixa carregada no chão.'],
            ['Pickup radio','Guarda no inventário.']
          ]
        }
      },
      {
        id:'no-target-controls',
        title:{pt:'Controles quando não há target',en:'Controls without target'},
        table:{
          headers:['Controle','Ação'],
          rows:[
            ['E / control 38','Abrir o menu quando perto da caixa.'],
            ['H / control 74','Carregar a caixa.'],
            ['G / control 47','Guardar a caixa.']
          ]
        }
      },
      {
        id:'menu',
        title:{pt:'Menu principal do player',en:'Main player menu'},
        text:{
          pt:'O menu é construído com ox_lib e possui três entradas principais: player atual, playlists e criação de playlist. Se já existe uma sessão ativa, Play abre diretamente os controles; caso contrário leva às playlists.',
          en:'The menu is built with ox_lib and has three main entries: current player, playlists and playlist creation. If a session is active, Play opens player controls directly; otherwise it opens playlists.'
        }
      },
      {
        id:'playlist-create',
        title:{pt:'Criando playlists e músicas',en:'Creating playlists and songs'},
        steps:{
          pt:[
            'Abra /bombox ou F7.',
            'Selecione Criar Playlist.',
            'Informe um nome de 2 a 50 caracteres.',
            'Abra a playlist criada.',
            'Selecione Adicionar música.',
            'Informe nome, URL, autor opcional e duração opcional.',
            'A música passa a ser carregada da tabela pr_boomboxsongs.'
          ],
          en:[
            'Open /bombox or F7.',
            'Select Create Playlist.',
            'Enter a 2–50 character name.',
            'Open the newly created playlist.',
            'Select Add song.',
            'Enter name, URL, optional author and optional duration.',
            'The song is then loaded from pr_boomboxsongs.'
          ]
        }
      },
      {
        id:'playlist-security',
        title:{pt:'Segurança das playlists',en:'Playlist ownership security'},
        text:{
          pt:'Adicionar, excluir música e excluir playlist chamam ownsPlaylist no servidor. A query exige simultaneamente o ID da playlist e o identifier do source, impedindo que um player altere playlists de outro apenas enviando outro ID.',
          en:'Adding/removing songs and deleting playlists call ownsPlaylist server-side. The query requires both playlist ID and source identifier, preventing a player from modifying another player’s playlist by submitting a different ID.'
        }
      },
      {
        id:'play-target-priority',
        title:{pt:'Como o output de áudio é escolhido',en:'How the playback output is selected'},
        text:{
          pt:'getPlaybackTarget possui prioridade explícita. Isso evita que abrir o menu dentro de um carro substitua uma caixa que o player está carregando ou acabou de selecionar.',
          en:'getPlaybackTarget uses explicit priority so opening the menu inside a vehicle does not override a speaker the player is carrying or has just selected.'
        },
        code:"1. caixa carregada\n2. caixa selecionada recentemente\n3. veículo atual\n4. boombox válido mais próximo\n5. nenhum target"
      },
      {
        id:'session',
        title:{pt:'Sessão de reprodução',en:'Playback session'},
        text:{
          pt:'Cada source possui no máximo uma sessão ativa em playersActive[source]. O ID sonoro é determinístico: pr_boombox:<serverId>. Iniciar outra música sobrescreve a sessão e, no client, playLocalSound destrói primeiro o som com o mesmo ID antes de iniciar o novo.',
          en:'Each source has at most one active session in playersActive[source]. The sound ID is deterministic: pr_boombox:<serverId>. Starting another song replaces the session and playLocalSound destroys the previous sound with the same ID before starting the next one.'
        },
        code:"{\n  id = 'pr_boombox:12',\n  owner = 12,\n  mode = 'prop',\n  entityNetId = 456,\n  song = {...},\n  playlist = {...},\n  songIndex = 1,\n  volume = 50,\n  distance = 45,\n  paused = false\n}"
      },
      {
        id:'sync',
        title:{pt:'Sincronização para todos os jogadores',en:'Synchronization to all players'},
        text:{
          pt:'Play, pause/resume, stop, volume e distance são enviados pelo servidor para todos os clients. Quando um player entra depois, o client aguarda 2 segundos, chama pr_boombox:getActiveSessions e recria localmente cada sessão já ativa.',
          en:'Play, pause/resume, stop, volume and distance are broadcast by the server to all clients. A joining player waits two seconds, calls pr_boombox:getActiveSessions and recreates every currently active session locally.'
        }
      },
      {
        id:'3dsound',
        title:{pt:'Integração com PR 3D Sound',en:'PR 3D Sound integration'},
        text:{
          pt:'Quando PR.SoundResource é pr_3dsound, o caminho preferido dispara pr_3dsound:client:playUrlPos e depois attachToEntity quando existe entityNetId. Volume do menu é convertido de 0–100 para 0.0–1.0 antes de ser enviado à engine.',
          en:'When PR.SoundResource is pr_3dsound, the preferred path triggers pr_3dsound:client:playUrlPos and then attachToEntity when an entityNetId exists. Menu volume is converted from 0–100 into 0.0–1.0 before reaching the audio engine.'
        },
        code:"volume3D = session.volume / 100"
      },
      {
        id:'sound-export-compat',
        title:{pt:'Compatibilidade de exports de som',en:'Sound export compatibility'},
        text:{
          pt:'PR.SoundExports lista vários aliases para playAttached, play, pause, resume, destroy, volume e distance. exportCall tenta cada nome e também tenta chamada com self, permitindo compatibilidade com diferentes assinaturas do resource de áudio.',
          en:'PR.SoundExports lists aliases for playAttached, play, pause, resume, destroy, volume and distance. exportCall tries each name and also retries with self, allowing compatibility with multiple audio-resource signatures.'
        }
      },
      {
        id:'vehicle',
        title:{pt:'Reprodução em veículo',en:'Vehicle playback'},
        text:{
          pt:'Se não houver boombox carregada/selecionada e o player estiver dentro de um veículo, o veículo vira o playback target. Sem pr_soundSystem, o áudio pode ser anexado ao próprio veículo. Com pr_soundSystem ativo, o PR Boombox exige que o carro possua ao menos um prop de alto-falante reconhecido.',
          en:'If there is no carried/selected boombox and the player is inside a vehicle, the vehicle becomes the playback target. Without pr_soundSystem the audio can attach to the vehicle itself. With pr_soundSystem running, PR Boombox requires at least one recognized speaker prop installed in the car.'
        }
      },
      {
        id:'vehicle-multispeaker',
        title:{pt:'Paredão / múltiplos alto-falantes',en:'Multi-speaker vehicle audio'},
        text:{
          pt:'Com pr_soundSystem, o client lê pr_sound_props no State Bag do veículo ou GlobalState.pr_sound_vehicles pela placa. Cada prop cujo model está em PR.SoundSystemWhitelist gera uma fonte 3D independente tocando a mesma URL.',
          en:'With pr_soundSystem, the client reads pr_sound_props from the vehicle State Bag or GlobalState.pr_sound_vehicles by plate. Every prop whose model appears in PR.SoundSystemWhitelist becomes an independent 3D source playing the same URL.'
        },
        code:"música\n  ├─ speaker 1 -> pr_boombox:12:speaker:1\n  ├─ speaker 2 -> pr_boombox:12:speaker:2\n  └─ speaker 3 -> pr_boombox:12:speaker:3"
      },
      {
        id:'vehicle-speaker-position',
        title:{pt:'Posição real de cada fonte sonora',en:'Real position of each sound source'},
        text:{
          pt:'Para cada speaker, getSpeakerCoords usa bone do veículo e offsets ox/oy/oz gravados pelo pr_soundSystem. Se o objeto físico correspondente for encontrado, sua posição real é usada. Um updater roda a cada 250 ms e envia pr_3dsound:client:updateCoords, fazendo o som acompanhar o veículo em movimento.',
          en:'For each speaker, getSpeakerCoords uses the vehicle bone plus ox/oy/oz offsets saved by pr_soundSystem. If the matching physical object is found, its real coordinates are used. An updater runs every 250 ms and sends pr_3dsound:client:updateCoords so sound sources follow a moving vehicle.'
        }
      },
      {
        id:'amplifiers',
        title:{pt:'Amplificadores aumentam o alcance',en:'Amplifiers increase range'},
        text:{
          pt:'buildVehicleSoundLayout conta props presentes em PR.SoundSystemAmplifield. A distância do grupo é calculada como SoundSystemDistance + quantidadeDeAmplificadores × SoundSystemDistancePlus.',
          en:'buildVehicleSoundLayout counts props listed in PR.SoundSystemAmplifield. Group distance is calculated as SoundSystemDistance + amplifierCount × SoundSystemDistancePlus.'
        },
        code:"PR.SoundSystemDistance = 45\nPR.SoundSystemDistancePlus = 15\n\n-- 0 amplificadores = 45\n-- 1 amplificador  = 60\n-- 2 amplificadores = 75\n-- 3 amplificadores = 90"
      },
      {
        id:'volume',
        title:{pt:'Controle de volume',en:'Volume control'},
        text:{
          pt:'O player control usa slider de PR.MinVolume até PR.MaxVolume. O servidor também clampa o valor antes de salvar e retransmitir. O padrão atual é 0–100 com volume inicial 50.',
          en:'Player controls use a slider from PR.MinVolume through PR.MaxVolume. The server also clamps the value before storing and broadcasting it. Current defaults are 0–100 with initial volume 50.'
        },
        code:"PR.DefaultVolume = 50\nPR.MinVolume = 0\nPR.MaxVolume = 100"
      },
      {
        id:'distance',
        title:{pt:'Distância do som',en:'Sound distance'},
        text:{
          pt:'Para boombox física, a distância vem prioritariamente de PR.bomboxItem[item].distance, então o evento setDistance não consegue alterar livremente uma caixa colocada: o servidor volta ao valor do item. PR.DefaultDistance é fallback.',
          en:'For physical boomboxes, range primarily comes from PR.bomboxItem[item].distance, so setDistance cannot freely override a placed speaker: the server restores the item-defined range. PR.DefaultDistance is the fallback.'
        }
      },
      {
        id:'hotkeys',
        title:{pt:'Comando e atalhos',en:'Command and hotkeys'},
        table:{
          headers:['Entrada','Padrão','Função'],
          rows:[
            ['/bombox','PR.Command','Abrir o menu.'],
            ['F7','PR.Keybinds.open','Abrir o menu.'],
            ['F9','PR.Keybinds.playPause','Alternar pause/resume da sessão do próprio player.'],
            ['F10','PR.Keybinds.stop','Parar a sessão do próprio player.']
          ]
        }
      },
      {
        id:'playlist-current-behavior',
        title:{pt:'Playlist: comportamento implementado hoje',en:'Playlist: currently implemented behavior'},
        text:{
          pt:'Ao tocar uma playlist, o menu permite marcar Randomizar e escolher a música inicial. Randomizar escolhe um índice aleatório. O checkbox Order é exibido, mas input[2] não é utilizado depois do dialog. Também não existe listener de término da música para avançar automaticamente para songIndex+1.',
          en:'When starting a playlist, the dialog allows Randomize and selecting an initial song. Randomize chooses a random index. The Order checkbox is rendered, but input[2] is not used after the dialog. There is also no end-of-track listener that automatically advances to songIndex+1.'
        },
        note:{
          pt:'Na versão 2.1.7, “playlist” funciona como biblioteca/seleção de músicas; reprodução sequencial automática ainda não está implementada neste código.',
          en:'In version 2.1.7, a playlist acts as a music library/selection; automatic sequential playback is not implemented in this code.'
        }
      },
      {
        id:'duration',
        title:{pt:'Campo maxDuration',en:'maxDuration field'},
        text:{
          pt:'maxDuration é salvo e retornado pelo banco, porém client/main.lua e client/menu.lua não usam esse valor para cortar, avançar ou encerrar reprodução automaticamente.',
          en:'maxDuration is stored and returned by the database, but client/main.lua and client/menu.lua do not use it to cut, advance or automatically stop playback.'
        }
      },
      {
        id:'security-playback',
        title:{pt:'Validação de reprodução — ponto de atenção',en:'Playback validation — important caveat'},
        text:{
          pt:'pr_boombox:server:play valida apenas a existência de data.song.url. O servidor não confirma se a música pertence a uma playlist do source, não valida domínio/URL e não confirma que entityNetId pertence ao player antes de retransmitir a sessão. Para servidor público, o recomendado é validar URL e target no server.',
          en:'pr_boombox:server:play only checks that data.song.url exists. The server does not verify that the song belongs to the source playlist, validate URL/domain, or confirm target entity ownership before broadcasting the session. Public servers should validate URL and target server-side.'
        }
      },
      {
        id:'prop-lifecycle',
        title:{pt:'Persistência e ciclo de vida dos props',en:'Prop persistence and lifecycle'},
        text:{
          pt:'playersPlaced, pendingPlacement e playersActive são tabelas em memória. Não existe tabela SQL para posições de boombox, portanto a caixa não é persistida como mundo permanente entre restarts.',
          en:'playersPlaced, pendingPlacement and playersActive are in-memory tables. There is no SQL table for boombox world positions, so placed speakers are not persistent world objects across resource/server restarts.'
        },
        note:{
          pt:'No playerDropped atual, a sessão e os registros em memória são limpos, mas o código não chama DeleteEntity no prop colocado. Isso pode deixar uma entidade órfã até a limpeza natural/restart, sem owner registrado em playersPlaced. Vale adicionar cleanup explícito.',
          en:'On the current playerDropped path, playback and in-memory records are cleared, but the placed entity is not explicitly deleted. This can leave an orphan entity until natural cleanup/restart with no owner entry in playersPlaced. Explicit cleanup is recommended.'
        }
      },
      {
        id:'version-check',
        title:{pt:'Version checker — inconsistência atual',en:'Version checker — current inconsistency'},
        text:{
          pt:'server/version.lua usa Config.VersionCheck, Config.Debug e Lang:t(...), enquanto a configuração principal desta versão usa PR.Debug, PR.* e a função L(...). Como Config não é definido pelo próprio repositório, esse arquivo depende de um global externo ou precisa ser alinhado ao padrão PR antes de ser considerado confiável.',
          en:'server/version.lua uses Config.VersionCheck, Config.Debug and Lang:t(...), while the main configuration in this version uses PR.Debug, PR.* and L(...). Because this repository does not define Config itself, that file depends on an external global or should be aligned with the PR configuration pattern before being considered reliable.'
        }
      },
      {
        id:'legacy-files',
        title:{pt:'Arquivos bridge legados no repositório',en:'Legacy bridge files in the repository'},
        text:{
          pt:'shared/main.lua e shared/bridge.lua contêm detecção própria de frameworks, inventários, SQL, minigames e chaves, inclusive comentários herdados de pr_soundSystem. Porém o fxmanifest não carrega esses arquivos. Alterá-los não muda o runtime atual do PR Boombox enquanto eles continuarem fora de shared_scripts.',
          en:'shared/main.lua and shared/bridge.lua contain their own framework, inventory, SQL, minigame and vehicle-key detection, including inherited pr_soundSystem comments. However, fxmanifest does not load these files. Editing them does not affect current PR Boombox runtime while they remain outside shared_scripts.'
        }
      },
      {
        id:'performance',
        title:{pt:'Performance e loops',en:'Performance and loops'},
        table:{
          headers:['Sistema','Cadência'],
          rows:[
            ['Session restore','Uma vez, ~2 s após iniciar o client.'],
            ['Carry help/animation','0 ms enquanto carregando.'],
            ['No-target proximity','750 ms longe; 0 ms quando próximo da caixa.'],
            ['Vehicle speaker coordinates','250 ms enquanto um grupo multi-speaker está tocando.'],
            ['Network entity resolve','Loops temporários com timeout, não permanentes.']
          ]
        }
      },
      {
        id:'troubleshooting',
        title:{pt:'Diagnóstico rápido',en:'Quick troubleshooting'},
        bullets:{
          pt:[
            'Item não cria caixa: confirme o item no inventário, PR.useItem=true e o mesmo nome em PR.bomboxItem.',
            'Item some e prop falha: o servidor possui placeFailed/createProp failure paths que tentam devolver o item; confira logs e model.',
            'Target não aparece: confirme adapter target no pr_bridge; existe fallback por teclado.',
            'Player não consegue pegar caixa de outro: comportamento esperado pela validação de ownership.',
            'Música não toca: confirme pr_3dsound iniciado e URL reproduzível.',
            'Música no carro não toca com pr_soundSystem: o veículo precisa ter um prop listado em SoundSystemWhitelist.',
            'Alto-falantes do carro estão sem posição correta: confira bone e offsets ox/oy/oz produzidos pelo pr_soundSystem.',
            'Volume funciona mas distance não muda na boombox: a distância da caixa é reimposta pelo config do item.',
            'Playlist não avança automaticamente: esse comportamento ainda não existe na 2.1.7.',
            'Caixa pode ficar órfã após disconnect: playerDropped não deleta explicitamente o prop.',
            'Version checker gera erro de Config: version.lua usa nomenclatura diferente da configuração PR.'
          ],
          en:[
            'Item does not create a speaker: verify the inventory item, PR.useItem=true and matching PR.bomboxItem key.',
            'Item disappears and prop creation fails: failure paths try to return the item; inspect logs and model validity.',
            'Target missing: verify the pr_bridge target adapter; keyboard fallback exists.',
            'Player cannot pick up another player’s speaker: expected ownership validation.',
            'No music: verify pr_3dsound and that the URL is playable.',
            'Vehicle music fails with pr_soundSystem: the vehicle needs a prop listed in SoundSystemWhitelist.',
            'Vehicle speakers have wrong positions: verify bone and ox/oy/oz from pr_soundSystem.',
            'Volume changes but boombox range does not: item configuration reasserts its distance.',
            'Playlist does not auto-advance: this behavior is not implemented in 2.1.7.',
            'Speaker may become orphaned after disconnect: playerDropped does not explicitly delete the entity.',
            'Version checker Config error: version.lua uses a different configuration namespace.'
          ]
        }
      },
      {
        id:'customization-checklist',
        title:{pt:'Checklist para criar uma nova caixa de som',en:'New speaker checklist'},
        steps:{
          pt:[
            'Crie o item no inventário.',
            'Adicione a mesma key em PR.bomboxItem.',
            'Escolha um prop válido do GTA/custom stream.',
            'Defina a distância sonora desejada.',
            'Ajuste bone, offset e rotation do Carry.',
            'Ajuste anim e pickupAnim se necessário.',
            'Use o item e confirme que ele é removido uma única vez.',
            'Teste criação server-side e Network ID.',
            'Teste Open, Carry, Place e Pickup via target.',
            'Teste o fallback sem target.',
            'Teste reprodução com dois jogadores.',
            'Teste pause/resume, stop e volume.',
            'Teste reconnect de um terceiro client enquanto música está tocando.',
            'Se usar pr_soundSystem, teste cada speaker e amplificador instalado no veículo.',
            'Teste disconnect do owner e defina uma política de cleanup para produção.'
          ],
          en:[
            'Create the item in your inventory system.',
            'Add the same key to PR.bomboxItem.',
            'Choose a valid GTA/custom streamed prop.',
            'Set the desired sound range.',
            'Tune carry bone, offset and rotation.',
            'Adjust carry/pickup animations if necessary.',
            'Use the item and confirm it is removed exactly once.',
            'Test server-side object creation and Network ID.',
            'Test Open, Carry, Place and Pickup through target.',
            'Test the no-target fallback.',
            'Test playback with two players.',
            'Test pause/resume, stop and volume.',
            'Test a third client joining while music is already playing.',
            'If using pr_soundSystem, test every installed speaker and amplifier.',
            'Test owner disconnect and define a production cleanup policy.'
          ]
        }
      }
    ]
  },
  pr_wep: {
    name: 'PR WEP',
    code: 'pr_wep',
    repo: 'https://github.com/Pierremoraes-ofc/pr-wep',
    category: { pt: 'Hobby • FiveM / Sistema de armas', en: 'Hobby • FiveM / Weapon system' },
    lead: {
      pt: 'Sistema completo de armas para FiveM que combina gerenciamento visual das armas no corpo, posicionamento individual por jogador, presets globais, coldres físicos, animações de saque e mira, modos de disparo, recoil, peso, sons, lanterna persistente, animação de rádio, lançamento físico de armas e recuperação pelo chão.',
      en: 'Complete FiveM weapon system combining visible weapons on the player body, per-player positioning, global presets, physical holsters, draw/aim animations, fire modes, recoil, weight, sounds, persistent flashlight, radio animations, physical weapon throwing and ground recovery.'
    },
    facts: [
      ['Version', '1.0.0'],
      ['Dependency', 'ox_lib'],
      ['Framework bridges', 'ESX / QBCore / QBox'],
      ['Inventories', 'ox_inventory / qb-inventory / qs-inventory / core_inventory / custom'],
      ['Targets', 'ox_target / qb-target / TextUI'],
      ['Persistence', 'JSON presets + per-license positions'],
      ['Weapon editor', 'Gizmo + orbital camera'],
      ['Fire modes', 'Safe / Single / Burst / Auto'],
      ['Sling limits', '10 total / 3 pistols / 3 heavy / 4 melee'],
      ['Optional audio', 'pr_3dsound event integration']
    ],
    sections: [
      {
        id:'overview',
        title:{pt:'Visão geral',en:'Overview'},
        text:{
          pt:'O PR WEP vai além de animações. O resource mantém armas guardadas visíveis no corpo, aplica acessórios do inventário no objeto visual, permite posicionar cada arma em ossos diferentes, salva preferências por jogador, suporta presets globais, controla modos de tiro, recoil, peso e ainda possui sistemas independentes de lanterna, rádio, inspeção, saque, lançamento e recuperação de armas.',
          en:'PR WEP goes beyond animations. It renders stored weapons on the player body, applies inventory attachments to the visual object, allows per-weapon bone positioning, persists player preferences, supports global presets, controls fire modes, recoil and weight, and also includes flashlight, radio, inspection, draw, throw and pickup systems.'
        },
        bullets:{
          pt:[
            'Armas do inventário aparecem fisicamente no corpo quando não estão equipadas.',
            'Configuração pessoal por license com fallback para preset global.',
            'Editor visual com gizmo, câmera orbital, rotação, translação e undo.',
            'Coldres físicos opcionais e posicionáveis.',
            'Attachments/components aparecem também na arma visual guardada.',
            'Modos Safe, Single, Burst e Full Auto por arma.',
            'Recoil por classe, mira instável, crosshair opcional e headshot crítico desativável.',
            'Peso das armas visíveis reduz velocidade de movimento.',
            'Lanterna permanece ligada em movimento e sincroniza por State Bag.',
            'Armas podem ser arremessadas fisicamente e recolhidas no chão.'
          ],
          en:[
            'Inventory weapons appear physically on the body while holstered.',
            'Per-license personal configuration with global preset fallback.',
            'Visual editor with gizmo, orbital camera, translate/rotate and undo.',
            'Optional physical holsters with independent positioning.',
            'Attachments/components also render on the holstered weapon object.',
            'Safe, Single, Burst and Full Auto modes per weapon.',
            'Class-based recoil, aim shake, optional hidden crosshair and critical-hit control.',
            'Visible weapon weight reduces movement speed.',
            'Flashlight stays on while moving and synchronizes through State Bags.',
            'Weapons can be physically thrown and picked back up.'
          ]
        }
      },
      {
        id:'architecture',
        title:{pt:'Arquitetura do resource',en:'Resource architecture'},
        table:{
          headers:['Arquivo','Responsabilidade'],
          rows:[
            ['config/config.lua','Configuração geral, armas, recoil, animações, sons, peso, rádio e inventário.'],
            ['client/sling.lua','Armas visíveis no corpo, limites, peso, editor e coldres.'],
            ['client/menu.lua','Menus ox_lib de loadout, presets, rádio, mira e saque.'],
            ['client/gizmo.lua','Editor 3D da posição/rotação.'],
            ['client/editor_camera.lua','Câmera orbital e zoom do editor.'],
            ['client/shotingmode.lua','Safe, Single, Burst e Full Auto.'],
            ['client/recoil.lua','Recoil, drunk aiming, crosshair e critical hits.'],
            ['client/flashlight.lua','Persistência e sincronização da lanterna.'],
            ['client/radioanimation.lua','Animações de rádio.'],
            ['client/weapanimation.lua','Animações/overrides de arma e mira.'],
            ['client/throwgun.lua','Arremessar, dropar e recolher arma.'],
            ['bridge/inventory/inventory.lua','Abstração de inventários.'],
            ['bridge/*','Compatibilidade ESX, QBCore e QBox.'],
            ['server/events.lua','Persistência JSON, callbacks, presets e áudio.'],
            ['server/throwgun.lua','Autoridade de remover/devolver armas jogadas.']
          ]
        }
      },
      {
        id:'installation',
        title:{pt:'Instalação e dependências',en:'Installation and dependencies'},
        text:{
          pt:'A única dependency declarada no fxmanifest é ox_lib. Os bridges detectam framework pelo resource iniciado. A reprodução dos sons de saque usa eventos do pr_3dsound, mas ele não está listado como dependency no fxmanifest atual.',
          en:'The only dependency declared in fxmanifest is ox_lib. Framework bridges activate according to the running resource. Draw sounds call pr_3dsound events, but pr_3dsound is not currently declared as an fxmanifest dependency.'
        },
        code:"ensure ox_lib\nensure pr-wep\n\n-- opcional para sons espaciais de saque\nensure pr_3dsound"
      },
      {
        id:'frameworks',
        title:{pt:'Frameworks suportados no código atual',en:'Frameworks supported by current code'},
        table:{
          headers:['Framework','Bridge'],
          rows:[
            ['ESX','bridge/esx'],
            ['QBCore','bridge/qb-core'],
            ['QBox / qbx_core','bridge/qbx_core']
          ]
        },
        note:{
          pt:'O description do fxmanifest menciona custom frameworks, porém o repositório atual não possui um bridge custom pronto. Para outro framework é necessário implementar as funções esperadas em Framework.',
          en:'The fxmanifest description mentions custom frameworks, but the current repository does not include a ready-made custom bridge. Another framework requires implementing the expected Framework functions.'
        }
      },
      {
        id:'inventory',
        title:{pt:'Inventários suportados',en:'Supported inventories'},
        table:{
          headers:['Config.Inventory','Integração presente'],
          rows:[
            ['auto','Detecta automaticamente.'],
            ['ox_inventory','Leitura, metadata, add/remove e CustomDrop.'],
            ['qb-inventory','Leitura e add/remove via Player.Functions.'],
            ['qs-inventory','Wrappers getUserInventory/addItem/removeItem.'],
            ['core_inventory','Wrappers getInventory/addItem/removeItem.'],
            ['custom','Chamadas esperadas em CustomInventory.']
          ]
        },
        note:{
          pt:'No auto do config, ox_inventory tem prioridade. Se não estiver iniciado e qb-core/qbx_core estiver, o valor é resolvido para qb-inventory antes de qs/core.',
          en:'In config auto-detection, ox_inventory has priority. If it is not running and qb-core/qbx_core is running, the value resolves to qb-inventory before qs/core.'
        }
      },
      {
        id:'main-config',
        title:{pt:'Configuração principal',en:'Main configuration'},
        code:"Config.Debug = true\nConfig.Language = 'pt-BR'\nConfig.Inventory = 'auto'\nConfig.UseWeaponAttachments = true\n\nConfig.MaxWeaponsAttached = 10\nConfig.MaxPistols = 3\nConfig.MaxHeavyWeapon = 3\nConfig.MeleeWeapon = 4\n\nConfig.Flashlight = true\nConfig.FlashlightKey = 38\nConfig.Target = 'ox_target'\nConfig.ThrowGun = true\nConfig.ThrowKeybind = 'l'\nConfig.WeapInspect = 'MOUSE_MIDDLE'\nConfig.Command = 'animweapon'\nConfig.OpenMenu = 'F9'"
      },
      {
        id:'weapon-schema',
        title:{pt:'Como cadastrar uma arma',en:'How to register a weapon'},
        text:{
          pt:'Cada arma em Config.Weapons define o model visual, o hash/nome da arma e os modos de tiro permitidos. O campo shothing é a fonte usada por client/shotingmode.lua.',
          en:'Each Config.Weapons entry defines the visual model, weapon hash/name and allowed fire modes. The shothing field is what client/shotingmode.lua reads.'
        },
        code:"Config.Weapons['WEAPON_MYRIFLE'] = {\n    model = `w_ar_myrifle`,\n    name = `WEAPON_MYRIFLE`,\n    shothing = { 0, 1, 3 }\n}\n\n-- 0 = Safe\n-- 1 = Single\n-- 2 = Burst\n-- 3 = Full Auto"
      },
      {
        id:'weapon-mode-examples',
        title:{pt:'Exemplos de configuração de modos',en:'Fire-mode configuration examples'},
        code:"-- Pistola: safe + single\nshothing = { 0, 1 }\n\n-- SMG: safe + single + auto\nshothing = { 0, 1, 3 }\n\n-- Arma com burst\nshothing = { 0, 1, 2, 3 }\n\n-- Minigun\nshothing = { 0, 3 }"
      },
      {
        id:'fire-modes',
        title:{pt:'Como funcionam os modos de disparo',en:'How fire modes work'},
        text:{
          pt:'A tecla Config.ShotingMode percorre somente os modos declarados na arma. O modo escolhido é mantido em FireMode.Weapons[weaponHash] enquanto o player está em jogo.',
          en:'Config.ShotingMode cycles only through modes declared for that weapon. The selected mode is kept in FireMode.Weapons[weaponHash] during the session.'
        },
        table:{
          headers:['Valor','Modo','Comportamento'],
          rows:[
            ['0','Safe','DisablePlayerFiring bloqueia o disparo.'],
            ['1','Single','Após o primeiro disparo, segurar o botão fica bloqueado até soltar.'],
            ['2','Burst','Permite a rajada curta e depois bloqueia enquanto o ataque continua pressionado.'],
            ['3','Full Auto','Deixa o disparo contínuo liberado.']
          ]
        }
      },
      {
        id:'fire-mode-ammo',
        title:{pt:'Proteção de munição nos modos',en:'Ammo handling in fire modes'},
        text:{
          pt:'O código também trata baixa munição. Quando resta 1 munição fora do burst, ou até 3 no burst, ShootingDisable é ativado e o clip é normalizado para impedir comportamento inconsistente do seletor.',
          en:'The code also handles low ammo. With one round left outside burst, or three or fewer in burst, ShootingDisable is enabled and the clip is normalized to avoid inconsistent selector behavior.'
        }
      },
      {
        id:'sling',
        title:{pt:'Sistema Sling — armas visíveis no corpo',en:'Sling system — visible body weapons'},
        text:{
          pt:'A cada segundo o Sling compara as armas conhecidas no inventário com a arma atualmente equipada. A arma equipada é removida do corpo visual; armas guardadas são criadas como WeaponObject e presas ao bone salvo. A lista real do inventário é atualizada por callback a cada 15 segundos.',
          en:'Every second Sling compares known inventory weapons against the currently equipped weapon. The equipped weapon is removed from the body render, while stored weapons are created as WeaponObjects and attached to the saved bone. The inventory weapon list refreshes through a callback every 15 seconds.'
        },
        code:"equipped -> remove visual attachment\nstored + saved position -> create visual weapon\n\nrefresh inventory weapons: 15s\nrender/update loop: 1s"
      },
      {
        id:'sling-limits',
        title:{pt:'Limites por categoria',en:'Per-category limits'},
        text:{
          pt:'Antes de anexar uma arma visual, canAttachClass aplica limite total e por classe. Pistolas são identificadas por Config.AimWeapons ou GROUP_PISTOL; melee por GROUP_MELEE; o restante entra como heavy.',
          en:'Before creating a visual attachment, canAttachClass enforces total and per-class limits. Pistols are identified through Config.AimWeapons or GROUP_PISTOL, melee through GROUP_MELEE, and everything else is treated as heavy.'
        },
        code:"Config.MaxWeaponsAttached = 10\nConfig.MaxPistols = 3\nConfig.MaxHeavyWeapon = 3\nConfig.MeleeWeapon = 4"
      },
      {
        id:'attachments',
        title:{pt:'Attachments aparecem na arma guardada',en:'Attachments render on holstered weapons'},
        text:{
          pt:'O servidor lê metadata.components, metadata.attachments, item.components e item.attachments. O client resolve nomes COMPONENT_* diretamente e, no ox_inventory, também consegue resolver itens de attachment através de item.client.component. Depois GiveWeaponComponentToWeaponObject aplica cada componente no objeto visual.',
          en:'The server reads metadata.components, metadata.attachments, item.components and item.attachments. The client resolves COMPONENT_* names directly and, with ox_inventory, can resolve attachment items through item.client.component. GiveWeaponComponentToWeaponObject then applies each component to the visual weapon object.'
        }
      },
      {
        id:'position-priority',
        title:{pt:'Posição pessoal x preset global',en:'Personal position vs global preset'},
        text:{
          pt:'getSavedPosition procura primeiro json/positions.json do jogador e depois json/presets.json. Isso significa que um jogador pode personalizar sua arma sem alterar o padrão global; ao resetar, volta a usar o preset.',
          en:'getSavedPosition checks the player entry in json/positions.json first, then falls back to json/presets.json. A player can therefore customize a weapon without changing the global default; reset returns it to the preset.'
        },
        code:"player position\n    ↓ se não existir\nglobal preset\n    ↓ se não existir\nno visual attachment"
      },
      {
        id:'position-data',
        title:{pt:'Estrutura salva de uma posição',en:'Saved position structure'},
        code:"weapon_pistol = {\n    coords = { x = -0.04, y = -0.12, z = 0.02 },\n    rot = { x = -3.4, y = 0.0, z = -177.4 },\n    boneId = 24816,\n    AimAnim = 'DefaultAS',\n    HolsterAnim = 'BackHolsterAnimation',\n    coldre = {\n        model = 'coldre_prop',\n        coords = { x = -0.06, y = -0.12, z = 0.03 },\n        rot = { x = -0.6, y = -65.8, z = -177.2 }\n    }\n}"
      },
      {
        id:'bones',
        title:{pt:'Bones disponíveis no editor',en:'Bones available in editor'},
        table:{
          headers:['Nome','Bone ID'],
          rows:[
            ['Coluna_A','24818'],
            ['Coluna_M','24817'],
            ['Coluna_B','24816'],
            ['Clavicula_D','10706'],
            ['Antebraco_D','28252'],
            ['Coxa_D','51826'],
            ['Panturrilha_D','36864'],
            ['Clavicula_E','64729'],
            ['Antebraco_E','61163'],
            ['Coxa_E','58271'],
            ['Panturrilha_E','63931']
          ]
        }
      },
      {
        id:'editor',
        title:{pt:'Editor 3D com gizmo',en:'3D gizmo editor'},
        text:{
          pt:'Ao editar uma arma, o ped é congelado e o script cria um anchor invisível no bone escolhido. Um objeto placeholder recebe o gizmo e uma WeaponObject de preview é ligada a ele. O resultado é convertido novamente para transform local do bone antes de salvar.',
          en:'When editing a weapon, the ped is frozen and an invisible anchor is created on the selected bone. A placeholder object receives the gizmo and a preview WeaponObject is attached to it. The final transform is converted back into local bone coordinates before saving.'
        }
      },
      {
        id:'editor-controls',
        title:{pt:'Controles do editor',en:'Editor controls'},
        table:{
          headers:['Controle','Ação'],
          rows:[
            ['Q','Modo translação'],
            ['R','Modo rotação'],
            ['Z','Undo'],
            ['Mouse esquerdo','Manipular gizmo'],
            ['Mouse direito','Orbitar câmera'],
            ['Scroll','Zoom da câmera quando fora do precision mode'],
            ['Enter / Accept','Confirmar posição'],
            ['Backspace','Cancelar']
          ]
        }
      },
      {
        id:'camera',
        title:{pt:'Câmera orbital do editor',en:'Orbital editor camera'},
        text:{
          pt:'EditorCamera cria uma scripted camera mirando o ponto do gizmo. O botão direito orbita, scroll altera radius entre 0.5 e 8.0 e smoothTransitionToEntity faz a aproximação inicial.',
          en:'EditorCamera creates a scripted camera focused on the gizmo point. Right mouse orbits, scroll changes radius between 0.5 and 8.0, and smoothTransitionToEntity performs the initial transition.'
        }
      },
      {
        id:'holsters',
        title:{pt:'Coldres físicos',en:'Physical holsters'},
        text:{
          pt:'Depois de salvar a posição da arma, o sistema abre um select perguntando se o usuário quer configurar um coldre. Config.Coldres mapeia label para model. O coldre possui coords/rot próprios e é salvo junto da configuração da arma.',
          en:'After saving a weapon position, the system opens a select asking whether a holster should be configured. Config.Coldres maps labels to models. Holsters have independent coords/rot and are persisted alongside the weapon configuration.'
        },
        code:"Config.Coldres = {\n    { 'coldre_pistola', 'coldre_prop' },\n}"
      },
      {
        id:'menu',
        title:{pt:'Menu principal',en:'Main menu'},
        text:{
          pt:'O menu usa ox_lib context e abre por /animweapon ou F9 por padrão.',
          en:'The menu uses ox_lib context and opens with /animweapon or F9 by default.'
        },
        bullets:{
          pt:[
            'Limpar armas bugadas.',
            'Loadout pessoal.',
            'Configuração de animação de rádio.',
            'Preset global/admin.'
          ],
          en:[
            'Clear bugged weapons.',
            'Player loadout.',
            'Radio animation settings.',
            'Global/admin preset.'
          ]
        }
      },
      {
        id:'loadout-menu',
        title:{pt:'Menu de cada arma',en:'Per-weapon menu'},
        text:{
          pt:'Ao selecionar uma arma, o loadout oferece Posição da Arma, Modo de Saque e Modo de Mira. A posição abre a lista de bones; os outros dois salvam a escolha diretamente no JSON pessoal ou preset.',
          en:'Selecting a weapon opens Weapon Position, Holster Mode and Aim Mode. Position opens the bone list, while the other two persist the selected animation mode to player JSON or preset.'
        }
      },
      {
        id:'aim-modes',
        title:{pt:'Modos de mira disponíveis',en:'Available aim modes'},
        text:{
          pt:'O menu atual expõe 14 opções: três Gangster, três Hillbilly, cinco Police/Cop, duas Simple e DefaultAS. Algumas opções possuem weapAnimOverride definido em weaponanimations.meta.',
          en:'The current menu exposes 14 options: three Gangster, three Hillbilly, five Police/Cop, two Simple and DefaultAS. Some options use weapAnimOverride sets defined in weaponanimations.meta.'
        },
        code:"GangsterAS_01 / 02 / 03\nHillbillyAS_01 / 02 / 03\nCopShot_01 / 02 / 03 / 04 / 05\nSimpleShot_01 / 02\nDefaultAS"
      },
      {
        id:'holster-modes',
        title:{pt:'Modos de saque/guarda',en:'Draw/holster modes'},
        code:"SideHolsterAnimation\nBackHolsterAnimation\nFrontHolsterAnimation\nAgressiveFrontHolsterAnimation\nSideLegHolsterAnimation",
        text:{
          pt:'Cada perfil define dict, anim, duração e o momento exato em que a arma deve ficar visível ao sacar ou invisível ao guardar.',
          en:'Each profile defines dict, animation, duration and the exact point where the weapon becomes visible while drawing or hidden while holstering.'
        }
      },
      {
        id:'recoil',
        title:{pt:'Recoil realista',en:'Realistic recoil'},
        text:{
          pt:'Quando ativado, o recoil calcula uma força aleatória influenciada pela velocidade do ped, identifica a classe da arma e aplica o multiplicador correspondente na pitch da câmera. Armas da whitelist não recebem recoil.',
          en:'When enabled, recoil calculates random force influenced by player movement speed, detects weapon class and applies the corresponding multiplier to camera pitch. Whitelisted weapons skip recoil.'
        },
        code:"PISTOL = 0.3\nSMG = 0.8\nRIFLE = 1.3\nLMG = 1.6\nSHOTGUN = 2.3\nSNIPER = 5.5\nVEHICLE = 0.8"
      },
      {
        id:'recoil-options',
        title:{pt:'Opções adicionais de recoil',en:'Additional recoil options'},
        table:{
          headers:['Opção','Efeito'],
          rows:[
            ['hideCrosshair','Esconde HUD component 14.'],
            ['drunkAiming','Aplica DRUNK_SHAKE ao mirar/atirar.'],
            ['disableAimPunching','Bloqueia controles de melee enquanto armado.'],
            ['disableHeadshots','SetPedSuffersCriticalHits(false).'],
            ['drunkAimingPower','Intensidade do camera shake.']
          ]
        }
      },
      {
        id:'weight',
        title:{pt:'Peso das armas no corpo',en:'Body-carried weapon weight'},
        text:{
          pt:'O peso não usa o peso bruto do inventário: ele soma somente as armas atualmente renderizadas no corpo em Sling.cachedAttachments. Cada grupo possui weight próprio. A velocidade final é 1 - pesoTotal × WeightPenalty, limitada por WeightMinSpeed.',
          en:'Weight does not use raw inventory weight: it sums only weapons currently rendered on the body in Sling.cachedAttachments. Each group has its own weight. Final speed is 1 - totalWeight × WeightPenalty, clamped by WeightMinSpeed.'
        },
        code:"Config.Weight = true\nConfig.WeightPenalty = 0.015\nConfig.WeightMinSpeed = 0.55\n\nspeed = max(minSpeed, min(1.0, 1.0 - totalWeight * penalty))"
      },
      {
        id:'weight-example',
        title:{pt:'Exemplo de penalidade de peso',en:'Weight penalty example'},
        text:{
          pt:'Com uma rifle de weight=2.6 e uma SMG de weight=1.9 visíveis no corpo, totalWeight=4.5. Com penalty=0.015, a velocidade alvo é 1 - 4.5×0.015 = 0.9325, aproximadamente 93,25% do normal.',
          en:'With a rifle at weight=2.6 and SMG at weight=1.9 visible on the body, totalWeight=4.5. With penalty=0.015, target speed is 1 - 4.5×0.015 = 0.9325, roughly 93.25% of normal.'
        }
      },
      {
        id:'flashlight',
        title:{pt:'Lanterna persistente e sincronizada',en:'Persistent synchronized flashlight'},
        text:{
          pt:'Ao pressionar Config.FlashlightKey com uma arma compatível, SetFlashLightEnabled é ativado junto de SetFlashLightKeepOnWhileMoving(true). O estado prwep_flashlight é replicado pelo LocalPlayer.state e outros clients reaplicam a lanterna no ped remoto.',
          en:'Pressing Config.FlashlightKey with a compatible weapon enables SetFlashLightEnabled and SetFlashLightKeepOnWhileMoving(true). The prwep_flashlight player state replicates the setting so other clients reapply the flashlight on the remote ped.'
        },
        code:"LocalPlayer.state:set('prwep_flashlight', true, true)"
      },
      {
        id:'flashlight-behavior',
        title:{pt:'Por que a lanterna não apaga ao andar',en:'Why the flashlight stays on while moving'},
        text:{
          pt:'Além do KeepOnWhileMoving, existe um loop que reaplica a lanterna por frame enquanto ela está ligada e o ped continua armado. Se o player deixar de estar armado, o estado é desligado e sincronizado.',
          en:'In addition to KeepOnWhileMoving, a loop reapplies the flashlight every frame while enabled and the player remains armed. If the player is no longer armed, the state is disabled and replicated.'
        }
      },
      {
        id:'radio',
        title:{pt:'Animações de rádio',en:'Radio animations'},
        text:{
          pt:'O jogador pode escolher uma animação própria de rádio pelo menu. A escolha é salva por license em positions.json. O config suporta integração por evento de voz ou keybind independente.',
          en:'Players can select their own radio animation from the menu. The choice is saved per license in positions.json. Configuration supports voice-event integration or an independent keybind.'
        },
        code:"ShoulderRadioAnimation\nChestRadioAnimation\nEarpieceRadioAnimation\nDisabledRadioAnimation"
      },
      {
        id:'radio-config',
        title:{pt:'Configuração do rádio',en:'Radio configuration'},
        code:"Config.useEvent = false\nConfig.useKeybind = true\nConfig.keybindKey = 'LMENU'\nConfig.controllerKey = nil\n\nConfig.blacklistedClasses = { 8, 13, 15, 16 }"
      },
      {
        id:'sounds',
        title:{pt:'Sons por classe de arma',en:'Weapon-class sounds'},
        text:{
          pt:'Config.Sounds mapeia grupos para arquivos .ogg, distância, volume e duração. O evento weapon:drawSound delega para pr_3dsound:server:play e agenda Stop após a duração configurada.',
          en:'Config.Sounds maps weapon groups to .ogg files, distance, volume and duration. weapon:drawSound delegates playback to pr_3dsound:server:play and schedules Stop after the configured duration.'
        },
        table:{
          headers:['Grupo','Arquivo padrão','Distância'],
          rows:[
            ['Pistol','pistola.ogg','12'],
            ['SMG','smg.ogg','17'],
            ['Rifle','rifle.ogg','19'],
            ['Shotgun','shotgun.ogg','19'],
            ['Sniper','sniper.ogg','19'],
            ['Heavy','heavy.ogg','19'],
            ['MG','mg.ogg','19']
          ]
        }
      },
      {
        id:'throwing',
        title:{pt:'Lançar arma fisicamente',en:'Physically throwing a weapon'},
        text:{
          pt:'Com Config.ThrowGun=true, o comando/keybind throwGun toca animação, troca visualmente o ped para unarmed, cria um prop da arma, aplica velocidade na direção da câmera e informa o servidor. O servidor confirma que o jogador possui a arma, preserva os dados/metadata, remove do inventário e registra o objeto no chão.',
          en:'With Config.ThrowGun=true, throwGun plays an animation, visually switches the ped to unarmed, creates a weapon prop, applies velocity in camera direction and informs the server. The server confirms ownership, preserves data/metadata, removes the inventory weapon and registers the ground object.'
        },
        code:"Config.ThrowGun = true\nConfig.ThrowKeybind = 'l'"
      },
      {
        id:'throw-physics',
        title:{pt:'Física do lançamento',en:'Throw physics'},
        code:"local power = 25\nlocal dir = GetDirectionFromRotation(GetGameplayCamRot(2))\nSetEntityVelocity(prop, dir.x * power, dir.y * power, power * dir.z)"
      },
      {
        id:'weapon-blacklist',
        title:{pt:'Blacklist de armas que não podem ser lançadas',en:'Weapon throw blacklist'},
        text:{
          pt:'GetWeaponString rejeita hashes presentes em Config.WeaponBlacklist. O padrão inclui UNARMED, STUNGUN, SNOWBALL, BALL, FIREEXTINGUISHER e PETROLCAN.',
          en:'GetWeaponString rejects hashes listed in Config.WeaponBlacklist. Defaults include UNARMED, STUNGUN, SNOWBALL, BALL, FIREEXTINGUISHER and PETROLCAN.'
        }
      },
      {
        id:'pickup',
        title:{pt:'Recuperando a arma do chão',en:'Picking a weapon back up'},
        text:{
          pt:'Quando o prop para próximo ao jogador, o client cria uma interação. ox_target usa addSphereZone, qb-target usa AddCircleZone e TextUI usa Config.TakeKeybind. Ao pegar, o servidor apaga a entidade, devolve a arma com os dados preservados e remove o registro global.',
          en:'When the prop settles near the player, the client creates an interaction. ox_target uses addSphereZone, qb-target uses AddCircleZone and TextUI uses Config.TakeKeybind. Pickup deletes the entity server-side, restores the weapon data and removes the global record.'
        }
      },
      {
        id:'hit-hand',
        title:{pt:'Arma pode cair ao acertar a mão',en:'Weapon can drop after a hand hit'},
        text:{
          pt:'Com Config.DropWeaponWhenHitHand=true, CEventNetworkEntityDamage consulta GetPedLastDamageBone. Se o hit atingir um dos bones configurados no código para mão/braço e o ped estiver armado, ele entra em ragdoll e chama o fluxo de ThrowCurrentWeapon.',
          en:'With Config.DropWeaponWhenHitHand=true, CEventNetworkEntityDamage checks GetPedLastDamageBone. If one of the coded hand/arm bones is hit while armed, the ped ragdolls and the system calls ThrowCurrentWeapon.'
        }
      },
      {
        id:'death-drop',
        title:{pt:'Drop de arma na morte — comportamento atual',en:'Death weapon drop — current behavior'},
        text:{
          pt:'O caminho client ativo chama OnPlayerDeath quando detecta que o ped morreu e transforma somente a arma atualmente equipada em um prop de chão pelo mesmo evento pr-wep:throwWeapon. Existe também pr-wep:onPlayerDeath no servidor para construir CustomDrop do inventário, porém o código client atual não dispara esse evento.',
          en:'The active client path calls OnPlayerDeath when the ped dies and turns only the currently equipped weapon into a ground prop through pr-wep:throwWeapon. There is also a server-side pr-wep:onPlayerDeath path for building an inventory CustomDrop, but the current client code does not trigger that event.'
        },
        note:{
          pt:'Além disso, Inventory:CustomDrop está implementado somente para ox_inventory nesta versão; qb-inventory e qs-inventory possuem branches ainda sem implementação.',
          en:'Inventory:CustomDrop is also implemented only for ox_inventory in this version; qb-inventory and qs-inventory branches are still placeholders.'
        }
      },
      {
        id:'presets',
        title:{pt:'Presets globais e posições pessoais',en:'Global presets and personal positions'},
        text:{
          pt:'json/presets.json contém defaults globais por arma. json/positions.json é separado por license e pode sobrescrever coords, rot, boneId, AimAnim, HolsterAnim, coldre e RadioAnimation. SafeSavePosition faz merge em vez de substituir o arquivo inteiro.',
          en:'json/presets.json stores global defaults per weapon. json/positions.json is keyed by license and can override coords, rot, boneId, AimAnim, HolsterAnim, holster and RadioAnimation. SafeSavePosition merges changes rather than replacing the whole file.'
        }
      },
      {
        id:'preset-security',
        title:{pt:'Importante: preset global e permissão administrativa',en:'Important: global preset and admin permission'},
        text:{
          pt:'Config.Admin.Permissions e Utils:hasPermission existem, porém os eventos saveWeaponPosition/saveHolsterPosition/saveWeaponAnimMode não chamam hasPermission antes de aceitar isPreset=true. O menu AdminPreset também é registrado sem canInteract de permissão. Na versão 1.0.0 atual, um client capaz de acionar esses eventos pode alterar presets globais.',
          en:'Config.Admin.Permissions and Utils:hasPermission exist, but saveWeaponPosition/saveHolsterPosition/saveWeaponAnimMode do not call hasPermission before accepting isPreset=true. AdminPreset is also registered without a permission gate. In current 1.0.0, a client able to invoke those events can modify global presets.'
        },
        note:{
          pt:'Para produção, o recomendado é validar permissão no servidor em todos os branches isPreset=true, não apenas esconder a opção no menu.',
          en:'For production, validate permissions server-side on every isPreset=true branch rather than only hiding the menu option.'
        }
      },
      {
        id:'reset',
        title:{pt:'Reset da configuração pessoal',en:'Resetting personal configuration'},
        text:{
          pt:'Reset Current Weapon remove a entrada da arma em positions.json para a license do jogador. O attachment atual é removido e, na próxima reconstrução, o preset global volta a ser usado.',
          en:'Reset Current Weapon removes the weapon entry from that player license in positions.json. The current visual attachment is deleted and the global preset becomes active on rebuild.'
        }
      },
      {
        id:'performance',
        title:{pt:'Loops e comportamento de performance',en:'Loops and performance behavior'},
        table:{
          headers:['Sistema','Cadência/comportamento'],
          rows:[
            ['Sling render','Loop principal a cada 1 segundo.'],
            ['Inventory refresh','Callback de armas a cada 15 segundos.'],
            ['Weight movement','0 ms apenas enquanto penalidade está ativa; senão 500 ms.'],
            ['Flashlight','0 ms enquanto ligada; 200 ms desligada/ociosa.'],
            ['Thrown weapons','1 s base; reduz para 0 quando há interação próxima.'],
            ['Recoil','0 ms enquanto sistema ativo, com sleep maior quando desarmado.']
          ]
        }
      },
      {
        id:'troubleshooting',
        title:{pt:'Diagnóstico e problemas comuns',en:'Troubleshooting'},
        bullets:{
          pt:[
            'Arma não aparece no corpo: confira se ela existe em Config.Weapons e possui preset/posição salva.',
            'Arma some do corpo ao equipar: comportamento esperado; o objeto visual é removido para não duplicar.',
            'Attachment não aparece: confira metadata/components e Config.UseWeaponAttachments.',
            'Modo de tiro não troca: confira shothing e Config.ShotingMode.',
            'Recoil não aparece: confira realisticrecoil.enable e whitelist.',
            'Player fica lento demais: reduza WeightPenalty ou weights por grupo.',
            'Lanterna apaga ao trocar de arma: comportamento esperado; sem arma compatível o state é desligado.',
            'Arma jogada não pode ser recolhida: confira Target e se o prop já parou no ox_target.',
            'Som de saque não toca: verifique pr_3dsound e arquivos .ogg.',
            'Preset global pode ser editado sem autorização: adicione validação server-side conforme a nota de segurança.',
            'Death custom drop não funciona fora do ox_inventory: CustomDrop não está implementado para todos os providers.'
          ],
          en:[
            'Weapon missing on body: verify Config.Weapons and a saved/preset position.',
            'Weapon disappears when equipped: expected; visual duplicate is removed.',
            'Attachment missing: verify metadata/components and Config.UseWeaponAttachments.',
            'Fire mode will not change: verify shothing and Config.ShotingMode.',
            'No recoil: verify realisticrecoil.enable and whitelist.',
            'Player too slow: reduce WeightPenalty or group weights.',
            'Flashlight turns off after switching away: expected when no compatible weapon remains.',
            'Thrown weapon cannot be picked up: verify Target and wait for prop to stop with ox_target.',
            'Draw sound missing: verify pr_3dsound and .ogg files.',
            'Global preset can be edited without authorization: add server-side validation.',
            'Death custom drop fails outside ox_inventory: CustomDrop is not implemented for every provider.'
          ]
        }
      },
      {
        id:'custom-weapon-checklist',
        title:{pt:'Checklist para adicionar uma arma customizada',en:'Custom weapon checklist'},
        steps:{
          pt:[
            'Adicione a arma em Config.Weapons com model, name e shothing.',
            'Garanta que o item exista no inventário com o mesmo nome lógico.',
            'Defina quais modos de tiro serão permitidos.',
            'Abra /animweapon ou F9.',
            'Entre em Loadout e selecione a arma.',
            'Escolha o bone onde ficará guardada.',
            'Ajuste posição/rotação no gizmo.',
            'Salve e, se desejado, configure o coldre.',
            'Escolha Holster Mode e Aim Mode.',
            'Teste arma guardada, equipada e novamente guardada.',
            'Teste attachments visuais.',
            'Teste limites de sling e peso.',
            'Teste recoil e todos os fire modes.',
            'Teste lançar, recolher e blacklist.',
            'Teste com dois players para lanterna e comportamentos visuais.'
          ],
          en:[
            'Add the weapon to Config.Weapons with model, name and shothing.',
            'Ensure the inventory item uses the matching logical name.',
            'Choose allowed fire modes.',
            'Open /animweapon or F9.',
            'Enter Loadout and select the weapon.',
            'Choose the body bone.',
            'Adjust position/rotation with the gizmo.',
            'Save and optionally configure a holster.',
            'Choose Holster Mode and Aim Mode.',
            'Test stored, equipped and stored-again states.',
            'Test visual attachments.',
            'Test sling limits and weight.',
            'Test recoil and all fire modes.',
            'Test throw, pickup and blacklist.',
            'Test with two players for flashlight and replicated visuals.'
          ]
        }
      }
    ]
  },
  pr_trailer: {
    name: 'PR Trailer',
    code: 'pr_trailer',
    repo: 'https://github.com/Pierremoraes-ofc/pr_trailer',
    category: { pt: 'Hobby • FiveM / Reboque & transporte', en: 'Hobby • FiveM / Towing & transport' },
    lead: {
      pt: 'Sistema completo de trailers, guincho e transporte de veículos para FiveM. O PR Trailer combina rampas físicas, cabo de reboque, gancho sincronizado, guincho por rope, cintas individuais nas rodas, fixação do veículo ao trailer, flatbed com plataforma móvel e um modo de realismo que pode soltar a carga em capotamentos ou impactos fortes.',
      en: 'Complete trailer, winch and vehicle transport system for FiveM. PR Trailer combines physical ramps, tow ropes, synchronized hooks, rope-based winching, individual wheel straps, vehicle securing, a moving flatbed platform and a realism mode that can detach cargo after rollovers or severe impacts.'
    },
    facts: [
      ['Version', '1.0.2'],
      ['Dependency', 'pr_bridge'],
      ['Target', 'PR Bridge target abstraction'],
      ['Inventory', 'PR Bridge inventory abstraction'],
      ['Sync', 'State Bags + network entities'],
      ['Ramp props', 'Small / Large'],
      ['Winch', 'GTA Rope API'],
      ['Straps', 'Per-wheel'],
      ['Realism', 'Roll / impact detach'],
      ['Locales', 'PT-BR / EN-US']
    ],
    sections: [
      {
        id:'overview',
        title:{pt:'Visão geral',en:'Overview'},
        text:{
          pt:'O PR Trailer não é apenas um script de prender veículo em caminhão. Ele modela todo o processo de transporte: abrir/posicionar rampa, pegar o gancho, conectar o cabo, puxar o veículo pelo guincho, posicioná-lo sobre a plataforma, prender cada roda com cintas, sincronizar tudo para os outros jogadores e, opcionalmente, aplicar risco físico de a carga se soltar em capotamentos ou colisões severas.',
          en:'PR Trailer is more than a simple vehicle-attach script. It models the complete transport workflow: opening/placing ramps, taking the hook, attaching the rope, winching a vehicle, positioning it on the bed, securing each wheel with straps, synchronizing everything to other players and optionally allowing cargo to break loose during rollovers or severe crashes.'
        },
        bullets:{
          pt:[
            'Rampas configuráveis por modelo de trailer.',
            'Guincho físico usando Rope natives.',
            'Gancho físico sincronizado como network object.',
            'Cabo pode ligar trailer/guincho a outro veículo.',
            'Cintas independentes por roda.',
            'Veículo só é fixado ao trailer quando as rodas necessárias estão presas.',
            'Flatbed3 possui plataforma que recua, abaixa, sobe e avança.',
            'State Bags sincronizam rampas, rope, veículos presos e cintas.',
            'Modo Realism pode soltar veículos em inclinação excessiva ou impacto.'
          ],
          en:[
            'Configurable ramps per trailer model.',
            'Physical winch using GTA Rope natives.',
            'Synchronized hook as a network object.',
            'Rope can connect a trailer/winch to another vehicle.',
            'Independent wheel straps.',
            'Vehicle is secured only when required wheels are strapped.',
            'Flatbed3 bed can slide back, lower, raise and return.',
            'State Bags synchronize ramps, rope, attached vehicles and straps.',
            'Realism mode can detach cargo from excessive tilt or impact.'
          ]
        }
      },
      {
        id:'architecture',
        title:{pt:'Arquitetura do resource',en:'Resource architecture'},
        table:{
          headers:['Arquivo','Responsabilidade'],
          rows:[
            ['shared/config.lua','Configuração de itens, jobs, trailers, rampas, winch e realismo.'],
            ['shared/vehicles.lua','Helpers para detectar trailers, veículos sobre a plataforma e props de rampa.'],
            ['client/main.lua','Abrir/fechar rampas e sincronização visual da rampa.'],
            ['client/winch.lua','Gancho, rope, ligação com veículo e operação do guincho.'],
            ['client/attach.lua','Cintas, fixação física do veículo e detach.'],
            ['client/functions.lua','Targets, jobs e ações de interação.'],
            ['client/flatbed.lua','Plataforma móvel do flatbed3.'],
            ['client/realism.lua','Detecção de roll/pitch e impactos.'],
            ['client/ropetowing.lua','Controle de reboque com cabo.'],
            ['client/ramp_adjust.lua','Calibração de offsets de rampa.'],
            ['server/main.lua','Validação server-side e State Bags.'],
            ['server/inventory.lua','Devolução do item de rampa.']
          ]
        }
      },
      {
        id:'dependency',
        title:{pt:'Dependência do PR Bridge',en:'PR Bridge dependency'},
        text:{
          pt:'O fxmanifest declara pr_bridge como dependência obrigatória e carrega @pr_bridge/init.lua. O resource usa pr_lib para target, inventário, framework/job, callback, notificações, streaming, veículos/objetos e comandos.',
          en:'The fxmanifest declares pr_bridge as a required dependency and loads @pr_bridge/init.lua. The resource uses pr_lib for target, inventory, framework/job, callbacks, notifications, streaming, vehicle/object helpers and commands.'
        },
        code:"dependency 'pr_bridge'\n\nshared_scripts {\n    '@pr_bridge/init.lua',\n    'shared/config.lua',\n    'shared/lang.lua',\n    'shared/vehicles.lua',\n}"
      },
      {
        id:'main-config',
        title:{pt:'Configuração principal',en:'Main configuration'},
        code:"PR.useitem = false\nPR.RampItem = 'VehicleRamp'\nPR.useHookitem = false\nPR.HookItem = 'WinchHook'\n\nPR.restrictToJob = false\nPR.AllowTowRopeForAllVehicles = true\n\nPR.Realism = true\nPR.RollAngle = 18.0\nPR.SpeedType = 'KPH'\nPR.CrashSpeed = 40.0\nPR.Chance = 5\nPR.HookTimeOut = 10"
      },
      {
        id:'trailer-schema',
        title:{pt:'Como cadastrar um trailer',en:'How to register a trailer'},
        text:{
          pt:'Cada entrada de PR.Trailers descreve as capacidades daquele modelo. O sistema procura o hash do veículo e aplica as opções correspondentes.',
          en:'Each PR.Trailers entry describes that model capabilities. The system matches the vehicle hash and applies the corresponding behavior.'
        },
        table:{
          headers:['Campo','Função'],
          rows:[
            ['model','Spawn/model name do trailer ou veículo.'],
            ['ramp','Permite sistema de rampa.'],
            ['winch','Permite guincho quando AllowTowRopeForAllVehicles=false.'],
            ['rampoffset','Offset local X/Y/Z da rampa.'],
            ['size','small ou large para escolher o prop da rampa.'],
            ['winchoffset','Ponto local X/Y/Z de ancoragem do winch.'],
            ['winchbed','Se true, o winch ancora na plataforma móvel do flatbed3 quando disponível.']
          ]
        }
      },
      {
        id:'custom-trailer',
        title:{pt:'Exemplo: criando um novo trailer',en:'Example: adding a new trailer'},
        code:"PR.Trailers[#PR.Trailers + 1] = {\n    model = 'my_car_trailer',\n    ramp = true,\n    winch = true,\n    rampoffset = { 0.0, -5.40, 0.42 },\n    size = 'large',\n    winchoffset = { 0.0, 2.80, 0.65 },\n    winchbed = false\n}"
      },
      {
        id:'default-models',
        title:{pt:'Modelos configurados por padrão',en:'Default configured models'},
        table:{
          headers:['Modelo','Ramp','Winch','Tamanho'],
          rows:[
            ['tr2','false','false','—'],
            ['bison','false','true','small'],
            ['cotrailer','false','true','—'],
            ['flatbed','true','true','large'],
            ['flatbed3','true','true','large'],
            ['sadler','true','true','small'],
            ['boattrailer','false','true','—']
          ]
        }
      },
      {
        id:'ramp-system',
        title:{pt:'Como funciona a rampa',en:'How the ramp system works'},
        text:{
          pt:'Ao selecionar Abrir/Fechar Rampa, o client resolve o trailer e calcula rampWorldCoords. O servidor valida modelo, ação, distância do jogador e, se necessário, item de inventário. Em seguida grava wizRampHandler no State Bag. Cada client que recebe esse state cria ou remove o prop da rampa localmente e sincroniza a porta traseira.',
          en:'When Open/Close Ramp is selected, the client resolves the trailer and calculates rampWorldCoords. The server validates model, action, player distance and optional inventory item, then stores wizRampHandler in the State Bag. Clients receiving that state create/remove the ramp prop locally and synchronize the rear door.'
        },
        code:"Entity(trailer).state.wizRampHandler = {\n    action = 'open',\n    trailer = trailerNetId,\n    rampCoords = { x = ..., y = ..., z = ... },\n    rotation = { x = ..., y = ..., z = ... },\n    source = src\n}"
      },
      {
        id:'ramp-item',
        title:{pt:'Rampa como item de inventário',en:'Ramp as inventory item'},
        text:{
          pt:'Com PR.useitem=true, abrir uma rampa que exige item verifica PR.RampItem no servidor e remove uma unidade. Ao fechar, o callback pr_trailer:cb:giveVehicleRamp devolve o item somente se o State Bag indicar fechamento válido, a rampa ainda não tiver sido reembolsada e o jogador estiver próximo.',
          en:'With PR.useitem=true, opening an item-backed ramp checks PR.RampItem server-side and removes one unit. On closing, pr_trailer:cb:giveVehicleRamp returns the item only when the State Bag indicates a valid close state, it has not already been refunded and the player is nearby.'
        },
        code:"PR.useitem = true\nPR.RampItem = 'VehicleRamp'"
      },
      {
        id:'ramp-size',
        title:{pt:'Rampa pequena e grande',en:'Small and large ramps'},
        text:{
          pt:'O prop usado é wizating_trailer_ramp ou wizating_trailer_ramp_large. O campo size=large seleciona a versão grande; ajustes salvos pelo calibrador também podem sobrescrever o modelo usado.',
          en:'The ramp prop is wizating_trailer_ramp or wizating_trailer_ramp_large. size=large selects the large version, while saved calibration data can also override the chosen model.'
        }
      },
      {
        id:'ramp-calibration',
        title:{pt:'Calibrando o offset da rampa',en:'Calibrating ramp offsets'},
        text:{
          pt:'O resource possui ferramentas de calibração para ajustar trailers customizados sem ficar recompilando offsets no escuro.',
          en:'The resource includes calibration tools for tuning custom trailer ramps without guessing offsets.'
        },
        code:"/rampoffset sadler 0 -5.5 0.45 small\n\n/rampcalibrate\n/rampcalibrate save\n/rampcalibrate reset\n/rampcalibrate exit\n/rampcalibrate swap"
      },
      {
        id:'ramp-cal-controls',
        title:{pt:'Controles da calibração',en:'Calibration controls'},
        table:{
          headers:['Controle','Ação'],
          rows:[
            ['Setas esquerda/direita','Move X'],
            ['Setas cima/baixo','Move Y'],
            ['Q / E','Move Z'],
            ['Shift','Aumenta step para 0.5'],
            ['/rampcalibrate save','Salva offset'],
            ['/rampcalibrate swap','Alterna rampa small/large']
          ]
        }
      },
      {
        id:'winch-overview',
        title:{pt:'Guincho físico por Rope API',en:'Physical Rope API winch'},
        text:{
          pt:'O guincho usa as natives de Rope do GTA em vez de teleportar o veículo. O sistema cria um gancho físico, liga a corda ao trailer e depois ao veículo alvo. Ao iniciar o guincho, StartRopeWinding encurta a corda até que o veículo esteja próximo, haja colisão contrária, ocorra timeout ou outra condição de parada.',
          en:'The winch uses GTA Rope natives instead of teleporting vehicles. A physical hook is created, the rope is connected to the trailer and then to the target vehicle. Starting the winch calls StartRopeWinding until the vehicle reaches the bed, encounters opposing collision, times out or another stop condition occurs.'
        }
      },
      {
        id:'winch-flow',
        title:{pt:'Fluxo completo do guincho',en:'Complete winch workflow'},
        steps:{
          pt:[
            'Selecione Pegar Cabo de Reboque no trailer.',
            'O servidor cria wizating_winchhook como network object.',
            'O gancho é anexado à mão do jogador.',
            'Uma Rope é criada entre trailer/âncora e gancho.',
            'Leve o gancho até o veículo alvo.',
            'Use Prender Cabo de Reboque no veículo.',
            'O servidor troca ropesync de Hand para Vehicle.',
            'Todos os clients recriam a rope entre trailer e veículo.',
            'Selecione Iniciar Guincho.',
            'StartRopeWinding puxa fisicamente o veículo.',
            'Quando o veículo chega à plataforma, a rope é removida.',
            'O sistema tenta fixar o veículo ao trailer.'
          ],
          en:[
            'Select Get Tow Rope on the trailer.',
            'Server creates wizating_winchhook as a network object.',
            'Hook is attached to the player hand.',
            'A Rope is created between trailer/anchor and hook.',
            'Carry the hook to the target vehicle.',
            'Use Attach Tow Rope on the target.',
            'Server changes ropesync from Hand to Vehicle.',
            'All clients rebuild the rope between trailer and vehicle.',
            'Select Start Winch.',
            'StartRopeWinding physically pulls the vehicle.',
            'When the vehicle reaches the bed, rope is removed.',
            'The system attempts to secure the vehicle to the trailer.'
          ]
        }
      },
      {
        id:'winch-stop',
        title:{pt:'Quando o guincho para',en:'When the winch stops'},
        text:{
          pt:'Durante o winch, o loop monitora colisão oposta, distância entre pontas da corda, distância do veículo para a âncora, vida do player e timeout de 30 segundos.',
          en:'During winching, the loop monitors opposing collision, distance between rope ends, vehicle-to-anchor distance, player health and a 30-second timeout.'
        },
        code:"if collision\n   or ropeDistance < 1.4\n   or vehicleDistance < 4.5\n   or GetEntityHealth(playerPed) <= 0\n   or GetGameTimer() > winchTimeout then\n    winchActive = false\nend"
      },
      {
        id:'winch-safety',
        title:{pt:'Segurança durante o guincho',en:'Winch safety'},
        bullets:{
          pt:[
            'Trailer é congelado enquanto o winch trabalha.',
            'Saída do veículo é bloqueada para o motorista durante a operação.',
            'Veículo alvo fica temporariamente undriveable durante conexão da rope.',
            'Antes de remover a rope, o veículo é congelado para evitar snap físico.',
            'Depois o script tenta attach e aguarda até 10 segundos.',
            'Controles e freeze são restaurados ao final.'
          ],
          en:[
            'Trailer is frozen during winching.',
            'Driver exit controls are disabled during the operation.',
            'Target vehicle is temporarily undriveable while connected.',
            'Vehicle is frozen before rope deletion to avoid physics snapping.',
            'Script then attempts attach and waits up to 10 seconds.',
            'Controls and freeze state are restored afterward.'
          ]
        }
      },
      {
        id:'winch-anchor',
        title:{pt:'winchoffset e winchbed',en:'winchoffset and winchbed'},
        text:{
          pt:'winchoffset define onde o cabo nasce no veículo. No flatbed3, winchbed=true faz a âncora usar a plataforma móvel quando ela existe, de modo que o ponto do cabo acompanhe a cama em vez de ficar preso ao chassis principal.',
          en:'winchoffset defines the rope anchor point. On flatbed3, winchbed=true uses the moving bed as the anchor entity when available, so the rope follows the bed instead of the main chassis.'
        },
        code:"{\n    model = 'flatbed3',\n    winch = true,\n    winchoffset = { 0.45, 3.25, 0.65 },\n    winchbed = true\n}"
      },
      {
        id:'tow-any-vehicle',
        title:{pt:'Cabo de reboque em qualquer veículo',en:'Tow rope on any vehicle'},
        text:{
          pt:'Com PR.AllowTowRopeForAllVehicles=true, trailerModelHasWinch retorna true independentemente da flag winch de PR.Trailers e resolveTrailer aceita qualquer veículo para ações de rope. Isso permite usar o sistema como cabo de reboque entre veículos, não apenas em trailers cadastrados.',
          en:'With PR.AllowTowRopeForAllVehicles=true, trailerModelHasWinch returns true regardless of PR.Trailers winch flags and resolveTrailer accepts any vehicle for rope actions. This enables general vehicle-to-vehicle towing rather than only configured trailers.'
        },
        code:"PR.AllowTowRopeForAllVehicles = true"
      },
      {
        id:'hook-item',
        title:{pt:'Gancho como item',en:'Hook as an item'},
        text:{
          pt:'Com PR.useHookitem=true, a ação de pegar o cabo exige que o jogador possua PR.HookItem. A checagem passa pela abstração de inventário do PR Bridge.',
          en:'With PR.useHookitem=true, taking the tow rope requires PR.HookItem in the player inventory. The check uses PR Bridge inventory abstraction.'
        },
        code:"PR.useHookitem = true\nPR.HookItem = 'WinchHook'"
      },
      {
        id:'hook-timeout',
        title:{pt:'Timeout do gancho',en:'Hook timeout'},
        text:{
          pt:'PR.HookTimeOut define por quantos segundos um gancho solto pode permanecer sem ser pego novamente. monitorHookHeld verifica o objeto a cada 250 ms e deleteRopeSync limpa rope/hook quando o limite é atingido.',
          en:'PR.HookTimeOut defines how many seconds a dropped hook may remain before cleanup. monitorHookHeld checks the object every 250 ms and deleteRopeSync removes rope/hook when the limit expires.'
        },
        code:"PR.HookTimeOut = 10"
      },
      {
        id:'straps',
        title:{pt:'Cintas físicas por roda',en:'Physical per-wheel straps'},
        text:{
          pt:'O sistema possui quatro pontos padrão: wheel_lf, wheel_rf, wheel_lr e wheel_rr. Cada cinta é um prop hammer3d_Strap_Small criado localmente e anexado ao trailer na posição mundial da roda. A presença de cada cinta é sincronizada pelo State Bag straps.',
          en:'The system uses four standard wheel points: wheel_lf, wheel_rf, wheel_lr and wheel_rr. Each strap is a hammer3d_Strap_Small prop locally attached to the trailer at the wheel world position. Each strap state is synchronized through the straps State Bag.'
        }
      },
      {
        id:'strap-flow',
        title:{pt:'Como prender um veículo com cintas',en:'How to secure a vehicle with straps'},
        steps:{
          pt:[
            'Coloque o veículo sobre o trailer/plataforma.',
            'Saia do veículo.',
            'Aproxime-se de uma roda.',
            'Use Prender Cinta na roda desejada.',
            'O player executa animação de mecânico por aproximadamente 3,5 s.',
            'O servidor marca aquela roda em Entity(trailer).state.straps.',
            'Clients criam o prop da cinta naquele ponto.',
            'Repita nas rodas detectadas pelo modelo.',
            'Quando todas as rodas necessárias estão presas, attachVehicleToTrailer faz o attach físico.'
          ],
          en:[
            'Position the vehicle on the trailer/bed.',
            'Exit the vehicle.',
            'Approach a wheel.',
            'Select Attach Strap for that wheel.',
            'Player runs a mechanic animation for about 3.5 seconds.',
            'Server marks that wheel in Entity(trailer).state.straps.',
            'Clients spawn the strap prop at that point.',
            'Repeat for the detected wheel bones.',
            'Once all required wheels are strapped, attachVehicleToTrailer performs the physical attach.'
          ]
        }
      },
      {
        id:'strap-requirement',
        title:{pt:'As cintas não são apenas estéticas',en:'Straps are not cosmetic'},
        text:{
          pt:'A lógica verifica as rodas reais disponíveis no veículo. Se qualquer roda necessária não estiver marcada como presa, attachVehicleToTrailer cancela o attach. Se um veículo já estiver anexado e uma cinta obrigatória for removida, syncStrapsFromState solta o veículo.',
          en:'The logic checks the actual wheel bones available on the vehicle. If any required wheel is not strapped, attachVehicleToTrailer cancels the attach. If a secured vehicle loses a required strap, syncStrapsFromState detaches it.'
        },
        code:"for _, wheelName in ipairs(vehicleWheels) do\n    if not strapsState.wheels[wheelName] then\n        allWheelsStrapped = false\n        break\n    end\nend\n\nif not allWheelsStrapped then return end"
      },
      {
        id:'detach-rule',
        title:{pt:'Para soltar o veículo, remova as cintas',en:'Remove straps before detaching'},
        text:{
          pt:'A opção Soltar Veículo é bloqueada se trailerHasAnyStrap retornar true. Isso impede remover o veículo enquanto ainda existe alguma cinta registrada.',
          en:'Detach Vehicle is blocked while trailerHasAnyStrap returns true, preventing cargo removal while straps are still installed.'
        }
      },
      {
        id:'attach-physics',
        title:{pt:'Como o veículo é fixado ao trailer',en:'How the vehicle is attached'},
        text:{
          pt:'Depois de validar as cintas e proximidade, o script calcula offset relativo e diferença de rotação entre veículo e trailer. Carros usam AttachEntityToEntity; barcos usam AttachVehicleOnToTrailer com offsets específicos. O servidor mantém attachedvehicles com os Network IDs.',
          en:'After validating straps and proximity, the script calculates relative offset and rotation delta. Cars use AttachEntityToEntity while boats use AttachVehicleOnToTrailer with specific offsets. The server stores Network IDs in attachedvehicles.'
        }
      },
      {
        id:'statebags',
        title:{pt:'State Bags usados pelo sistema',en:'State Bags used by the system'},
        table:{
          headers:['State Bag','Uso'],
          rows:[
            ['wizRampHandler','Estado e coordenadas da rampa.'],
            ['ropesync','Hand / Vehicle / StartWinch / Delete para rope/hook.'],
            ['linked','Indica vínculo ativo do cabo.'],
            ['attachedvehicles','Lista de veículos registrados no trailer.'],
            ['attachvehicle','Solicita attach de um veículo.'],
            ['detachvehicle','Solicita detach normal ou por crash.'],
            ['straps','Cintas por veículo e roda.'],
            ['matrix','Matriz/transform compartilhado quando necessário.']
          ]
        }
      },
      {
        id:'flatbed3',
        title:{pt:'Flatbed3 com plataforma móvel',en:'Flatbed3 moving bed'},
        text:{
          pt:'O flatbed3 tem uma cama física separada, criada como objeto networked inm_flatbed_base. A plataforma usa Decorators para manter estado e Network ID, permitindo que o client com controle de rede mova a cama de forma interpolada.',
          en:'flatbed3 has a separate physical bed created as a networked inm_flatbed_base object. Decorators store state and Network ID, allowing the network-controlling client to interpolate the moving bed.'
        }
      },
      {
        id:'flatbed-states',
        title:{pt:'Máquina de estados do flatbed3',en:'flatbed3 state machine'},
        table:{
          headers:['State','Comportamento'],
          rows:[
            ['0','Plataforma levantada/recolhida.'],
            ['1','Movendo para trás.'],
            ['2','Descendo.'],
            ['3','Plataforma abaixada.'],
            ['4','Subindo.'],
            ['5','Movendo para frente/recolhendo.']
          ]
        }
      },
      {
        id:'flatbed-controls',
        title:{pt:'Operação do flatbed3',en:'Operating flatbed3'},
        steps:{
          pt:[
            'Quando state=0, o target mostra Abaixar Rampa.',
            'A plataforma entra em state=1 e desliza para trás.',
            'Depois state=2 inclina/abaixa.',
            'Em state=3 fica totalmente baixa para carga.',
            'O target passa a mostrar Subir Rampa.',
            'state=4 levanta a plataforma.',
            'state=5 move para frente.',
            'Ao terminar retorna para state=0.'
          ],
          en:[
            'At state=0, target shows Lower Ramp.',
            'Bed enters state=1 and slides backward.',
            'Then state=2 lowers/tilts.',
            'At state=3 it is fully lowered for loading.',
            'Target changes to Raise Ramp.',
            'state=4 raises the bed.',
            'state=5 slides forward.',
            'It returns to state=0 when complete.'
          ]
        }
      },
      {
        id:'flatbed-cargo',
        title:{pt:'Carga acompanha a plataforma móvel',en:'Cargo follows the moving bed'},
        text:{
          pt:'Ao iniciar a subida (state=4), attachVehiclesToBedDuringMove encontra veículos posicionados sobre a cama, guarda offset e rotação relativos e os congela temporariamente. Enquanto a cama move, updateVehiclesWithMovingBed recalcula posição/rotação para que a carga acompanhe a plataforma sem cair. No final, detachVehiclesFromBedAfterMove libera os veículos.',
          en:'When raising begins (state=4), attachVehiclesToBedDuringMove detects vehicles on the bed, stores relative offset/rotation and temporarily freezes them. While the bed moves, updateVehiclesWithMovingBed recomputes position/rotation so cargo follows the platform. At the end, detachVehiclesFromBedAfterMove releases them.'
        }
      },
      {
        id:'realism',
        title:{pt:'Modo Realism — carga pode se soltar',en:'Realism mode — cargo can break loose'},
        text:{
          pt:'PR.Realism adiciona risco físico ao transporte. O client monitora trailers com attachedvehicles enquanto o jogador dirige. Existem duas causas principais de detach: inclinação/capotamento e mudança brusca de velocidade causada por impacto.',
          en:'PR.Realism adds physical risk to transport. The client monitors trailers with attachedvehicles while the player drives. Two main conditions can detach cargo: excessive tilt/rollover and abrupt velocity change from impact.'
        },
        code:"PR.Realism = true\nPR.RollAngle = 18.0\nPR.CrashSpeed = 40.0\nPR.Chance = 5"
      },
      {
        id:'realism-roll',
        title:{pt:'Realismo: inclinação e capotamento',en:'Realism: tilt and rollover'},
        text:{
          pt:'O script normaliza roll e pitch do trailer. Se roll ou pitch ultrapassar PR.RollAngle, ou IsEntityUpsidedown retornar true, cada veículo preso passa por randomByChance. Se aprovado, o servidor dispara detach com crash=true.',
          en:'The script normalizes trailer roll and pitch. If either exceeds PR.RollAngle or the trailer is upside down, each attached vehicle is evaluated with randomByChance and may be detached with crash=true.'
        }
      },
      {
        id:'realism-crash',
        title:{pt:'Realismo: impacto por delta de velocidade',en:'Realism: velocity-delta impact detection'},
        text:{
          pt:'O script guarda a velocidade vetorial anterior do trailer e compara com a atual. A magnitude dessa diferença é deltaSpeed. PR.CrashSpeed é convertido para m/s e usado como threshold. Se o delta exceder o limite, randomDetachBySpeed calcula chance baseada na velocidade anterior e em PR.Chance.',
          en:'The script stores the previous trailer velocity vector and compares it with the current one. The magnitude becomes deltaSpeed. PR.CrashSpeed is converted to m/s and used as the threshold. Above that threshold, randomDetachBySpeed computes a chance based on previous speed and PR.Chance.'
        },
        code:"dVel = currentVelocity - lastVelocity\ndeltaSpeed = length(dVel)\nthreshold = PR.CrashSpeed / speedFactor\n\nif deltaSpeed > threshold then\n    -- pode soltar a carga\nend"
      },
      {
        id:'realism-force',
        title:{pt:'O que acontece quando a carga se solta em acidente',en:'What happens when cargo detaches in a crash'},
        text:{
          pt:'detachvehicle recebe crash=true. O client remove as cintas, usa DetachEntity e, se houver espaço, aplica força no veículo para produzir uma separação física em vez de simplesmente deixá-lo parado no mesmo ponto.',
          en:'detachvehicle receives crash=true. The client removes straps, calls DetachEntity and, when space permits, applies force so the vehicle physically separates rather than remaining static at the same location.'
        },
        code:"DetachEntity(vehicle, false, true)\nApplyForceToEntity(vehicle, 1, 0.0, force, -force, ...)"
      },
      {
        id:'realism-example',
        title:{pt:'Exemplo prático de acidente',en:'Practical crash example'},
        steps:{
          pt:[
            'Carro está preso ao trailer por todas as cintas.',
            'Trailer viaja em velocidade elevada.',
            'Há uma colisão forte e a velocidade vetorial muda abruptamente.',
            'deltaSpeed ultrapassa CrashSpeed.',
            'randomDetachBySpeed calcula a probabilidade com base na velocidade anterior.',
            'Se o teste passar, attachedvehicles remove o carro com crash=true.',
            'State straps daquele veículo é apagado.',
            'Clients removem cintas e destacam o carro.',
            'Uma força é aplicada para simular a carga sendo lançada.'
          ],
          en:[
            'Car is secured to the trailer with all straps.',
            'Trailer is moving at high speed.',
            'A severe collision produces a sharp velocity change.',
            'deltaSpeed exceeds CrashSpeed.',
            'randomDetachBySpeed computes probability from previous speed.',
            'If it succeeds, attachedvehicles removes the car with crash=true.',
            'That vehicle strap state is cleared.',
            'Clients remove strap props and detach the car.',
            'A force is applied to simulate cargo being thrown loose.'
          ]
        }
      },
      {
        id:'realism-caveat',
        title:{pt:'Nota sobre SpeedDifferencePercent',en:'Note about SpeedDifferencePercent'},
        text:{
          pt:'O config 1.0.2 ainda declara PR.SpeedDifferencePercent=20.0, porém a implementação atual de client/realism.lua não lê esse campo. O impacto real é decidido por delta de velocidade contra PR.CrashSpeed e pela chance calculada com PR.Chance. Portanto SpeedDifferencePercent não altera o comportamento desta versão.',
          en:'Config 1.0.2 still declares PR.SpeedDifferencePercent=20.0, but the current client/realism.lua implementation does not read that field. Crash behavior is driven by velocity delta versus PR.CrashSpeed and probability derived from PR.Chance. SpeedDifferencePercent therefore has no effect in this version.'
        }
      },
      {
        id:'jobs',
        title:{pt:'Restrição por emprego',en:'Job restriction'},
        text:{
          pt:'Com PR.restrictToJob=true, isJobAllowed consulta pr_lib.framework.GetJobInfo() e exige correspondência com PR.JobRoles. O minJobGrade é aplicado quando grade está disponível.',
          en:'With PR.restrictToJob=true, isJobAllowed queries pr_lib.framework.GetJobInfo() and requires a match in PR.JobRoles. minJobGrade is enforced when grade data is available.'
        },
        code:"PR.restrictToJob = true\nPR.JobRoles = {\n    [1] = { name = 'mechanic', minJobGrade = 0 },\n}"
      },
      {
        id:'targets',
        title:{pt:'Ações disponíveis no target',en:'Available target actions'},
        bullets:{
          pt:[
            'Abrir/Fechar Rampa.',
            'Pegar Cabo de Reboque.',
            'Iniciar Guincho.',
            'Remover Cabo de Reboque.',
            'Soltar Veículo.',
            'Desvirar Veículo.',
            'Prender Cabo de Reboque no veículo alvo.',
            'Pegar Gancho físico.',
            'Prender/remover cinta individual em cada roda.',
            'Abaixar/Subir plataforma do flatbed3.'
          ],
          en:[
            'Open/Close Ramp.',
            'Get Tow Rope.',
            'Start Winch.',
            'Remove Tow Rope.',
            'Detach Vehicle.',
            'Flip Vehicle.',
            'Attach Tow Rope to target vehicle.',
            'Pick up physical hook.',
            'Attach/remove individual wheel straps.',
            'Lower/Raise flatbed3 bed.'
          ]
        }
      },
      {
        id:'server-validation',
        title:{pt:'Validação server-side',en:'Server-side validation'},
        bullets:{
          pt:[
            'Eventos validam ações permitidas antes de alterar states.',
            'Trailer precisa ser um modelo configurado quando a ação exige trailer.',
            'Player precisa estar próximo: normalmente 15–25 m conforme a operação.',
            'Veículo alvo precisa existir e estar próximo.',
            'attachedVehicles só adiciona veículo até 8 m do trailer.',
            'setStrapWheel valida trailer, veículo e wheelName.',
            'Ramp item é verificado/removido no servidor quando ativado.',
            'Hook network object é criado no servidor para sincronização.'
          ],
          en:[
            'Events validate allowed actions before mutating state.',
            'Trailer must be configured when the operation requires one.',
            'Player must be nearby, generally 15–25 m depending on action.',
            'Target vehicle must exist and be nearby.',
            'attachedVehicles only adds vehicles within 8 m of the trailer.',
            'setStrapWheel validates trailer, vehicle and wheelName.',
            'Ramp item is checked/removed server-side when enabled.',
            'Hook network object is created server-side for synchronization.'
          ]
        }
      },
      {
        id:'scenario-recovery',
        title:{pt:'Cenário completo: resgatar um carro quebrado',en:'Full scenario: recovering a disabled car'},
        steps:{
          pt:[
            'Posicione o flatbed/trailer próximo ao carro.',
            'Abra ou abaixe a rampa.',
            'Pegue o cabo de reboque.',
            'Caminhe com o gancho até o carro.',
            'Prenda o cabo ao carro.',
            'Entre no carro se o fluxo de winch exigir ocupante no banco do motorista.',
            'Inicie o guincho.',
            'O cabo puxa fisicamente o carro até a plataforma.',
            'Posicione corretamente o veículo.',
            'Prenda as cintas nas rodas.',
            'Quando todas as rodas necessárias estiverem presas, o carro fica anexado ao trailer.',
            'Recolha a plataforma/rampa.',
            'Transporte o veículo.',
            'No destino, remova todas as cintas antes de usar Soltar Veículo.'
          ],
          en:[
            'Position the flatbed/trailer near the disabled car.',
            'Open/lower the ramp.',
            'Take the tow rope.',
            'Carry the hook to the car.',
            'Attach the rope to the car.',
            'Enter the car if the winch flow requires a driver occupant.',
            'Start the winch.',
            'Rope physically pulls the car onto the bed.',
            'Position the vehicle correctly.',
            'Attach wheel straps.',
            'Once all required wheels are strapped, the car is secured to the trailer.',
            'Raise/store the bed/ramp.',
            'Transport the vehicle.',
            'At destination remove all straps before Detach Vehicle.'
          ]
        }
      },
      {
        id:'scenario-boat',
        title:{pt:'Cenário: transporte de barco',en:'Scenario: boat transport'},
        text:{
          pt:'attachVehicleToTrailer detecta IsThisModelABoat. Para barcos o resource usa AttachVehicleOnToTrailer em vez do attach genérico, com offsets diferentes para Seashark e outros barcos. Isso permite que o mesmo sistema trate cargas que não são carros tradicionais.',
          en:'attachVehicleToTrailer checks IsThisModelABoat. Boats use AttachVehicleOnToTrailer instead of generic entity attachment, with different offsets for Seashark models and other boats, allowing non-car cargo support.'
        }
      },
      {
        id:'scenario-any-tow',
        title:{pt:'Cenário: reboque entre dois veículos sem trailer',en:'Scenario: vehicle-to-vehicle towing'},
        text:{
          pt:'Quando AllowTowRopeForAllVehicles=true, você pode usar a mesma mecânica de gancho/rope em veículos comuns. Isso transforma PR Trailer também em uma ferramenta de resgate simples: um veículo pode servir de ponto de cabo para puxar outro, mesmo sem ser um trailer configurado.',
          en:'When AllowTowRopeForAllVehicles=true, the same hook/rope mechanic can be used on ordinary vehicles. PR Trailer can therefore act as a general recovery tool where one vehicle serves as the tow anchor for another without a configured trailer.'
        }
      },
      {
        id:'debug-tools',
        title:{pt:'Ferramentas de desenvolvimento',en:'Development tools'},
        table:{
          headers:['Comando','Finalidade'],
          rows:[
            ['/rampoffset','Define offset absoluto de uma rampa por modelo.'],
            ['/rampcalibrate','Editor interativo de posição da rampa.'],
            ['/strapedit','Editor/debug visual das cintas ativas.']
          ]
        }
      },
      {
        id:'strap-editor',
        title:{pt:'Editor de cintas',en:'Strap editor'},
        text:{
          pt:'O comando /strapedit é uma ferramenta de debug para quatro cintas ativas. Permite selecionar a cinta, mover, rotacionar e imprimir valores para calibração visual.',
          en:'/strapedit is a debug tool for four active straps. It allows selecting a strap, moving/rotating it and printing values for visual calibration.'
        },
        code:"1-4 = selecionar cinta\nSetas = mover XY\nSHIFT + Setas = rotacionar\nR/F = mover Z\nQ/E = rotacionar Z\nESPAÇO = imprimir valores"
      },
      {
        id:'stream-assets',
        title:{pt:'Assets incluídos',en:'Included assets'},
        bullets:{
          pt:[
            'flatbed3 custom e texturas.',
            'inm_flatbed_base para plataforma móvel.',
            'wizating_trailer_ramp e versão large.',
            'wizating_winchhook.',
            'hammer3d_Strap_Small.',
            'Metas de veículo, handling, layout, carcols e variations.'
          ],
          en:[
            'Custom flatbed3 and textures.',
            'inm_flatbed_base moving bed.',
            'wizating_trailer_ramp and large variant.',
            'wizating_winchhook.',
            'hammer3d_Strap_Small.',
            'Vehicle, handling, layout, carcols and variation metadata.'
          ]
        }
      },
      {
        id:'locales',
        title:{pt:'Idiomas',en:'Localization'},
        text:{
          pt:'O resource possui locale/pt-br.lua e locale/en-us.lua. Textos de notify, target, rodas, debug, calibração e ferramentas de desenvolvimento passam por pr_lib.locale().',
          en:'The resource provides locale/pt-br.lua and locale/en-us.lua. Notifications, target labels, wheel names, debug text, calibration and development tools use pr_lib.locale().'
        }
      },
      {
        id:'implementation-notes',
        title:{pt:'Notas importantes da versão 1.0.2',en:'Important notes for version 1.0.2'},
        bullets:{
          pt:[
            'SpeedDifferencePercent existe no config, mas não é usado pelo realism.lua atual.',
            'O attach final depende das cintas quando o veículo possui wheel bones detectáveis.',
            'O winch espera existir alguém no assento do motorista do veículo alvo antes de começar a enrolar a corda.',
            'O sistema de rampas usa props locais reconstruídos pelo State Bag, enquanto o hook é networked.',
            'flatbed3 usa Decorators para estado da plataforma e Network ID da cama.',
            'AllowTowRopeForAllVehicles=true sobrepõe a restrição winch por modelo para ações de cabo.'
          ],
          en:[
            'SpeedDifferencePercent exists in config but is not used by current realism.lua.',
            'Final attach depends on straps when the vehicle exposes detectable wheel bones.',
            'Winch waits for a driver occupant in the target vehicle before winding.',
            'Ramp props are locally rebuilt from State Bag state while the hook is networked.',
            'flatbed3 uses Decorators for bed state and bed Network ID.',
            'AllowTowRopeForAllVehicles=true overrides per-model winch restriction for rope actions.'
          ]
        }
      },
      {
        id:'troubleshooting',
        title:{pt:'Diagnóstico e problemas comuns',en:'Troubleshooting'},
        bullets:{
          pt:[
            'Rampa não aparece: confirme ramp=true, rampoffset/calibração e assets stream.',
            'Item de rampa some e não volta: confirme fechamento válido e callback giveVehicleRamp.',
            'Cabo não aparece: confirme ação Hand no ropesync e existência do hook networked.',
            'Não consigo prender cabo: verifique linked, hook próximo e AllowTowRopeForAllVehicles/winch.',
            'Guincho não inicia: WinchReady só fica true depois da rope estar ligada ao veículo.',
            'Veículo não fixa: verifique se todas as rodas detectadas possuem cintas.',
            'Soltar veículo não aparece: remova todas as cintas e pare o trailer.',
            'Carga cai em curvas/capotamento: verifique PR.Realism e PR.RollAngle.',
            'Carga cai em batidas: revise PR.CrashSpeed e PR.Chance.',
            'Job não consegue interagir: confira PR.restrictToJob, JobRoles e grade.',
            'Flatbed3 não move: confirme controle de rede e Decor flatbed3_state.'
          ],
          en:[
            'Ramp missing: verify ramp=true, rampoffset/calibration and streamed assets.',
            'Ramp item not returned: verify valid close state and giveVehicleRamp callback.',
            'Rope missing: inspect Hand ropesync and networked hook existence.',
            'Cannot attach rope: inspect linked state, nearby hook and AllowTowRopeForAllVehicles/winch.',
            'Winch will not start: WinchReady becomes true only after rope is attached to the target.',
            'Vehicle will not secure: verify every detected wheel has a strap.',
            'Detach option missing: remove every strap and stop the trailer.',
            'Cargo falls during turns/rollover: inspect PR.Realism and PR.RollAngle.',
            'Cargo detaches on impacts: tune PR.CrashSpeed and PR.Chance.',
            'Job cannot interact: verify PR.restrictToJob, JobRoles and grade.',
            'flatbed3 not moving: verify network control and flatbed3_state Decor.'
          ]
        }
      },
      {
        id:'custom-trailer-checklist',
        title:{pt:'Checklist para adicionar um trailer customizado',en:'Custom trailer checklist'},
        steps:{
          pt:[
            'Adicione o model em PR.Trailers.',
            'Defina ramp=true/false.',
            'Defina winch=true/false.',
            'Escolha size small/large se usar rampa.',
            'Defina rampoffset ou calibre com /rampcalibrate.',
            'Defina winchoffset se quiser ponto de cabo específico.',
            'Use winchbed=true somente quando a âncora deve acompanhar uma plataforma móvel compatível.',
            'Teste abertura/fechamento da rampa.',
            'Teste hook → vehicle → StartWinch.',
            'Teste cintas em todas as rodas.',
            'Teste attach e detach.',
            'Teste com PR.Realism=true em roll e colisão.',
            'Teste sincronização com dois players.'
          ],
          en:[
            'Add the model to PR.Trailers.',
            'Set ramp=true/false.',
            'Set winch=true/false.',
            'Choose small/large size when using ramps.',
            'Set rampoffset or calibrate with /rampcalibrate.',
            'Set winchoffset for a custom rope anchor.',
            'Use winchbed=true only when the anchor should follow a compatible moving bed.',
            'Test ramp open/close.',
            'Test hook → vehicle → StartWinch.',
            'Test all wheel straps.',
            'Test attach and detach.',
            'Test PR.Realism=true with roll and collisions.',
            'Test synchronization with two players.'
          ]
        }
      }
    ]
  },
  pr_nitrous: {
    name: 'PR Nitrous',
    code: 'pr_nitrous',
    repo: 'https://github.com/Pierremoraes-ofc/pr_nitrous',
    category: { pt: 'Hobby • FiveM / Sistema veicular', en: 'Hobby • FiveM / Vehicle system' },
    lead: {
      pt: 'Sistema completo de nitro veicular com instalação física do kit, cilindros e bicos de purge, persistência por placa, consumo individual por cilindro e reaproveitamento real da carga restante. Um cilindro parcialmente utilizado pode ser removido de um veículo, voltar ao inventário com seu nível exato de nitro em metadata e depois ser instalado em outro veículo sem perder o progresso de consumo.',
      en: 'Complete vehicle nitrous system with physical kit, bottle and purge-nozzle installation, plate-based persistence, per-bottle consumption and true remaining-charge reuse. A partially used bottle can be removed from one vehicle, returned to inventory with its exact nitrous level in metadata, and installed into another vehicle without losing consumption progress.'
    },
    facts: [
      ['Version', '1.1.0'],
      ['Core', 'Lua 5.4 + ox_lib'],
      ['Database', 'oxmysql / ghmattimysql / mysql-async'],
      ['Frameworks', 'QBCore / QBX / ESX / ox_core / ND_Core'],
      ['Inventories', 'ox_inventory / qb-inventory'],
      ['Targets', 'ox_target / qb-target'],
      ['Audio', 'pr_3dsound + GTA sound'],
      ['Persistence', 'SQL + State Bags'],
      ['Default max bottles', '5'],
      ['Default max purge nozzles', '8']
    ],
    sections: [
      {
        id:'overview',
        title:{pt:'Visão geral',en:'Overview'},
        text:{
          pt:'O PR Nitrous trata o nitro como um sistema físico e persistente do veículo, não apenas como um boost temporário. O fluxo completo envolve instalar o kit principal, instalar um ou mais cilindros físicos, posicioná-los com gizmo, opcionalmente instalar bicos de purge, consumir o conteúdo de cada cilindro e manter tudo sincronizado entre banco de dados, State Bags, inventário e efeitos visuais.',
          en:'PR Nitrous models nitrous as a physical, persistent vehicle system rather than a temporary boost. The full flow includes installing the main kit, installing one or more physical bottles, positioning them with a gizmo, optionally adding purge nozzles, consuming each bottle individually, and synchronizing database, State Bags, inventory and visual effects.'
        },
        bullets:{
          pt:[
            'Kit principal instalado por veículo e persistido pela placa.',
            'Até PR.maxCylinds cilindros instalados fisicamente no veículo.',
            'Cada cilindro mantém sua própria quantidade restante em metadata.',
            'Cilindro parcialmente usado pode ser removido e reutilizado em outro veículo.',
            'Cilindros vazios tornam-se inutilizáveis até serem substituídos/removidos.',
            'Purge com múltiplos bicos posicionáveis e limite configurável.',
            'Chamas de escape, trail lights, câmera, HUD e efeitos sincronizados.',
            'Configuração de cilindros totalmente extensível em PR.nitroBottles.'
          ],
          en:[
            'Main kit persisted per vehicle plate.',
            'Up to PR.maxCylinds physical bottles per vehicle.',
            'Each bottle keeps its own remaining amount in metadata.',
            'Partially used bottles can be removed and reused in another vehicle.',
            'Empty bottles become unusable until replaced/removed.',
            'Multiple configurable purge nozzles.',
            'Synchronized exhaust flames, trail lights, camera effects and HUD.',
            'Fully extensible bottle catalog through PR.nitroBottles.'
          ]
        }
      },
      {
        id:'architecture',
        title:{pt:'Arquitetura do resource',en:'Resource architecture'},
        table:{
          headers:['Camada','Responsabilidade'],
          rows:[
            ['shared/config.lua','Framework, inventário, SQL, limites, controles, itens, cilindros e partículas.'],
            ['shared/main.lua','Detecção de framework/inventário/SQL e utilitários compartilhados.'],
            ['shared/bridge.lua','Compatibilidade de framework, inventário, notify, target e operações comuns.'],
            ['server/main.lua','Autoridade de instalação, consumo, metadata, banco, inventário e State Bags.'],
            ['client/install.lua','Fluxos de instalação, target, menus, gizmo, troca e remoção.'],
            ['client/client.lua','Boost, purge, efeitos, HUD, consumo e controles.'],
            ['client/placement.lua + gizmo.lua','Posicionamento físico de cilindros e bicos.'],
            ['client/state.lua','Reconstrução e sincronização visual pelo State Bag.'],
            ['web/build','HUD de nitro e editor de posição.'],
            ['install/install.lua','Definições de itens para ox_inventory e qb-inventory.']
          ]
        }
      },
      {
        id:'dependencies',
        title:{pt:'Dependências e providers',en:'Dependencies and providers'},
        text:{
          pt:'O fxmanifest exige ox_lib, oxmysql e pr_3dsound. O código também possui wrappers para ghmattimysql/mysql-async e auto-detecção de vários frameworks. O target é detectado em runtime entre ox_target e qb-target.',
          en:'The fxmanifest requires ox_lib, oxmysql and pr_3dsound. The code also wraps ghmattimysql/mysql-async and auto-detects multiple frameworks. Target integration is detected at runtime between ox_target and qb-target.'
        },
        code:"dependencies {\n  'oxmysql',\n  'pr_3dsound',\n  'ox_lib'\n}\n\nPR.Framework = 'auto'\nPR.Inventory = 'auto'\nPR.SQL = 'auto'"
      },
      {
        id:'frameworks',
        title:{pt:'Frameworks, inventários e SQL',en:'Frameworks, inventories and SQL'},
        table:{
          headers:['Tipo','Valores suportados pelo config'],
          rows:[
            ['Framework',"auto, qb-core, qbx-core/qbx_core, es_extended, ox_core, ND_Core"],
            ['Inventory',"auto, ox_inventory, qb-inventory"],
            ['SQL',"auto, oxmysql, ghmattimysql, mysql-async"]
          ]
        },
        note:{
          pt:'Em auto, a prioridade de framework é QBX → ND_Core → ox_core → ESX → QBCore. Para inventário, ox_inventory é preferido quando iniciado; caso contrário o fallback é qb-inventory.',
          en:'In auto mode the framework priority is QBX → ND_Core → ox_core → ESX → QBCore. For inventory, ox_inventory is preferred when running; otherwise qb-inventory is used as fallback.'
        }
      },
      {
        id:'basic-config',
        title:{pt:'Configuração principal',en:'Main configuration'},
        code:"PR.Lang = 'ptBr'\nPR.Debug = false\nPR.autoDb = true\nPR.SQL = 'auto'\nPR.Framework = 'auto'\nPR.Inventory = 'auto'\n\nPR.maxCylinds = 5\nPR.maxPurge = 8\n\nPR.useNitro = 'LShift'\nPR.usePurge = 'LCONTROL'\n\nPR.Command = 'nitroushud'"
      },
      {
        id:'items',
        title:{pt:'Itens do sistema',en:'System items'},
        table:{
          headers:['Config','Padrão','Uso'],
          rows:[
            ['PR.items.kitnitro','kitnitro','Instala o kit principal no veículo.'],
            ['PR.items.kitpurge','kitpurge','Instala um bico de purge por unidade.'],
            ['PR.items.propCylind','garrafanitro','Prop físico usado para os cilindros.'],
            ['PR.items.propPurge','springle_prop','Prop físico usado no purge.']
          ]
        }
      },
      {
        id:'bottle-schema',
        title:{pt:'Como criar um cilindro de nitro',en:'How to create a nitrous bottle'},
        text:{
          pt:'Cada cilindro é uma entrada em PR.nitroBottles. A chave da tabela é também o nome do item de inventário. O sistema usa essa configuração para definir capacidade, potência, taxa de consumo e aparência dos efeitos.',
          en:'Each bottle is an entry in PR.nitroBottles. The table key is also the inventory item name. The system uses this configuration for capacity, power, consumption rate and effect appearance.'
        },
        table:{
          headers:['Campo','Função'],
          rows:[
            ['labelId','Chave de idioma/label do cilindro.'],
            ['bottleSize','Capacidade máxima do cilindro; também vira maxShot.'],
            ['bottlePower','Potência base aplicada pelo cilindro.'],
            ['usage','Quantidade consumida por taxa/ciclo de consumo.'],
            ['flameColor','HEX, RGB ou false conforme efeito desejado.'],
            ['flameSize','Escala base das chamas.'],
            ['trailLights','Ativa/desativa trail lights.'],
            ['trailSize','Escala dos trails.']
          ]
        }
      },
      {
        id:'bottle-example',
        title:{pt:'Exemplo: criando um cilindro personalizado',en:'Example: custom bottle'},
        code:"PR.nitroBottles['nitro_pro_150'] = {\n    labelId = 'CilindroNitroPro150',\n\n    bottleSize = 150,\n    bottlePower = 55.0,\n    usage = 1.5,\n\n    flameColor = '#00BFFF',\n    flameSize = 0.85,\n\n    trailLights = true,\n    trailSize = 1.25\n}",
        note:{
          pt:'Depois de criar a entrada no config, crie também o item nitro_pro_150 no inventário. Como os cilindros guardam metadata individual, use stack=false no ox_inventory ou unique=true no qb-inventory.',
          en:'After adding the config entry, also create nitro_pro_150 in the inventory. Because bottles store individual metadata, use stack=false in ox_inventory or unique=true in qb-inventory.'
        }
      },
      {
        id:'inventory-custom-bottle',
        title:{pt:'Exemplo de item do cilindro no inventário',en:'Bottle inventory item example'},
        code:"-- ox_inventory/data/items.lua\n['nitro_pro_150'] = {\n    label = 'Cilindro Nitro Pro 150',\n    weight = 4200,\n    stack = false,\n    close = true,\n    description = 'Cilindro de alto desempenho com 150 unidades de carga.'\n}\n\n-- qb-core/shared/items.lua\n['nitro_pro_150'] = {\n    name = 'nitro_pro_150',\n    label = 'Cilindro Nitro Pro 150',\n    weight = 4200,\n    type = 'item',\n    image = 'nitro_pro_150.png',\n    unique = true,\n    useable = true,\n    shouldClose = true,\n    description = 'Cilindro de alto desempenho com 150 unidades de carga.'\n}"
      },
      {
        id:'metadata',
        title:{pt:'Metadata individual do cilindro',en:'Per-bottle metadata'},
        text:{
          pt:'O ponto central do sistema de reaproveitamento é que cada cilindro não é apenas um nome de item. Ele carrega metadata própria com capacidade, potência, carga restante e estado. Ao criar um item no ox_inventory, um createItem hook normaliza essa metadata automaticamente para todos os itens presentes em PR.nitroBottles.',
          en:'Bottle reuse is possible because each bottle is more than an item name. It carries its own metadata with capacity, power, remaining charge and status. With ox_inventory, a createItem hook automatically normalizes this metadata for every item present in PR.nitroBottles.'
        },
        code:"{\n    item = 'nitro2',\n    flameColor = '#6600cc',\n    bottleSize = 100,\n    bottlePower = 40.0,\n    shot = 73,\n    maxShot = 100,\n    empty = false,\n    unusable = false,\n    percent = 73,\n    description = '...'\n}"
      },
      {
        id:'reuse-core',
        title:{pt:'Lógica de reaproveitamento do cilindro',en:'Bottle reuse logic'},
        text:{
          pt:'Quando um cilindro é instalado, o servidor lê a metadata do item e copia seu shot atual para metadata.bottles do veículo. O consumo reduz esse shot dentro do cilindro instalado. Ao desinstalar, o servidor calcula exatamente quanto ainda existe, recria a metadata do item com esse valor e devolve o cilindro ao inventário. Se esse mesmo item for instalado em outro veículo, o novo veículo recebe exatamente a carga restante, não uma garrafa cheia.',
          en:'When a bottle is installed, the server reads the item metadata and copies its current shot into vehicle metadata.bottles. Consumption reduces that installed bottle shot. On removal, the server calculates the exact remainder, rebuilds the item metadata with that value and returns the bottle to inventory. Installing that same item in another vehicle transfers the exact remaining charge instead of resetting it to full.'
        },
        steps:{
          pt:[
            'Cilindro novo nitro2 nasce com shot=100 e maxShot=100.',
            'Ele é instalado no veículo A; o item sai do inventário e shot=100 passa para metadata.bottles do veículo.',
            'O jogador consome 27 unidades; o cilindro passa a shot=73.',
            'O cilindro é desinstalado; o servidor cria novamente o item nitro2 com shot=73.',
            'O item volta ao inventário mostrando aproximadamente 73%.',
            'O mesmo cilindro é instalado no veículo B.',
            'O veículo B recebe shot=73; o sistema não restaura 100.',
            'Após novo consumo de 20, restam 53.',
            'Ele pode ser removido novamente e continuar circulando entre veículos até chegar a zero.'
          ],
          en:[
            'A new nitro2 bottle starts at shot=100/maxShot=100.',
            'It is installed in vehicle A and shot=100 moves into vehicle metadata.',
            '27 units are consumed, leaving shot=73.',
            'The bottle is removed and returned as nitro2 with shot=73 metadata.',
            'Inventory now represents roughly 73% remaining.',
            'The same bottle is installed in vehicle B.',
            'Vehicle B receives shot=73 rather than a full 100.',
            'After another 20 units, 53 remain.',
            'It can continue moving between vehicles until empty.'
          ]
        }
      },
      {
        id:'reuse-example',
        title:{pt:'Exemplo numérico completo de reuso',en:'Complete numeric reuse example'},
        table:{
          headers:['Etapa','Veículo','shot do cilindro','Resultado'],
          rows:[
            ['Compra/criação','Inventário','100 / 100','100% cheio'],
            ['Instalação','Veículo A','100 / 100','Item removido do inventário'],
            ['Uso','Veículo A','62 / 100','38 unidades consumidas'],
            ['Desinstalação','Inventário','62 / 100','Retorna como o mesmo tipo com 62%'],
            ['Reinstalação','Veículo B','62 / 100','Mantém carga restante'],
            ['Uso','Veículo B','17 / 100','Mais 45 consumidas'],
            ['Desinstalação','Inventário','17 / 100','Ainda reutilizável'],
            ['Consumo final','Veículo C','0 / 100','Marcado vazio/inutilizável']
          ]
        }
      },
      {
        id:'empty-bottle',
        title:{pt:'O que acontece quando o cilindro zera',en:'What happens when a bottle reaches zero'},
        text:{
          pt:'Ao chegar a zero, setBottleUnusable marca shot=0, empty=true, unusable=true e status=inutilizavel. O servidor não considera esse item uma opção válida para novas instalações. O jogador recebe aviso de cilindro vazio e pode removê-lo pelo sistema de gerenciamento.',
          en:'At zero, setBottleUnusable stores shot=0, empty=true, unusable=true and status=unusable. The server no longer considers that inventory item valid for installation. The player is notified that the bottle is empty and can remove it through the management flow.'
        },
        code:"metadata.shot = 0\nmetadata.empty = true\nmetadata.unusable = true\nmetadata.status = 'inutilizavel'"
      },
      {
        id:'multi-bottle-consumption',
        title:{pt:'Consumo com vários cilindros',en:'Multiple-bottle consumption'},
        text:{
          pt:'O consumo é drenado sequencialmente da lista metadata.bottles. consumeBottleAmount percorre os cilindros, retira o máximo possível do primeiro e continua para o próximo apenas quando necessário. Isso permite representar corretamente um rack com vários cilindros, inclusive quando alguns já estão parcialmente vazios.',
          en:'Consumption drains sequentially through metadata.bottles. consumeBottleAmount removes as much as possible from the first bottle and proceeds to the next only when needed. This correctly models multi-bottle racks even when individual bottles have different remaining levels.'
        },
        code:"-- Exemplo conceitual\nBottle #1: 10/100\nBottle #2: 80/100\nBottle #3: 100/100\n\nConsumo solicitado: 25\n\nResultado:\nBottle #1: 0/100\nBottle #2: 65/100\nBottle #3: 100/100"
      },
      {
        id:'same-type-rule',
        title:{pt:'Regra de tipo dos cilindros no mesmo veículo',en:'Same bottle type rule'},
        text:{
          pt:'Depois que o primeiro cilindro é instalado, o veículo passa a exigir o mesmo bottletype para os demais cilindros. O servidor valida tanto row.bottletype quanto cada entrada já instalada. Isso evita misturar configurações com potência, capacidade, cor e usage diferentes dentro do mesmo conjunto.',
          en:'After the first bottle is installed, the vehicle requires the same bottletype for additional bottles. The server validates row.bottletype and every installed bottle entry, preventing mixed power, capacity, color and usage configurations in one setup.'
        },
        code:"if row.bottletype ~= '' and row.bottletype ~= bottleType then\n    -- instalação recusada\nend"
      },
      {
        id:'limits',
        title:{pt:'Limites de instalação',en:'Installation limits'},
        code:"PR.maxCylinds = 5\nPR.maxPurge = 8",
        text:{
          pt:'O limite é validado tanto no fluxo client quanto no servidor. O servidor usa a quantidade persistida e o tamanho real de metadata.bottles para impedir instalação acima do máximo.',
          en:'Limits are validated both client-side and server-side. The server uses the persisted count and the real metadata.bottles length to prevent exceeding the configured maximum.'
        }
      },
      {
        id:'kit-flow',
        title:{pt:'Fluxo de instalação do kit principal',en:'Main kit installation flow'},
        steps:{
          pt:[
            'O jogador usa o item kitnitro.',
            'O resource registra o uso pelo Bridge.framework.RegisterUsableItem.',
            'O client mantém o slot pendente para instalação.',
            'O jogador seleciona o capô do veículo pelo target.',
            'O veículo precisa estar destrancado.',
            'O servidor remove 1x kitnitro.',
            'Cria/atualiza a linha da placa com kitnitro=1.',
            'State Bag pr_nitrous é atualizado para todos os clientes.'
          ],
          en:[
            'Player uses kitnitro.',
            'The item is registered through Bridge.framework.RegisterUsableItem.',
            'Client stores the pending slot.',
            'Player selects the hood through target.',
            'Vehicle must be unlocked.',
            'Server removes 1x kitnitro.',
            'The plate row is created/updated with kitnitro=1.',
            'pr_nitrous State Bag is replicated.'
          ]
        }
      },
      {
        id:'bottle-install-flow',
        title:{pt:'Instalando um cilindro no veículo',en:'Installing a bottle'},
        steps:{
          pt:[
            'O veículo deve estar destrancado e com o capô aberto.',
            'O kit principal precisa estar instalado.',
            'O servidor consulta quais cilindros utilizáveis existem no inventário.',
            'Se já houver cilindros, somente o mesmo tipo é oferecido.',
            'O jogador posiciona o prop garrafanitro usando o gizmo.',
            'Posição, rotação, bone e dados físicos viram metadata do cilindro instalado.',
            'O servidor lê o shot existente no item.',
            'Remove exatamente aquela unidade/slot do inventário.',
            'Persiste a garrafa em metadata.bottles e sincroniza o State Bag.'
          ],
          en:[
            'Vehicle must be unlocked with hood open.',
            'Main nitrous kit must already be installed.',
            'Server queries usable bottles in player inventory.',
            'If bottles already exist, only the same type is offered.',
            'Player positions garrafanitro using the gizmo.',
            'Position, rotation, bone and physical data become installed-bottle metadata.',
            'Server reads the existing shot value from the inventory item.',
            'That exact unit/slot is removed.',
            'Bottle is persisted into metadata.bottles and State Bag is synchronized.'
          ]
        }
      },
      {
        id:'gizmo',
        title:{pt:'Posicionamento físico com gizmo',en:'Physical gizmo placement'},
        text:{
          pt:'Cilindros e bicos de purge não ficam presos a coordenadas hardcoded. O editor cria um preview ligado ao veículo e permite mover/rotacionar o objeto. A documentação interna do gizmo suporta modo mover/rotacionar, câmera orbital, zoom, undo, confirmação e cancelamento.',
          en:'Bottles and purge nozzles are not limited to hardcoded coordinates. The editor creates a vehicle-attached preview and allows moving/rotating the object, with orbit camera, zoom, undo, confirm and cancel flows.'
        },
        code:"Q = mover\nR = rotacionar\nLeft Mouse = arrastar gizmo\nRight Mouse = orbitar câmera\nScroll = zoom\nTAB = alternar modo\nZ = desfazer\nENTER = confirmar\nBACKSPACE = cancelar"
      },
      {
        id:'manage-bottles',
        title:{pt:'Gerenciamento, troca e remoção',en:'Management, replacement and removal'},
        text:{
          pt:'O target do capô oferece gerenciamento dos cilindros instalados. A remoção devolve o cilindro atual com sua carga restante. A troca exige outro cilindro utilizável do mesmo tipo no inventário: o novo entra no veículo e o antigo retorna preservando seu shot.',
          en:'The hood target exposes installed-bottle management. Removal returns the current bottle with its remaining charge. Replacement requires another usable bottle of the same type: the replacement enters the vehicle and the old bottle returns preserving its shot.'
        },
        note:{
          pt:'Na troca, o servidor primeiro lê oldRemaining, remove o novo cilindro do inventário, devolve o antigo com createBottleItemMetadata(oldRemaining) e só então substitui metadata.bottles[index]. Há rollback do novo item se a devolução do antigo falhar.',
          en:'During replacement the server reads oldRemaining, removes the new inventory bottle, returns the old one with createBottleItemMetadata(oldRemaining), then replaces metadata.bottles[index]. If returning the old bottle fails, the new item is added back as rollback.'
        }
      },
      {
        id:'purge',
        title:{pt:'Sistema de purge — não é apenas estético',en:'Purge system — not just cosmetic'},
        text:{
          pt:'No PR Nitrous o purge faz parte da mecânica de desempenho. Ao segurar a tecla de purge com o motor ligado e sem estar usando boost, o sistema realmente consome nitro do cilindro ativo e converte essa quantidade em uma carga temporária de purge. Essa carga é armazenada por veículo e depois é consumida quando o jogador usa o nitro, aumentando temporariamente a potência e também intensificando chama, trail e câmera. Portanto, purgar antes de uma puxada tem efeito real no comportamento do veículo.',
          en:'In PR Nitrous, purge is part of the performance mechanic. Holding the purge key with the engine running and while boost is not active actually consumes nitrous from the active bottle and converts that amount into a temporary purge charge. That charge is stored per vehicle and later consumed while boosting, temporarily increasing power while also intensifying flame, trail and camera effects. Purging before a run therefore has a real gameplay effect.'
        },
        code:"PR.purgeSettings = {\n    size = 1.0,\n    drainAmount = 10.0,\n    increaseAmount = 10.0,\n    nitroPowerBonus = 10.0\n}\n\nPR.nitroFx.purgeChargeForMaxScale = 1.80"
      },
      {
        id:'purge-runtime-flow',
        title:{pt:'Fluxo real do purge no código',en:'Actual purge runtime flow'},
        steps:{
          pt:[
            'O jogador segura Left Ctrl (ou a tecla remapeada de purge).',
            'O motor precisa estar ligado.',
            'O purge só entra quando o boost não está ativo; se o jogador estiver acelerando e segurando a tecla de nitro, o boost tem prioridade.',
            'O sistema calcula o consumo do cilindro usando bottle.usage.',
            'Durante purge, esse consumo é multiplicado por drainAmount / 10.',
            'A quantidade realmente consumida é adicionada em purgeFlameCharge[plate].',
            'O HUD converte essa carga em purgeLevel de 0 a 100.',
            'Quando o jogador passa a usar o nitro, getPurgeNitroPower soma um bônus proporcional ao nível de carga.',
            'Enquanto o boost continua, a carga de purge é consumida gradualmente junto com o nitro.',
            'Quando a carga chega a zero, o bônus desaparece e a potência volta para bottlePower.'
          ],
          en:[
            'Player holds Left Ctrl (or the remapped purge key).',
            'Engine must be running.',
            'Purge only runs while boost is inactive; boost takes priority when nitrous is requested under throttle.',
            'Bottle consumption is based on bottle.usage.',
            'While purging, consumption is multiplied by drainAmount / 10.',
            'The amount actually consumed is added to purgeFlameCharge[plate].',
            'HUD converts that charge into a 0–100 purgeLevel.',
            'When boost starts, getPurgeNitroPower adds a bonus proportional to stored purge charge.',
            'While boosting, purge charge is gradually consumed alongside nitrous.',
            'At zero charge, the bonus ends and power returns to bottlePower.'
          ]
        }
      },
      {
        id:'purge-code-logic',
        title:{pt:'Fórmulas usadas pelo sistema',en:'Formulas used by the system'},
        code:"-- Consumo normal do cilindro\nlocal drain = bottle.usage\n\n-- Durante purge\ndrain = drain * (PR.purgeSettings.drainAmount / 10.0)\n\n-- O que foi gasto purgando vira carga temporária\naddPurgeFlameCharge(plate, consumed)\n\n-- Potência ao usar nitro depois da purga\nlocal power = bottle.bottlePower\n    + (PR.purgeSettings.nitroPowerBonus * purgeRatio)\n\n-- Enquanto usa boost, a carga acumulada é gasta\nconsumePurgeFlameCharge(plate, consumed)"
      },
      {
        id:'purge-power-example',
        title:{pt:'Exemplo: purge aumentando a potência',en:'Example: purge increasing power'},
        text:{
          pt:'Considere um nitro2 com bottlePower=40 e o padrão nitroPowerBonus=10. Sem carga de purge, o boost usa aproximadamente 40 de potência base. Se a carga de purge estiver em 50%, o cálculo acrescenta 5 e o boost trabalha em aproximadamente 45. Com a carga em 100%, o bônus completo é aplicado e a potência chega a aproximadamente 50. Conforme o jogador continua usando nitro, purgeRatio cai e o bônus volta gradualmente para zero.',
          en:'Consider nitro2 with bottlePower=40 and the default nitroPowerBonus=10. With no purge charge, boost uses roughly 40 base power. At 50% purge charge the calculation adds 5 for roughly 45. At 100% charge the full bonus is applied for roughly 50. As boost continues, purgeRatio falls and the bonus gradually returns to zero.'
        },
        table:{
          headers:['Purge charge','Base power','Bonus','Power used'],
          rows:[
            ['0%','40','+0','40'],
            ['25%','40','+2.5','42.5'],
            ['50%','40','+5','45'],
            ['75%','40','+7.5','47.5'],
            ['100%','40','+10','50']
          ]
        }
      },
      {
        id:'purge-race-example',
        title:{pt:'Exemplo prático: preparar o carro antes da largada',en:'Practical example: preparing before a launch'},
        steps:{
          pt:[
            'O carro está parado com o motor ligado e possui nitro disponível.',
            'O motorista segura o purge por alguns instantes.',
            'O cilindro perde uma pequena quantidade real de shot; não é apenas uma partícula visual.',
            'Essa quantidade vira purgeFlameCharge do veículo.',
            'O HUD sobe o indicador de purge.',
            'O motorista solta o purge e acelera.',
            'Ao pressionar o nitro, o primeiro momento do boost recebe potência extra proporcional à carga acumulada.',
            'Chamas, trail e shake também usam o purgeRatio para aumentar a intensidade.',
            'À medida que o boost consome a carga, o bônus diminui até voltar ao valor base.'
          ],
          en:[
            'Vehicle is stationary with engine running and available nitrous.',
            'Driver holds purge for a short period.',
            'Bottle loses real shot; this is not only a visual particle.',
            'That amount becomes the vehicle purgeFlameCharge.',
            'HUD purge indicator rises.',
            'Driver releases purge and accelerates.',
            'When nitrous is activated, the initial boost receives extra power based on stored charge.',
            'Flames, trail and shake also use purgeRatio to increase intensity.',
            'As boost consumes the stored charge, the bonus falls back toward base power.'
          ]
        }
      },
      {
        id:'purge-cost-example',
        title:{pt:'Exemplo de custo do purge',en:'Purge cost example'},
        text:{
          pt:'Com um cilindro usage=2.0 e drainAmount=10, o multiplicador do purge é 10/10=1, portanto o purge consome na mesma taxa-base daquele cilindro durante o tempo pressionado. Se você alterar drainAmount para 20, o multiplicador passa a 2 e a purga consome o dobro da taxa-base. Isso permite balancear o trade-off entre gastar nitro antecipadamente e receber um boost inicial mais forte depois.',
          en:'With a bottle using usage=2.0 and drainAmount=10, the purge multiplier is 10/10=1, so purge consumes at that bottle\'s base rate while held. Setting drainAmount to 20 changes the multiplier to 2, making purge consume twice the base rate. This lets servers balance the trade-off between spending nitrous in advance and receiving a stronger initial boost later.'
        },
        code:"-- usage = 2.0\n-- drainAmount = 10\n2.0 * (10 / 10) = 2.0\n\n-- drainAmount = 20\n2.0 * (20 / 10) = 4.0"
      },
      {
        id:'purge-scale',
        title:{pt:'Carga de purge, chama e trail',en:'Purge charge, flame and trail'},
        text:{
          pt:'A mesma carga funcional também controla a intensidade visual. getPurgeChargeRatio alimenta getPurgeFlameScale e getPurgeTrailScale. PR.nitroFx.purgeChargeForMaxScale define quanta carga é necessária para alcançar a escala máxima configurada. Assim o visual serve como feedback do estado mecânico: mais carga disponível significa efeito mais agressivo e também maior bônus de potência.',
          en:'The same functional charge also controls visual intensity. getPurgeChargeRatio feeds getPurgeFlameScale and getPurgeTrailScale. PR.nitroFx.purgeChargeForMaxScale defines how much charge is needed to reach maximum configured scale. Visual intensity therefore acts as feedback for the mechanical state: more stored charge means stronger visuals and a larger power bonus.'
        },
        code:"local ratio = getPurgeChargeRatio(plate)\n\nflameScale = minScale + ((maxScale - minScale) * ratio)\ntrailScale = trailMinScale + ((trailMaxScale - trailMinScale) * ratio)\npower = bottlePower + (nitroPowerBonus * ratio)"
      },
      {
        id:'purge-hud',
        title:{pt:'Indicador de purge na HUD',en:'Purge HUD indicator'},
        text:{
          pt:'purgeLevel não é um número decorativo separado da mecânica. Ele é calculado diretamente de getPurgeChargeRatio(plate) * 100 e enviado para a NUI. Portanto 0%, 50% e 100% na HUD representam a mesma proporção usada no cálculo do bônus de potência e na escala dos efeitos.',
          en:'purgeLevel is not a cosmetic number detached from gameplay. It is calculated directly from getPurgeChargeRatio(plate) * 100 and sent to the NUI. Therefore 0%, 50% and 100% on the HUD represent the same ratio used for power bonus and effect scaling.'
        },
        code:"local purgeLevel = math.floor(getPurgeChargeRatio(plate) * 100.0)"
      },
      {
        id:'purge-important-config-note',
        title:{pt:'Nota sobre increaseAmount',en:'Note about increaseAmount'},
        text:{
          pt:'O config atual ainda declara PR.purgeSettings.increaseAmount, porém na versão 1.1.0 inspecionada esse campo não é lido pela lógica runtime do client. A carga é aumentada pela quantidade real de nitro consumida durante o purge através de addPurgeFlameCharge(plate, consumed). Por isso, para balancear o comportamento funcional atual, use principalmente drainAmount, nitroPowerBonus e PR.nitroFx.purgeChargeForMaxScale.',
          en:'The current config still declares PR.purgeSettings.increaseAmount, but in the inspected 1.1.0 runtime this field is not read by client logic. Charge increases from the actual amount of nitrous consumed during purge through addPurgeFlameCharge(plate, consumed). For current balancing, use drainAmount, nitroPowerBonus and PR.nitroFx.purgeChargeForMaxScale.'
        }
      },
      {
        id:'controls',
        title:{pt:'Controles do jogador',en:'Player controls'},
        table:{
          headers:['Ação','Padrão','Comando interno'],
          rows:[
            ['Ativar nitro','Left Shift','+pr_nitrous_use'],
            ['Ativar purge','Left Ctrl','+pr_nitrous_purge'],
            ['Editar HUD','/nitroushud','PR.Command']
          ]
        },
        note:{
          pt:'Os controles são registrados com RegisterKeyMapping, então o jogador pode remapear pelas configurações de teclas do FiveM/GTA.',
          en:'Controls use RegisterKeyMapping, allowing players to remap them through FiveM/GTA key settings.'
        }
      },
      {
        id:'hud',
        title:{pt:'HUD e editor de posição',en:'HUD and position editor'},
        text:{
          pt:'A NUI recebe visible, amount, color, purgeLevel e shake. amount representa a porcentagem agregada restante; color acompanha o cilindro ativo. O comando configurável PR.Command abre o editor para reposicionar e salvar a HUD.',
          en:'The NUI receives visible, amount, color, purgeLevel and shake. amount is the aggregate remaining percentage while color follows the active bottle. The configurable PR.Command opens the HUD positioning editor.'
        },
        code:"SendNUIMessage({\n  action = 'setData',\n  data = {\n    visible = true,\n    amount = 73,\n    color = '#6600cc',\n    purgeLevel = 20,\n    shake = true\n  }\n})"
      },
      {
        id:'effects',
        title:{pt:'Efeitos visuais e câmera',en:'Visual and camera effects'},
        text:{
          pt:'O sistema sincroniza boost/purge por State Bag separado pr_nitrous_effect. Ele replica índice do cilindro ativo, cor, flameSize, trailLights, flameScale, trailScale, shakePower, nitroPower e purgeLevel. Chamas são aplicadas nos bones de escape encontrados no veículo.',
          en:'Boost/purge effects are synchronized through a separate pr_nitrous_effect State Bag. It replicates active bottle index, color, flameSize, trailLights, flameScale, trailScale, shakePower, nitroPower and purgeLevel. Flame particles are attached to detected exhaust bones.'
        },
        code:"Entity(vehicle).state.pr_nitrous_effect = {\n    boost = true,\n    purge = false,\n    bottleIndex = 1,\n    flameColor = '#00ffff',\n    flameSize = 0.60,\n    trailLights = true,\n    nitroPower = 40.0,\n    purgeLevel = 0\n}"
      },
      {
        id:'flame-colors',
        title:{pt:'Cores de chama',en:'Flame colors'},
        text:{
          pt:'flameColor pode usar HEX para uma cor fixa ou a string RGB para ciclo dinâmico. O client converte HEX em valores RGB normalizados e possui um ciclo senoidal para a opção RGB.',
          en:'flameColor can use a HEX value for fixed color or RGB for a dynamic cycle. The client converts HEX into normalized RGB values and uses a time-based color cycle for RGB.'
        },
        code:"flameColor = '#ff0000' -- vermelho\nflameColor = '#00ffff' -- ciano\nflameColor = 'RGB'     -- ciclo de cores"
      },
      {
        id:'particle-config',
        title:{pt:'Configuração da partícula de escape',en:'Exhaust particle configuration'},
        code:"PR.nitroFx = {\n    asset = 'tkog_lmb_flames',\n    name = 'lmb_um',\n    minScale = 0.60,\n    maxScale = 1.80,\n    purgeChargeForMaxScale = 1.80,\n    trailMinScale = 0.30,\n    trailMaxScale = 3.80,\n    alpha = 1.0,\n    offset = { x = 0.0, y = -0.08, z = 0.0 },\n    rotation = { x = 0.0, y = 0.0, z = 0.0 }\n}"
      },
      {
        id:'targets',
        title:{pt:'Integração com target',en:'Target integration'},
        text:{
          pt:'Após 1 segundo o client registra opções globais no primeiro provider disponível: ox_target ou qb-target. As ações incluem instalar kit no bonnet, instalar purge, instalar cada tipo de cilindro disponível, gerenciar nitro e desinstalar kit.',
          en:'After one second the client registers global vehicle options with the first available provider: ox_target or qb-target. Actions include installing the kit on the bonnet, installing purge, installing each available bottle type, managing nitrous and uninstalling the kit.'
        }
      },
      {
        id:'security',
        title:{pt:'Validação server-side',en:'Server-side validation'},
        bullets:{
          pt:[
            'Servidor resolve o veículo pelo netId e confere a placa.',
            'Kit precisa existir antes de cilindro ou purge.',
            'Tipo do cilindro precisa existir em PR.nitroBottles.',
            'Limite de cilindros e purge é revalidado no servidor.',
            'Instalação usa o slot real do inventário quando disponível.',
            'Cilindro vazio/inutilizável é rejeitado.',
            'Troca exige outro cilindro válido do mesmo tipo.',
            'Remoção só conclui se o item puder voltar ao inventário.'
          ],
          en:[
            'Server resolves vehicle by netId and validates plate.',
            'Kit must exist before bottle or purge installation.',
            'Bottle type must exist in PR.nitroBottles.',
            'Bottle and purge limits are revalidated server-side.',
            'Installation uses the real inventory slot when available.',
            'Empty/unusable bottles are rejected.',
            'Replacement requires another valid bottle of the same type.',
            'Removal completes only if the item can be returned to inventory.'
          ]
        }
      },
      {
        id:'statebags',
        title:{pt:'State Bags e sincronização',en:'State Bags and synchronization'},
        text:{
          pt:'A configuração persistente é replicada em Entity(vehicle).state.pr_nitrous. O client escuta AddStateBagChangeHandler, reconstrói props quando o veículo entra em scope e também solicita ressincronização ao entrar/tentar entrar em veículos. O servidor tenta sincronizar veículos recém-criados em múltiplos delays.',
          en:'Persistent configuration is replicated through Entity(vehicle).state.pr_nitrous. Clients listen with AddStateBagChangeHandler, rebuild props when vehicles enter scope and request resync when entering vehicles. The server also retries synchronization for newly created vehicles at multiple delays.'
        },
        code:"pr_nitrous = {\n    plate = 'ABC1234',\n    kitnitro = 1,\n    metadata = { bottles = {...}, purgeProps = {...} },\n    bottleamount = 2,\n    bottletype = 'nitro2',\n    usage = 48.0,\n    _syncId = 123\n}"
      },
      {
        id:'database',
        title:{pt:'Persistência no banco de dados',en:'Database persistence'},
        table:{
          headers:['Coluna','Conteúdo'],
          rows:[
            ['plate','Placa normalizada e UNIQUE.'],
            ['kitnitro','0/1 para presença do kit.'],
            ['metadata','JSON com bottles, purgeProps e demais dados.'],
            ['bottleamount','Quantidade instalada.'],
            ['bottletype','Tipo de cilindro do conjunto.'],
            ['usage','Consumo total derivado do estado dos cilindros.'],
            ['created_at','Timestamp da criação.']
          ]
        },
        code:"CREATE TABLE IF NOT EXISTS pr_nitrous (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  plate VARCHAR(255) NOT NULL UNIQUE,\n  kitnitro INT NOT NULL DEFAULT 0,\n  metadata JSON NOT NULL,\n  bottleamount INT NOT NULL DEFAULT 0,\n  bottletype VARCHAR(64) NOT NULL DEFAULT '',\n  usage FLOAT NOT NULL DEFAULT 0,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);"
      },
      {
        id:'autodb',
        title:{pt:'Criação automática da tabela',en:'Automatic database setup'},
        text:{
          pt:'Com PR.autoDb=true, o servidor cria pr_nitrous automaticamente no start. Se PR.autoDb=false, use shared/database.sql manualmente.',
          en:'With PR.autoDb=true, the server creates pr_nitrous automatically on startup. If disabled, import shared/database.sql manually.'
        }
      },
      {
        id:'inventory-install',
        title:{pt:'Instalação dos itens de inventário',en:'Inventory item installation'},
        text:{
          pt:'install/install.lua já contém tabelas completas para ox_inventory e qb-inventory/QBCore, incluindo kitnitro, kitpurge e nitro1 até nitro20. Os cilindros são não-stackáveis/unique justamente porque cada unidade pode possuir uma quantidade de shot diferente.',
          en:'install/install.lua already contains complete item tables for ox_inventory and qb-inventory/QBCore, including kitnitro, kitpurge and nitro1 through nitro20. Bottles are non-stackable/unique because every physical item can carry a different shot value.'
        },
        code:"-- ox_inventory\nstack = false\n\n-- qb-inventory\nunique = true"
      },
      {
        id:'default-bottles',
        title:{pt:'Catálogo padrão de cilindros',en:'Default bottle catalog'},
        text:{
          pt:'O config atual contém nitro1 até nitro20. Há variantes pequenas de 50 unidades e grandes de 100, várias cores fixas, uma opção RGB e diferentes combinações de potência/consumo. Isso serve como catálogo e também como referência para criar novos modelos.',
          en:'The current config includes nitro1 through nitro20. It provides 50-unit small bottles, 100-unit large bottles, multiple fixed colors, one RGB option and different power/consumption combinations, serving as a template for custom bottles.'
        },
        table:{
          headers:['Exemplos','Capacidade','Potência','Cor'],
          rows:[
            ['nitro1','50','85.0','#6600cc'],
            ['nitro2','100','40.0','#6600cc'],
            ['nitro7','100','25.0','RGB'],
            ['nitro14','50','85.0','#0000ff'],
            ['nitro17','100','40.0','#00ffff'],
            ['nitro20','50','85.0','#000000']
          ]
        }
      },
      {
        id:'scenario-race',
        title:{pt:'Cenário: carro de corrida com 3 cilindros',en:'Scenario: race car with 3 bottles'},
        steps:{
          pt:[
            'Configure PR.maxCylinds >= 3.',
            'Instale kitnitro no veículo.',
            'Instale três unidades do mesmo tipo, por exemplo nitro2.',
            'Cada nitro2 começa com 100; capacidade agregada inicial = 300.',
            'Posicione cada cilindro individualmente no porta-malas/cofre usando o gizmo.',
            'Durante uso, o sistema drena os cilindros sequencialmente.',
            'Se restarem 0, 44 e 100, capacidade restante agregada = 144.',
            'Você pode remover o cilindro de 44 e instalá-lo em outro carro preservando exatamente 44.'
          ],
          en:[
            'Set PR.maxCylinds to at least 3.',
            'Install kitnitro.',
            'Install three bottles of the same type, e.g. nitro2.',
            'Each nitro2 starts at 100, for 300 aggregate capacity.',
            'Position each bottle individually using the gizmo.',
            'Consumption drains bottles sequentially.',
            'If bottles contain 0, 44 and 100, aggregate remaining charge is 144.',
            'The 44-unit bottle can be removed and installed in another car preserving exactly 44.'
          ]
        }
      },
      {
        id:'scenario-swap',
        title:{pt:'Cenário: trocar cilindro durante manutenção',en:'Scenario: bottle replacement during maintenance'},
        text:{
          pt:'Se um cilindro instalado está com 12/100 e o mecânico possui outro nitro2 utilizável, a ação de troca remove a unidade de reposição do inventário e devolve o cilindro antigo com 12/100. Assim o cilindro antigo não desaparece e pode ser guardado, vendido, recarregado por outro sistema ou usado posteriormente.',
          en:'If an installed bottle has 12/100 and the mechanic carries another usable nitro2, replacement consumes the replacement unit and returns the old bottle with 12/100. The old bottle therefore remains a real inventory asset that can be stored, sold, refilled by another system or reused later.'
        }
      },
      {
        id:'scenario-uninstall-kit',
        title:{pt:'Desinstalando o kit completo',en:'Uninstalling the full kit'},
        text:{
          pt:'O kit principal não pode ser removido enquanto existirem cilindros instalados. Primeiro remova todos os cilindros. Ao desinstalar o kit, 1x kitnitro volta ao inventário e todos os purgeProps existentes devolvem 1x kitpurge cada; depois o registro do veículo é limpo e os State Bags são removidos.',
          en:'The main kit cannot be removed while bottles remain installed. Remove all bottles first. Uninstalling the kit returns 1x kitnitro plus one kitpurge for every installed purge nozzle, clears vehicle state and removes replicated State Bags.'
        }
      },
      {
        id:'admin',
        title:{pt:'Permissões administrativas',en:'Administrative permissions'},
        code:"PR.Admin = {\n  Permissions = {\n    ['admin'] = { min_grade = 0 }\n  },\n  Job = {\n    ['mechanic'] = { min_grade = 0 }\n  },\n  AdminWhitelist = {\n    'ETK100KY',\n    '1234567'\n  }\n}",
        text:{
          pt:'O config oferece permissões por grupo, job/grade e whitelist por citizenid. Ajuste a whitelist de exemplo antes de produção.',
          en:'Configuration supports group permissions, job/grade access and citizenid whitelist. Replace the example whitelist before production.'
        }
      },
      {
        id:'localization',
        title:{pt:'Idiomas',en:'Localization'},
        text:{
          pt:"PR.Lang aceita ptBr, en e es no config. O arquivo shared/language.lua centraliza labels, mensagens, target, HUD, erros de instalação, avisos de cilindro vazio e textos do gizmo.",
          en:"PR.Lang accepts ptBr, en and es. shared/language.lua centralizes labels, notifications, target text, HUD, installation errors, empty-bottle warnings and gizmo help."
        }
      },
      {
        id:'troubleshooting',
        title:{pt:'Diagnóstico e problemas comuns',en:'Troubleshooting'},
        bullets:{
          pt:[
            'Botão de instalar cilindro não aparece: confirme kit instalado, capô aberto, veículo destrancado e item utilizável no inventário.',
            'Outro tipo de cilindro não aparece: o veículo já está preso ao bottletype do primeiro cilindro.',
            'Cilindro removido volta parcialmente cheio: comportamento esperado; shot é preservado.',
            'Cilindro vazio não instala: comportamento esperado; unusable/empty impede reutilização com zero carga.',
            'Props não aparecem após streaming: verifique State Bag pr_nitrous e sincronização de entidade.',
            'Banco não cria tabela: confirme PR.autoDb, provider SQL e dependência do banco.',
            'Sem opção target: inicie ox_target ou qb-target antes do pr_nitrous.',
            'Efeito visual ausente: confirme arquivos .ypt no stream e PR.nitroFx asset/name.',
            'HUD fora do lugar: use /nitroushud ou altere PR.Command.'
          ],
          en:[
            'Bottle install option missing: verify kit, open hood, unlocked vehicle and usable inventory item.',
            'Different bottle type missing: vehicle is locked to the first installed bottletype.',
            'Removed bottle returns partially filled: expected; shot is preserved.',
            'Empty bottle cannot be installed: expected; unusable/empty prevents zero-charge reuse.',
            'Props missing after streaming: inspect pr_nitrous State Bag and entity sync.',
            'Database table missing: verify PR.autoDb and SQL provider.',
            'No target option: start ox_target or qb-target before pr_nitrous.',
            'Missing effects: verify streamed .ypt assets and PR.nitroFx asset/name.',
            'HUD misplaced: use /nitroushud or change PR.Command.'
          ]
        }
      },
      {
        id:'production-pattern',
        title:{pt:'Padrão recomendado para criar novos cilindros',en:'Recommended custom-bottle pattern'},
        steps:{
          pt:[
            'Escolha um nome de item único e permanente.',
            'Crie a entrada em PR.nitroBottles.',
            'Defina bottleSize conforme autonomia desejada.',
            'Balanceie bottlePower e usage em conjunto.',
            'Escolha flameColor, flameSize e trail.',
            'Cadastre o item como não-stackável/unique no inventário.',
            'Adicione imagem/label/descrição.',
            'Teste metadata inicial em um item novo.',
            'Instale, consuma parcialmente, remova e confira se shot retorna correto.',
            'Instale a mesma unidade em outro veículo e valide que a carga não foi resetada.',
            'Teste zero carga para garantir marcação unusable.',
            'Teste múltiplos cilindros e a regra de mesmo tipo.'
          ],
          en:[
            'Choose a unique, stable item name.',
            'Add it to PR.nitroBottles.',
            'Set bottleSize for desired endurance.',
            'Balance bottlePower together with usage.',
            'Choose flameColor, flameSize and trail.',
            'Register the item as non-stackable/unique.',
            'Add inventory image, label and description.',
            'Test initial metadata on a fresh item.',
            'Install, partially consume, remove and verify returned shot.',
            'Install the same unit in another vehicle and verify no reset.',
            'Test zero charge and unusable state.',
            'Test multiple bottles and same-type restriction.'
          ]
        }
      }
    ]
  },
  pr_placeable: {
    name:'PR Placeable',
    code:'pr_placeable',
    repo:'https://github.com/Pierremoraes-ofc/pr_placeable',
    category:{pt:'Hobby • World Items & Physical Props',en:'Hobby • World Items & Physical Props'},
    lead:{
      pt:'Sistema persistente de itens físicos para FiveM que transforma itens de inventário em objetos reais no mundo. Suporta posicionamento livre e preciso, colocação sequencial, lotes/caixas, retirada total ou unitária, transporte nas mãos, reposicionamento, persistência MariaDB, State Bags e carga presa em veículos com offset persistente, recuperação por placa e física de desprendimento por impacto ou inclinação.',
      en:'Persistent FiveM physical-item system that turns inventory items into real world objects. It supports free and precision placement, sequential placement, batches/boxes, full or single-unit pickup, hand carrying, repositioning, MariaDB persistence, State Bags and vehicle-mounted cargo with persistent offsets, plate-based recovery and impact/tilt detachment physics.'
    },
    facts:[
      ['Version','1.0.1'],
      ['Configured items','15'],
      ['Inventories','ox / QB / core_inventory'],
      ['Targets','ox_target / qb-target'],
      ['Persistence','MariaDB + State Bags'],
      ['Vehicle cargo','Plate + local offset'],
      ['Locales','PT-BR / EN-US / ES']
    ],
    sections:[
      {
        id:'overview',
        title:{pt:'Visão geral',en:'Overview'},
        text:{
          pt:'O PR Placeable não trata o prop como uma decoração temporária. Ao colocar um item, ele sai do inventário, recebe identidade persistente, é criado como entity networked, armazena quantidade, dono, metadata, posição e estado de carga, e volta ao inventário quando recolhido. O mesmo objeto pode ser colocado no chão, carregado pelo personagem, reposicionado ou preso fisicamente a um veículo.',
          en:'PR Placeable does not treat props as temporary decoration. When placed, an item leaves inventory, receives persistent identity, becomes a networked entity, stores quantity, owner, metadata, position and cargo state, and returns to inventory when picked up. The same object can be placed on the ground, carried by a character, repositioned or physically attached to a vehicle.'
        },
        cards:[
          ['Item → mundo','O item de inventário vira uma entity persistente.'],
          ['Mundo → item','Ao recolher, quantidade e metadata retornam ao inventário.'],
          ['Lotes','Itens stackable podem ser representados individualmente ou como uma caixa.'],
          ['Carry','Props podem ser carregados com animação onehand/twohand.'],
          ['Veículos','Carga pode ser fixada ao bodyshell com offset relativo persistente.'],
          ['Física','Impactos e inclinações podem desprender automaticamente a carga.']
        ]
      },
      {
        id:'architecture',
        title:{pt:'Arquitetura',en:'Architecture'},
        text:{
          pt:'O resource separa configuração do item, placement client-side, autoridade/persistência server-side e sincronização da entity. O banco mantém o estado durável; State Bags conectam a entity networked à identidade lógica; e o client reconstrói Target, carry e attach conforme o estado recebido.',
          en:'The resource separates item configuration, client-side placement, server authority/persistence and entity synchronization. The database stores durable state; State Bags connect the networked entity to logical identity; and the client rebuilds Target, carry and vehicle attachment behavior from synchronized state.'
        },
        code:"Inventory item\n   ↓ Config.Items[item]\nPlacement preview\n   ↓ confirm\nserver:savePersistentProp\n   ↓\npr_placeable_item (MariaDB)\n   ↓\nNetworked object + State Bags\n   ↓\nTarget / pickup / carry / reposition\n   ↓\nWorld position OR vehicle plate + offset"
      },
      {
        id:'providers',
        title:{pt:'Providers e dependências',en:'Providers and dependencies'},
        text:{
          pt:'A implementação atual usa QB-Core para player/citizenid e locale base, oxmysql para banco e ox_lib carregado no manifest. Inventário, Target, notificações e TextUI possuem providers configuráveis.',
          en:'The current implementation uses QB-Core for player/citizenid and base locale behavior, oxmysql for persistence and ox_lib loaded through the manifest. Inventory, Target, notifications and TextUI have configurable providers.'
        },
        table:{
          headers:['Camada','Valores atuais suportados'],
          rows:[
            ['Inventory','ox_inventory, qb-inventory, core_inventory'],
            ['Target','ox_target, qb-target'],
            ['Notify','ox_lib, qb-core'],
            ['TextUI','ox_lib ou instructional/GTA conforme fluxo do client'],
            ['Database','oxmysql / MySQL API'],
            ['Framework base','QB-Core'],
            ['UI helpers','ox_lib']
          ]
        },
        code:"Config.Inventory = 'ox_inventory'\nConfig.Target    = 'ox_target'\nConfig.Notify    = 'ox_lib'\nConfig.TextUi    = 'ox_lib'\nConfig.AddOutline = true"
      },
      {
        id:'item-definition',
        title:{pt:'Como cadastrar um item colocável',en:'How to define a placeable item'},
        text:{
          pt:'Cada item é declarado em Config.Items. A definição controla o modelo individual, modelo de caixa, capacidade de agrupamento, limites de placement, comportamento Freeze, tratamento como pickup nativo do GTA e animações usadas para carregar com uma ou duas mãos.',
          en:'Each placeable item is declared in Config.Items. The definition controls individual model, box model, stacking capability, placement limits, Freeze behavior, native GTA pickup handling and one/two-handed carry animations.'
        },
        code:"Config.Items['jerry_can'] = {\n    prop      = 'w_am_jerrycan',\n    box       = 'v_serv_abox_02',\n    stackable = false,\n    maxPlace  = 4,\n    maxBox    = 8,\n    Freeze    = false,\n    is_pickup = true,\n\n    twohand = {\n        dict = 'weapons@misc@jerrycan@mp_male',\n        anim = 'idle',\n        bone = 28422,\n        pos  = vector3(0.0, -0.1, -0.1),\n        rot  = vector3(0.0, 0.0, 0.0),\n        flag = 51\n    },\n\n    onehand = {\n        dict = 'weapons@misc@jerrycan@mp_male',\n        anim = 'idle_c',\n        bone = 28422,\n        pos  = vector3(0.0, -0.1, -0.1),\n        rot  = vector3(0.0, 0.0, 0.0),\n        flag = 49\n    }\n}"
      },
      {
        id:'item-fields',
        title:{pt:'Campos de Config.Items',en:'Config.Items fields'},
        table:{
          headers:['Campo','Função'],
          rows:[
            ['prop','Modelo GTA usado para uma unidade individual.'],
            ['box / propbox','Modelo visual usado para representar um lote/caixa.'],
            ['stackable','Permite escolher múltiplas unidades no placement.'],
            ['maxPlace','Limite de unidades colocadas individualmente em sequência.'],
            ['maxBox','Máximo de unidades representadas por uma caixa.'],
            ['Freeze','Define se o objeto deve ficar congelado quando repousa no mundo.'],
            ['is_pickup','Ativa tratamento especial para modelos que o GTA reconhece como pickup.'],
            ['onehand','Animação, bone, posição e rotação ao carregar unidade.'],
            ['twohand','Animação, bone, posição e rotação ao carregar caixa/lote.']
          ]
        }
      },
      {
        id:'catalog',
        title:{pt:'Catálogo padrão atual',en:'Current default catalog'},
        text:{
          pt:'A configuração atual inclui 15 itens de exemplo cobrindo bebidas, comida, utilidades, combustível, cilindros e estruturas. O objetivo é demonstrar diferentes classes físicas e não limitar o resource a esses itens.',
          en:'The current configuration includes 15 sample items across drinks, food, utilities, fuel, cylinders and structures. They demonstrate different physical classes rather than limiting the resource to these items.'
        },
        table:{
          headers:['Categoria','Itens configurados'],
          rows:[
            ['Bebidas','water, sprunk, beer, whiskey, vodka, wine, wine_glass, coffee'],
            ['Comida','sandwich'],
            ['Utilidades','jerry_can, diving_fill, nitrous'],
            ['Estruturas','tendinha, caixa_mad, fogueira']
          ]
        }
      },
      {
        id:'placement',
        title:{pt:'Sistema de posicionamento',en:'Placement system'},
        text:{
          pt:'Ao iniciar o placement, o client cria uma prévia do prop em frente ao personagem. O jogador movimenta, gira e ajusta altura enquanto o sistema tenta resolver a superfície abaixo do objeto. O contorno opcional facilita visualizar a peça antes de confirmar.',
          en:'When placement starts, the client creates a preview in front of the character. The player moves, rotates and adjusts height while the system resolves the surface below the object. Optional outline rendering makes the object easier to position before confirmation.'
        },
        cards:[
          ['Preview real','O próprio modelo é criado localmente durante o ajuste.'],
          ['Surface detection','A altura pode acompanhar a superfície encontrada.'],
          ['Heading','Rotação é ajustável antes de persistir.'],
          ['Manual Z','Permite sair do snap automático e controlar altura.'],
          ['Outline','Config.AddOutline destaca visualmente o objeto.'],
          ['Cancelamento','Cancelar remove a prévia sem consumir o item.']
        ]
      },
      {
        id:'precision',
        title:{pt:'Modo de precisão',en:'Precision mode'},
        text:{
          pt:'O placement possui modo normal e modo de precisão. O mesmo controlador centralizado altera offsets horizontal/vertical e heading, permitindo fazer desde colocação rápida de caixas no chão até alinhamento fino de objetos sobre bancadas, prateleiras ou carrocerias.',
          en:'Placement supports normal and precision modes. The same centralized controller adjusts horizontal/vertical offsets and heading, enabling both quick floor placement and fine alignment on counters, shelves or vehicle beds.'
        },
        note:{
          pt:'O modo também é reutilizado ao reposicionar um prop que já existe no mundo, evitando destruir e recriar o item.',
          en:'The same placement mode is reused when repositioning an existing prop, avoiding destroy/recreate cycles.'
        }
      },
      {
        id:'stacking',
        title:{pt:'Itens stackable, unidades e caixas',en:'Stackable items, units and boxes'},
        text:{
          pt:'Quando um item stackable possui quantidade maior que 1, o export placeItem abre uma seleção de quantidade. O jogador pode colocar várias unidades individualmente, em sequência, ou usar um modelo de caixa para representar um lote inteiro quando box/propbox estiver configurado.',
          en:'When a stackable item has more than one unit, the placeItem export opens a quantity selector. Players can place several units sequentially or use a box model to represent an entire batch when box/propbox is configured.'
        },
        table:{
          headers:['Modo','Persistência','Comportamento'],
          rows:[
            ['Individual','quantity normalmente 1 por prop','Cada unidade vira uma entity própria.'],
            ['Sequencial','Vários placements consecutivos','O fluxo chama o placement repetidamente até atingir a quantidade.'],
            ['Caixa/lote','Uma entity com quantity > 1 e is_box=true','Representa várias unidades em um único objeto físico.']
          ]
        }
      },
      {
        id:'box-example',
        title:{pt:'Exemplo: caixa com 12 bebidas',en:'Example: 12-drink box'},
        steps:{
          pt:[
            'O inventário possui 20 unidades do item.',
            'Config.stackable está ativo e maxBox permite pelo menos 12.',
            'O jogador aciona placeItem.',
            'Seleciona quantidade 12 e marca opção de caixa.',
            'O client usa o modelo box/propbox.',
            'O servidor salva quantity = 12 e is_box = 1.',
            'O inventário perde 12 unidades.',
            'No mundo existe apenas uma entity representando o lote.'
          ],
          en:[
            'Inventory contains 20 units.',
            'Config.stackable is enabled and maxBox allows at least 12.',
            'Player invokes placeItem.',
            'Player selects quantity 12 and box mode.',
            'Client uses the box/propbox model.',
            'Server stores quantity = 12 and is_box = 1.',
            'Inventory removes 12 units.',
            'Only one world entity represents the batch.'
          ]
        }
      },
      {
        id:'pickup',
        title:{pt:'Retirada total ou unitária',en:'Full or single-unit pickup'},
        text:{
          pt:'Targets de um lote oferecem duas operações diferentes. Recolher o lote inteiro apaga a row, remove a entity e devolve quantity itens. Recolher uma unidade decrementa quantity no banco e State Bag sem destruir o prop enquanto ainda restarem unidades.',
          en:'Batch targets expose two distinct operations. Picking up the whole batch deletes the row, removes the entity and returns quantity items. Picking up one unit decrements quantity in database and synchronized state without destroying the prop while units remain.'
        },
        code:"-- lote com quantity = 12\npickup whole -> AddItem(item, 12) + DELETE row\npickup unit  -> quantity = 11 + AddItem(item, 1)\n...\nlast unit    -> DELETE row + DeleteEntity"
      },
      {
        id:'carry',
        title:{pt:'Carregar props nas mãos',en:'Carry props by hand'},
        text:{
          pt:'Além de recolher para o inventário, o jogador pode simplesmente carregar o objeto existente. O prop é attachado ao bone configurado do ped e a animação definida no próprio item permanece ativa enquanto o carry estiver em andamento.',
          en:'Instead of returning an object to inventory, players can carry the existing world entity. The prop attaches to the configured ped bone and the item-specific animation remains active while carrying.'
        },
        table:{
          headers:['Estado','Animação usada'],
          rows:[
            ['Prop individual','Config.Items[item].onehand'],
            ['Caixa/lote','Config.Items[item].twohand']
          ]
        }
      },
      {
        id:'reposition',
        title:{pt:'Reposicionar sem recriar',en:'Reposition without recreating'},
        text:{
          pt:'Durante o carry, o jogador pode entrar novamente no modo de posicionamento. A entity atual é desacoplada do ped, fica semi-transparente/realçada e passa a usar o mesmo controlador de placement. Confirmar atualiza coordenadas no banco ou cria o attach no veículo; cancelar retorna ao carry.',
          en:'While carrying, the player can re-enter placement mode. The current entity detaches from the ped, becomes a highlighted placement object and reuses the same controller. Confirming updates world coordinates or creates vehicle attachment; cancelling returns to carry.'
        }
      },
      {
        id:'vehicle-cargo',
        title:{pt:'Carga física em veículos',en:'Physical vehicle cargo'},
        text:{
          pt:'Se a superfície detectada durante a confirmação for um veículo — ou um prop que já esteja preso a um veículo — o PR Placeable calcula coordenadas locais em relação ao veículo e persiste placa + offset. O prop é então attachado ao bone bodyshell, mantendo sua posição relativa durante o movimento.',
          en:'If the detected placement surface is a vehicle — or another prop already attached to a vehicle — PR Placeable calculates vehicle-local coordinates and persists plate + offset. The prop then attaches to the bodyshell bone, preserving relative position while the vehicle moves.'
        },
        code:"offset = {\n    x = localCoords.x,\n    y = localCoords.y,\n    z = localCoords.z,\n    h = propHeading - vehicleHeading\n}\n\nDB:\nin_vehicle = 1\nvehicle_plate = plate\nvehicle_offset_x/y/z/h = offset"
      },
      {
        id:'vehicle-recovery',
        title:{pt:'Persistência por placa e recuperação',en:'Plate persistence and recovery'},
        text:{
          pt:'Uma carga presa continua relacionada ao veículo mesmo quando ele não está presente no streaming local. Ao carregar o prop, o client procura a placa; se o veículo ainda não existir, oculta o prop e o coloca em pendingVehicleProps. Um scanner periódico percorre veículos streamados e faz o attach assim que a placa correspondente reaparece.',
          en:'Mounted cargo remains associated with a vehicle even while that vehicle is not locally streamed. On prop load, the client searches for its plate; if unavailable, the prop is hidden and queued in pendingVehicleProps. A periodic scanner checks streamed vehicles and reattaches cargo when the matching plate appears.'
        },
        table:{
          headers:['Config','Padrão','Função'],
          rows:[
            ['VehicleScanMs','2000 ms','Procura veículos para props pendentes por placa.'],
            ['CoordsSyncMs','8000 ms','Intervalo configurado para sincronização periódica de coordenadas.'],
            ['vehicle_plate','Persistido','Identidade usada para reencontrar o veículo.'],
            ['vehicle_offset_*','Persistido','Reconstrói a posição local da carga.']
          ]
        }
      },
      {
        id:'vehicle-physics',
        title:{pt:'Física de desprendimento da carga',en:'Cargo detachment physics'},
        text:{
          pt:'Props presos em veículos têm um monitor de física próprio. Inclinação lateral/frontal acima dos limites ou uma variação brusca de velocidade pode romper o attach. Em vez de simplesmente soltar o prop parado, o sistema calcula impulso com base na velocidade do veículo, direção do impacto e inclinação e aplica força/torque para produzir uma queda coerente.',
          en:'Vehicle-mounted props have their own physics monitor. Excessive roll/pitch or a sharp velocity delta can break the attachment. Instead of dropping the prop statically, the system derives impulse from vehicle speed, impact direction and tilt and applies force/torque for believable cargo motion.'
        },
        table:{
          headers:['Parâmetro','Padrão','Efeito'],
          rows:[
            ['MaxRoll','35°','Desprende por inclinação lateral excessiva.'],
            ['MaxPitch','35°','Desprende por inclinação frontal excessiva.'],
            ['ImpactThreshold','8.0 m/s Δv','Desprende após mudança brusca do vetor de velocidade.'],
            ['PhysicsCheckMs','300 ms','Frequência do monitor de física.'],
            ['Impulse','~17% da velocidade','Base usada pelo cálculo cinematográfico de lançamento.']
          ]
        }
      },
      {
        id:'physics-scenarios',
        title:{pt:'Cenários físicos simulados',en:'Simulated physics scenarios'},
        cards:[
          ['Impacto frontal','Carga tende a continuar na direção anterior do movimento com componente vertical.'],
          ['Impacto lateral','O cálculo adiciona desvio lateral conforme a direção do delta de velocidade.'],
          ['Capotamento','Roll/pitch influenciam o vetor de desprendimento.'],
          ['Torque','Força angular aleatória limitada adiciona rotação visual ao objeto.'],
          ['Freeze posterior','Itens configurados com Freeze podem ser congelados novamente após estabilização.']
        ]
      },
      {
        id:'native-pickups',
        title:{pt:'Tratamento de pickups nativos do GTA',en:'Native GTA pickup handling'},
        text:{
          pt:'Alguns modelos, como armas/utilidades reconhecidas pelo jogo como pickup, não funcionam de forma confiável com raycast de addLocalEntity. Para itens marcados is_pickup=true, o resource usa uma sphere zone do ox_target e atualiza sua posição periodicamente.',
          en:'Some models recognized by GTA as native pickups do not behave reliably with addLocalEntity raycasts. For items marked is_pickup=true, the resource uses an ox_target sphere zone and periodically rebuilds it at the object position.'
        },
        code:"if cfg.is_pickup then\n    exports.ox_target:addSphereZone({\n        coords = GetEntityCoords(entity),\n        radius = 1.5,\n        options = options\n    })\nelse\n    exports.ox_target:addLocalEntity(entity, options)\nend"
      },
      {
        id:'targets',
        title:{pt:'Opções disponíveis no Target',en:'Target actions'},
        text:{
          pt:'Cada prop recebe opções de interação conforme quantidade e estado. Para lotes, a interface diferencia recolher tudo de retirar apenas uma unidade; todos podem oferecer carry. O provider pode ser ox_target ou qb-target.',
          en:'Each prop receives interaction options based on quantity and state. Batches distinguish full pickup from single-unit pickup, while objects can also expose carry. Target provider can be ox_target or qb-target.'
        },
        table:{
          headers:['Ação','Resultado'],
          rows:[
            ['Recolher','Remove o prop e devolve toda a quantity.'],
            ['Pegar 1 unidade','Disponível quando quantity > 1; decrementa o lote.'],
            ['Carregar','Mantém a entity no mundo e prende ao personagem.'],
            ['Reposicionar','Acessado a partir do carry para mover o mesmo objeto.']
          ]
        }
      },
      {
        id:'statebags',
        title:{pt:'State Bags e identidade runtime',en:'State Bags and runtime identity'},
        text:{
          pt:'A entity networked carrega dados que evitam depender de consultas SQL para cada interação. O client usa esses estados para identificar item, propId, metadata, quantity, is_box, freeze e associação com veículo.',
          en:'The networked entity carries state that avoids SQL lookups for every interaction. Clients use these values to identify item, propId, metadata, quantity, box state, freeze behavior and vehicle association.'
        },
        table:{
          headers:['State','Uso'],
          rows:[
            ['useditem','Item de inventário originário.'],
            ['propid','ID persistente lógico.'],
            ['metadata','Metadata devolvida no pickup.'],
            ['quantity','Quantidade representada pela entity.'],
            ['is_box','Indica lote/caixa.'],
            ['freeze','Comportamento de congelamento.'],
            ['in_vehicle','Indica associação com veículo.'],
            ['vehicle_plate','Placa persistente do veículo associado.']
          ]
        }
      },
      {
        id:'database',
        title:{pt:'Banco de dados',en:'Database'},
        text:{
          pt:'A tabela pr_placeable_item representa cada objeto persistente. A mesma row suporta objeto solto e carga veicular; quando in_vehicle=1, placa e offsets complementam a posição mundial.',
          en:'The pr_placeable_item table represents each persistent object. The same row supports free-standing objects and vehicle cargo; when in_vehicle=1, plate and local offsets complement world coordinates.'
        },
        table:{
          headers:['Campo','Função'],
          rows:[
            ['id','Identificador persistente do prop.'],
            ['model','Hash/model salvo.'],
            ['item','Item de inventário de origem.'],
            ['quantity','Quantidade representada.'],
            ['is_box','Marca lote/caixa.'],
            ['freeze','Estado de congelamento usado pelo runtime.'],
            ['x / y / z / heading','Transform mundial.'],
            ['citizen','Citizen ID de quem colocou.'],
            ['metadata','Metadata serializada do item.'],
            ['in_vehicle','Indica attach persistente.'],
            ['vehicle_plate','Veículo associado.'],
            ['vehicle_offset_x/y/z/h','Transform local relativa ao veículo.']
          ]
        }
      },
      {
        id:'persistence-flow',
        title:{pt:'Fluxo de persistência',en:'Persistence flow'},
        steps:{
          pt:[
            'Player escolhe item/quantidade no inventário.',
            'Client cria a prévia e recebe a posição final.',
            'Servidor gera um propId.',
            'Row é inserida em pr_placeable_item.',
            'Servidor cria a entity networked.',
            'State Bags recebem identidade e estado operacional.',
            'Item/quantidade são removidos do inventário.',
            'Clients registram Target e comportamento local.',
            'Movimentos posteriores atualizam coords ou attach no banco.',
            'Pickup devolve o item e remove/decrementa a persistência.'
          ],
          en:[
            'Player chooses an inventory item/quantity.',
            'Client previews and confirms final placement.',
            'Server generates a propId.',
            'A row is inserted into pr_placeable_item.',
            'Server creates the networked entity.',
            'State Bags receive logical and operational state.',
            'Inventory removes the placed amount.',
            'Clients register target and local behavior.',
            'Later movement updates coordinates or vehicle attachment.',
            'Pickup restores inventory and deletes/decrements persistence.'
          ]
        }
      },
      {
        id:'inventory-usage',
        title:{pt:'Instalação nos inventários',en:'Inventory installation'},
        text:{
          pt:'Cada inventário precisa disponibilizar uma ação PLACE/Colocar que encaminhe o item selecionado ao PR Placeable. Abaixo estão os códigos completos de integração para ox_inventory, qb-inventory e core_inventory. Os exemplos usam o entry point atual do resource: exports[\'pr_placeable\']:placeItem(...).',
          en:'Each inventory needs a PLACE action that forwards the selected item to PR Placeable. The sections below contain complete integration code for ox_inventory, qb-inventory and core_inventory using the current entry point: exports[\'pr_placeable\']:placeItem(...).'
        },
        code:"-- selecione primeiro o provider em pr_placeable/config.lua\nConfig.Inventory = 'ox_inventory'\n-- ou 'qb-inventory'\n-- ou 'core_inventory'"
      },
      {
        id:'ox-inventory-install',
        title:{pt:'ox_inventory — botão PLACE global',en:'ox_inventory — global PLACE button'},
        text:{
          pt:'No ox_inventory, a integração pode ser feita uma única vez no client.lua. Em vez de adicionar buttons em cada item de data/items.lua, o código percorre a tabela global Items carregada pelo ox_inventory e injeta automaticamente um botão PLACE em todos os itens cadastrados no Config.Items do PR Placeable. Botões já existentes são preservados.',
          en:'ox_inventory can be integrated once in client.lua. Instead of adding buttons to every entry in data/items.lua, the code iterates over the global Items table loaded by ox_inventory and automatically injects a PLACE button into items registered in PR Placeable Config.Items. Existing buttons are preserved.'
        },
        note:{
          pt:'Essa integração usa o sistema nativo de custom buttons que o próprio InventoryContext do ox_inventory já renderiza. Portanto não é necessário alterar React/TypeScript, HTML nem recompilar a NUI.',
          en:'This uses ox_inventory\'s native custom button system already rendered by InventoryContext, so no React/TypeScript or HTML changes and no NUI rebuild are required.'
        }
      },
      {
        id:'ox-inventory-step1',
        title:{pt:'ox_inventory — Step 1: configurar o provider',en:'ox_inventory — Step 1: configure provider'},
        text:{
          pt:'Em pr_placeable/config.lua, selecione o ox_inventory.',
          en:'Select ox_inventory in pr_placeable/config.lua.'
        },
        code:"Config.Inventory = 'ox_inventory'"
      },
      {
        id:'ox-inventory-step2-search',
        title:{pt:'ox_inventory — Step 2: localizar Items no client.lua',en:'ox_inventory — Step 2: locate Items in client.lua'},
        text:{
          pt:'Abra ox_inventory/client.lua e procure por:',
          en:'Open ox_inventory/client.lua and find:'
        },
        code:"local Items = require 'modules.items.client'\nlocal usingItem = false"
      },
      {
        id:'ox-inventory-step2-code',
        title:{pt:'Logo após carregar Items, adicione o registrador global',en:'Add the global registrar after Items is loaded'},
        text:{
          pt:'O código abaixo consulta o export isPlaceable do PR Placeable e adiciona PLACE somente aos itens realmente configurados. Ele também evita duplicação se algum item já recebeu o botão e suporta reinício do pr_placeable sem precisar reiniciar o ox_inventory.',
          en:'The code below calls PR Placeable isPlaceable and adds PLACE only to configured items. It avoids duplicates and supports restarting pr_placeable without restarting ox_inventory.'
        },
        code:"local function registerPrPlaceableButtons()\n    if GetResourceState('pr_placeable') ~= 'started' then return end\n\n    for itemName, itemData in pairs(Items) do\n        local success, placeable = pcall(function()\n            return exports['pr_placeable']:isPlaceable(itemName)\n        end)\n\n        if success and placeable then\n            itemData.buttons = itemData.buttons or {}\n\n            local alreadyRegistered = false\n\n            for i = 1, #itemData.buttons do\n                if itemData.buttons[i].pr_placeable then\n                    alreadyRegistered = true\n                    break\n                end\n            end\n\n            if not alreadyRegistered then\n                itemData.buttons[#itemData.buttons + 1] = {\n                    label = 'PLACE',\n                    pr_placeable = true,\n                    action = function(slot)\n                        if GetResourceState('pr_placeable') ~= 'started' then\n                            return lib.notify({\n                                type = 'error',\n                                description = 'PR Placeable is not started.'\n                            })\n                        end\n\n                        exports['pr_placeable']:placeItem(slot)\n                    end\n                }\n            end\n        end\n    end\nend\n\nregisterPrPlaceableButtons()\n\nAddEventHandler('onClientResourceStart', function(resourceName)\n    if resourceName == 'pr_placeable' then\n        registerPrPlaceableButtons()\n    end\nend)"
      },
      {
        id:'ox-inventory-how-global-works',
        title:{pt:'Como o botão global funciona',en:'How the global button works'},
        text:{
          pt:'O ox_inventory já possui useButton(id, slot) e InventoryContext.tsx, que leem Items[item.name].buttons e renderizam as ações no menu de contexto. O registrador apenas preenche essa tabela em runtime; por isso a interface existente cria o botão automaticamente.',
          en:'ox_inventory already has useButton(id, slot) and InventoryContext.tsx reading Items[item.name].buttons and rendering those actions in the context menu. The registrar only fills that table at runtime, so the existing UI creates the button automatically.'
        },
        code:"Items[itemName].buttons\n        ↓\nInventoryContext.tsx\n        ↓\nMenuItem: PLACE\n        ↓\nRegisterNUICallback('useButton')\n        ↓\nbuttons[id].action(slot)\n        ↓\nexports['pr_placeable']:placeItem(slot)"
      },
      {
        id:'ox-inventory-pr-export',
        title:{pt:'PR Placeable — export usado pelo ox_inventory',en:'PR Placeable — export used by ox_inventory'},
        text:{
          pt:'O PR Placeable fornece isPlaceable(itemName) para que o ox_inventory descubra automaticamente quais itens devem receber o botão. Não é necessário duplicar a lista de itens no inventário.',
          en:'PR Placeable exposes isPlaceable(itemName), allowing ox_inventory to automatically discover which items should receive the button without duplicating the item list.'
        },
        code:"exports('isPlaceable', function(itemName)\n    if type(itemName) ~= 'string' then return false end\n    return Config.Items[itemName] ~= nil\nend)"
      },
      {
        id:'ox-inventory-preserves-buttons',
        title:{pt:'Itens que já possuem botões',en:'Items that already have buttons'},
        text:{
          pt:'A integração não substitui buttons existentes. Ela usa itemData.buttons = itemData.buttons or {} e adiciona PLACE no final da lista. Um item que já possua ações próprias continuará com todas elas.',
          en:'The integration does not replace existing buttons. It uses itemData.buttons = itemData.buttons or {} and appends PLACE to the list, preserving all existing actions.'
        },
        code:"-- antes\nitemData.buttons = {\n    { label = 'Lick it', action = function(slot) end },\n    { label = 'Squeeze it', action = function(slot) end }\n}\n\n-- runtime depois do registrador\nitemData.buttons = {\n    { label = 'Lick it', action = function(slot) end },\n    { label = 'Squeeze it', action = function(slot) end },\n    { label = 'PLACE', pr_placeable = true, action = function(slot) ... end }\n}"
      },
      {
        id:'ox-inventory-result',
        title:{pt:'Resultado no jogo',en:'In-game result'},
        steps:{
          pt:[
            'O ox_inventory carrega normalmente todos os itens.',
            'registerPrPlaceableButtons percorre a tabela Items uma única vez.',
            'Para cada item, isPlaceable(itemName) consulta Config.Items do PR Placeable.',
            'Se o item estiver configurado, PLACE é anexado à lista de buttons.',
            'Se o item já tiver outros botões, eles são mantidos.',
            'Ao abrir o menu contextual do item, InventoryContext mostra PLACE automaticamente.',
            'Ao clicar em PLACE, o useButton nativo do ox_inventory executa a action.',
            "A action chama exports['pr_placeable']:placeItem(slot).",
            'O PR Placeable fecha o inventário e inicia placement individual, sequencial ou caixa/lote.'
          ],
          en:[
            'ox_inventory loads all items normally.',
            'registerPrPlaceableButtons iterates the Items table once.',
            'For each item, isPlaceable(itemName) checks PR Placeable Config.Items.',
            'Configured items receive PLACE in their buttons list.',
            'Existing custom buttons are preserved.',
            'InventoryContext automatically renders PLACE in the item context menu.',
            'Clicking PLACE is handled by ox_inventory native useButton.',
            "The action calls exports['pr_placeable']:placeItem(slot).",
            'PR Placeable closes inventory and starts single, sequential or box/batch placement.'
          ]
        }
      },
      {
        id:'ox-inventory-no-item-edit',
        title:{pt:'Não é necessário editar cada item',en:'No per-item edits required'},
        text:{
          pt:'Depois dessa alteração única em ox_inventory/client.lua, adicionar um novo item posicionável exige apenas cadastrá-lo em Config.Items do PR Placeable. O botão PLACE será criado automaticamente na próxima inicialização dos resources.',
          en:'After this one-time ox_inventory/client.lua modification, adding a new placeable item only requires registering it in PR Placeable Config.Items. PLACE will be created automatically on the next resource startup.'
        },
        code:"-- você NÃO precisa mais fazer isto em cada item:\nbuttons = {\n    {\n        label = 'PLACE',\n        action = function(slot)\n            exports['pr_placeable']:placeItem(slot)\n        end\n    }\n}\n\n-- basta cadastrar:\nConfig.Items['nome_do_item'] = {\n    prop = 'nome_do_prop',\n    -- ...\n}"
      },
      {
        id:'qb-inventory-install',
        title:{pt:'qb-inventory — instalação completa',en:'qb-inventory — complete installation'},
        text:{
          pt:'No qb-inventory, a integração exige adicionar a área PLACE à NUI, registrar a ação droppable e criar o callback client que encaminha o item ao PR Placeable.',
          en:'qb-inventory integration requires adding a PLACE area to the NUI, registering its droppable action and creating the client callback that forwards the item to PR Placeable.'
        }
      },
      {
        id:'qb-inventory-step1',
        title:{pt:'qb-inventory — Step 1: configurar o provider',en:'qb-inventory — Step 1: configure provider'},
        code:"-- pr_placeable/config.lua\nConfig.Inventory = 'qb-inventory'"
      },
      {
        id:'qb-inventory-step2',
        title:{pt:'qb-inventory — Step 2: adicionar botão PLACE',en:'qb-inventory — Step 2: add PLACE button'},
        text:{
          pt:'Abra qb-inventory/html/ui.html. Procure pelo botão USE:',
          en:'Open qb-inventory/html/ui.html. Find the USE button:'
        },
        code:"<div class=\"inv-option-item\" id=\"item-use\"><p>USE</p></div>",
        note:{
          pt:'Logo abaixo, adicione:',
          en:'Add directly below:'
        }
      },
      {
        id:'qb-inventory-step2-code',
        title:{pt:'Código a adicionar em ui.html',en:'Code to add in ui.html'},
        code:"<div class=\"inv-option-item\" id=\"item-place\"><p>PLACE</p></div>"
      },
      {
        id:'qb-inventory-step3',
        title:{pt:'qb-inventory — Step 3: adicionar ação no app.js',en:'qb-inventory — Step 3: add action in app.js'},
        text:{
          pt:'Abra qb-inventory/html/js/app.js. Procure pelo bloco #item-use:',
          en:'Open qb-inventory/html/js/app.js. Find the #item-use block:'
        },
        code:"$('#item-use').droppable({\n    hoverClass: 'button-hover',\n    drop: function (event, ui) {\n        setTimeout(function () {\n            IsDragging = false\n        }, 300)\n        fromData = ui.draggable.data('item')\n        fromInventory = ui.draggable.parent().attr('data-inventory')\n        if (fromData.useable) {\n            if (fromData.shouldClose) {\n                Inventory.Close()\n            }\n            $.post(\n                'https://qb-inventory/UseItem',\n                JSON.stringify({\n                    inventory: fromInventory,\n                    item: fromData\n                })\n            )\n        }\n    }\n})"
      },
      {
        id:'qb-inventory-step3-code',
        title:{pt:'Logo abaixo, adicione PLACE',en:'Add PLACE directly below'},
        code:"$('#item-place').droppable({\n    hoverClass: 'button-hover',\n    drop: function (event, ui) {\n        setTimeout(function () {\n            IsDragging = false\n        }, 300)\n\n        fromData = ui.draggable.data('item')\n\n        if (fromData.useable) {\n            Inventory.Close()\n            $.post(\n                'https://qb-inventory/PlaceItem',\n                JSON.stringify({\n                    item: fromData\n                })\n            )\n        }\n    }\n})"
      },
      {
        id:'qb-inventory-step4',
        title:{pt:'qb-inventory — Step 4: callback no client',en:'qb-inventory — Step 4: client callback'},
        text:{
          pt:'Abra qb-inventory/client/main.lua. Procure pelo callback UseItem:',
          en:'Open qb-inventory/client/main.lua. Find the UseItem callback:'
        },
        code:"RegisterNUICallback('UseItem', function(data, cb)\n    TriggerServerEvent('inventory:server:UseItem', data.inventory, data.item)\n    cb('ok')\nend)"
      },
      {
        id:'qb-inventory-step4-code',
        title:{pt:'Logo abaixo, adicione PlaceItem',en:'Add PlaceItem directly below'},
        text:{
          pt:'Na versão atual do PR Placeable não é necessário buscar prop em QBCore.Shared.Items. O resource recebe o item e consulta Config.Items internamente.',
          en:'The current PR Placeable does not need to read prop from QBCore.Shared.Items. The resource receives the item and resolves Config.Items internally.'
        },
        code:"RegisterNUICallback('PlaceItem', function(data, cb)\n    exports['pr_placeable']:placeItem(data.item)\n    cb('ok')\nend)"
      },
      {
        id:'qb-inventory-item',
        title:{pt:'qb-inventory — cadastrar o item no PR Placeable',en:'qb-inventory — register the item in PR Placeable'},
        text:{
          pt:'O nome de data.item.name precisa possuir uma entrada correspondente em Config.Items.',
          en:'The data.item.name value must have a matching entry in Config.Items.'
        },
        code:"Config.Items['water'] = {\n    prop = 'prop_ld_flow_bottle',\n    propbox = 'v_serv_abox_02',\n    stackable = true,\n    maxPlace = 10,\n    maxBox = 24,\n    Freeze = false,\n    is_pickup = false,\n    onehand = { /* ... */ },\n    twohand = { /* ... */ }\n}"
      },
      {
        id:'core-inventory-install',
        title:{pt:'core_inventory — instalação completa',en:'core_inventory — complete installation'},
        text:{
          pt:'No core_inventory, o fluxo segue o padrão que você documentou originalmente: criar o callback PlaceItem, adicionar a tradução PLACE e inserir uma opção no menu contextual. A diferença é que a chamada final agora usa o PR Placeable atual.',
          en:'core_inventory follows the original documented pattern: create the PlaceItem callback, add the PLACE locale entry and insert an option in the contextual menu. The final call now targets the current PR Placeable.'
        }
      },
      {
        id:'core-inventory-step1',
        title:{pt:'core_inventory — Step 1: configurar o provider',en:'core_inventory — Step 1: configure provider'},
        code:"-- pr_placeable/config.lua\nConfig.Inventory = 'core_inventory'"
      },
      {
        id:'core-inventory-step2',
        title:{pt:'core_inventory — Step 2: callback client',en:'core_inventory — Step 2: client callback'},
        text:{
          pt:'Abra core_inventory/client/main.lua. Procure:',
          en:'Open core_inventory/client/main.lua. Find:'
        },
        code:"RegisterNUICallback(\"useItem\", function(data)\n    TriggerServerEvent('core_inventory:server:useItem', data['item'], data['exact'])\nend)"
      },
      {
        id:'core-inventory-step2-code',
        title:{pt:'Logo abaixo, adicione placeItem',en:'Add placeItem directly below'},
        text:{
          pt:'Em vez do antigo evento qb-propplacing, encaminhe a seleção ao export atual do PR Placeable.',
          en:'Instead of the old qb-propplacing event, forward the selection to the current PR Placeable export.'
        },
        code:"RegisterNUICallback(\"placeItem\", function(data, cb)\n    local itemOrSlot = data['item'] or data['exact'] or data['slot']\n    exports['pr_placeable']:placeItem(itemOrSlot)\n\n    if cb then cb('ok') end\nend)"
      },
      {
        id:'core-inventory-step3',
        title:{pt:'core_inventory — Step 3: tradução PLACE',en:'core_inventory — Step 3: PLACE translation'},
        text:{
          pt:'Abra core_inventory/config.lua. Procure:',
          en:'Open core_inventory/config.lua. Find:'
        },
        code:"['use'] = 'USE',"
      },
      {
        id:'core-inventory-step3-code',
        title:{pt:'Logo abaixo, adicione',en:'Add directly below'},
        code:"['place'] = 'PLACE',"
      },
      {
        id:'core-inventory-step4',
        title:{pt:'core_inventory — Step 4: função JavaScript',en:'core_inventory — Step 4: JavaScript function'},
        text:{
          pt:'Abra core_inventory/html/script.js. Procure a função dropItem:',
          en:'Open core_inventory/html/script.js. Find dropItem:'
        },
        code:"function dropItem(id, inventory) {\n    $.post('https://core_inventory/dropItem', JSON.stringify({\n        item: id,\n        inventory: inventory || null\n    }))\n}"
      },
      {
        id:'core-inventory-step4-code',
        title:{pt:'Logo abaixo, adicione placeItem',en:'Add placeItem directly below'},
        code:"function placeItem(item) {\n    closeMenu()\n\n    $.post('https://core_inventory/placeItem', JSON.stringify({\n        item: item\n    }))\n}"
      },
      {
        id:'core-inventory-step5',
        title:{pt:'core_inventory — Step 5: opção no menu contextual',en:'core_inventory — Step 5: contextual menu option'},
        text:{
          pt:'Ainda em core_inventory/html/script.js, localize o bloco que monta as opções do item. O README original usa como referência o bloco de attachments:',
          en:'Still in core_inventory/html/script.js, locate the item options builder. The original README uses the attachments block as a reference:'
        },
        code:"if (\n    $(el).parent().attr('inventory') == 'content-' + cid &&\n    $(el).parent().attr('category') == 'weapons'\n) {\n    base = base +\n        '<div class=\"dropdown-option shadow-pop-br\" onclick=\"openAttachemnts(\\\'' +\n        $(el).parent().attr('id') +\n        '\\\')\">' +\n        getText('attachments') +\n        '</div>'\n}"
      },
      {
        id:'core-inventory-step5-code',
        title:{pt:'Logo abaixo, adicione a opção PLACE',en:'Add the PLACE option directly below'},
        text:{
          pt:'A condição deve apontar para os itens que você deseja tornar colocáveis. Se sua versão ainda utiliza qbitems[name].prop, o bloco abaixo mantém o padrão original. Em instalações onde o prop fica apenas em Config.Items do PR Placeable, adapte a condição para a flag/metadata que seu inventário utiliza para identificar itens colocáveis.',
          en:'The condition must identify items that should be placeable. If your version still uses qbitems[name].prop, the block below preserves the original pattern. If prop data exists only in PR Placeable Config.Items, adapt the condition to whatever flag/metadata your inventory uses to identify placeable items.'
        },
        code:"if (qbitems[$(el).parent().attr('name')].prop) {\n    base = base +\n        '<div class=\"dropdown-option shadow-pop-br\" onclick=\"placeItem(\\\'' +\n        $(el).parent().attr('name') +\n        '\\\')\">' +\n        getText('place') +\n        '</div>'\n}"
      },
      {
        id:'inventory-flow',
        title:{pt:'Fluxo final nos três inventários',en:'Final flow across all three inventories'},
        table:{
          headers:['Inventário','Ação do jogador','Entrada enviada ao PR Placeable'],
          rows:[
            ['ox_inventory','Botão PLACE no menu do item','slot'],
            ['qb-inventory','Arrasta item para área PLACE','data.item'],
            ['core_inventory','Seleciona PLACE no menu contextual','item/slot conforme versão']
          ]
        },
        code:"Inventory UI\n   ↓ PLACE\nexports['pr_placeable']:placeItem(itemOrSlot)\n   ↓\nConfig.Items[item.name]\n   ↓\nindividual / sequential / box\n   ↓\nplacement\n   ↓\nserver persistence + inventory removal"
      },
      {
        id:'inventory-checklist',
        title:{pt:'Checklist de instalação',en:'Installation checklist'},
        bullets:{
          pt:[
            'Defina Config.Inventory com o provider correto.',
            'Cadastre o item no inventário escolhido.',
            'Cadastre o mesmo nome em Config.Items do PR Placeable.',
            'No ox_inventory, adicione buttons → PLACE → action(slot).',
            'No qb-inventory, adicione UI, droppable e RegisterNUICallback PlaceItem.',
            'No core_inventory, adicione callback, texto PLACE, função JS e opção contextual.',
            'Use sempre pr_placeable nas novas integrações; qb-propplacing aparece apenas no README legado.',
            'Reinicie o inventário e pr_placeable após alterar arquivos de definição/UI.',
            'Teste primeiro se a ação PLACE chama o export; depois teste positioning e persistência.'
          ],
          en:[
            'Set Config.Inventory to the correct provider.',
            'Register the item in the selected inventory.',
            'Register the same name in PR Placeable Config.Items.',
            'For ox_inventory, add buttons → PLACE → action(slot).',
            'For qb-inventory, add the UI element, droppable handler and PlaceItem NUI callback.',
            'For core_inventory, add callback, PLACE text, JS function and contextual option.',
            'Use pr_placeable for new integrations; qb-propplacing only appears in the legacy README.',
            'Restart the inventory and pr_placeable after changing item/UI files.',
            'First verify PLACE calls the export, then test positioning and persistence.'
          ]
        }
      },
      {
        id:'export',
        title:{pt:'Export para integração com inventários',en:'Inventory integration export'},
        text:{
          pt:'O principal export client-side é placeItem(slot). Ele resolve o item conforme o provider selecionado, consulta Config.Items, fecha o inventário e decide se abre placement simples, fluxo sequencial ou caixa/lote.',
          en:'The main client export is placeItem(slot). It resolves the selected inventory slot, reads Config.Items, closes inventory and chooses simple placement, sequential placement or box/batch flow.'
        },
        code:"-- exemplo de integração\nexports['pr_placeable']:placeItem(slot)\n\n-- o resource resolve:\n-- item.name\n-- item.count/amount\n-- Config.Items[item.name]\n-- prop / propbox / maxPlace / maxBox"
      },
      {
        id:'examples',
        title:{pt:'Modelos de uso',en:'Usage models'},
        table:{
          headers:['Cenário','Como usar o PR Placeable'],
          rows:[
            ['Loja/mercado','Garrafas, latas, comida e caixas físicas com retirada unitária.'],
            ['Bar/restaurante','Bebidas e copos posicionáveis sobre balcões e mesas.'],
            ['Acampamento','Tenda, fogueira e caixas persistentes no mundo.'],
            ['Oficina','Galões, cilindros, nitro e peças físicas no chão ou bancada.'],
            ['Entrega/logística','Caixas com quantity, carry e carga presa ao veículo.'],
            ['Pickup/carga','Jerry can e outros modelos especiais usando sphere zone.'],
            ['Roleplay de mudança','Objetos carregados nas mãos e reposicionados sem ir ao inventário.'],
            ['Caminhão/pickup','Carga posicionada na carroceria com offset persistente e física de queda.']
          ]
        }
      },
      {
        id:'truck-example',
        title:{pt:'Exemplo: carregar uma caminhonete',en:'Example: loading a pickup truck'},
        steps:{
          pt:[
            'Player coloca uma caixa perto da carroceria.',
            'Usa Carregar para pegar a entity nas mãos.',
            'Entra no modo de reposicionamento.',
            'Move a caixa sobre a carroceria.',
            'O raycast identifica o veículo como superfície.',
            'O client converte posição mundial para offset local.',
            'Servidor persiste plate + offset e in_vehicle=1.',
            'A caixa acompanha o veículo.',
            'Se o veículo sair do streaming, a associação continua persistida.',
            'Quando a mesma placa reaparece, o client reanexa a carga.',
            'Impacto forte ou inclinação excessiva pode derrubar a caixa.'
          ],
          en:[
            'Player places a box near the truck bed.',
            'Uses Carry to hold the existing entity.',
            'Enters reposition mode.',
            'Moves the box over the truck bed.',
            'Surface detection identifies the vehicle.',
            'Client converts world position to local offset.',
            'Server persists plate + offset and in_vehicle=1.',
            'The box follows the vehicle.',
            'If the vehicle leaves streaming, association remains persistent.',
            'When the same plate reappears, the client reattaches cargo.',
            'A strong impact or excessive tilt can throw the box off.'
          ]
        }
      },
      {
        id:'locales',
        title:{pt:'Idiomas',en:'Locales'},
        text:{
          pt:'O recurso possui arquivos de locale para PT-BR, EN-US e ES. Mensagens de placement, pickup, carry, quantidade, caixa e targets são resolvidas pelo sistema de locale usado no resource.',
          en:'The resource includes PT-BR, EN-US and ES locale files. Placement, pickup, carry, quantity, box and target strings are resolved through the resource locale system.'
        }
      },
      {
        id:'performance',
        title:{pt:'Performance e loops',en:'Performance and loops'},
        text:{
          pt:'As rotinas mais frequentes são condicionais ao estado. O monitor de física só existe enquanto um prop está attached; a busca de veículos pendentes roda no intervalo configurado; targets são verificados periodicamente; e o banco recebe atualização de movimento em eventos/sincronizações, não por frame.',
          en:'Frequent routines are state-dependent. Physics monitoring only runs while a prop is attached; pending vehicle scans use a configurable interval; targets are checked periodically; and database position writes happen through events/synchronization rather than every frame.'
        },
        cards:[
          ['300 ms','Monitor de física de carga attached.'],
          ['2 s','VehicleScanMs padrão para reencontrar placas.'],
          ['1.5 s','Monitor client de criação de Targets.'],
          ['8 s','CoordsSyncMs configurado para sincronização de posição.'],
          ['State Bags','Dados runtime ficam na entity, reduzindo lookup SQL por interação.']
        ]
      },
      {
        id:'security-notes',
        title:{pt:'Autoridade e pontos de atenção',en:'Authority and important considerations'},
        bullets:{
          pt:[
            'O servidor é responsável por persistir, criar a entity e remover/adicionar itens do inventário.',
            'Cada prop registra o citizenid do personagem que o colocou.',
            'Pickup só prossegue para entities conhecidas na lista server-side de props persistentes.',
            'Quantidade de lotes é persistida e sincronizada após retirada unitária.',
            'Attach/detach atualizam o banco para que o estado sobreviva a streaming/restart.',
            'Modelos marcados is_pickup precisam do fluxo especial de zone para interação confiável.',
            'A configuração atual ainda é baseada em QB-Core no servidor; os providers de inventory não significam independência completa de framework.'
          ],
          en:[
            'The server persists state, creates the entity and removes/adds inventory items.',
            'Each prop stores the citizenid of the character that placed it.',
            'Pickup only proceeds for entities known by the server-side persistent prop list.',
            'Batch quantity persists and synchronizes after single-unit pickup.',
            'Attach/detach update database state so it survives streaming/restarts.',
            'Models marked is_pickup require the special zone flow for reliable interaction.',
            'The current server implementation still depends on QB-Core; inventory provider support does not imply complete framework independence.'
          ]
        }
      },
      {
        id:'production-patterns',
        title:{pt:'Boas práticas de configuração',en:'Recommended production patterns'},
        bullets:{
          pt:[
            'Use stackable somente quando fizer sentido representar várias unidades do mesmo item.',
            'Defina maxPlace para evitar que grandes stacks gerem dezenas de entities em uma única ação.',
            'Use box/propbox para mercadorias, entregas e armazenamento físico de grandes quantidades.',
            'Marque is_pickup=true para modelos problemáticos com raycast de entity.',
            'Configure Freeze=true para estruturas que não devem reagir à física após placement.',
            'Ajuste onehand/twohand por modelo para evitar clipping durante o carry.',
            'Para cargas em veículos, teste offsets em diferentes classes e tamanhos de carroceria.',
            'Não reduza demais PhysicsCheckMs em servidores com grande volume de carga attached.',
            'Ajuste ImpactThreshold conforme o nível de realismo desejado; valores menores derrubam carga com impactos leves.',
            'Mantenha MaxRoll/MaxPitch coerentes com o comportamento esperado de pickups, caminhões e veículos off-road.'
          ],
          en:[
            'Use stackable only when multiple units should logically share the same placement flow.',
            'Set maxPlace to prevent large stacks from generating dozens of entities in one action.',
            'Use box/propbox for merchandise, deliveries and physical bulk storage.',
            'Mark problematic native pickup models with is_pickup=true.',
            'Use Freeze=true for structures that should stop reacting to physics after placement.',
            'Tune onehand/twohand animations per model to reduce carry clipping.',
            'Test vehicle cargo offsets across different bed/body dimensions.',
            'Do not over-aggressively lower PhysicsCheckMs on servers with many attached cargo props.',
            'Tune ImpactThreshold to desired realism; lower values detach cargo on lighter impacts.',
            'Keep MaxRoll/MaxPitch appropriate for pickups, trucks and off-road gameplay.'
          ]
        }
      }
    ]
  },

  pr_elevator: {
    name:'PR Elevator',
    code:'pr_elevator',
    repo:'https://github.com/Pierremoraes-ofc/pr_elevator',
    category:{pt:'Hobby • World Interaction & Access Control',en:'Hobby • World Interaction & Access Control'},
    lead:{
      pt:'Sistema completo de elevadores, transporte entre andares e controle de acesso para FiveM. Cada andar pode ter seu próprio destino, painel físico DUI, código, aparência, distância de interação e política de autorização, com suporte a empregos, gangs, grades, Character IDs, cartões físicos com metadata, senhas e combinações de requisitos. O mesmo runtime transporta jogadores a pé ou o veículo em que estejam, permitindo desde elevadores sociais e áreas VIP até plataformas de garagem e elevadores veiculares.',
      en:'Complete FiveM elevator, floor transport and access-control system. Each floor can define its own destination, physical DUI panel, code, appearance, interaction distance and authorization policy, with jobs, gangs, grades, Character IDs, physical metadata keycards, passwords and combined requirements. The same runtime transports a player on foot or the vehicle they are currently inside, enabling passenger elevators, VIP areas, garages and vehicle lifts.'
    },
    facts:[
      ['Access modes','9'],
      ['Panel','Physical DUI keypad'],
      ['Transport','Pedestrian + vehicle'],
      ['Interaction','PR Bridge Target / Interact'],
      ['Persistence','MariaDB + JSON settings'],
      ['Locales','PT-BR / EN-US / ES-ES / FR-FR'],
      ['Dependency','PR Bridge']
    ],
    sections:[
      {
        id:'overview',
        title:{pt:'Visão geral',en:'Overview'},
        text:{
          pt:'O PR Elevator trata um elevador como uma estrutura persistente composta por um elevador pai e vários andares independentes. A configuração de segurança fica no andar, não apenas no elevador inteiro. Isso permite que o mesmo conjunto tenha, por exemplo, térreo público, estacionamento liberado por cartão, cobertura exclusiva para um emprego e sala técnica protegida por emprego + senha.',
          en:'PR Elevator models an elevator as a persistent parent with multiple independent floors. Security is configured per floor rather than only at elevator level. The same elevator can therefore have a public lobby, keycard parking level, job-restricted penthouse and a technical floor protected by job plus password.'
        },
        cards:[
          ['Andares independentes','Cada destino possui nome/código, ordem, distância, cores, coordenadas, painel e política de acesso próprios.'],
          ['Painel físico','O keypad é um prop real no mundo com textura DUI, câmera de interação, botões e estados visuais.'],
          ['Validação server-side','Job, gang, grade, Character ID, cartão e senha são verificados no servidor antes do transporte.'],
          ['Pedestre ou veículo','O runtime detecta se o jogador está em um veículo e transporta a entity apropriada.'],
          ['Criação in-game','Elevadores, andares, painéis e cartões podem ser administrados por menus integrados ao PR Bridge.'],
          ['Persistência','Elevadores/andares usam MariaDB; preferências globais de interação usam JSON revisionado.']
        ]
      },
      {
        id:'architecture',
        title:{pt:'Arquitetura do sistema',en:'System architecture'},
        text:{
          pt:'A arquitetura separa persistência, interação física, autorização e transporte. O banco define elevadores e andares; o client cria os painéis e registra as interações; o servidor resolve a política de acesso; e somente depois da autorização o client executa o transporte.',
          en:'The architecture separates persistence, physical interaction, authorization and transport. Database rows define elevators and floors; the client renders keypads and registers interactions; the server resolves access policy; and transport only happens after authorization.'
        },
        code:'pr_elevator_elevator\n   ↓ 1:N\npr_elevator_floor\n   ↓ interact_coords\nPhysical keypad prop + DUI\n   ↓ PR Bridge Target / Interact\nFloor code selection\n   ↓ server:checkFloorAccess\nAccess policy validation\n   ↓ allowed\nPedestrian or current vehicle transport'
      },
      {
        id:'floor-model',
        title:{pt:'Modelo de cada andar',en:'Per-floor model'},
        text:{
          pt:'Cada andar é uma unidade funcional completa. Além do destino, ele armazena como o player chama o andar, onde o painel existe no mundo e quais requisitos precisam ser satisfeitos. Por isso, dois andares do mesmo elevador podem se comportar de maneiras totalmente diferentes.',
          en:'Each floor is a complete functional unit. Besides destination coordinates, it stores how players call the floor, where its physical keypad exists and which requirements must be satisfied. Two floors in the same elevator can therefore behave completely differently.'
        },
        table:{
          headers:['Campo','Função'],
          rows:[
            ['name','Código/nome exibido e aceito no keypad, como T, S1, 1, 15 ou 50.'],
            ['floor','Ordem/número lógico usado também como código alternativo.'],
            ['distance','Distância associada ao andar.'],
            ['theme_color','Cor principal configurada para apresentação.'],
            ['theme_background','Cor de fundo configurada para apresentação.'],
            ['coords','Destino final, incluindo posição e heading.'],
            ['interact_coords','Posição/rotação/modelo do painel DUI ou formato legado de interação.'],
            ['access_type','Política de acesso aplicada somente àquele andar.'],
            ['access_job / grade','Grupo e nível mínimo quando a política exige emprego/gang.'],
            ['access_password','Senha server-side quando usada.'],
            ['access_key / item','Chave lógica e item físico exigidos para cartão.'],
            ['access_citizenid','Character ID autorizado quando usado.']
          ]
        }
      },
      {
        id:'access-modes',
        title:{pt:'9 modos reais de controle de acesso',en:'9 implemented access-control modes'},
        text:{
          pt:'O menu atual expõe nove políticas de acesso. As combinações são avaliadas com lógica AND: quando um modo exige dois fatores, os dois precisam ser válidos.',
          en:'The current menu exposes nine access policies. Combined policies use AND semantics: when a mode requires two factors, both must be valid.'
        },
        table:{
          headers:['Modo','Requisito','Exemplo de uso'],
          rows:[
            ['public','Nenhum','Elevador social, recepção, metrô interno ou área comum.'],
            ['job','Emprego/grupo + grade mínima','Andar de hospital, polícia, mecânica ou empresa.'],
            ['gang','Gang/grupo + grade mínima','Base de facção ou área restrita de organização.'],
            ['citizenid','Character ID específico','Apartamento, sala privada ou acesso nominal.'],
            ['password','Senha','Sala técnica, cofre, bunker ou acesso compartilhado por código.'],
            ['keycard','Cartão + access_key','Hotel, laboratório, segurança, VIP ou bunker.'],
            ['job_citizenid','Job/grupo + Character ID','Cargo autorizado, mas limitado a uma pessoa específica.'],
            ['job_keycard','Job/grupo + cartão','Funcionário autorizado que também precisa portar credencial física.'],
            ['job_password','Job/grupo + senha','Equipe autorizada que também precisa conhecer um código.']
          ]
        },
        note:{
          pt:'No código existem aliases para nomes legados como job_card, gang_card, emprego_cartao, job_senha e outros; eles são normalizados para os modos atuais.',
          en:'The runtime also normalizes legacy aliases such as job_card, gang_card, emprego_cartao and job_senha into the current access modes.'
        }
      },
      {
        id:'access-combinations',
        title:{pt:'Como montar combinações de acesso',en:'How to build access combinations'},
        text:{
          pt:'Como a segurança é definida por andar, as combinações podem ser usadas para construir zonas progressivamente mais restritas dentro do mesmo prédio. O painel não precisa mudar; quem muda é a política do destino selecionado.',
          en:'Because security is configured per floor, combinations can create progressively restricted zones inside the same building. The physical panel can remain identical while the selected destination determines the policy.'
        },
        table:{
          headers:['Cenário','Configuração recomendada'],
          rows:[
            ['Recepção → escritórios','T = public; escritórios = job com grade mínima.'],
            ['Hospital','T = public; enfermaria = job; direção = job com grade maior; laboratório = job_keycard.'],
            ['Delegacia','Recepção = public; garagem = job; evidências = job_keycard; comando = job_password.'],
            ['Hotel/VIP','Lobby = public; suítes = keycard; cobertura = keycard com access_key exclusivo.'],
            ['Bunker','Entrada = password; operação = job_password; sala crítica = job_keycard.'],
            ['Residência privada','Garagem = citizenid; cobertura = citizenid ou job_citizenid conforme o projeto.'],
            ['Facção','Entrada = gang; arsenal = job_keycard usando o grupo/gang configurado; liderança = job_password.']
          ]
        }
      },
      {
        id:'group-grade',
        title:{pt:'Empregos, gangs e grades mínimas',en:'Jobs, gangs and minimum grades'},
        text:{
          pt:'As políticas baseadas em grupo leem dados do personagem e comparam o nome do emprego/gang com o grupo configurado. A grade mínima permite que um mesmo prédio tenha níveis hierárquicos de acesso. O runtime contém leitura compatível com estruturas de QB/QBX e também resolve dados de ESX quando disponíveis.',
          en:'Group-based policies read character data and compare the configured job/gang name with the player group. Minimum grade enables hierarchical access in the same building. Runtime logic understands QB/QBX-style structures and resolves ESX data when available.'
        },
        code:"-- exemplo conceitual por andar\naccess_type      = 'job'\naccess_job       = 'police'\naccess_job_grade = 2\n\n-- resultado\n-- police grade 0/1 -> negado\n-- police grade 2+  -> permitido"
      },
      {
        id:'citizenid',
        title:{pt:'Acesso por Character ID',en:'Character ID access'},
        text:{
          pt:'O modo citizenid restringe o andar a um identificador de personagem. O resolvedor também normaliza diferentes nomes de campos usados por frameworks, como citizenid, citizenId, cid, charid e identifier. Isso é útil para áreas privadas que não devem depender apenas de profissão.',
          en:'citizenid mode restricts a floor to a character identifier. The resolver also normalizes common framework field names such as citizenid, citizenId, cid, charid and identifier, making it useful for private areas that should not depend only on profession.'
        },
        cards:[
          ['Residência','Liberar um andar para o morador específico.'],
          ['Escritório executivo','Combinar job + Character ID para limitar a um funcionário nominal.'],
          ['Evento/quest','Liberar um destino somente para determinado personagem.'],
          ['Área administrativa RP','Criar acesso individual sem expor uma senha compartilhada.']
        ]
      },
      {
        id:'password',
        title:{pt:'Senha com validação no servidor',en:'Server-validated password'},
        text:{
          pt:'A senha não é tratada como uma confirmação puramente visual do client. Ao selecionar um andar protegido, o painel primeiro consulta o servidor. Se o destino exigir senha, a mesma interface muda para o estado de autenticação e somente transporta após nova validação server-side.',
          en:'Passwords are not treated as a client-only visual confirmation. When a protected floor is selected, the keypad first asks the server. If a password is required, the same interface switches to authentication mode and transport only happens after a second server-side validation.'
        },
        steps:{
          pt:[
            'Player digita o código/nome do andar.',
            'Painel mostra estado de verificação.',
            'Servidor carrega a política daquele andar.',
            'Se houver senha, o visor muda para a etapa SENHA.',
            'Player digita a senha.',
            'Servidor compara o valor esperado.',
            'Senha incorreta mantém o painel disponível para nova tentativa.',
            'Senha correta mostra sucesso e libera o transporte.'
          ],
          en:[
            'Player enters the floor code/name.',
            'Keypad switches to checking state.',
            'Server loads the selected floor policy.',
            'If password is required, display switches to password mode.',
            'Player enters the password.',
            'Server validates the expected value.',
            'Invalid password keeps the keypad available for retry.',
            'Valid password shows success and allows transport.'
          ]
        }
      },
      {
        id:'keycards',
        title:{pt:'Cartões físicos e metadata',en:'Physical keycards and metadata'},
        text:{
          pt:'O cartão é validado como item físico de inventário e pode exigir uma chave lógica específica em metadata. O sistema procura access_key em variantes compatíveis de metadata, permitindo que o mesmo modelo de item represente credenciais diferentes.',
          en:'Keycards are validated as physical inventory items and can require a specific logical key in metadata. The system searches compatible access_key metadata variants, allowing the same item model to represent different credentials.'
        },
        table:{
          headers:['Configuração','Função'],
          rows:[
            ['PR.ItemList','Lista de modelos de cartões oferecidos pelo sistema.'],
            ['access_item','Opcionalmente força um item específico para aquele andar.'],
            ['access_key','Valor lógico que a metadata do cartão precisa possuir.'],
            ['Any keycard','Quando access_item não é definido, o sistema percorre os itens configurados.'],
            ['Metadata aliases','Reconhece acesso, access, access_key e accessKey.']
          ]
        },
        code:"-- cartões padrão em shared/config.lua\nPR.ItemList = {\n    { item = 'key_card_ilegal',  labelKey = 'items.illegal' },\n    { item = 'key_card_security', labelKey = 'items.security' },\n    { item = 'key_card_gold',     labelKey = 'items.vip' }\n}\n\n-- exemplo de metadata lógica\nmetadata = { access_key = 'hospital_lab' }"
      },
      {
        id:'keycard-examples',
        title:{pt:'Exemplos de hierarquia com cartões',en:'Keycard hierarchy examples'},
        table:{
          headers:['Cartão','access_key sugerida','Uso'],
          rows:[
            ['Security','security_level_1','Áreas gerais de segurança.'],
            ['Security','security_evidence','Sala de evidências.'],
            ['Gold/VIP','vip_rooftop','Cobertura, lounge ou suíte premium.'],
            ['Illegal','bunker_alpha','Bunker/facção específica.'],
            ['Mesmo item, outra metadata','lab_bio_03','Laboratório ou setor técnico específico.']
          ]
        },
        note:{
          pt:'O nome do item e a access_key são conceitos diferentes. Um único item visual pode representar várias credenciais, desde que cada instância tenha metadata adequada.',
          en:'Item name and access_key are separate concepts. A single visual card item can represent multiple credentials when each instance carries the appropriate metadata.'
        }
      },
      {
        id:'dui-panel',
        title:{pt:'Painel físico DUI',en:'Physical DUI keypad'},
        text:{
          pt:'O PR Elevator usa o prop ch_prop_casino_keypad_01 como painel físico padrão e substitui sua textura de display por uma página DUI. O painel não é apenas uma NUI sobreposta: ele existe no mundo, recebe posição e rotação, pode ser colocado com gizmo e acompanha uma câmera dedicada durante a interação.',
          en:'PR Elevator uses ch_prop_casino_keypad_01 as its default physical panel and replaces its display texture with a DUI page. It is not merely a screen overlay: the keypad exists in the world, stores position and rotation, can be placed with a gizmo and uses a dedicated camera during interaction.'
        },
        cards:[
          ['Prop real','ch_prop_casino_keypad_01 é criado na posição salva do andar.'],
          ['DUI','Uma página browser-driven alimenta a textura do display.'],
          ['Botões físicos','Dígitos, S, #, cancelar e confirmar são mapeados no modelo.'],
          ['Câmera','A interação abre foco/câmera adequada ao teclado.'],
          ['Persistência','coords, rotation, heading, model e modelName podem viver em interact_coords.'],
          ['Sem CDN crítica','O display foi ajustado para não depender de fonte/biblioteca externa para aparecer.']
        ]
      },
      {
        id:'dui-states',
        title:{pt:'Estados do visor e autenticação',en:'Display and authentication states'},
        text:{
          pt:'O visor preserva o contexto da sessão e diferencia seleção de andar, autenticação e erros. Confirmações duplicadas são bloqueadas enquanto uma consulta está em andamento e respostas antigas de sessões canceladas são descartadas.',
          en:'The display preserves session context and separates floor selection, authentication and error states. Duplicate confirmations are blocked while a request is pending and stale responses from cancelled sessions are ignored.'
        },
        table:{
          headers:['Estado','Quando aparece'],
          rows:[
            ['ANDAR','Estado inicial para digitar o destino.'],
            ['CHECKING / VERIFICANDO','Enquanto aguarda validação server-side.'],
            ['SENHA','Quando a política do andar exige password.'],
            ['SUCCESS / SUCESSO','Após autorização válida.'],
            ['INVALID FLOOR','Código digitado não corresponde a nenhum andar.'],
            ['CURRENT FLOOR','Destino é o mesmo andar atual.'],
            ['DENIED','Job/gang/grade/Character ID/cartão não atendem à política.'],
            ['INVALID PASSWORD','Senha incorreta; permite nova tentativa.'],
            ['ERROR','Falha de consulta ou condição inesperada.']
          ]
        }
      },
      {
        id:'interaction',
        title:{pt:'Target, Interact ou ambos',en:'Target, Interact or both'},
        text:{
          pt:'A interação dos painéis é fornecida diretamente pelo PR Bridge. O administrador pode escolher Target, Interact ou ambos, decidir se paredes/obstáculos devem bloquear a interação e ajustar o ponto frontal e a distância.',
          en:'Panel interaction is provided directly by PR Bridge. Administrators can choose Target, Interact or both, decide whether walls/obstacles should block interaction and adjust front offset and usable distance.'
        },
        table:{
          headers:['Opção','Faixa / valores','Padrão'],
          rows:[
            ['mode','target / interact / both','target'],
            ['respectWalls','true / false','true'],
            ['frontOffset','0.05 a 1.00 m','0.18 m'],
            ['distance','0.5 a 5.0 m','2.0 m']
          ]
        },
        note:{
          pt:'Essas quatro opções são persistidas em data/settings.json e sincronizadas para todos os clientes. Ao alterar o modo, registros antigos são removidos antes da recriação para evitar Target/Interact duplicado.',
          en:'These four options persist in data/settings.json and synchronize to all clients. When interaction mode changes, old registrations are removed before rebuilding to avoid duplicate Target/Interact entries.'
        }
      },
      {
        id:'interaction-walls',
        title:{pt:'Paredes, offset e posicionamento',en:'Walls, offset and positioning'},
        text:{
          pt:'RespectWalls controla a disponibilidade da interação através de obstáculos, não a colisão do prop. O ponto do Interact é deslocado para a frente do keypad porque registrar exatamente no centro do modelo pode fazer o próprio painel obstruir a interação. No modelo padrão, a frente está no eixo Y local negativo.',
          en:'RespectWalls controls interaction visibility through obstacles, not prop collision. The Interact point is offset in front of the keypad because registering at model center can let the panel obstruct itself. On the default model, the front side is local negative Y.'
        },
        code:"PR.Target = 'target'\nPR.RespectWalls = true\nPR.KeypadInteractDistance = 2.0\nPR.KeypadInteractOffset = vector3(0.0, -0.18, 0.03)"
      },
      {
        id:'creation',
        title:{pt:'Fluxo completo de criação in-game',en:'Complete in-game creation workflow'},
        steps:{
          pt:[
            'Abra o menu de gerenciamento autorizado.',
            'Crie o elevador pai e defina um nome administrativo.',
            'Adicione um andar e escolha o nome/código, como T, S1, 1 ou 25.',
            'Defina a ordem lógica do andar.',
            'Capture as coordenadas e heading do destino.',
            'Posicione o keypad físico com o gizmo.',
            'Ajuste distância e propriedades visuais disponíveis.',
            'Escolha uma das 9 políticas de acesso.',
            'Preencha grupo/grade, senha, cartão/access_key ou Character ID quando exigido.',
            'Salve; o servidor persiste o andar e envia refresh para reconstruir o runtime.',
            'Repita para os demais andares, combinando políticas diferentes no mesmo elevador.'
          ],
          en:[
            'Open the authorized management menu.',
            'Create the parent elevator and assign an administrative name.',
            'Add a floor and choose a code such as T, S1, 1 or 25.',
            'Set its logical order.',
            'Capture destination coordinates and heading.',
            'Place the physical keypad using the gizmo.',
            'Adjust interaction distance and available visual properties.',
            'Choose one of the 9 access policies.',
            'Fill group/grade, password, card/access_key or Character ID when required.',
            'Save; the server persists the floor and broadcasts a runtime refresh.',
            'Repeat for remaining floors, mixing different policies in the same elevator.'
          ]
        }
      },
      {
        id:'use-models',
        title:{pt:'Modelos de elevador que podem ser construídos',en:'Elevator usage models'},
        text:{
          pt:'O recurso não precisa de uma classe rígida para cada cenário. O tipo de elevador emerge das coordenadas, dos painéis e das regras de acesso definidas para seus andares. Isso permite reutilizar a mesma base para vários formatos de gameplay.',
          en:'The resource does not require a rigid class for every scenario. Elevator behavior emerges from floor destinations, keypad placement and access policies, allowing the same system to represent many gameplay models.'
        },
        table:{
          headers:['Modelo','Como configurar'],
          rows:[
            ['Elevador social','Andares public; destinos internos; painel em cada piso.'],
            ['Elevador corporativo','Lobby public; demais pisos job com grades diferentes.'],
            ['Elevador hospitalar','Áreas comuns public; setores job; laboratórios job_keycard.'],
            ['Elevador VIP/hotel','Lobby public; andares keycard; cobertura com access_key exclusiva.'],
            ['Elevador residencial','Andares citizenid ou cartões por apartamento.'],
            ['Elevador policial','Garagem job; evidências job_keycard; comando job_password.'],
            ['Elevador de facção','Gang/grupo para base; cartão ou senha para setores internos.'],
            ['Plataforma de garagem','Destinos amplos; player entra com veículo e o veículo inteiro é transportado.'],
            ['Elevador híbrido','O mesmo conjunto atende player a pé e player dentro de veículo.']
          ]
        }
      },
      {
        id:'vehicle-elevators',
        title:{pt:'Elevadores para veículos e garagens',en:'Vehicle lifts and garages'},
        text:{
          pt:'O transporte atual escolhe automaticamente a entity. Se o player estiver a pé, move o ped. Se estiver dentro de um veículo, move o veículo atual e aplica o heading do destino. Isso permite construir plataformas de garagem, elevadores de oficina, acesso a estacionamento subterrâneo ou transporte de carros entre pisos.',
          en:'The current transport automatically chooses the entity. On foot, it moves the player ped. When the player is inside a vehicle, it moves the current vehicle and applies destination heading. This supports garage platforms, workshop lifts, underground parking access and multi-level vehicle transport.'
        },
        code:"local vehicle = nil\nif IsPedInAnyVehicle(ped, false) then\n    vehicle = GetVehiclePedIsIn(ped, false)\nend\n\nlocal entity = vehicle and vehicle ~= 0 and vehicle or ped\nSetEntityCoords(entity, coords.x, coords.y, coords.z, false, false, false, false)\nSetEntityHeading(entity, coords.heading or 0.0)",
        note:{
          pt:'Atualmente não existe um campo elevator_type separado no banco para limitar explicitamente um elevador a player/vehicle/both. O comportamento é automático. Para um elevador exclusivamente veicular, o design do mapa, o espaço do destino e as regras de acesso devem conduzir esse uso.',
          en:'There is currently no separate elevator_type database field that explicitly restricts an elevator to player/vehicle/both. Behavior is automatic. For a vehicle-only lift, map design, destination space and access rules should guide usage.'
        }
      },
      {
        id:'vehicle-design',
        title:{pt:'Boas práticas para elevadores veiculares',en:'Vehicle elevator best practices'},
        bullets:{
          pt:[
            'Use destinos com área livre suficiente para o comprimento e largura dos veículos esperados.',
            'Evite spawn encostado em paredes, pilares, props ou portões fechados.',
            'Configure heading coerente com a saída da garagem para reduzir manobras e colisões.',
            'Posicione o keypad onde o motorista consiga interagir sem abandonar a área do elevador.',
            'Use job, keycard ou job_keycard em oficinas, garagens policiais e estacionamentos privados.',
            'Considere um andar público de entrada e andares internos restritos.',
            'Teste veículos grandes separadamente; o transporte move a entity, mas não redimensiona o espaço físico do mapa.'
          ],
          en:[
            'Use destinations with enough free area for expected vehicle length and width.',
            'Avoid spawning against walls, pillars, props or closed gates.',
            'Align heading with garage exits to reduce maneuvering and collisions.',
            'Place the keypad where drivers can interact without leaving the lift area.',
            'Use job, keycard or job_keycard for workshops, police garages and private parking.',
            'Consider a public entry level with restricted internal levels.',
            'Test large vehicles separately; transport moves the entity but does not resize physical map space.'
          ]
        }
      },
      {
        id:'runtime-flow',
        title:{pt:'Fluxo de uso pelo jogador',en:'Player runtime flow'},
        steps:{
          pt:[
            'Player se aproxima do painel físico.',
            'PR Bridge Target/Interact disponibiliza a ação conforme distância e visibilidade.',
            'O keypad abre com o prompt de andar.',
            'Player digita o nome ou número do destino.',
            'O client resolve o andar correspondente.',
            'O servidor verifica a política de acesso daquele destino.',
            'Se necessário, o keypad solicita senha.',
            'Após autorização, o progress de espera do elevador é executado.',
            'A tela faz fade-out.',
            'O runtime move ped ou veículo para coords + heading do andar.',
            'A tela retorna com fade-in.'
          ],
          en:[
            'Player approaches the physical keypad.',
            'PR Bridge Target/Interact exposes the action according to distance and visibility.',
            'The keypad opens with the floor prompt.',
            'Player enters a destination name or number.',
            'Client resolves the matching floor.',
            'Server checks that destination access policy.',
            'If required, keypad asks for a password.',
            'After authorization, the elevator wait progress runs.',
            'Screen fades out.',
            'Runtime moves ped or vehicle to floor coords + heading.',
            'Screen fades back in.'
          ]
        }
      },
      {
        id:'wait-animation',
        title:{pt:'Espera e transição do elevador',en:'Elevator wait and transition'},
        text:{
          pt:'Antes do transporte, o sistema usa PR.elevatorWaitTime, com padrão de 3000 ms. Quando o PR Bridge oferece progressBar, movimento, uso de carro e combate são bloqueados durante a espera e a animação anim@apt_trans@elevator / elev_1 é usada. Depois ocorre fade-out, teleporte e fade-in.',
          en:'Before transport, the system uses PR.elevatorWaitTime, defaulting to 3000 ms. When PR Bridge progressBar is available, movement, vehicle controls and combat are disabled during the wait while anim@apt_trans@elevator / elev_1 plays. The system then fades out, transports and fades back in.'
        },
        code:"PR.elevatorWaitTime = 3000\n\n-- runtime\nprogressBar -> fade out -> move entity -> apply heading -> fade in"
      },
      {
        id:'creator-permissions',
        title:{pt:'Permissões para criação e administração',en:'Creator and administration permissions'},
        text:{
          pt:'O menu exportado de criação pode ser liberado por jobs/gangs específicos e grade mínima. Isso é separado da permissão para alterar configurações globais do resource. Assim, por exemplo, um corretor pode criar elevadores sem receber poderes para mudar o provider de interação de todo o servidor.',
          en:'The exported creator menu can be restricted to specific jobs/gangs and minimum grades. This is separate from permission to change global resource settings. A realtor can therefore create elevators without gaining permission to change interaction providers server-wide.'
        },
        code:"PR.ExportCreatorMenu = {\n    enabled = true,\n    jobs = { realestate = 2, realtor = 0 },\n    gangs = {}\n}",
        note:{
          pt:'Se jobs e gangs estiverem vazios, o export de criação pode ser aberto por qualquer player conforme o fluxo do recurso consumidor.',
          en:'When jobs and gangs are empty, the creator export can be opened by any player according to the calling resource flow.'
        }
      },
      {
        id:'settings-permissions',
        title:{pt:'Quem pode alterar configurações globais',en:'Who can change global settings'},
        text:{
          pt:'As preferências globais de Target/Interact são protegidas server-side. O recurso aceita autorização pela integração Forge Core quando disponível, whitelist administrativa do PR Bridge, ACE pr_elevator.admin/admin/group.admin/god e permissões admin/god expostas pelo framework.',
          en:'Global Target/Interact preferences are server-side protected. The resource accepts Forge Core server-settings authorization when available, PR Bridge admin whitelist, ACE pr_elevator.admin/admin/group.admin/god and framework admin/god permissions.'
        },
        cards:[
          ['Forge Core','CanManageServerSettings quando o resource está iniciado.'],
          ['PR Bridge ACE','Whitelist administrativa centralizada.'],
          ['ACE explícito','pr_elevator.admin e aliases administrativos.'],
          ['Framework','Fallback para HasPermission admin/god.']
        ]
      },
      {
        id:'database',
        title:{pt:'Banco de dados e migrations',en:'Database and migrations'},
        text:{
          pt:'O recurso mantém uma tabela para o elevador pai e outra para os andares. O startup cria o schema quando necessário e adiciona campos modernos em instalações antigas. Restrições legadas do elevador podem ser migradas para a política por andar.',
          en:'The resource keeps one parent elevator table and one floor table. Startup creates schema when needed and adds modern fields to older installations. Legacy elevator-level restrictions can be migrated into per-floor access policies.'
        },
        code:'pr_elevator_elevator\n  id / name\n  type / job / job_grade / password / access_key / citizenid  (legacy compatibility)\n\npr_elevator_floor\n  id / elevator_id\n  name / floor / distance\n  theme_color / theme_background\n  coords / interact_coords\n  access_type / access_job / access_job_grade\n  access_password / access_key / access_item / access_citizenid'
      },
      {
        id:'interaction-storage',
        title:{pt:'Como o painel é salvo em interact_coords',en:'How keypad placement is stored'},
        text:{
          pt:'O formato moderno de interact_coords pode guardar não só uma coordenada, mas todo o payload do prop DUI. O normalizador também aceita formatos legados, permitindo evolução do schema sem quebrar painéis antigos.',
          en:'Modern interact_coords can store more than a coordinate: it can persist the full DUI prop placement payload. The normalizer also accepts legacy formats, allowing schema evolution without breaking older panels.'
        },
        code:"{\n  mode = 'dui',\n  type = 'prop',\n  model = joaat('ch_prop_casino_keypad_01'),\n  modelName = 'ch_prop_casino_keypad_01',\n  coords = { x = 0.0, y = 0.0, z = 0.0 },\n  rotation = { x = 0.0, y = 0.0, z = 90.0 },\n  heading = 90.0\n}"
      },
      {
        id:'exports',
        title:{pt:'Exports disponíveis',en:'Available exports'},
        text:{
          pt:'O recurso expõe funções para abrir menus de criação e também para criar/manipular keypads DUI a partir de outros scripts.',
          en:'The resource exposes functions for opening creation menus and for creating/manipulating DUI keypads from other resources.'
        },
        table:{
          headers:['Export','Uso'],
          rows:[
            ['OpenCreatorMenu / OpenCreateElevatorMenu','Abre o fluxo principal de criação/gerenciamento.'],
            ['OpenCreateFloorMenu','Abre criação de andar para um elevador.'],
            ['OpenCreateKeycardMenu','Abre criação/configuração relacionada a cartões.'],
            ['CreateDUI / CreateKeypad','Cria a infraestrutura visual/keypad.'],
            ['CreateKeypadFromInteract','Cria keypad usando payload de posicionamento salvo.'],
            ['OpenKeypadEntity','Abre uma entity de keypad existente para entrada.'],
            ['DeleteKeypad','Remove keypad e limpa recursos associados.']
          ]
        }
      },
      {
        id:'locales',
        title:{pt:'Idiomas e textos do painel',en:'Locales and keypad text'},
        text:{
          pt:'PT-BR, EN-US, ES-ES e FR-FR compartilham o mesmo conjunto de chaves. Menus, notificações, visor, cartões e diagnósticos usam o locale do PR Bridge. Nomes administrativos de elevadores, códigos de andar e identificadores técnicos permanecem como dados e não são traduzidos automaticamente.',
          en:'PT-BR, EN-US, ES-ES and FR-FR share the same locale key set. Menus, notifications, display states, cards and diagnostics use PR Bridge locale resolution. Administrator-defined elevator names, floor codes and technical identifiers remain data and are not automatically translated.'
        }
      },
      {
        id:'diagnostics',
        title:{pt:'Diagnóstico da DUI e runtime',en:'DUI and runtime diagnostics'},
        text:{
          pt:'O resource possui comandos de diagnóstico específicos para separar problema de página DUI, aplicação da textura no modelo e reconstrução do runtime. O status não registra senha nem os dígitos digitados.',
          en:'The resource includes diagnostics specifically designed to separate DUI page issues, model texture replacement and runtime rebuild problems. Status output does not log passwords or entered digits.'
        },
        table:{
          headers:['Comando','Objetivo'],
          rows:[
            ['prelevator_refresh','Força/reexecuta atualização dos elevadores no client.'],
            ['prelevator_dui_status','Mostra instância, prontidão, URL, modelo e textura em uso.'],
            ['prelevator_dui_preview','Desenha uma prévia temporária da mesma textura para isolar falhas.'],
            ['prelevator_dui_reset','Reinicializa estado/instância da DUI.'],
            ['createkeypad / testkeypad','Ferramentas de desenvolvimento e teste do keypad.']
          ]
        }
      },
      {
        id:'security',
        title:{pt:'Segurança e autoridade do servidor',en:'Security and server authority'},
        bullets:{
          pt:[
            'A seleção visual do andar não concede acesso por si só.',
            'Políticas são resolvidas usando dados server-side do andar e do personagem.',
            'Senha precisa ser confirmada pelo servidor antes do transporte.',
            'Cartão precisa existir no inventário e carregar a access_key esperada.',
            'Combinações exigem todos os fatores previstos pelo modo.',
            'Configurações globais possuem validação de permissão, whitelist de campos, limites e controle de revisão.',
            'Falha ao persistir settings não aplica parcialmente uma configuração nova.'
          ],
          en:[
            'Visually selecting a floor does not grant access by itself.',
            'Policies are resolved using server-side floor and character data.',
            'Passwords must be confirmed by the server before transport.',
            'Keycards must exist in inventory and carry the expected access_key.',
            'Combined modes require every configured factor.',
            'Global settings use permission checks, field validation, limits and revision control.',
            'A settings persistence failure does not partially apply a new configuration.'
          ]
        }
      },
      {
        id:'production-patterns',
        title:{pt:'Padrões recomendados de configuração',en:'Recommended configuration patterns'},
        bullets:{
          pt:[
            'Use public somente em andares realmente públicos; restrinja o destino, não apenas o painel de origem.',
            'Prefira grade mínima em áreas hierárquicas para não criar elevadores duplicados por cargo.',
            'Use keycard quando quiser uma credencial física transferível; use citizenid quando o acesso deve seguir a identidade do personagem.',
            'Use job_keycard para áreas onde pertencer ao grupo não basta sem portar a credencial.',
            'Use job_password para operações em que um código compartilhado deve continuar limitado ao grupo correto.',
            'Mantenha códigos de andar curtos e claros, especialmente em keypads físicos.',
            'Para garagens, valide espaço, heading e veículos grandes antes de liberar em produção.',
            'Ao reposicionar painéis, prefira o payload DUI completo com rotation em vez de coordenada simples.',
            'Use Target ou Interact como padrão global consistente; habilite both somente quando realmente quiser as duas experiências.',
            'Mantenha RespectWalls ativo em áreas onde interagir através de paredes quebraria a imersão ou a segurança.'
          ],
          en:[
            'Use public only for genuinely public floors; secure the destination rather than only the source keypad.',
            'Prefer minimum grades in hierarchical areas instead of duplicating elevators per rank.',
            'Use keycard for transferable physical credentials; use citizenid when access must follow character identity.',
            'Use job_keycard where group membership alone is insufficient without carrying a credential.',
            'Use job_password when a shared code should still be limited to the correct group.',
            'Keep floor codes short and clear, especially on physical keypads.',
            'For garages, validate space, heading and large vehicles before production rollout.',
            'When repositioning keypads, prefer the full DUI payload with rotation over a bare coordinate.',
            'Use either Target or Interact as the consistent global default; enable both only when both experiences are intentionally desired.',
            'Keep RespectWalls enabled where through-wall interaction would break immersion or security.'
          ]
        }
      }
    ]
  }
};
