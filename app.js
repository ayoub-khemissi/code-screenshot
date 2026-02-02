/**
 * Code Screenshot Generator
 * Generates beautiful code screenshots for social media sharing
 */

// LocalStorage key
const STORAGE_KEY = 'codeScreenshotSettings';

// Default settings
const defaultSettings = {
    language: 'javascript',
    theme: 'atom-one-dark',
    bgColor: '#6366f1',
    padding: '32',
    filename: ''
};

/**
 * Loads settings from localStorage
 * @returns {object} Settings object
 */
function loadSettings() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            return { ...defaultSettings, ...JSON.parse(saved) };
        }
    } catch (e) {
        console.warn('Failed to load settings from localStorage:', e);
    }
    return { ...defaultSettings };
}

/**
 * Saves settings to localStorage
 */
function saveSettings() {
    try {
        const settings = {
            language: languageSelect.value,
            theme: themeSelect.value,
            bgColor: bgColor.value,
            padding: padding.value,
            filename: filename.value
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (e) {
        console.warn('Failed to save settings to localStorage:', e);
    }
}

// Language to file extension mapping
const languageExtensions = {
    'javascript': 'js',
    'typescript': 'ts',
    'python': 'py',
    'java': 'java',
    'csharp': 'cs',
    'cpp': 'cpp',
    'go': 'go',
    'rust': 'rs',
    'php': 'php',
    'ruby': 'rb',
    'swift': 'swift',
    'kotlin': 'kt',
    'html': 'html',
    'css': 'css',
    'sql': 'sql',
    'bash': 'sh',
    'json': 'json',
    'yaml': 'yml'
};

// Theme configuration with stylesheet URLs and background colors
const themes = {
    'atom-one-dark': {
        url: 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css',
        bg: '#282c34',
        headerBg: '#21252b'
    },
    'github-dark': {
        url: 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/github-dark.min.css',
        bg: '#0d1117',
        headerBg: '#161b22'
    },
    'monokai': {
        url: 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/monokai.min.css',
        bg: '#272822',
        headerBg: '#1e1f1c'
    },
    'dracula': {
        url: 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/dracula.min.css',
        bg: '#282a36',
        headerBg: '#21222c'
    },
    'nord': {
        url: 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/nord.min.css',
        bg: '#2e3440',
        headerBg: '#262b35'
    },
    'vs2015': {
        url: 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/vs2015.min.css',
        bg: '#1e1e1e',
        headerBg: '#252526'
    }
};

// DOM Elements
const codeInput = document.getElementById('codeInput');
const codePreview = document.getElementById('codePreview');
const codeWindow = document.getElementById('codeWindow');
const windowHeader = document.getElementById('windowHeader');
const languageSelect = document.getElementById('languageSelect');
const themeSelect = document.getElementById('themeSelect');
const bgColor = document.getElementById('bgColor');
const bgColorText = document.getElementById('bgColorText');
const padding = document.getElementById('padding');
const filename = document.getElementById('filename');
const filenameDisplay = document.getElementById('filenameDisplay');
const downloadBtn = document.getElementById('downloadBtn');
const screenshotContainer = document.getElementById('screenshotContainer');

/**
 * Updates the filename extension based on selected language
 */
function updateFilenameExtension() {
    const language = languageSelect.value;
    const ext = languageExtensions[language] || 'txt';
    const currentFilename = filename.value;

    // Extract the base name (without extension)
    const baseName = currentFilename.replace(/\.[^.]+$/, '') || 'file';

    // Set new filename with correct extension
    filename.value = `${baseName}.${ext}`;
    filenameDisplay.textContent = filename.value;
}

/**
 * Updates the code preview with syntax highlighting
 */
function updatePreview() {
    const code = codeInput.value;
    const language = languageSelect.value;

    // Use highlight.js API directly to get highlighted HTML
    let highlightedCode;
    try {
        highlightedCode = hljs.highlight(code, { language: language }).value;
    } catch (e) {
        // Fallback to auto-detection if language not supported
        highlightedCode = hljs.highlightAuto(code).value;
    }

    // Add trailing space to ensure proper height
    codePreview.innerHTML = highlightedCode;

    // Update filename display
    filenameDisplay.textContent = filename.value;
}

/**
 * Syncs scroll position between textarea and preview
 */
function syncScroll() {
    const pre = codePreview.parentElement;
    pre.scrollTop = codeInput.scrollTop;
    pre.scrollLeft = codeInput.scrollLeft;
}

/**
 * Updates the background gradient
 */
function updateBackground() {
    const color = bgColor.value;
    // Create a gradient from the selected color to a lighter shade
    const lighterColor = adjustColor(color, 40);
    screenshotContainer.style.background = `linear-gradient(135deg, ${color} 0%, ${lighterColor} 100%)`;
}

/**
 * Adjusts a hex color brightness
 * @param {string} color - Hex color
 * @param {number} percent - Percent to adjust (-100 to 100)
 * @returns {string} Adjusted hex color
 */
function adjustColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + amt));
    const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
    return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
}

/**
 * Updates the padding around the code window
 */
function updatePadding() {
    screenshotContainer.style.padding = `${padding.value}px`;
}

/**
 * Changes the syntax highlighting theme
 */
function changeTheme() {
    const themeName = themeSelect.value;
    const theme = themes[themeName];

    // Find and update the highlight.js stylesheet
    const existingLink = document.querySelector('link[href*="highlight.js"]');
    if (existingLink) {
        existingLink.href = theme.url;
    }

    // Apply theme background colors to code window
    codeWindow.style.backgroundColor = theme.bg;
    windowHeader.style.backgroundColor = theme.headerBg;

    // Re-apply highlighting after theme change
    setTimeout(updatePreview, 100);
}

/**
 * Generates and downloads the screenshot
 */
async function generateScreenshot() {
    try {
        // Disable button during generation
        downloadBtn.disabled = true;
        downloadBtn.innerHTML = `
            <svg class="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>Exporting...</span>
        `;

        // Hide textarea temporarily for clean screenshot
        codeInput.style.visibility = 'hidden';

        // Use html2canvas to capture the screenshot container
        const canvas = await html2canvas(screenshotContainer, {
            backgroundColor: null,
            scale: 2,
            logging: false,
            useCORS: true
        });

        // Show textarea again
        codeInput.style.visibility = 'visible';

        // Convert to PNG and download
        const link = document.createElement('a');
        const timestamp = new Date().toISOString().slice(0, 10);
        const downloadFilename = filename.value
            ? `code-${filename.value.replace(/[^a-zA-Z0-9]/g, '-')}-${timestamp}.png`
            : `code-screenshot-${timestamp}.png`;

        link.download = downloadFilename;
        link.href = canvas.toDataURL('image/png', 1.0);
        link.click();

    } catch (error) {
        console.error('Error generating screenshot:', error);
        alert('Failed to generate screenshot. Please try again.');
        codeInput.style.visibility = 'visible';
    } finally {
        // Re-enable button and restore icon
        downloadBtn.disabled = false;
        downloadBtn.innerHTML = `
            <i data-lucide="download" class="w-4 h-4"></i>
            <span>Export</span>
        `;
        lucide.createIcons();
    }
}

/**
 * Syncs color input with text input
 */
function syncColorInputs(source) {
    if (source === 'picker') {
        bgColorText.value = bgColor.value;
    } else {
        // Validate hex color format
        const hexRegex = /^#[0-9A-Fa-f]{6}$/;
        if (hexRegex.test(bgColorText.value)) {
            bgColor.value = bgColorText.value;
        }
    }
    updateBackground();
}

// Event Listeners
codeInput.addEventListener('input', updatePreview);
codeInput.addEventListener('scroll', syncScroll);
languageSelect.addEventListener('change', () => {
    updatePreview();
    updateFilenameExtension();
    saveSettings();
});
themeSelect.addEventListener('change', () => {
    changeTheme();
    saveSettings();
});
bgColor.addEventListener('input', () => {
    syncColorInputs('picker');
    saveSettings();
});
bgColorText.addEventListener('input', () => syncColorInputs('text'));
bgColorText.addEventListener('blur', () => {
    syncColorInputs('text');
    saveSettings();
});
padding.addEventListener('change', () => {
    updatePadding();
    saveSettings();
});
filename.addEventListener('input', () => {
    filenameDisplay.textContent = filename.value;
    saveSettings();
});
downloadBtn.addEventListener('click', generateScreenshot);

// Handle tab key in textarea to insert actual tabs
codeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = codeInput.selectionStart;
        const end = codeInput.selectionEnd;
        codeInput.value = codeInput.value.substring(0, start) + '    ' + codeInput.value.substring(end);
        codeInput.selectionStart = codeInput.selectionEnd = start + 4;
        updatePreview();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Load saved settings
    const settings = loadSettings();

    // Apply settings to form elements
    languageSelect.value = settings.language;
    themeSelect.value = settings.theme;
    bgColor.value = settings.bgColor;
    bgColorText.value = settings.bgColor;
    padding.value = settings.padding;

    // Set filename (keep empty if user cleared it)
    filename.value = settings.filename || '';
    filenameDisplay.textContent = filename.value;

    // Apply theme (always apply to set correct background colors)
    changeTheme();

    // Initialize UI
    updatePreview();
    updateBackground();
    updatePadding();
});
