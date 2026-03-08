declare module 'pdf-img-convert' {
    export interface PdfConvertConfig {
        width?: number;
        height?: number;
        page_numbers?: number[];
        base64?: boolean;
        scale?: number;
        outputFormat?: string;
        outputExtension?: string;
    }

    export function convert(
        pdf: string | Uint8Array | Buffer,
        config?: PdfConvertConfig
    ): Promise<Uint8Array[] | string[]>;
}
