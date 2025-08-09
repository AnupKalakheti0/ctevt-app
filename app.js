// Enhanced CtevtChemNote App - Clean & Modern Design
console.log('CtevtChemNote JavaScript loaded');

class CtevtChemNoteApp {
    constructor() {
        console.log('Creating CtevtChemNoteApp instance...');
        
        this.currentScreen = 'home';
        this.currentSemester = 'first';
        this.isDarkMode = false;
        this.bookmarks = JSON.parse(localStorage.getItem('chemnote_bookmarks') || '[]');
        this.studyProgress = JSON.parse(localStorage.getItem('chemnote_progress') || '{}');
        
        this.init();
    }

    init() {
        console.log('Initializing CtevtChemNote app...');
        
        try {
            this.loadTheme();
            this.showLoadingScreen();
            
            // Initialize after a short delay
            setTimeout(() => {
                this.bindEvents();
                this.hideLoadingScreen();
                this.showScreen('home');
                console.log('App initialization complete');
            }, 2000);
            
        } catch (error) {
            console.error('Error during app initialization:', error);
            this.showErrorScreen();
        }
    }

    bindEvents() {
        // Sidebar toggle
        const menuBtn = document.getElementById('menu-btn');
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const closeSidebarBtn = document.getElementById('close-sidebar');
        
        if (menuBtn) {
            menuBtn.addEventListener('click', () => this.openSidebar());
        }
        
        if (closeSidebarBtn) {
            closeSidebarBtn.addEventListener('click', () => this.closeSidebar());
        }
        
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', () => this.closeSidebar());
        }

        // Dark mode toggle
        const darkModeToggle = document.getElementById('dark-mode-toggle');
        if (darkModeToggle) {
            darkModeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Search functionality
        const homeSearch = document.getElementById('home-search');
        if (homeSearch) {
            homeSearch.addEventListener('input', (e) => this.handleSearch(e.target.value));
        }

        const searchBtn = document.getElementById('search-btn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.focusSearch());
        }

        // Bottom navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const tab = e.currentTarget.dataset.tab;
                if (tab) {
                    this.navigateToScreen(tab);
                }
            });
        });

        // Semester tabs
        document.querySelectorAll('.semester-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                const semester = e.currentTarget.dataset.semester;
                if (semester) {
                    this.switchSemesterTab(semester);
                }
            });
        });

        // Touch gestures
        this.initTouchGestures();
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        const app = document.getElementById('app');
        if (loadingScreen) loadingScreen.style.display = 'flex';
        if (app) app.style.display = 'none';
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        const app = document.getElementById('app');
        if (loadingScreen) loadingScreen.style.display = 'none';
        if (app) app.style.display = 'flex';
    }

    showErrorScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.innerHTML = `
                <div class="text-center text-white">
                    <div class="text-6xl mb-4 text-red-400">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                    <h1 class="text-2xl font-bold mb-2">Initialization Error</h1>
                    <p class="text-red-200 mb-6">Something went wrong loading the app</p>
                    <button onclick="window.location.reload()" class="px-6 py-3 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors">
                        Reload App
                    </button>
                </div>
            `;
        }
    }

    navigateToScreen(screenName) {
        console.log('Navigating to:', screenName);
        
        // Hide all screens
        document.querySelectorAll('.content-page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(screenName);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }

        // Update bottom navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        const activeNavItem = document.querySelector(`[data-tab="${screenName}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }

        this.currentScreen = screenName;
        this.showToast(`Switched to ${this.getScreenDisplayName(screenName)}`, 'info');
        
        // Close sidebar if open
        this.closeSidebar();
    }

    showScreen(screenName) {
        this.navigateToScreen(screenName);
    }

    openSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        
        if (sidebar) {
            sidebar.classList.remove('translate-x-full');
        }
        if (overlay) {
            overlay.classList.remove('hidden', 'opacity-0');
            overlay.classList.add('opacity-100');
        }
    }

    closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        
        if (sidebar) {
            sidebar.classList.add('translate-x-full');
        }
        if (overlay) {
            overlay.classList.add('hidden', 'opacity-0');
            overlay.classList.remove('opacity-100');
        }
    }

    selectSemester(semester) {
        console.log('Selected semester:', semester);
        this.currentSemester = semester;
        this.navigateToScreen('notes');
        this.switchSemesterTab(semester);
        localStorage.setItem('chemnote_current_semester', semester);
    }

    switchSemesterTab(semester) {
        // Update tab active states
        document.querySelectorAll('.semester-tab').forEach(tab => {
            tab.classList.remove('active', 'bg-white', 'dark:bg-slate-700', 'text-primary-600', 'dark:text-primary-400', 'shadow-sm');
            tab.classList.add('text-gray-600', 'dark:text-gray-400');
        });
        
        const activeTab = document.querySelector(`[data-semester="${semester}"]`);
        if (activeTab) {
            activeTab.classList.remove('text-gray-600', 'dark:text-gray-400');
            activeTab.classList.add('active', 'bg-white', 'dark:bg-slate-700', 'text-primary-600', 'dark:text-primary-400', 'shadow-sm');
        }

        // Show corresponding content
        document.querySelectorAll('.semester-content').forEach(content => {
            content.classList.add('hidden');
        });

        const targetContent = document.getElementById(`${semester}-semester-content`);
        if (targetContent) {
            targetContent.classList.remove('hidden');
        }

        this.currentSemester = semester;
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        
        if (this.isDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('chemnote_theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('chemnote_theme', 'light');
        }

        // Update toggle switch visual state
        const toggle = document.getElementById('dark-mode-toggle');
        const toggleSpan = toggle?.querySelector('span');
        
        if (this.isDarkMode) {
            toggle?.classList.add('bg-primary-600');
            toggle?.classList.remove('bg-gray-200');
            toggleSpan?.classList.add('translate-x-6');
        } else {
            toggle?.classList.remove('bg-primary-600');
            toggle?.classList.add('bg-gray-200');
            toggleSpan?.classList.remove('translate-x-6');
        }

        this.showToast(`Switched to ${this.isDarkMode ? 'dark' : 'light'} mode`, 'success');
    }

    loadTheme() {
        const savedTheme = localStorage.getItem('chemnote_theme') || 
                          (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
        
        if (savedTheme === 'dark') {
            this.isDarkMode = true;
            document.documentElement.classList.add('dark');
            
            // Update toggle switch
            const toggle = document.getElementById('dark-mode-toggle');
            const toggleSpan = toggle?.querySelector('span');
            
            toggle?.classList.add('bg-primary-600');
            toggle?.classList.remove('bg-gray-200');
            toggleSpan?.classList.add('translate-x-6');
        }
    }

    handleSearch(query) {
        const searchResults = document.getElementById('search-results');
        if (!searchResults) return;

        if (query.length < 2) {
            searchResults.classList.add('hidden');
            searchResults.innerHTML = '';
            return;
        }

        // Mock search results
        const mockResults = [
            { type: 'Note', title: 'Atomic Structure', desc: 'Chapter 2 • First Semester' },
            { type: 'Formula', title: 'PV = nRT', desc: 'Ideal Gas Law' },
            { type: 'Question', title: '2023 Final Exam', desc: 'Past Question Paper' }
        ].filter(item => 
            item.title.toLowerCase().includes(query.toLowerCase()) ||
            item.desc.toLowerCase().includes(query.toLowerCase())
        );

        if (mockResults.length === 0) {
            searchResults.innerHTML = '<p class="text-gray-500 dark:text-gray-400 p-4">No results found</p>';
        } else {
            searchResults.innerHTML = mockResults.map(result => `
                <div class="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-md border border-gray-100 dark:border-slate-700 hover:shadow-lg transition-all cursor-pointer">
                    <div class="flex items-center space-x-3">
                        <div class="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                            <i class="fas fa-${result.type === 'Note' ? 'book' : result.type === 'Formula' ? 'calculator' : 'file-alt'} text-primary-600 dark:text-primary-400 text-sm"></i>
                        </div>
                        <div class="flex-1">
                            <div class="text-xs text-primary-600 dark:text-primary-400 font-medium">${result.type}</div>
                            <div class="font-medium text-gray-900 dark:text-white">${result.title}</div>
                            <div class="text-xs text-gray-500 dark:text-gray-400">${result.desc}</div>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        searchResults.classList.remove('hidden');
    }

    focusSearch() {
        if (this.currentScreen !== 'home') {
            this.navigateToScreen('home');
            setTimeout(() => {
                const searchInput = document.getElementById('home-search');
                if (searchInput) searchInput.focus();
            }, 100);
        } else {
            const searchInput = document.getElementById('home-search');
            if (searchInput) searchInput.focus();
        }
    }

    showToast(message, type = 'info') {
        // Remove existing toasts
        document.querySelectorAll('.toast').forEach(toast => toast.remove());
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };
        
        toast.innerHTML = `
            <div class="flex items-center space-x-2">
                <span class="text-lg">${icons[type] || icons.info}</span>
                <span class="font-medium">${message}</span>
            </div>
        `;
        
        document.body.appendChild(toast);
        
        // Show toast
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });

        // Hide toast
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(toast)) {
                    toast.remove();
                }
            }, 300);
        }, 2000);
    }

    getScreenDisplayName(screenName) {
        const names = {
            'home': 'Home',
            'notes': 'Notes',
            'questions': 'Questions',
            'formulas': 'Formulas',
            'bookmarks': 'Bookmarks'
        };
        return names[screenName] || screenName;
    }

    initTouchGestures() {
        let startX = 0;
        let startY = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Horizontal swipe detection
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    // Swipe left - open sidebar
                    this.openSidebar();
                } else {
                    // Swipe right - close sidebar
                    this.closeSidebar();
                }
            }
            
            startX = 0;
            startY = 0;
        });
    }
}

// Global functions for onclick handlers
function navigateTo(screen) {
    if (window.app) {
        window.app.navigateToScreen(screen);
    }
}

function selectSemester(semester) {
    if (window.app) {
        window.app.selectSemester(semester);
    }
}

function switchSemester(semester) {
    if (window.app) {
        window.app.switchSemesterTab(semester);
    }
}

function showFeedback() {
    if (window.app) {
        window.app.showToast('Feedback feature coming soon!', 'info');
    }
}

function rateApp() {
    if (window.app) {
        window.app.showToast('Opening app store...', 'info');
    }
}

function showAbout() {
    if (window.app) {
        window.app.showToast('About screen coming soon!', 'info');
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM ready - initializing app');
    window.app = new CtevtChemNoteApp();
});

// Fallback initialization
if (document.readyState === 'complete') {
    console.log('Document already loaded - initializing app');
    window.app = new CtevtChemNoteApp();
}