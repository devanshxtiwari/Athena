import { pdfToPng } from 'pdf-to-png-converter';

export async function convertPdfToImages(pdfBuffer: Buffer): Promise<Buffer[]> {
    console.log(`Starting PDF to Image conversion using pdf-to-png-converter...`);

    try {
        const pngPages = await pdfToPng(pdfBuffer.buffer as ArrayBufferLike, {
            viewportScale: 2.0, // Scale for better clarity (approx 1500px width on standard A4)
        });

        console.log(`PDF successfully converted to ${pngPages.length} images.`);

        // map to Buffers
        return pngPages.map((page) => {
            if (!page.content) {
                throw new Error(`Failed to convert page ${page.pageNumber}`);
            }
            return page.content;
        });
    } catch (err: any) {
        console.error("PDF to PNG conversion failed:", err);
        throw err;
    }
}
