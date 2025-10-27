import express from 'express';
import multer from 'multer';
import convert from 'heic-convert';
import cors from 'cors';
import { promisify } from 'util';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

// Enable CORS para o frontend acessar
app.use(cors());

// Rota de conversão HEIC
app.post('/convert-heic', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo enviado' });
    }

    console.log(`🔄 Convertendo: ${req.file.originalname} (${(req.file.size / 1024 / 1024).toFixed(2)}MB)`);

    const outputBuffer = await convert({
      buffer: req.file.buffer,
      format: 'PNG',
      quality: 1
    });

    console.log(`✅ Convertido com sucesso: ${req.file.originalname}`);

    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', `attachment; filename="${req.file.originalname.replace(/\.heic$/i, '.png')}"`);
    res.send(Buffer.from(outputBuffer));

  } catch (error) {
    console.error('❌ Erro na conversão:', error);
    res.status(500).json({ 
      error: 'Falha na conversão', 
      details: error.message 
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor de conversão HEIC rodando!' });
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`🚀 Servidor de conversão HEIC rodando em http://localhost:${PORT}`);
  console.log(`📡 Endpoint: POST http://localhost:${PORT}/convert-heic`);
});
