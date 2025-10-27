# 📦 Dependências do Projeto

## Pacotes de Produção

### heic2any (^0.0.4)
**Função:** Conversão de arquivos HEIC/HEIF para formatos web padrão
**Por quê:** Fotos do iPhone/iPad usam formato HEIC que navegadores não suportam nativamente
**Tamanho:** ~50KB
**Licença:** MIT
**Site:** https://github.com/alexcorvi/heic2any

### jszip (^3.10.1)
**Função:** Criar arquivos ZIP no navegador
**Por quê:** Permite baixar múltiplas imagens convertidas de uma vez
**Tamanho:** ~100KB
**Licença:** MIT / GPLv3
**Site:** https://stuk.github.io/jszip/

### react (^19.2.0)
**Função:** Biblioteca UI
**Por quê:** Framework moderno para construir interfaces
**Tamanho:** ~130KB
**Licença:** MIT

### react-dom (^19.2.0)
**Função:** Renderização React no DOM
**Por quê:** Necessário para React funcionar no navegador
**Tamanho:** ~130KB
**Licença:** MIT

### tailwindcss (^4.1.16)
**Função:** Framework CSS utility-first
**Por quê:** Estilização rápida e responsiva (usado via CDN no HTML)
**Licença:** MIT

### libheif-js (^1.19.8)
**Função:** Decodificador HEIF/HEIC alternativo
**Por quê:** Backup caso heic2any falhe
**Status:** Instalado mas não usado ativamente
**Licença:** LGPL

## Pacotes de Desenvolvimento

### @vitejs/plugin-react (^5.0.0)
**Função:** Plugin Vite para React
**Por quê:** Habilita Fast Refresh e JSX

### typescript (~5.8.2)
**Função:** Compilador TypeScript
**Por quê:** Tipagem estática e melhor DX

### vite (^6.2.0)
**Função:** Build tool e dev server
**Por quê:** Extremamente rápido, HMR instantâneo

### @types/node (^22.14.0)
**Função:** Tipos TypeScript para Node.js
**Por quê:** Autocompletar e validação de tipos

## Tamanho Total

**Produção (bundle):** ~350KB (minificado + gzip)
**node_modules:** ~180MB
**Build final:** ~500KB

## Alternativas Consideradas

### Para Conversão HEIC
- ❌ **libheif.js** - Mais complexo, requer WASM
- ✅ **heic2any** - Simples, puro JS, confiável

### Para ZIP
- ❌ **fflate** - Mais rápido mas menos recursos
- ✅ **JSZip** - Maduro, bem documentado

### Para UI
- ❌ **Vue/Svelte** - Igualmente bons
- ✅ **React** - Mais familiar, ecosistema maior

## Atualizações

Para atualizar dependências:

```bash
# Ver dependências desatualizadas
npm outdated

# Atualizar tudo (com cuidado!)
npm update

# Atualizar específico
npm install heic2any@latest
```

## Segurança

Todos os pacotes são auditados regularmente:

```bash
npm audit
```

Atualmente: **0 vulnerabilidades** ✅

## CDNs Usados

### Tailwind CSS
```html
<script src="https://cdn.tailwindcss.com"></script>
```

**Por quê usar CDN?**
- Mais rápido para desenvolvimento
- Sem necessidade de build CSS
- Funciona offline após primeiro carregamento

**Alternativa offline:** Compilar Tailwind localmente (ver TECHNICAL.md)

## Licenças

Todas as dependências usam licenças permissivas:
- MIT (maioria)
- ISC
- Apache 2.0

**Este projeto:** MIT License

---

**Última atualização:** Outubro 2025
