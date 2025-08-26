# Images Directory

This directory contains images used in the About Us page.

## Required Images

1. **team.jpg** - Team photo of Hawi Software Solutions team
2. **ceo.jpg** - Photo of the CEO/General Manager

## How to Add Images

1. Place your image files in this directory with the exact names:
   - `team.jpg` for the team photo
   - `ceo.jpg` for the CEO photo

2. **For Local Development**: Images will be served from `/images/team.jpg` and `/images/ceo.jpg`

3. **For Production Deployment**: 
   - Upload your images to your hosting service (e.g., AWS S3, Cloudinary, etc.)
   - Update the image paths in `src/components/AboutUsPage.tsx`:
     ```typescript
     const teamPhoto = "https://your-domain.com/images/team.jpg";
     const ceoPhoto = "https://your-domain.com/images/ceo.jpg";
     ```

## Image Specifications

- **Team Photo**: Recommended size: 1200x800px or similar aspect ratio
- **CEO Photo**: Recommended size: 800x1000px or similar aspect ratio
- **Format**: JPG or PNG
- **File Size**: Keep under 2MB for optimal loading performance

## Fallback

If images fail to load, the component will display placeholder icons and text.
