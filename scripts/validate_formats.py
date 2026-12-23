#!/usr/bin/env python3
import json
import os
import sys

def load_taxonomy(json_path):
    with open(json_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def parse_txt_to_dict(filepath, expected_categories):
    """
    Parses txt file given expected categories.
    Each category appears as a header line, followed by items starting with '- '.
    """
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = [line.strip() for line in f]
    
    result = {}
    current_cat = None
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line:
            i += 1
            continue
        
        if line in expected_categories:
            current_cat = line
            result[current_cat] = []
            i += 1
        elif current_cat is not None:
            if line.startswith("- "):
                item = line[2:].strip()
                result[current_cat].append(item)
            else:
                # Fallback or strict: treat non-bullet lines as items too if desired, or require -
                result[current_cat].append(line)
            i += 1
        else:
            print(f"Error in {filepath}: Line '{line}' encountered before any valid category header.")
            sys.exit(1)
            
    return result

def main():
    taxonomy_path = "formats/taxonomy.json"
    if not os.path.exists(taxonomy_path):
        print(f"Fail: {taxonomy_path} does not exist.")
        sys.exit(1)
        
    try:
        data = load_taxonomy(taxonomy_path)
    except Exception as e:
        print(f"Fail: Invalid JSON in {taxonomy_path}: {e}")
        sys.exit(1)
        
    required_top_keys = ["1D_BARCODES", "2D_BARCODES", "QR_CODES"]
    for key in required_top_keys:
        if key not in data:
            print(f"Fail: Missing top-level key '{key}' in taxonomy.json")
            sys.exit(1)
            
    file_mapping = {
        "1D_BARCODES": "formats/1d-barcodes.txt",
        "2D_BARCODES": "formats/2d-barcodes.txt",
        "QR_CODES": "formats/qr-codes.txt"
    }
    
    errors = []
    
    for top_key, categories in data.items():
        if not isinstance(categories, dict) or not categories:
            errors.append(f"Top-level key '{top_key}' must be a non-empty dictionary of categories.")
            continue
            
        for cat_name, items in categories.items():
            if not isinstance(items, list) or len(items) == 0:
                errors.append(f"Category '{cat_name}' under '{top_key}' has no items (empty group).")
            # Check duplicates within group
            if len(items) != len(set(items)):
                errors.append(f"Category '{cat_name}' under '{top_key}' contains duplicate items.")
                
        txt_path = file_mapping.get(top_key)
        if not txt_path:
            continue
            
        expected_cats = list(categories.keys())
        parsed_txt = parse_txt_to_dict(txt_path, expected_cats)
        
        # Check parity
        if set(parsed_txt.keys()) != set(expected_cats):
            errors.append(f"Category mismatch between taxonomy.json and {txt_path}. JSON: {list(expected_cats)}, TXT: {list(parsed_txt.keys())}")
        
        for cat_name, expected_items in categories.items():
            txt_items = parsed_txt.get(cat_name, [])
            if txt_items != expected_items:
                errors.append(f"Item parity mismatch in category '{cat_name}' of {txt_path}.\n  JSON: {expected_items}\n  TXT:  {txt_items}")

    if errors:
        print("Validation FAILED:")
        for err in errors:
            print(f" - {err}")
        sys.exit(1)
    else:
        print("Validation PASSED successfully! All JSON structure, non-empty groups, uniqueness constraints, and .txt parity checks passed.")
        sys.exit(0)

if __name__ == '__main__':
    main()
