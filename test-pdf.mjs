import fs from 'fs';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

async function test() {
    const data = new Uint8Array(fs.readFileSync('package.json')); // just any file, it will fail parsing but not worker setup if worker is ok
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
