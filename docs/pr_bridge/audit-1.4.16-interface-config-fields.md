# PR Bridge 1.4.16 — Configuração visual / Visual configuration

Fonte / Source: [interface/server/config.lua](https://github.com/Pierremoraes-ofc/pr_bridge/blob/main/interface/server/config.lua), blob `7453356066b43fb9a37c8d1faec5603e3783f786`.

## PT-BR

Referência literal dos valores padrão, opções sugeridas e intervalos do Studio. Cada chave qualificada pela seção identifica um campo, não uma assinatura adicional. O serviço sanitiza a configuração completa antes de gravar. Os limites numéricos são inclusivos; as opções de ícones sugeridas não esgotam os padrões aceitos. A ausência da seção radial seleciona classic; os aliases antigos gold_circle e green_obtaizen são convertidos em blue_circle e obtaizen_ui. Consulte [contratos do servidor](audit-1.4.16-interface-server-config.md) para permissões, callbacks e retornos. Não confundir com PR Animate Config.

## EN-US

Literal reference for default values, suggested options and Studio ranges. Each section-qualified key identifies a field, not an additional callable signature. The service sanitizes the entire configuration before saving. Numeric bounds are inclusive; suggested icon options do not exhaust accepted patterns. An absent radial section selects classic; legacy gold_circle and green_obtaizen aliases map to blue_circle and obtaizen_ui. See [server contracts](audit-1.4.16-interface-server-config.md) for permissions, callbacks and returns. Not PR Animate Config.

## Defaults, choices and ranges / Padrões, opções e intervalos

```lua
local defaults = {
    branding = { logoUrl = "" },
    palette = {
        primary = "#ff7a1a",
        primaryHover = "#ff8c2a",
        success = "#10b981",
        warning = "#f59e0b",
        error = "#ef4444",
        info = "#3b82f6",
        text = "#ffffff",
        textMuted = "#8e8e9f",
        surface = "#0c0c0f",
        surfaceOpacity = 0.82,
        border = "#2d2d35",
    },
    layout = {
        registerContext = "right",
        metadata = "right",
        alertDialog = "center",
        inputDialog = "center",
        registerMenu = "right",
        notify = "top-right",
        progressBar = "bottom-center",
        skillCheck = "bottom-center",
        showTextUI = "right-center",
    },
    components = {},
    radial = { model = "wheel", position = "center", size = 500, effects = true, labels = true, ring = true },
    progress = { style = "script", width = 720, height = 14, diameter = 132, percent = true, label = true,
        cancelHint = true, decoration = true, continuous = false },
    notifications = { timer = true },
    menus = { context = "cards", list = "compact" },
    target = {
        x = 50.0,
        y = 50.0,
        optionsY = 48.4,
        offsetX = 24.0,
        width = 200.0,
        height = 29.33,
        eyeSize = 36.0,
        eyeScale = 1.0,
        eyeIcon = "fa-solid fa-eye",
        scale = 1.0,
        fontSize = 14.67,
        color = "#cfd2da",
        hoverColor = "#ffffff",
        eyeColor = "#000000",
        background = "#141414",
        hoverBackground = "#1e1e1e",
        backgroundOpacity = 0.70,
        backgroundFade = 0.60,
        markerColor = "#9b9b9b",
        markerHoverColor = "#6287ec",
        markerOpacity = 0.69,
        markerIcon = "bi bi-circle",
        markerTargetIcon = "bi bi-record-circle",
        markerChangeOnTarget = true,
        markerDistance = 5.0,
        markerSize = 30.0,
        markerScale = 1.0,
        markerTargetScale = 1.0,
        markerEffect = "pulse-glow",
        markerEffectSpeed = 1.2,
        markerEffectStrength = 1.25,
        wallDetection = true,
        wallRayFlags = 277,
    },
    interact = {
        style = "obtaizen_ui",
        scale = 1.0, pinSize = 32.0, keySize = 38.0, bulletSize = 17.0,
        optionWidth = 180.0, optionHeight = 30.0, optionGap = 3.0, fontSize = 14.0,
        fontFamily = "inter", fontBold = false, keyBold = true, iconBold = false,
        textOutline = false, textOutlineColor = "#000000", textOutlineWidth = 1.0,
        iconOutline = false, iconOutlineColor = "#000000", iconOutlineWidth = 1.0,
        perspectiveEnabled = false, perspectiveMaxAngle = 25.0, perspectiveSensitivity = 1.0,
        perspectiveDistance = 600.0, perspectiveSmoothing = 120.0,
        cleanKeySize = 18.0, cleanTextColor = "#ffffff", cleanHighlightColor = "#ffb347",
        cleanIconColor = "#ffb347", cleanKeyColor = "#f4f6f8", cleanKeyTextColor = "#161616",
        cleanBackgroundColor = "#10141b", cleanBackgroundOpacity = 0,
        pinOpacity = 1, keyOpacity = 1, selectedOpacity = 1, unselectedOpacity = 1, textOpacity = 1, secondaryOpacity = 1,
        secondaryColor = "#00ffff", pinColor = "#7656ff", keyColor = "#7656ff", selectedColor = "#7656ff",
        unselectedColor = "#777777", textColor = "#ffffff", backgroundOpacity = 0.92,
        wallDetection = true, wallRayFlags = 277,
        showUI = true,
        disableOnDeath = true, disableOnNuiFocus = true, disableInVehicle = true, disableWhenCuffed = true,
    },
    bubble = {
        background = "#ffffff", backgroundOpacity = 0.96,
        border = "#222222", borderOpacity = 0.92, text = "#161616",
        minWidth = 100.0, maxWidth = 300.0, borderWidth = 2.0,
        radius = 18.0, tailSize = 16.0, fontSize = 11.0, titleSize = 12.0,
    },
}

local allowedInteractStyles = {
    clean = true,
    blue_circle = true, circle=true, ["record-circle"]=true, crosshair=true, bullseye=true, ["geo-alt-fill"]=true, ["cursor-fill"]=true, diamond=true, green_square = true, glitch = true,
    obtaizen_ui = true,
}

local allowedInteractFonts = {
    inter = true, nunito = true, ["space-grotesk"] = true,
    ["jetbrains-mono"] = true, arial = true, system = true,
}


local allowedLayout = {
    registerContext = { left = true, right = true },
    metadata = { left = true, right = true },
    alertDialog = { left = true, center = true, right = true },
    inputDialog = { left = true, center = true, right = true },
    registerMenu = { left = true, right = true },
    notify = {
        ["top-left"] = true, ["top-center"] = true, ["top-right"] = true,
        ["center-left"] = true, ["center-right"] = true,
        ["bottom-left"] = true, ["bottom-center"] = true, ["bottom-right"] = true,
    },
    progressBar = { ["top-center"] = true, ["bottom-center"] = true, center = true },
    skillCheck = { ["top-center"] = true, ["bottom-center"] = true },
    showTextUI = {
        ["left-center"] = true, ["right-center"] = true,
        ["top-center"] = true, ["bottom-center"] = true,
    },
}

local allowedTargetIcons = {
    ["fa-solid fa-eye"] = true,
    ["fa-solid fa-crosshairs"] = true,
    ["fa-solid fa-bullseye"] = true,
    ["fa-solid fa-location-crosshairs"] = true,
    ["fa-solid fa-hand-pointer"] = true,
    ["fa-solid fa-circle-dot"] = true,
}

local allowedMarkerIcons = {
    ["bi bi-circle"] = true, ["bi bi-record-circle"] = true,
    ["bi bi-crosshair"] = true, ["bi bi-bullseye"] = true,
    ["bi bi-geo-alt-fill"] = true, ["bi bi-cursor-fill"] = true,
    ["bi bi-diamond"] = true,
}

local allowedMarkerEffects = {
    none = true, pulse = true, ["pulse-glow"] = true, spin = true, breathe = true,
}

local studioRanges = {
    target = {
        x = { 0, 100 }, y = { 0, 100 }, optionsY = { 0, 100 }, offsetX = { -500, 500 },
        width = { 80, 800 }, height = { 18, 100 }, eyeSize = { 12, 120 }, eyeScale = { 0.25, 3 },
        scale = { 0.25, 3 }, fontSize = { 8, 40 }, backgroundOpacity = { 0, 1 },
        backgroundFade = { 0, 1 }, markerOpacity = { 0, 1 }, markerDistance = { 1, 25 },
        markerSize = { 12, 96 }, markerScale = { 0.25, 3 }, markerTargetScale = { 0.25, 3 },
        markerEffectSpeed = { 0.25, 5 }, markerEffectStrength = { 1, 2 }, wallRayFlags = { 1, 511 },
    },
    interact = {
        pinOpacity = {0,1}, keyOpacity = {0,1}, selectedOpacity = {0,1}, unselectedOpacity = {0,1}, textOpacity = {0,1}, secondaryOpacity = {0,1},
        scale = { 0.25, 3 }, pinSize = { 10, 120 }, keySize = { 10, 120 }, bulletSize = { 8, 60 },
        optionWidth = { 80, 600 }, optionHeight = { 18, 80 }, optionGap = { 0, 30 }, fontSize = { 8, 36 },
        backgroundOpacity = { 0, 1 }, wallRayFlags = { 1, 511 },
        cleanKeySize = { 10, 48 }, cleanBackgroundOpacity = { 0, 1 },
        textOutlineWidth = { 0, 3 }, iconOutlineWidth = { 0, 3 },
        perspectiveMaxAngle = { 0, 35 }, perspectiveSensitivity = { 0.1, 3 },
        perspectiveDistance = { 250, 2000 }, perspectiveSmoothing = { 0, 400 },
    },
    bubble = {
        backgroundOpacity = { 0, 1 }, borderOpacity = { 0, 1 }, minWidth = { 80, 400 },
        maxWidth = { 140, 800 }, borderWidth = { 0, 8 }, radius = { 0, 60 },
        tailSize = { 8, 40 }, fontSize = { 8, 28 }, titleSize = { 8, 32 },
    },
}

```

## Coverage / Cobertura

Static field inventory tied to the source blob above; no new callable signatures counted. Field-level semantic descriptions and public website integration remain pending. / Inventário estático de campos vinculado ao blob acima; nenhuma nova assinatura invocável contabilizada. Descrições semânticas individuais e integração ao site público pendentes.
