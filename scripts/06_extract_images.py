import fitz  # PyMuPDF
import os

def extract_pdf_images():
    pdf_path = r"C:\Users\Angela.Kim\Desktop\test gemini\Form\PSTW-DS01-A0.0-EN (Publication Feedback) 2023 03 22.pdf"
    output_dir = "visualizations"
    os.makedirs(output_dir, exist_ok=True)
    
    doc = fitz.open(pdf_path)
    image_count = 0
    
    for page_num in range(len(doc)):
        page = doc[page_num]
        image_list = page.get_images(full=True)
        print(f"Page {page_num+1} contains {len(image_list)} images.")
        
        for img_idx, img_info in enumerate(image_list):
            xref = img_info[0]
            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            image_ext = base_image["ext"]
            
            output_path = os.path.join(output_dir, f"extracted_img_{page_num+1}_{img_idx+1}.{image_ext}")
            with open(output_path, "wb") as f:
                f.write(image_bytes)
            print(f"Saved extracted image to: {output_path}")
            image_count += 1
            
    print(f"Total extracted images: {image_count}")

if __name__ == "__main__":
    extract_pdf_images()
