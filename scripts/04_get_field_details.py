import pypdf

def get_field_details():
    pdf_path = r"C:\Users\Angela.Kim\Desktop\test gemini\Form\PSTW-DS01-A0.0-EN (Publication Feedback) 2023 03 22.pdf"
    reader = pypdf.PdfReader(pdf_path)
    fields = reader.get_fields()
    
    if not fields:
        print("No fields found.")
        return
        
    for name, field in fields.items():
        # Print keys of the field dictionary to see what info we can extract
        ft = field.get('/FT', '')
        t = field.get('/T', '')
        v = field.get('/V', '')
        dv = field.get('/DV', '')
        opt = field.get('/Opt', '')
        
        # Check kids for radio buttons
        kids = field.get('/Kids', '')
        
        print(f"Name: {name} | FT: {ft} | V: {v} | DV: {dv} | Opt: {opt}")
        if kids:
            print(f"  Kids: {kids}")

if __name__ == "__main__":
    get_field_details()
