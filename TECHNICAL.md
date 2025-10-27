# Documentação Técnica - Conversor de Imagens

## Arquitetura

### Stack Tecnológico

- **React 19**: Framework UI
- **TypeScript**: Tipagem estática
- **Vite**: Build tool e dev server
- **Tailwind CSS**: Estilização (via CDN)
- **heic2any**: Biblioteca para conversão HEIC/HEIF
- **JSZip**: Criação de arquivos ZIP

### Estrutura de Pastas

```
├── components/          # Componentes React
│   ├── icons/          # Ícones SVG
│   │   └── Icons.tsx
│   ├── ConvertButton.tsx
│   ├── FileList.tsx
│   ├── FormatSelector.tsx
│   ├── Header.tsx
│   ├── ImageUploader.tsx
│   └── Loader.tsx
├── services/           # Lógica de negócio
│   └── imageConverter.ts
├── public/             # Arquivos estáticos
├── App.tsx             # Componente principal
├── constants.ts        # Constantes da aplicação
├── types.ts            # Definições TypeScript
├── index.tsx           # Entry point
└── index.html          # HTML base

```

## Fluxo de Conversão

### 1. Upload de Arquivos

```typescript
// ImageUploader aceita qualquer arquivo de imagem
accept="image/*,.heic,.heif"
```

### 2. Detecção de HEIC

```typescript
const isHeic = 
  fileType === 'image/heic' || 
  fileType === 'image/heif' || 
  file.name.toLowerCase().endsWith('.heic') || 
  file.name.toLowerCase().endsWith('.heif');
```

### 3. Conversão HEIC

Para arquivos HEIC:
1. `heic2any` converte HEIC → PNG
2. Se formato destino é PNG, retorna direto
3. Senão, Canvas API converte PNG → formato destino

### 4. Conversão Outros Formatos

Para formatos padrão:
1. FileReader lê o arquivo
2. Image carrega a imagem
3. Canvas renderiza a imagem
4. toBlob() gera o arquivo no formato destino

## API Principal

### convertImage()

```typescript
convertImage(
  file: File, 
  toFormat: ConversionFormat
): Promise<{ blob: Blob, fileName: string }>
```

**Parâmetros:**
- `file`: Arquivo de imagem original
- `toFormat`: Formato de destino (PNG, JPEG, WEBP, GIF, BMP)

**Retorno:**
- `blob`: Blob da imagem convertida
- `fileName`: Nome sugerido para o arquivo

**Qualidade:**
- PNG: Sem perda (lossless)
- JPEG/WEBP: 95% de qualidade
- GIF/BMP: Padrão do navegador

## Tratamento de Transparência

```typescript
// Formatos sem transparência recebem fundo branco
if (toFormat.mimeType === 'image/jpeg' || toFormat.mimeType === 'image/bmp') {
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}
```

## Download em Lote

```typescript
// JSZip cria arquivo ZIP com todas as imagens
const zip = new JSZip();
for (const file of convertedFiles) {
  const blob = await fetch(file.url).then(r => r.blob());
  zip.file(file.fileName, blob);
}
const content = await zip.generateAsync({ type: "blob" });
```

## Gestão de Memória

### URLs de Objetos

```typescript
// Criar
const previewUrl = URL.createObjectURL(file);

// Limpar quando não precisar mais
URL.revokeObjectURL(previewUrl);
```

### Limpeza no Unmount

```typescript
// App.tsx limpa URLs ao remover arquivos
const handleClearAll = () => {
  files.forEach(f => URL.revokeObjectURL(f.previewUrl));
  convertedFiles.forEach(f => URL.revokeObjectURL(f.url));
  setFiles([]);
  setConvertedFiles([]);
};
```

## Tipos TypeScript

### ConversionFormat

```typescript
interface ConversionFormat {
  id: string;          // 'png', 'jpeg', etc.
  name: string;        // Nome para exibição
  mimeType: string;    // 'image/png', etc.
  extension: string;   // '.png', etc.
}
```

### AppFile

```typescript
interface AppFile {
  id: string;          // ID único
  file: File;          // Arquivo original
  previewUrl: string;  // URL para preview
}
```

### ConvertedFile

```typescript
interface ConvertedFile {
  id: string;          // ID único
  url: string;         // Blob URL
  fileName: string;    // Nome do arquivo convertido
  originalName: string; // Nome do arquivo original
}
```

## Limitações Conhecidas

1. **Tamanho de Arquivo**: Depende da memória do navegador
2. **Formatos GIF Animados**: Apenas primeiro frame é convertido
3. **Metadados EXIF**: Não são preservados
4. **Perfis de Cor**: Pode haver pequenas diferenças de cor

## Performance

### Otimizações

- Conversões paralelas com `Promise.all()`
- Canvas reutilizado para cada conversão
- Blobs criados sob demanda
- URLs revogadas após uso

### Benchmarks Típicos

- HEIC (5MB) → PNG: ~2-3s
- PNG (10MB) → JPEG: ~1-2s
- Lote de 10 imagens: ~5-10s

## Compatibilidade

### Navegadores Suportados

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Recursos Necessários

- Canvas API
- Blob API
- FileReader API
- Web Workers (futuro)

## Build e Deploy

### Desenvolvimento

```bash
npm run dev
```

### Produção

```bash
npm run build
```

Gera pasta `dist/` com:
- HTML, CSS, JS minificados
- Assets otimizados
- Source maps

### Deploy

Pode ser hospedado em qualquer servidor de arquivos estáticos:
- Vercel
- Netlify
- GitHub Pages
- Servidor próprio

## Melhorias Futuras

- [ ] Web Workers para conversões mais rápidas
- [ ] Suporte a GIF animado completo
- [ ] Preservação de metadados EXIF
- [ ] Redimensionamento de imagens
- [ ] Compressão ajustável
- [ ] Suporte a SVG
- [ ] Conversão em lote otimizada
- [ ] Preview antes da conversão
- [ ] Histórico de conversões

## Segurança

- ✅ Nenhum dado enviado para servidores
- ✅ Processamento 100% local
- ✅ Sem cookies ou tracking
- ✅ Sem requisitos de autenticação
- ✅ Open source

## Licença

MIT License - Uso livre para qualquer propósito.
