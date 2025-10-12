// background.test.js
// Automated tests for background.js

const { exportBookmarks } = require('./background');

describe('Export Bookmarks Extension', () => {
  it('should export bookmarks as JSON', async () => {
    // Mock chrome.bookmarks.getTree
    global.chrome = {
      bookmarks: {
        getTree: (cb) => cb([{ id: '1', title: 'Test', children: [] }])
      },
      downloads: {
        download: jest.fn((options, cb) => cb(123))
      },
      runtime: {
        lastError: null
      },
      action: {
        onClicked: {
          addListener: jest.fn()
        }
      }
    };

    // Call exportBookmarks
    const result = await exportBookmarks();
    expect(result.status).toBe('success');
    expect(result.json).toContain('Test');
  });

  it('should handle download errors', async () => {
    global.chrome.downloads.download = jest.fn((options, cb) => {
      global.chrome.runtime.lastError = { message: 'Download failed' };
      cb(null);
    });
    const result = await exportBookmarks();
    expect(result.status).toBe('Download failed');
    expect(result.json).toContain('Test');
  });
});
