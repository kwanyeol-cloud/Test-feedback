import pypdf

def get_radio_values():
    pdf_path = r"C:\Users\Angela.Kim\Desktop\test gemini\Form\PSTW-DS01-A0.0-EN (Publication Feedback) 2023 03 22.pdf"
    reader = pypdf.PdfReader(pdf_path)
    fields = reader.get_fields()
    
    # We want to check kids of Severity and contact agreement
    for target in ['Severity', 'contact agreement']:
        field = fields.get(target)
        if not field:
            continue
        print(f"\nTarget: {target}")
        kids = field.get('/Kids')
        if kids:
            for i, kid_ref in enumerate(kids):
                kid = kid_ref.get_object()
                # A kid represents a widget annotation
                # Its export value is often stored in /AS or /AP dictionary or inside /AA /MK
                # Often, we can inspect '/AS' or look for the state when selected, which is typically in `/AP/N` dictionary keys (excluding 'Off')
                ap = kid.get('/AP')
                selected_val = None
                if ap and '/N' in ap:
                    n_dict = ap['/N'].get_object()
                    # n_dict is a dictionary or stream containing appearance states
                    # Typically the keys are 'Off' and the active export value
                    keys = list(n_dict.keys())
                    selected_val = [k for k in keys if k != '/Off']
                
                # Check for /AS which shows current appearance state
                as_state = kid.get('/AS')
                
                print(f"  Kid {i+1}: select value={selected_val}, current AS={as_state}")

if __name__ == "__main__":
    get_radio_values()
