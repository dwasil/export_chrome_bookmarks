# Export bookmarks from the chrome browser

Description of the project.
This project is a Chrome browser extension.
It allows you to export bookmarks by just clicking one button.

## Usage

1. Load the extension in Chrome:
	- Go to chrome://extensions
	- Enable "Developer mode"
	- Click "Load unpacked" and select this project folder
2. Click the extension button in the Chrome toolbar.
3. Your bookmarks will be downloaded as a JSON file (`bookmarks.json`).

## Features
- One-click export of all bookmarks
- Downloads bookmarks in JSON format

## Packaging for Release

1. Final check: Ensure all files are present (`manifest.json`, `background.js`, `icon.png`, `Readme.md`).
2. Zip the project folder contents (not the folder itself).
3. Submit the zip file to the Chrome Web Store or share for manual install.
