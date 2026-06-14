export class Document {
  private readonly document: string;

  constructor(document: string) {
    const cleanDocument = document.replace(/\D/g, "");

    if (cleanDocument.length !== 11 && cleanDocument.length !== 14) {
      throw new Error("Documento inválido. Informe CPF ou CNPJ.");
    }

    this.document = cleanDocument;
  }

  get value(): string {
    return this.document;
  }
}