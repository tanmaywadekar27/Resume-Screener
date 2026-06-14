import * as pdfjsLib from 'pdfjs-dist';
// Using Vite's URL import to serve the local worker file from node_modules avoiding CDN 404s
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function extractTextFromPDF(file: File): Promise<string> {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';
        
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const items = textContent.items as any[];
            const pageText = items.map((item) => item.str).join(' ');
            fullText += pageText + '\n';
        }
        
        return fullText;
    } catch (e) {
        console.error("PDF Parsing error: ", e);
        throw new Error("Failed to extract text from the provided PDF.");
    }
}
