import { useEffect, useMemo, useState } from 'react';
import { PR_BRIDGE_API, PR_BRIDGE_MODULES, PR_BRIDGE_API_COUNT, PR_BRIDGE_SOURCE_VERSION } from './data/prBridgeApi.generated';
import { localizedDetail, parameterDescription, returnDescription as localizedReturnDescription, localizedExample } from './prBridgeApiI18n';

const UI_EXAMPLES = [
  {
    id: 'profile',
    title: 'Perfil visual global',
    description: 'Exemplo baseado em interface/data/config.json. Branding, paleta e posições das interfaces podem ser centralizados no PR Bridge.',
    code: `{
  "branding": {
    "logoUrl": "https://example.com/logo.png"
  },
  "palette": {
    "primary": "#f2f2f3",
    "primaryHover": "#ffffff",
    "success": "#10b981",
    "warning": "#f59e0b",
    "error": "#ef4444",
    "info": "#3b82f6",
    "text": "#ffffff",
    "textMuted": "#8e8e9f",
    "surface": "#0c0c0f",
    "surfaceOpacity": 0.88,
    "border": "#2d2d35"
  },
  "layout": {
    "registerContext": "right",
    "metadata": "left",
    "alertDialog": "center",
    "inputDialog": "center",
    "registerMenu": "right",
    "notify": "top-right",
    "progressBar": "bottom-center",
    "skillCheck": "bottom-center",
    "showTextUI": "right-center"
  }
}`
  },
  {
    id: 'context',
    title: 'Context menu rico',
    description: 'registerContext aceita metadata, progresso, badge, keybind, checked, imagens, submenu, eventos e callbacks locais.',
    code: `pr_lib.registerContext({
    id = 'vehicle_profile',
    title = 'Vehicle profile',
    searchPlaceholder = 'Buscar opção...',
    searchEmpty = 'Nada encontrado',
    options = {
        {
            title = 'Estado do veículo',
            description = 'Resumo mecânico e administrativo',
            icon = 'car-front-fill',
            badge = 'ONLINE',
            keybind = 'G',
            progress = 82,
            metadata = {
                { label = 'Plate', value = 'ABC1234' },
                { label = 'Mileage', value = '42.510 km' },
                { label = 'Owner', value = 'Pierre Moraes' }
            },
            onSelect = function()
                print('open vehicle status')
            end
        },
        {
            title = 'Configurações',
            description = 'Abrir submenu',
            icon = 'gear-fill',
            menu = 'vehicle_settings'
        }
    }
})

pr_lib.registerContext({
    id = 'vehicle_settings',
    title = 'Configurações',
    menu = 'vehicle_profile',
    options = {
        {
            title = 'Motor automático',
            checked = true,
            icon = 'toggle-on'
        }
    }
})

pr_lib.showContext('vehicle_profile')`
  },
  {
    id: 'list-menu',
    title: 'List menu com scroll e checkbox',
    description: 'registerMenu preserva side-scroll, checkbox, seleção e callbacks de mudança.',
    code: `pr_lib.registerMenu({
    id = 'vehicle_setup',
    title = 'Vehicle setup',
    position = 'top-left',
    options = {
        {
            label = 'Suspensão',
            values = { 'Comfort', 'Sport', 'Track' },
            defaultIndex = 2,
            args = { field = 'suspension' }
        },
        {
            label = 'Traction control',
            checked = true,
            args = { field = 'traction' }
        }
    },
    onSideScroll = function(index, scrollIndex, args)
        print('scroll', index, scrollIndex, args.field)
    end,
    onCheck = function(index, checked, args)
        print('check', index, checked, args.field)
    end,
    onSelected = function(index, value, args)
        print('selected', index, value)
    end,
    onClose = function(key)
        print('closed', key)
    end
}, function(index, scrollIndex, args, checked)
    print('confirmed', index, scrollIndex, checked)
end)

pr_lib.showMenu('vehicle_setup')`
  },
  {
    id: 'input',
    title: 'Input dialog',
    description: 'InputDialog recebe rows tipadas. O módulo atual serializa input, number, select, checkbox e propriedades de validação/pesquisa.',
    code: `local values = pr_lib.inputDialog('Criar garagem', {
    {
        type = 'input',
        label = 'Nome',
        placeholder = 'Garagem Central',
        required = true,
        minLength = 3,
        maxLength = 40
    },
    {
        type = 'number',
        label = 'Capacidade',
        default = 10,
        min = 1,
        max = 100,
        step = 1
    },
    {
        type = 'select',
        label = 'Categoria',
        searchable = true,
        options = {
            { value = 'public', label = 'Pública' },
            { value = 'job', label = 'Emprego' },
            { value = 'private', label = 'Privada' }
        }
    },
    {
        type = 'checkbox',
        label = 'Ativa',
        checked = true
    }
}, {
    size = 'lg',
    allowCancel = true
})

if values then
    print(json.encode(values))
end`
  },
  {
    id: 'alert-notify',
    title: 'Alert dialog + Notify',
    description: 'AlertDialog retorna confirm/cancel. Notify aceita título, descrição, tipo, duração, posição e ícone.',
    code: `local result = pr_lib.alertDialog({
    header = 'Confirmar remoção',
    content = 'Esta ação não pode ser desfeita.',
    centered = true,
    cancel = true,
    labels = {
        cancel = 'Voltar',
        confirm = 'Remover'
    },
    size = 'md'
})

if result == 'confirm' then
    pr_lib.Notify({
        title = 'Registro removido',
        description = 'A operação foi concluída.',
        type = 'success',
        duration = 5000,
        position = 'top-right',
        icon = 'check-circle'
    })
end`
  },
  {
    id: 'radial',
    title: 'Radial menu',
    description: 'Itens radiais podem apontar diretamente para callbacks ou abrir um menu radial registrado.',
    code: `pr_lib.addRadialItem({
    {
        id = 'vehicle',
        label = 'Veículo',
        icon = 'car-front-fill',
        menu = 'vehicle_radial'
    }
})

pr_lib.registerRadial({
    id = 'vehicle_radial',
    items = {
        {
            id = 'lock',
            label = 'Trancar',
            icon = 'lock-fill',
            onSelect = function()
                print('lock')
            end
        },
        {
            id = 'engine',
            label = 'Motor',
            icon = 'power',
            keepOpen = true,
            onSelect = function()
                print('engine')
            end
        }
    }
})`
  },
  {
    id: 'target',
    title: 'Target — entity + zone',
    description: 'O Target nativo aceita entidades, network IDs, modelos, globais e zonas. As opções usam groups, items, bones, canInteract e múltiplas formas de dispatch.',
    code: `pr_lib.target.addLocalEntity(ped, {
    {
        name = 'mechanic:inspect',
        label = 'Inspecionar veículo',
        icon = 'fa-solid fa-wrench',
        distance = 2.0,
        groups = {
            mechanic = 0
        },
        canInteract = function(entity, distance, coords, name)
            return DoesEntityExist(entity) and distance <= 2.0
        end,
        onSelect = function(data)
            print('entity', data.entity, 'distance', data.distance)
        end
    }
})

local zoneId = pr_lib.target.addBoxZone({
    name = 'dealership:desk',
    coords = vector3(-56.0, -1096.0, 26.4),
    size = vector3(2.0, 2.0, 2.0),
    rotation = 25.0,
    debug = false,
    options = {
        {
            name = 'dealership:open',
            label = 'Abrir concessionária',
            icon = 'fa-solid fa-car',
            onSelect = function()
                TriggerEvent('dealership:client:open')
            end
        }
    }
})`
  },
  {
    id: 'interact',
    title: 'Interact — world interaction',
    description: 'Interact mantém pontos persistentes no mundo, seleção por roda/setas e execução pela tecla configurável.',
    code: `pr_lib.interact.AddInteraction({
    id = 'workshop:bench',
    coords = vector3(-340.0, -136.0, 39.0),
    distance = 8.0,
    interactDst = 1.5,
    exclusive = false,
    showUI = true,
    options = {
        {
            name = 'workshop:repair',
            label = 'Reparar',
            icon = 'fa-solid fa-screwdriver-wrench',
            canInteract = function(entity, coords, args)
                return true
            end,
            action = function(entity, coords, args)
                print('repair at', coords)
            end
        },
        {
            name = 'workshop:inspect',
            label = 'Diagnosticar',
            icon = 'bi bi-activity',
            action = function(entity, coords, args)
                print('diagnostics')
            end
        }
    }
})`
  },
  {
    id: 'target-profile',
    title: 'Perfil visual do Target',
    description: 'O painel /pr_ui_admin > Target permite posição, olho, lista, fonte, cores, marcadores, efeitos e detecção de paredes.',
    code: `{
  "target": {
    "x": 50,
    "y": 50,
    "optionsY": 48.4,
    "offsetX": 24,
    "width": 200,
    "height": 29.3,
    "eyeIcon": "fa-solid fa-hand-pointer",
    "eyeSize": 25,
    "eyeScale": 1,
    "fontSize": 14.6,
    "color": "#fd983f",
    "hoverColor": "#ffffff",
    "markerIcon": "bi bi-record-circle",
    "markerTargetIcon": "bi bi-diamond",
    "markerEffect": "spin",
    "markerDistance": 5,
    "wallDetection": true,
    "wallRayFlags": 277
  }
}`
  },
  {
    id: 'interact-profile',
    title: 'Perfil visual do Interact',
    description: 'O Interact pode usar clean, blue_circle, green_square, glitch, circle, record-circle, crosshair, bullseye, geo-alt-fill, cursor-fill, diamond e obtaizen_ui.',
    code: `{
  "interact": {
    "style": "clean",
    "scale": 0.8,
    "fontSize": 14,
    "fontFamily": "inter",
    "fontBold": true,
    "keyBold": true,
    "optionWidth": 180,
    "optionHeight": 24,
    "optionGap": 2,
    "cleanKeySize": 18,
    "cleanTextColor": "#ffffff",
    "cleanHighlightColor": "#f2f2f3",
    "cleanIconColor": "#c8c8ce",
    "cleanKeyColor": "#f4f6f8",
    "cleanKeyTextColor": "#161616",
    "cleanBackgroundOpacity": 0,
    "wallDetection": true,
    "showUI": true,
    "disableOnDeath": true,
    "disableOnNuiFocus": true,
    "disableInVehicle": true,
    "disableWhenCuffed": true,
    "perspectiveEnabled": true,
    "perspectiveMaxAngle": 25,
    "perspectiveSensitivity": 1,
    "perspectiveDistance": 600,
    "perspectiveSmoothing": 120
  }
}`
  }
];

const UI_EXAMPLE_EN = {
  "profile": {
    "title": "Global visual configuration",
    "description": "Based on interface/data/config.json. PR Bridge centralizes the visual brand, color palette, and positioning of all interface components."
  },
  "context": {
    "title": "Rich context menu",
    "description": "registerContext supports metadata, progress, badges, keybindings, checked states, images, submenus, events, and local callbacks."
  },
  "list-menu": {
    "title": "Scrollable list menu and checkboxes",
    "description": "registerMenu supports side scrolling, checkboxes, selection, and change callbacks."
  },
  "input": {
    "title": "Input dialog",
    "description": "InputDialog accepts typed rows. The module serializes input, number, select, and checkbox fields with validation and search options."
  },
  "alert-notify": {
    "title": "Alert dialog and notifications",
    "description": "AlertDialog returns confirm/cancel. Notify accepts title, description, notification type, duration, position, and icon."
  },
  "radial": {
    "title": "Radial menu",
    "description": "Radial items can call callbacks directly or open a registered nested radial menu."
  },
  "target": {
    "title": "Target: entities and zones",
    "description": "The native Target supports entities, network IDs, models, global interactions, and zones. Options use groups, items, bones, canInteract, and multiple event dispatch modes."
  },
  "interact": {
    "title": "Interact: world interactions",
    "description": "Interact maintains persistent world interaction points with mouse-wheel/arrow selection and a configurable activation key."
  },
  "target-profile": {
    "title": "Target appearance settings",
    "description": "The /pr_ui_admin > Target panel controls placement, eye icon, options list, fonts, colors, markers, effects, and wall detection."
  },
  "interact-profile": {
    "title": "Interact appearance settings",
    "description": "Interact supports clean, blue_circle, green_square, glitch, circle, crosshair, bullseye, geo-alt-fill, cursor-fill, diamond, and obtaizen_ui visual styles."
  }
};

function parseSignature(signature) {
  const open = signature.indexOf('(');
  const close = signature.lastIndexOf(')');
  const name = open === -1 ? signature : signature.slice(0, open);
  const argsRaw = open === -1 || close < open ? '' : signature.slice(open + 1, close).trim();
  return { name, args: argsRaw ? argsRaw.split(',').map((arg) => arg.trim()).filter(Boolean) : [] };
}

function tagList(entry) {
  const explicit = (entry.tags || '').split(',').map((tag) => tag.trim().toLowerCase()).filter(Boolean);
  return Array.from(new Set([entry.module, entry.context, ...explicit])).filter(Boolean);
}

function isReturnFunction(signature) {
  const parsed = parseSignature(signature);
  const fn = parsed.name.split(/[.:]/).pop()?.toLowerCase() || '';
  return /^(get|fetch|find|search|read|load|resolve|list|has|can|is|await|request|query|single|scalar|insert|remember|call|create|exists|zoneexists)/.test(fn);
}


function sourceLink(entry) {
  const first = (entry.directory || '').split(';')[0].trim().replace(/^pr_bridge\//, '');
  if (!first || /[{}*]/.test(first) || !/^(bridge|imports|shared|interface|docs)\//.test(first)) return '';
  return 'https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/' + first;
}

const LUA_TOKENS = /(--[^\n]*|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b(?:local|function|if|then|else|elseif|end|return|true|false|nil|not|and|or|for|do|while|repeat|until|in)\b|\b\d+(?:\.\d+)?\b|\b(?:pr_lib|print|json|RegisterCommand|PlayerPedId)\b)/g;
function LuaExample({ code }) {
  const parts = [];
  let last = 0;
  for (const match of code.matchAll(LUA_TOKENS)) {
    const start = match.index ?? 0;
    if (start > last) parts.push(code.slice(last, start));
    const token = match[0];
    const kind = token.startsWith('--') ? 'comment'
      : token.startsWith("'") || token.startsWith('"') ? 'string'
      : /^\d/.test(token) ? 'number'
      : /^(pr_lib|print|json|RegisterCommand|PlayerPedId)$/.test(token) ? 'builtin'
      : 'keyword';
    parts.push(<span className={`bridge-lua-${kind}`} key={start}>{token}</span>);
    last = start + token.length;
  }
  if (last < code.length) parts.push(code.slice(last));
  return <code>{parts}</code>;
}

export default function PrBridgeLibrary({ locale = 'pt-BR' }) {
  const pt = locale === 'pt-BR';
  const [query, setQuery] = useState('');
  const [module, setModule] = useState('all');
  const [context, setContext] = useState('all');
  const [selectedTags, setSelectedTags] = useState([]);
  const [visibleCount, setVisibleCount] = useState(60);

  const availableTags = useMemo(() => {
    const count = new Map();
    for (const entry of PR_BRIDGE_API) {
      for (const tag of tagList(entry)) count.set(tag, (count.get(tag) || 0) + 1);
    }
    return Array.from(count.entries())
      .filter(([tag]) => !PR_BRIDGE_MODULES.includes(tag) && !['shared', 'client', 'server', 'client/server'].includes(tag))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 28);
  }, []);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PR_BRIDGE_API.filter((entry) => {
      if (module !== 'all' && entry.module !== module) return false;
      if (context !== 'all' && entry.context !== context) return false;
      const tags = tagList(entry);
      if (selectedTags.length && !selectedTags.every((tag) => tags.includes(tag))) return false;
      if (!q) return true;
      const haystack = [
        entry.signature,
        entry.detail,
        localizedDetail(entry, 'en-US'),
        entry.module,
        entry.context,
        entry.tags,
        entry.directory,
        entry.example
      ].filter(Boolean).join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }, [query, module, context, selectedTags]);

  useEffect(() => setVisibleCount(60), [query, module, context, selectedTags]);
  const visibleRows = rows.slice(0, visibleCount);

  const toggleTag = (tag) => {
    setSelectedTags((current) => current.includes(tag) ? current.filter((value) => value !== tag) : [...current, tag]);
  };

  return (
    <>
      <section id="doc-bridge-interfaces" data-doc-section="bridge-interfaces" className="documentation-section">
        <header>
          <span>09</span>
          <div>
            <small>{pt ? 'FERRAMENTAS DE INTERFACE' : 'INTERFACE TOOLKIT'}</small>
            <h2>{pt ? 'Menus, perfis visuais, Target e Interact com exemplos completos.' : 'Menus, visual profiles, Target and Interact with complete examples.'}</h2>
          </div>
        </header>
        <p className="documentation-lead">
          {pt
            ? 'Os exemplos abaixo usam os contratos atuais da interface nativa do PR Bridge e mostram como estruturar menus, formulários, perfil visual global, Target e Interact sem depender de uma UI externa.'
            : 'Examples below use the current native PR Bridge interface contracts and show how to structure menus, forms, global visual profiles, Target and Interact without an external UI.'}
        </p>

        <article className="bridge-ui-example">
          <h3>{pt ? 'Painel administrativo global — /pr_ui_admin' : 'Global administration panel — /pr_ui_admin'}</h3>
          <p>{pt ? 'A configuração é persistida em interface/data/config.json. O servidor valida permissões ACE (forge-core.admin, command.pr_ui_admin, pr_bridge.ui.admin ou group.admin), normaliza os valores, salva e publica a revisão. O painel rejeita revisões desatualizadas e limita requisições a intervalos de 250 ms.' : 'Configuration is persisted in interface/data/config.json. The server checks ACE permissions (forge-core.admin, command.pr_ui_admin, pr_bridge.ui.admin or group.admin), normalizes values, saves and publishes the revision. The panel rejects stale revisions and rate-limits requests to 250 ms intervals.'}</p>
          {[["Geral","General","branding.logoUrl; palette","Logo HTTP(S), cores globais e opacidade de superfície (0,15–1).","HTTP(S) logo, global colors and surface opacity (0.15–1)."],["Notificações","Notifications","layout.notify; components.notify; notifications.timer","Oito posições, cores próprias e temporizador.","Eight positions, component colors and timer."],["Progresso","Progress","layout.progressBar; progress","Estilo script/bar/circle; largura 240–960, altura 4–40, diâmetro 70–260; percentual, texto, cancelamento, decoração e modo contínuo.","Script/bar/circle style; width 240–960, height 4–40, diameter 70–260; percentage, label, cancel hint, decoration and continuous mode."],["Contexto","Context menu","layout.registerContext; menus.context","Esquerda/direita; cards ou compact.","Left/right; cards or compact."],["Lista","List menu","layout.registerMenu; menus.list","Esquerda/direita; cards ou compact.","Left/right; cards or compact."],["Radial","Radial","radial","wheel, arc, orbit, classic; cinco posições; tamanho 300–720, efeitos, rótulos e anel.","wheel, arc, orbit, classic; five positions; size 300–720, effects, labels and ring."],["Target","Target","target","Ícones Font Awesome/Bootstrap, posição X/Y, dimensões, escala, cores, marcadores, distância 1–25 e detecção de paredes.","Font Awesome/Bootstrap icons, X/Y placement, dimensions, scale, colors, markers, distance 1–25 and wall detection."],["Interact","Interact","interact","12 estilos, seis fontes, dimensões, contornos, cores, opacidade, perspectiva e bloqueios de interação.","12 styles, six fonts, dimensions, outlines, colors, opacity, perspective and interaction guards."],["Bubble","Bubble","bubble","Fundo, borda, texto, opacidade, largura, raio, cauda e tipografia.","Background, border, text, opacity, width, radius, tail and typography."],["Input Dialog","Input Dialog","layout.inputDialog; components.input","Esquerda/centro/direita; cores e fieldColor.","Left/center/right; colors and fieldColor."],["Alert Dialog","Alert Dialog","layout.alertDialog; components.alert","Esquerda/centro/direita e cores próprias.","Left/center/right and component colors."],["Text UI","Text UI","layout.showTextUI; components.textui","Quatro posições; cores da tecla e ícone.","Four positions; key and icon colors."],["Skill Check","Skill Check","layout.skillCheck; components.skill","Topo ou base central; needleColor.","Top or bottom center; needleColor."],["Metadata","Metadata","layout.metadata; components.metadata","Esquerda/direita e cores próprias.","Left/right and component colors."]].map(([name,en,key,desc,eng]) => <div key={key}><h4>{pt ? name : en}</h4><code>{key}</code><p>{pt ? desc : eng}</p></div>)}
          <a href="https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/interface/server/config.lua" target="_blank" rel="noreferrer">{pt ? 'Código-fonte da configuração' : 'Configuration source'}</a>
        </article>
        <article className="bridge-ui-example">
          <h3>{pt ? 'Global UI Studio — Galeria do painel' : 'Global UI Studio — Panel gallery'}</h3>
          <p>{pt ? 'Capturas do painel de personalização global. Selecione uma imagem disponível para abrir em tamanho original.' : 'Screenshots of the global customization panel. Select an available image to open it at full size.'}</p>
          <div className="bridge-ui-example-grid">
            {[["general","Geral","General","Logotipo, paleta e opacidade.","Logo, palette and opacity."],["notifications","Notificações","Notifications","Posição e indicador de duração.","Placement and duration indicator."],["progress","Progresso","Progress","Formato, dimensões e indicadores.","Format, dimensions and indicators."],["context","Menu de contexto","Context menu","Posição e modelo de cartões.","Placement and card layout."],["list","Menu de lista","List menu","Modelo compacto e posicionamento.","Compact layout and placement."],["target","Target","Target","Retícula, ícones, escala e distância.","Reticle, icons, scale and distance."],["interact","Interact","Interact","Modelos, dimensões e tipografia.","Styles, dimensions and typography."],["bubble","Balão","Bubble","Cores, bordas, cauda e tipografia.","Colors, borders, tail and typography."],["input","Input Dialog","Input Dialog","Posição e prévia do formulário.","Placement and form preview."],["alert","Alert Dialog","Alert Dialog","Posição e confirmação de ações.","Placement and action confirmation."],["textui","Text UI","Text UI","Posição dos avisos de interação.","Interaction prompt placement."],["skill","Skill Check","Skill Check","Posição e prévia do teste.","Placement and skill test preview."]].map(([id, name, en, desc, eng]) => {
              const images = import.meta.glob('./assets/pr-bridge-studio/*.webp', { eager: true, query: '?url', import: 'default' });
              const image = images['./assets/pr-bridge-studio/' + id + '.webp'];
              return <figure key={id} style={{ margin: 0, minWidth: 0 }}>
                {image && <a href={image} target="_blank" rel="noreferrer"><img src={image} alt={pt ? name : en} loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: 8 }} /></a>}
                <figcaption><h4>{pt ? name : en}</h4><p>{pt ? desc : eng}</p></figcaption>
              </figure>;
            })}
          </div>
        </article>
        <article className="bridge-ui-example">
          <h3>{pt ? 'Compatibilidade e roteamento de frameworks' : 'Framework compatibility and routing'}</h3>
          <p>{pt ? 'O dispatcher carrega o host ox_lib quando compatOx_lib está ativo; com compatFramework habilitado, carrega ESX, QB (salvo desativação explícita) e QBX quando o framework ativo é Forge. As chamadas compatíveis são encaminhadas aos serviços e adapters selecionados; não é necessário manter uma segunda base de jogadores. Operações de inventário dependem do adapter de inventário ativo. GetCompatibilityCapabilities informa disponibilidade e provider por operação. A compatibilidade não garante suporte a qualquer script: recursos, exports e contratos ausentes precisam de implementação específica.' : 'The dispatcher loads the ox_lib host when compatOx_lib is enabled; with compatFramework enabled it loads ESX, QB (unless explicitly disabled), and QBX when Forge is active. Compatible calls are routed to selected services and adapters without a second player store. Inventory operations depend on the selected inventory adapter. GetCompatibilityCapabilities reports availability and provider per operation. Compatibility is not universal: missing resources, exports and contracts require specific implementation.'}</p>
          <a href="https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/bridge/compat/framework/install.lua" target="_blank" rel="noreferrer">{pt ? 'Implementação do roteamento' : 'Routing implementation'}</a>
        </article>

        <div className="bridge-ui-example-grid">
          {UI_EXAMPLES.map((example) => (
            <article className="bridge-ui-example" key={example.id}>
              <div>
                <span>{example.id.replaceAll('-', ' ')}</span>
                <h3>{pt ? example.title : (UI_EXAMPLE_EN[example.id]?.title || example.title)}</h3>
                <p>{pt ? example.description : (UI_EXAMPLE_EN[example.id]?.description || example.description)}</p>
              </div>
              <pre><code>{example.code}</code></pre>
            </article>
          ))}
        </div>
      </section>

      <section id="doc-bridge-api" data-doc-section="bridge-api" className="documentation-section bridge-api-section">
        <header>
          <span>10</span>
          <div>
            <small>{pt ? 'CATÁLOGO DE FUNÇÕES' : 'FUNCTION CATALOG'} · v{PR_BRIDGE_SOURCE_VERSION}</small>
            <h2>{pt ? 'Catálogo pesquisável de todas as funções documentadas do PR Bridge.' : 'Searchable catalog of all documented PR Bridge functions.'}</h2>
          </div>
        </header>
        <p className="documentation-lead">
          {pt
            ? `${PR_BRIDGE_API_COUNT} funções estão indexadas. Pesquise pelo nome, descrição, tag, módulo, diretório ou trecho do exemplo; combine módulo, contexto e várias tags para chegar rapidamente à função desejada.`
            : `${PR_BRIDGE_API_COUNT} functions are indexed. Search by name, description, tag, module, directory or example text; combine module, context and multiple tags to narrow the result.`}
        </p>

        <div className="bridge-api-toolbar">
          <label className="bridge-api-search">
            <span>{pt ? 'Pesquisar' : 'Search'}</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={pt ? 'Ex.: vehicle, target, callback, player, metadata...' : 'e.g. vehicle, target, callback, player, metadata...'}
            />
          </label>

          <label>
            <span>{pt ? 'Módulo' : 'Module'}</span>
            <select value={module} onChange={(event) => setModule(event.target.value)}>
              <option value="all">{pt ? 'Todos os módulos' : 'All modules'}</option>
              {PR_BRIDGE_MODULES.map((item) => <option value={item} key={item}>{item}</option>)}
            </select>
          </label>

          <label>
            <span>{pt ? 'Contexto' : 'Context'}</span>
            <select value={context} onChange={(event) => setContext(event.target.value)}>
              <option value="all">{pt ? 'Todos' : 'All'}</option>
              <option value="shared">{pt ? 'compartilhado' : 'shared'}</option>
              <option value="client">{pt ? 'cliente' : 'client'}</option>
              <option value="server">{pt ? 'servidor' : 'server'}</option>
              <option value="client/server">{pt ? 'cliente/servidor' : 'client/server'}</option>
            </select>
          </label>

          <div className="bridge-api-count">
            <strong>{rows.length}</strong>
            <span>{pt ? 'resultados' : 'results'}</span>
          </div>
        </div>

        <div className="bridge-api-tags">
          <button className={!selectedTags.length ? 'active' : ''} onClick={() => setSelectedTags([])}>
            {pt ? 'Todas as tags' : 'All tags'}
          </button>
          {availableTags.map(([tag, count]) => (
            <button className={selectedTags.includes(tag) ? 'active' : ''} onClick={() => toggleTag(tag)} key={tag}>
              {tag}<small>{count}</small>
            </button>
          ))}
        </div>

        {selectedTags.length > 0 && (
          <div className="bridge-api-selected">
            <span>{pt ? 'Filtros ativos:' : 'Active filters:'}</span>
            {selectedTags.map((tag) => <button onClick={() => toggleTag(tag)} key={tag}>{tag} ×</button>)}
          </div>
        )}

        {!rows.length && (
          <div className="bridge-api-empty">{pt ? 'Nenhuma função encontrada com esses filtros.' : 'No functions match these filters.'}</div>
        )}

        <div className="bridge-api-list">
          {visibleRows.map((entry, index) => {
            const parsed = parseSignature(entry.signature);
            const tags = tagList(entry);
            return (
              <article className="bridge-api-card" key={`${entry.module}:${entry.context}:${entry.signature}:${index}`}>
                <div className="bridge-api-card-top">
                  <div>
                    <span>{entry.module}</span>
                    <code>{entry.signature}</code>
                  </div>
                  <b className={`context-${entry.context.replace('/', '-')}`}>{pt ? ({shared:'compartilhado',client:'cliente',server:'servidor','client/server':'cliente/servidor'}[entry.context] || entry.context) : entry.context}</b>
                </div>

                <p lang={locale}>{localizedDetail(entry, locale) || (pt ? 'Função disponível no contrato público do módulo.' : 'Function available in the module public contract.')}</p>

                <div className="bridge-api-card-tags">
                  {tags.slice(0, 12).map((tag) => (
                    <button onClick={() => toggleTag(tag)} key={tag}>{tag}</button>
                  ))}
                </div>

                <div className="bridge-api-meta">
                  <div>
                    <span>{pt ? 'Parâmetros' : 'Parameters'}</span>
                    <div className="bridge-api-parameters">{parsed.args.length ? parsed.args.map((arg, argIndex) => <div className="bridge-api-param" key={`${arg}-${argIndex}`}><code>{arg}</code><span lang={locale}>{parameterDescription(arg, locale)}</span></div>) : <em>{pt ? 'Sem parâmetros' : 'No parameters'}</em>}</div>
                  </div>
                  <div>
                    <span>{pt ? 'Retorno' : 'Return'}</span>
                    <p lang={locale}>{localizedReturnDescription(entry, locale)}</p>
                  </div>
                  {entry.directory && (
                    <div>
                      <span>{pt ? 'Arquivo de origem' : 'Source file'}</span>
                      {sourceLink(entry) ? <a href={sourceLink(entry)} target="_blank" rel="noreferrer"><code>{entry.directory}</code></a> : <code>{entry.directory}</code>}
                    </div>
                  )}
                </div>

                <div className="bridge-api-example">
                  <span>{pt ? 'Exemplo de construção e uso' : 'Construction and usage example'}</span>
                  <pre><LuaExample code={localizedExample(entry, locale)} /></pre>
                </div>
              </article>
            );
          })}
        </div>
        {visibleCount < rows.length && (
          <div className="bridge-api-more">
            <span>{pt ? `Exibindo ${Math.min(visibleCount, rows.length)} de ${rows.length} funções` : `Showing ${Math.min(visibleCount, rows.length)} of ${rows.length} functions`}</span>
            <button type="button" onClick={() => setVisibleCount(count => count + 60)}>
              {pt ? 'Mostrar mais 60 funções' : 'Show 60 more functions'}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
