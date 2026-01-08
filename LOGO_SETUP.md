# Logo Setup Instructions

## Download and Add Logo to Loader

### Step 1: Download the Logo
1. Go to this URL: https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4dn7wPgVS62cjrqF48lguOvy_NCuYxKiptQ&s
2. Right-click on the image and select "Save image as..."
3. Save it as `loader-logo.png`

### Step 2: Add to Project
1. Copy the downloaded `loader-logo.png` file
2. Paste it in the `Marathon-frontend/public/images/` folder
3. Replace the existing `loader-logo.png` file (if any)

### Step 3: Test the Loader
1. Refresh your website
2. The loader will show for 2 seconds with the new logo
3. You should see:
   - 3 rotating rings around the logo
   - Your custom logo in the center
   - "Loading Marathon" text
   - Animated progress dots
   - Progress bar at the bottom

## Loader Features Added:

✅ **Enhanced Animation**: 3 rotating rings with different speeds
✅ **Custom Logo**: Your provided logo in the center
✅ **Fallback**: If logo fails to load, uses marathon-logo.png
✅ **Better Text**: "Loading Marathon" with running icons
✅ **Progress Indicators**: Animated dots and progress bar
✅ **Responsive**: Works on all screen sizes
✅ **Professional Look**: Gradient colors and smooth animations

## Customization Options:

If you want to adjust the loader:
- **Loading Time**: Change `2000` in App.js (currently 2 seconds)
- **Logo Size**: Modify `h-12 w-12` classes in Loader.js
- **Animation Speed**: Adjust `animationDuration` values
- **Colors**: Change `primary-600` to other colors

The loader will automatically show when the website first loads!