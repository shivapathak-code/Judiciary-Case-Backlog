import { PDFParse } from "pdf-parse";

const extractPdfText = async (buffer) => {
  try {
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    return result.text;
  } catch (error) {
    throw new Error(`Failed to extract PDF text: ${error.message}`);
  }
};

export default extractPdfText;