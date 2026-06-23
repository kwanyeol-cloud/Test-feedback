import os
import shutil
import zipfile

def create_distribution():
    # Target files to distribute
    dist_dir = "dist"
    zip_name = "feedback_form_dist.zip"
    
    # 1. Clean previous dist
    if os.path.exists(dist_dir):
        shutil.rmtree(dist_dir)
    os.makedirs(dist_dir, exist_ok=True)
    os.makedirs(os.path.join(dist_dir, "visualizations"), exist_ok=True)
    
    # 2. Files to copy
    files_to_copy = [
        ("index.html", "index.html"),
        ("index.css", "index.css"),
        ("index.js", "index.js"),
        ("config.js", "config.js"),
        ("server.js", "server.js"),
        ("package.json", "package.json"),
        ("visualizations/park_systems_logo.png", "visualizations/park_systems_logo.png")
    ]
    
    print("Copying distribution files...")
    for src, dst in files_to_copy:
        if os.path.exists(src):
            shutil.copy(src, os.path.join(dist_dir, dst))
            print(f"  Copied: {src} -> {os.path.join(dist_dir, dst)}")
        else:
            print(f"  Warning: Source file {src} not found!")

    # 3. Create zip file
    print(f"Creating zip file: {zip_name}...")
    with zipfile.ZipFile(zip_name, 'w', zipfile.ZIP_DEFLATED) as zipf:
        for root, dirs, files in os.walk(dist_dir):
            for file in files:
                file_path = os.path.join(root, file)
                # Keep relative path under the zip
                arcname = os.path.relpath(file_path, dist_dir)
                zipf.write(file_path, arcname)
                
    print(f"Distribution package created successfully: {zip_name}")

if __name__ == "__main__":
    create_distribution()
