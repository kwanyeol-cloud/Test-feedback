import os
import fitz  # PyMuPDF

def pdf_to_image():
    pdf_path = r"C:\Users\Angela.Kim\Desktop\test gemini\Form\PSTW-DS01-A0.0-EN (Publication Feedback) 2023 03 22.pdf"
    output_dir = "visualizations"
    os.makedirs(output_dir, exist_ok=True)
    
    print(f"Opening PDF: {pdf_path}")
    doc = fitz.open(pdf_path)
    print(f"Total pages: {len(doc)}")
    
    for i in range(len(doc)):
        page = doc[i]
        pix = page.get_pixmap(dpi=150) # render page to an image with 150 DPI
        output_path = os.path.join(output_dir, f"page_{i+1}.png")
        pix.save(output_path)
        print(f"Saved page {i+1} as image to: {output_path}")

if __name__ == "__main__":
    pdf_to_image()
