# Images Directory

This directory contains all images used in the company website.

## Current Images

### Profile Images
- `prashant.jpeg` - Founder profile image

### Industry Section Images (SVG)
- `telecom.svg` - Telecommunication industry illustration
- `healthcare.svg` - Healthcare industry illustration  
- `ecommerce.svg` - E-Commerce industry illustration
- `entertainment.svg` - Entertainment industry illustration
- `finance.svg` - Finance industry illustration

## Adding New Images

To add new images:
1. Place image files in this directory
2. Use descriptive filenames (lowercase, hyphen-separated)
3. Optimize images before adding (use tools like TinyPNG for PNG/JPG)
4. For icons and illustrations, prefer SVG format for scalability

## Image Replacement for Industries Section

The current industry cards use SVG illustrations. To replace them with real photos:

1. Find high-quality images (minimum 800x600px recommended)
2. Name them exactly as:
   - `telecom.jpg` or `telecom.png`
   - `healthcare.jpg` or `healthcare.png`
   - `ecommerce.jpg` or `ecommerce.png`
   - `entertainment.jpg` or `entertainment.png`
   - `finance.jpg` or `finance.png`

3. Update the Industries.jsx component:
   ```javascript
   // Change from .svg to .jpg or .png
   image: '/images/telecom.jpg'
   ```

4. Delete the old SVG files if no longer needed

## Recommended Image Sources
- **Unsplash** - https://unsplash.com (free high-quality photos)
- **Pexels** - https://pexels.com (free stock photos)
- **Pixabay** - https://pixabay.com (free images)
- Custom photography
- Design tools like Figma/Canva for custom graphics

## Image Suggestions by Industry

- **Telecom**: Cell tower, 5G network, communication devices
- **Healthcare**: Medical professionals, hospital technology, patient care
- **E-Commerce**: Shopping cart, online shopping, packages, delivery
- **Entertainment**: Movie theater, VR headsets, gaming, streaming
- **Finance**: Banking, financial charts, money management, trading

## Photo Requirements
- Format: JPG, PNG, or SVG
- Recommended size: 800x600px or larger (4:3 aspect ratio works best)
- Optimize images to keep file size under 500KB for faster loading
- Ensure images are properly licensed for commercial use
