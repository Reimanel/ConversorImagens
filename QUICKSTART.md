# 🚀 Guia Rápido - Conversor de Imagens

## Início Rápido

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor
npm run dev

# 3. Abrir no navegador
http://localhost:3000
```

## Como Usar

### Converter HEIC para PNG/JPEG

1. Arraste suas fotos HEIC (iPhone) para a área de upload
2. Escolha PNG ou JPEG como formato de saída
3. Clique em "Converter Imagens"
4. Baixe as imagens convertidas

### Conversão em Lote

1. Selecione múltiplas imagens (Ctrl+Click ou arrastar pasta)
2. Escolha o formato desejado
3. Converta
4. Clique em "Baixar Tudo" para baixar um ZIP

### Formatos Aceitos

**Entrada:** HEIC, HEIF, PNG, JPG, JPEG, WEBP, GIF, BMP
**Saída:** PNG, JPEG, WEBP, GIF, BMP

## Características Especiais

✅ **Sem Internet**: Funciona offline após carregar
✅ **Privado**: Nada sai do seu computador
✅ **Ilimitado**: Sem restrições de quantidade ou tamanho
✅ **Rápido**: Processamento local no navegador

## Comandos NPM

```bash
npm run dev      # Servidor de desenvolvimento (porta 3000)
npm run build    # Build para produção
npm run preview  # Preview do build
```

## Solução Rápida de Problemas

**Erro ao converter HEIC?**
- Arquivo pode estar corrompido
- Tente converter um de cada vez

**Aplicativo lento?**
- Muitas imagens grandes de uma vez
- Converta em lotes menores

**Sem espaço/memória?**
- Clique em "Limpar Tudo" entre conversões
- Feche outras abas do navegador

## Tecnologias

- React 19 + TypeScript
- heic2any (conversão HEIC)
- JSZip (download em lote)
- Tailwind CSS (estilo)

## Dicas

💡 HEIC → PNG mantém qualidade máxima
💡 HEIC → JPEG reduz tamanho do arquivo
💡 Use "Baixar Tudo" para economizar tempo
💡 Arquivos mantêm nomes originais

---

**Desenvolvido para ser simples, rápido e privado!** 🎉
