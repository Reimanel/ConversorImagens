import React, { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { FormatSelector } from './components/FormatSelector';
import { FileList } from './components/FileList';
import { ConvertButton } from './components/ConvertButton';
import { convertImage } from './services/imageConverter';
import type { ConversionFormat, AppFile, ConvertedFile } from './types';
import { SUPPORTED_FORMATS } from './constants';
import JSZip from 'jszip';

const App: React.FC = () => {
  const [files, setFiles] = useState<AppFile[]>([]);
  const [convertedFiles, setConvertedFiles] = useState<ConvertedFile[]>([]);
  const [outputFormat, setOutputFormat] = useState<ConversionFormat | null>(null);
  const [isConverting, setIsConverting] = useState(false);
  const [error, setError] = useState<string | null>(null);


  const handleFilesSelected = (selectedFiles: File[]) => {
    const newAppFiles: AppFile[] = selectedFiles.map(file => ({
      id: `${file.name}-${file.lastModified}-${file.size}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));
    setFiles(prevFiles => [...prevFiles, ...newAppFiles]);
    setConvertedFiles([]); // Clear previous conversions when new files are added
    setError(null);
  };

  const handleRemoveFile = (id: string) => {
    setFiles(prevFiles => prevFiles.filter(f => f.id !== id));
  };
  
  const handleRemoveConvertedFile = (id: string) => {
    setConvertedFiles(prevFiles => prevFiles.filter(f => f.id !== id));
  };

  const handleClearAll = () => {
    files.forEach(f => URL.revokeObjectURL(f.previewUrl));
    convertedFiles.forEach(f => URL.revokeObjectURL(f.url));
    setFiles([]);
    setConvertedFiles([]);
    setOutputFormat(null);
    setError(null);
  };

  const handleConvert = useCallback(async () => {
    if (!outputFormat || files.length === 0) {
      setError("Por favor, selecione os arquivos e o formato de saída.");
      return;
    }

    setIsConverting(true);
    setError(null);
    setConvertedFiles([]);

    const conversionPromises = files.map(appFile =>
      convertImage(appFile.file, outputFormat)
        .then(result => ({ 
            ...result, 
            status: 'fulfilled' as const,
            id: appFile.id,
            originalName: appFile.file.name
        }))
        .catch(error => ({
            status: 'rejected' as const,
            id: appFile.id,
            originalName: appFile.file.name,
            reason: error instanceof Error ? error : new Error(String(error))
        }))
    );

    const results = await Promise.all(conversionPromises);
    
    const successfulConversions: ConvertedFile[] = [];
    const conversionErrors: string[] = [];

    results.forEach(result => {
      if (result.status === 'fulfilled') {
        successfulConversions.push({
          id: result.id,
          url: URL.createObjectURL(result.blob),
          fileName: result.fileName,
          originalName: result.originalName,
        });
      } else {
        console.error(`Conversion failed for ${result.originalName}:`, result.reason);
        conversionErrors.push(`- ${result.originalName}: ${result.reason.message}`);
      }
    });

    if (conversionErrors.length > 0) {
        setError(`Alguns arquivos não puderam ser convertidos:\n${conversionErrors.join('\n')}`);
    }

    console.log('✅ Conversão concluída!', {
        total: results.length,
        sucesso: successfulConversions.length,
        erros: conversionErrors.length
    });

    setConvertedFiles(successfulConversions);
    setIsConverting(false);
  }, [files, outputFormat]);
  
  const handleDownloadAll = async () => {
    if (convertedFiles.length === 0) return;
    const zip = new JSZip();
    
    for (const file of convertedFiles) {
        const response = await fetch(file.url);
        const blob = await response.blob();
        zip.file(file.fileName, blob);
    }

    const content = await zip.generateAsync({ type: "blob" });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(content);
    link.download = "converted_images.zip";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  const canConvert = useMemo(() => {
    return files.length > 0 && outputFormat !== null;
  }, [files, outputFormat]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-300 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <Header onClearAll={handleClearAll} showClear={files.length > 0 || convertedFiles.length > 0} />
        <main className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-semibold text-sky-400 mb-4">1. Fazer Upload das Imagens</h2>
                <ImageUploader onFilesSelected={handleFilesSelected} />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-sky-400 mb-4">2. Escolher Formato de Saída</h2>
                <FormatSelector
                  formats={SUPPORTED_FORMATS}
                  selectedFormat={outputFormat}
                  onSelectFormat={setOutputFormat}
                />
              </div>
              <div className="space-y-4">
                <ConvertButton
                    isConverting={isConverting}
                    onClick={handleConvert}
                    disabled={!canConvert || isConverting}
                />
              </div>
            </div>
            <div className="space-y-8">
                <FileList
                    files={files}
                    convertedFiles={convertedFiles}
                    onRemoveFile={handleRemoveFile}
                    onRemoveConvertedFile={handleRemoveConvertedFile}
                    onDownloadAll={handleDownloadAll}
                />
            </div>
          </div>
          {error && <div className="text-left text-red-400 mt-4 p-4 bg-red-500/10 rounded-lg whitespace-pre-wrap">{error}</div>}
        </main>
      </div>
    </div>
  );
};

export default App;