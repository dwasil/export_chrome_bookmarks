// background.js

// Listen for extension button click
chrome.action.onClicked.addListener(async (tab) => {
    try {
        // Fetch all bookmarks
        const bookmarks = await new Promise((resolve) => {
            chrome.bookmarks.getTree(resolve);
        });
        // Convert bookmarks to JSON
        const json = JSON.stringify(bookmarks, null, 2);
        // Create a Blob and download
        const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
        chrome.downloads.download({
            url,
            filename: 'bookmarks.json',
            saveAs: true
        });
    } catch (e) {
        console.error('Failed to export bookmarks:', e);
    }
});
