import * as pdfjsLib from 'pdfjs-dist';

if (typeof window !== 'undefined') {
  try {
    pdfjsLib.GlobalWorkerOptions.workerPort = new Worker(
      '/assets/resume/pdf.worker.min.mjs',
      { type: 'module' }
    );
  } catch {
    pdfjsLib.GlobalWorkerOptions.workerSrc = '/assets/resume/pdf.worker.min.mjs';
  }
}

export { pdfjsLib };
