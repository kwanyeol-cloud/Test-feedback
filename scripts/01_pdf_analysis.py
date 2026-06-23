import os
import sys

def analyze_pdf():
    pdf_path = r"C:\Users\Angela.Kim\Desktop\test gemini\Form\PSTW-DS01-A0.0-EN (Publication Feedback) 2023 03 22.pdf"
    
    print(f"Checking PDF path: {pdf_path}")
    if not os.path.exists(pdf_path):
        print("Error: PDF file not found!")
        return

    # Try importing common PDF libraries
    libs = ['pypdf', 'pdfplumber', 'fitz', 'pdfminer']
    installed_libs = []
    for lib in libs:
        try:
            __import__(lib)
            installed_libs.append(lib)
        except ImportError:
            pass
            
    print(f"Installed PDF libraries: {installed_libs}")
    
    if not installed_libs:
        print("No PDF library installed.")
        return
        
    os.makedirs("intermediate_results", exist_ok=True)
    out_path = os.path.join("intermediate_results", "pdf_text.txt")
    
    if 'pypdf' in installed_libs:
        import pypdf
        reader = pypdf.PdfReader(pdf_path)
        print(f"Total Pages: {len(reader.pages)}")
        with open(out_path, "w", encoding="utf-8-sig") as f:
            f.write(f"Total Pages: {len(reader.pages)}\n")
            for i, page in enumerate(reader.pages):
                f.write(f"\n--- Page {i+1} ---\n")
                f.write(page.extract_text() or "")
        print(f"Extraction successful. Saved to {out_path}")
    elif 'pdfplumber' in installed_libs:
        import pdfplumber
        with pdfplumber.open(pdf_path) as pdf:
            print(f"Total Pages: {len(pdf.pages)}")
            with open(out_path, "w", encoding="utf-8-sig") as f:
                f.write(f"Total Pages: {len(pdf.pages)}\n")
                for i, page in enumerate(pdf.pages):
                    f.write(f"\n--- Page {i+1} ---\n")
                    f.write(page.extract_text() or "")
        print(f"Extraction successful. Saved to {out_path}")

if __name__ == "__main__":
    analyze_pdf()
