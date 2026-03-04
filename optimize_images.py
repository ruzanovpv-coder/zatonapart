from PIL import Image
import os
import sys

def optimize_image(input_path, output_path, quality=85):
    try:
        with Image.open(input_path) as img:
            # Convert to RGB if it's a PNG with transparency
            if img.mode in ("RGBA", "P"):
                img = img.convert("RGB")
            # Save as WebP with quality optimization
            img.save(output_path, "webp", quality=quality)
            print(f"Optimized: {input_path} -> {output_path}")
            return True
    except Exception as e:
        print(f"Error optimizing {input_path}: {e}")
        return False

def main():
    if len(sys.argv) < 2:
        print("Usage: python optimize_images.py <input_directory>")
        sys.exit(1)

    input_dir = sys.argv[1]
    output_dir = "optimized"

    if not os.path.exists(input_dir):
        print(f"Input directory {input_dir} does not exist")
        sys.exit(1)

    if not os.path.exists(output_dir):
        os.makedirs(output_dir)

    optimized_count = 0
    error_count = 0

    for filename in os.listdir(input_dir):
        if filename.lower().endswith(('.jpg', '.jpeg', '.png')):
            input_path = os.path.join(input_dir, filename)
            output_path = os.path.join(output_dir, f"{os.path.splitext(filename)[0]}.webp")
            if optimize_image(input_path, output_path):
                optimized_count += 1
            else:
                error_count += 1

    print(f"\nOptimization complete!")
    print(f"Success: {optimized_count} images")
    print(f"Errors: {error_count} images")

if __name__ == "__main__":
    main()