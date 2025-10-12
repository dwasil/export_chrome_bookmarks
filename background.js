// background.js

// Listen for extension button click
chrome.action.onClicked.addListener(async (tab) => {
    try {
        // Fetch all bookmarks
        const bookmarks = await new Promise((resolve, reject) => {
            try {
                chrome.bookmarks.getTree(resolve);
            } catch (err) {
                reject(err);
            }
        });
        // Convert bookmarks to JSON
        const json = JSON.stringify(bookmarks, null, 2);
        // Create a data URL for the JSON file
        const dataUrl = 'data:application/json,' + encodeURIComponent(json);
        chrome.downloads.download({
            url: dataUrl,
            filename: 'bookmarks.json',
            saveAs: true
        }, (downloadId) => {
            if (chrome.runtime.lastError) {
                console.error('Download failed:', chrome.runtime.lastError.message);
            } else {
                console.log('Download started, ID:', downloadId);
            }
        });
    } catch (e) {
        console.error('Failed to export bookmarks:', e);
    }
});
