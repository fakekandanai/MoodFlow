/**
 * Asset Generator Script for MoodFlow
 * 
 * This script creates placeholder PNG files for the app icons.
 * In production, replace these with proper designed assets.
 * 
 * Run with: node scripts/generate-assets.js
 */

const fs = require('fs');
const path = require('path');

// Minimal 1x1 purple PNG (base64 encoded)
// This is a valid PNG that will work as placeholder
const purplePixelPNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
  'base64'
);

const assetsDir = path.join(__dirname, '..', 'assets');

// Ensure assets directory exists
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

const assets = [
  'icon.png',
  'splash.png',
  'adaptive-icon.png',
  'favicon.png',
  'notification-icon.png'
];

assets.forEach(asset => {
  const filePath = path.join(assetsDir, asset);
  fs.writeFileSync(filePath, purplePixelPNG);
  console.log(`Created: ${asset}`);
});

console.log('\nPlaceholder assets created successfully!');
console.log('Note: Replace these with proper designed assets for production.');
