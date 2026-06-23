import pypdf

def get_pdf_fields():
    pdf_path = r"C:\Users\Angela.Kim\Desktop\test gemini\Form\PSTW-DS01-A0.0-EN (Publication Feedback) 2023 03 22.pdf"
    reader = pypdf.PdfReader(pdf_path)
    fields = reader.get_fields()
    
    if not fields:
        print("No interactive form fields found in this PDF.")
        return
        
    print(f"Found {len(fields)} fields:")
    for field_name, field_info in fields.items():
        field_type = field_info.get('/FT', 'Unknown')
        field_val = field_info.get('/V', 'None')
        print(f"Field Name: {field_name} | Type: {field_type} | Value: {field_val}")

if __name__ == "__main__":
    get_pdf_fields()
