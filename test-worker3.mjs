import * as fs from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createRequire } from 'module';
import { pathToFileURL } from 'url';

const require = createRequire(import.meta.url);
const workerPath = require.resolve('pdfjs-dist/legacy/build/pdf.worker.mjs');

// Convert absolute path to file:// URL
pdfjsLib.GlobalWorkerOptions.workerSrc = pathToFileURL(workerPath).href;

console.log('Worker src set to:', pdfjsLib.GlobalWorkerOptions.workerSrc);

async function test() {
    const data = new Uint8Array(fs.readFileSync('package.json'));
    try {
        const loadingTask = pdfjsLib.getDocument({
            data,
            disableFontFace: true,
            verbosity: 0
        });
        await loadingTask.promise;
        console.log("Success");
    } catch (e) {
        if (e.message.includes("Invalid PDF structure")) {
            console.log("Worker initialized successfully. PDF is just invalid.");
        } else {
            console.error("Error:", e.message);
        }
    }
}
test();
