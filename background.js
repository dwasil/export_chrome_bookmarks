// background.js


// Export bookmarks logic as a function for testing
async function exportBookmarks() {
    try {
        const bookmarks = await new Promise((resolve, reject) => {
            try {
                chrome.bookmarks.getTree(resolve);
            } catch (err) {
                reject(err);
            }
        });
        const json = JSON.stringify(bookmarks, null, 2);
        const dataUrl = 'data:application/json,' + encodeURIComponent(json);
        return await new Promise((resolve) => {
            chrome.downloads.download({
                url: dataUrl,
                filename: 'bookmarks.json',
                saveAs: true
            }, (downloadId) => {
                if (chrome.runtime.lastError) {
                    console.error('Download failed:', chrome.runtime.lastError.message);
                    resolve({ status: chrome.runtime.lastError.message, json });
                } else {
                    console.log('Download started, ID:', downloadId);
                    resolve({ status: 'success', json });
                }
            });
        });
    } catch (e) {
        console.error('Failed to export bookmarks:', e);
        return { status: 'error', json: null };
    }
}

// Listen for extension button click
if (typeof chrome !== 'undefined' && chrome.action && chrome.action.onClicked) {
    chrome.action.onClicked.addListener(async (tab) => {
        await exportBookmarks();
    });
}

// Export for testing
if (typeof module !== 'undefined') {
    module.exports = { exportBookmarks };
}
