import React, { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router';
import { PDFDocument } from 'pdf-lib';
import { UploadCloud, File as FileIcon, X, Loader2, Download } from 'lucide-react';
import { useUsageTracking } from '../lib/useUsageTracking';
import { useAuth } from '../lib/AuthContext';

export const ToolPage: React.FC = () => {
  const { toolId } = useParams();
  const { user } = useAuth();
  const { checkAndRecordUsage } = useUsageTracking();
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultFilename, setResultFilename] = useState<string>('result.pdf');

  const handleFileDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFiles = (Array.from(e.dataTransfer.files) as File[]).filter(f => f.type === 'application/pdf' || f.type.startsWith('image/'));
    setFiles(prev => [...prev, ...droppedFiles]);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const processFiles = async () => {
    if (files.length === 0) return;
    
    // Check Auth and Usage
    const canProceed = await checkAndRecordUsage();
    if (!canProceed) return;

    setIsProcessing(true);
    setResultUrl(null);

    try {
      if (toolId === 'merge') {
        const mergedPdf = await PDFDocument.create();
        for (const file of files) {
          if (file.type !== 'application/pdf') continue;
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await PDFDocument.load(arrayBuffer);
          const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
          copiedPages.forEach(page => mergedPdf.addPage(page));
        }
        const mergedPdfBytes = await mergedPdf.save();
        const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setResultUrl(url);
        setResultFilename('merged.pdf');
      } else if (toolId === 'split') {
        const JSZip = (await import('jszip')).default;
        const zip = new JSZip();
        let pageCount = 0;
        
        for (const file of files) {
          if (file.type !== 'application/pdf') continue;
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await PDFDocument.load(arrayBuffer);
          const pageIndices = pdf.getPageIndices();
          
          for (const index of pageIndices) {
            const newPdf = await PDFDocument.create();
            const [copiedPage] = await newPdf.copyPages(pdf, [index]);
            newPdf.addPage(copiedPage);
            const pdfBytes = await newPdf.save();
            zip.file(`${file.name.replace('.pdf', '')}_page_${index + 1}.pdf`, pdfBytes);
            pageCount++;
          }
        }
        
        const zipContent = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(zipContent);
        setResultUrl(url);
        setResultFilename(`split-${pageCount}-pages.zip`);
      } else if (toolId === 'pdf-to-image') {
        const JSZip = (await import('jszip')).default;
        const zip = new JSZip();
        
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

        let imageCount = 0;
        
        for (const file of files) {
          if (file.type !== 'application/pdf') continue;
          const arrayBuffer = await file.arrayBuffer();
          const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
          const pdfDocument = await loadingTask.promise;
          
          for (let pageNum = 1; pageNum <= pdfDocument.numPages; pageNum++) {
            const page = await pdfDocument.getPage(pageNum);
            const viewport = page.getViewport({ scale: 2.0 });
            
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            if (!context) continue;
            
            canvas.height = viewport.height;
            canvas.width = viewport.width;
            
            // @ts-expect-error pdfjs-dist types mismatch
            await page.render({ canvasContext: context, viewport: viewport }).promise;
            
            const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
            if (blob) {
              zip.file(`${file.name.replace('.pdf', '')}_page_${pageNum}.jpg`, blob);
              imageCount++;
            }
          }
        }
        
        const zipContent = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(zipContent);
        setResultUrl(url);
        setResultFilename(`pdf-images-${imageCount}.zip`);
      } else if (toolId === 'image-to-pdf') {
        const pdf = await PDFDocument.create();
        for (const file of files) {
          if (!file.type.startsWith('image/')) continue;
          const arrayBuffer = await file.arrayBuffer();
          let image;
          try {
            if (file.type === 'image/jpeg') {
              image = await pdf.embedJpg(arrayBuffer);
            } else if (file.type === 'image/png') {
              image = await pdf.embedPng(arrayBuffer);
            } else {
              continue;
            }
          } catch (e) {
            console.error('Failed to embed image', e);
            continue;
          }
          
          const page = pdf.addPage([image.width, image.height]);
          page.drawImage(image, { x: 0, y: 0, width: image.width, height: image.height });
        }
        const pdfBytes = await pdf.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setResultUrl(url);
        setResultFilename('images.pdf');
      } else if (toolId === 'format-swap') {
        const JSZip = (await import('jszip')).default;
        const zip = new JSZip();
        let convertedCount = 0;

        for (const file of files) {
          if (!file.type.startsWith('image/')) continue;
          const blobUrl = URL.createObjectURL(file);
          const img = new Image();
          await new Promise((resolve, reject) => {
            img.onload = resolve;
            img.onerror = reject;
            img.src = blobUrl;
          });
          
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0);
            const targetFormat = 'image/webp';
            const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, targetFormat, 0.9));
            if (blob) {
              const nameParts = file.name.split('.');
              nameParts.pop();
              zip.file(`${nameParts.join('.')}.webp`, blob);
              convertedCount++;
            }
          }
          URL.revokeObjectURL(blobUrl);
        }

        const zipContent = await zip.generateAsync({ type: 'blob' });
        const url = URL.createObjectURL(zipContent);
        setResultUrl(url);
        setResultFilename(`converted-${convertedCount}-images.zip`);
      } else if (toolId === 'compress') {
        // Mock compression by re-saving via pdf-lib
        const compressedPdf = await PDFDocument.create();
        for (const file of files) {
          if (file.type !== 'application/pdf') continue;
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await PDFDocument.load(arrayBuffer);
          const copiedPages = await compressedPdf.copyPages(pdf, pdf.getPageIndices());
          copiedPages.forEach(page => compressedPdf.addPage(page));
        }
        const mergedPdfBytes = await compressedPdf.save();
        const blob = new Blob([mergedPdfBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setResultUrl(url);
        setResultFilename('compressed-mock.pdf');
      } else if (toolId === 'word-to-pdf') {
        alert('Word to PDF is not fully supported client-side without a backend. This is a mockup.');
        setResultUrl('');
      } else {
        alert('Tool processing mocked or not implemented yet.');
      }
    } catch (error) {
      console.error('Error processing files', error);
      alert('An error occurred while processing the files.');
    } finally {
      setIsProcessing(false);
    }
  };

  const toolTitles: Record<string, string> = {
    'merge': 'Merge PDF',
    'split': 'Split PDF',
    'compress': 'Compress PDF',
    'pdf-to-image': 'PDF to Image',
    'image-to-pdf': 'Image to PDF',
  };

  const title = toolId ? toolTitles[toolId] || 'Tool' : 'Tool';

  return (
    <div className="max-w-4xl mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">{title}</h1>
        <p className="text-slate-500 text-sm">Upload your files below to get started. Secure, fast, and local processing.</p>
      </div>

      {!user && (
        <div className="bg-indigo-50 border border-indigo-200 text-indigo-800 p-4 rounded-xl mb-6 flex justify-between items-center text-sm font-medium">
          <p>Please sign in to use the tools. You get 3 free uses per day!</p>
        </div>
      )}

      {resultUrl ? (
        <div className="bg-emerald-50 border border-emerald-200 p-10 rounded-xl text-center space-y-4">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <Download className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Processing Complete!</h2>
          <a 
            href={resultUrl} 
            download={resultFilename}
            className="inline-flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold text-sm hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            Download File
          </a>
          <div>
            <button 
              onClick={() => { setResultUrl(null); setFiles([]); }}
              className="text-slate-500 hover:text-slate-900 text-xs font-bold mt-2"
            >
              Start over
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm space-y-6">
          <div 
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:bg-slate-50 transition-colors"
          >
            <UploadCloud className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-slate-900 mb-1">Drag and drop files here</h3>
            <p className="text-slate-500 text-xs mb-5">or click to browse from your computer</p>
            <label className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm font-bold cursor-pointer hover:bg-indigo-700 transition-colors shadow-sm inline-block">
              Select Files
              <input type="file" multiple className="hidden" onChange={handleFileInput} accept=".pdf,image/*" />
            </label>
          </div>

          {files.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h4 className="font-bold text-sm text-slate-900 mb-3">Selected Files ({files.length})</h4>
              <ul className="space-y-2 mb-5">
                {files.map((file, idx) => (
                  <li key={idx} className="flex items-center justify-between bg-white p-2.5 rounded border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-2">
                      <FileIcon className="text-indigo-500 w-4 h-4" />
                      <span className="text-xs font-medium text-slate-700 truncate max-w-[200px] sm:max-w-md">{file.name}</span>
                    </div>
                    <button onClick={() => removeFile(idx)} className="text-slate-400 hover:text-red-500">
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="flex justify-end">
                <button 
                  onClick={processFiles}
                  disabled={isProcessing}
                  className="bg-indigo-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-indigo-700 disabled:opacity-50 transition-colors shadow-sm"
                >
                  {isProcessing && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isProcessing ? 'Processing...' : `Process ${files.length} files`}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
