import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const workerPath = require.resolve('pdfjs-dist/legacy/build/pdf.worker.mjs');
console.log('Worker path:', workerPath);

pdfjsLib.GlobalWorkerOptions.workerSrc = workerPath;

console.log('Worker src set to:', pdfjsLib.GlobalWorkerOptions.workerSrc);
