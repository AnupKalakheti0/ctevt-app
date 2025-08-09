<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
    <title>ChemNote - Smart Chemistry Learning</title>
    <meta name="description" content="Complete chemistry notes and formulas for students">
    
    <!-- Modern CSS Framework -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        primary: {
                            50: '#f0f9ff',
                            500: '#3b82f6',
                            600: '#2563eb',
                            700: '#1d4ed8',
                            900: '#1e3a8a'
                        },
                        accent: {
                            400: '#34d399',
                            500: '#10b981'
                        }
                    },
                    fontFamily: {
                        'sans': ['Inter', 'system-ui', 'sans-serif']
                    }
                }
            }
        }
    </script>
    
    <!-- Custom Styles -->
    <link rel="stylesheet" href="css/style.css">
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Icons -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.js">
</head>

<body class="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-800 text-gray-800 dark:text-gray-100 flex flex-col h-screen font-sans">

    <!-- Modern App Header -->
    <header class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-b border-gray-200/50 dark:border-slate-700/50 px-4 py-3 flex items-center justify-between z-20 sticky top-0">
        <div class="flex items-center space-x-3">
            <!-- App Icon -->
            <div class="w-10 h-10 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl flex items-center justify-center shadow-lg">
                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
            </div>
            <div>
                <h1 class="text-xl font-bold text-gray-900 dark:text-white">ChemNote</h1>
                <p class="text-xs text-gray-500 dark:text-gray-400">Smart Learning</p>
            </div>
        </div>
        
        <div class="flex items-center space-x-2">
            <!-- Search Button -->
            <button id="search-btn" class="p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
            </button>
            
            <!-- Menu Button -->
            <button id="menu-btn" class="p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
            </button>
        </div>
    </header>

    <!-- Modern Sidebar -->
    <div id="sidebar" class="fixed inset-y-0 right-0 w-80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-l border-gray-200/50 dark:border-slate-700/50 shadow-2xl transform translate-x-full transition-all duration-300 z-50">
        <div class="p-6">
            <!-- Sidebar Header -->
            <div class="flex items-center justify-between mb-8">
                <div class="flex items-center space-x-3">
                    <div class="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                        <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"/>
                        </svg>
                    </div>
                    <h2 class="text-lg font-bold text-gray-900 dark:text-white">Settings</h2>
                </div>
                <button id="close-sidebar" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                    <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
            
            <nav class="space-y-2">
                <!-- Theme Toggle -->
                <div class="bg-gray-50 dark:bg-slate-800/50 rounded-xl p-4">
                    <div class="flex items-center justify-between mb-3">
                        <div class="flex items-center space-x-3">
                            <div class="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg flex items-center justify-center">
                                <svg class="w-4 h-4 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
                        </svg>
                            </div>
                            <div>
                                <h3 class="font-medium text-gray-900 dark:text-white">Theme</h3>
                                <p class="text-xs text-gray-500 dark:text-gray-400">Choose your preference</p>
                            </div>
                        </div>
                        <button id="dark-mode-toggle" class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 dark:bg-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
                            <span class="sr-only">Toggle dark mode</span>
                            <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform dark:translate-x-6"></span>
                        </button>
                    </div>
                </div>

                <!-- Quick Actions -->
                <div class="space-y-2">
                    <button onclick="openFeedback()" class="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800/50 transition-colors group">
                        <div class="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                            <svg class="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
                            </svg>
                        </div>
                        <div class="text-left">
                            <h3 class="font-medium text-gray-900 dark:text-white">Feedback</h3>
                            <p class="text-xs text-gray-500 dark:text-gray-400">Send suggestions</p>
                        </div>
                    </button>

                    <button onclick="rateApp()" class="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800/50 transition-colors group">
                        <div class="w-8 h-8 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center group-hover:bg-amber-200 dark:group-hover:bg-amber-900/50 transition-colors">
                            <svg class="w-4 h-4 text-amber-600 dark:text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.803-2.034a1 1 0 00-1.176 0l-2.803 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"/>
                        </svg>
                        </div>
                        <div class="text-left">
                            <h3 class="font-medium text-gray-900 dark:text-white">Rate App</h3>
                            <p class="text-xs text-gray-500 dark:text-gray-400">Help us improve</p>
                    </div>
                    </button>

                    <button onclick="changeTab('privacy')" class="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800/50 transition-colors group">
                        <div class="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center group-hover:bg-green-200 dark:group-hover:bg-green-900/50 transition-colors">
                            <svg class="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                        </svg>
                        </div>
                        <div class="text-left">
                            <h3 class="font-medium text-gray-900 dark:text-white">Privacy</h3>
                            <p class="text-xs text-gray-500 dark:text-gray-400">Our policy</p>
                        </div>
                    </button>
                    </div>

                <!-- Social Links -->
                <div class="mt-8 pt-6 border-t border-gray-200 dark:border-slate-700">
                    <h3 class="text-sm font-medium text-gray-900 dark:text-white mb-3">Connect with us</h3>
                    <div class="flex space-x-3">
                        <button onclick="openExternal('https://facebook.com/')" class="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                            <svg class="w-5 h-5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M22 12a10 10 0 10-11.5 9.95v-7.04H7.9V12h2.6V9.8c0-2.57 1.53-3.99 3.87-3.99 1.12 0 2.29.2 2.29.2v2.52h-1.29c-1.27 0-1.66.79-1.66 1.6V12h2.83l-.45 2.91h-2.38v7.04A10 10 0 0022 12z"/>
                            </svg>
                        </button>
                        <button onclick="openExternal('https://youtube.com/')" class="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors">
                            <svg class="w-5 h-5 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.7 3.5 12 3.5 12 3.5s-7.7 0-9.4.6A3 3 0 00.5 6.2 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.8 3 3 0 002.1 2.1c1.7.6 9.4.6 9.4.6s7.7 0 9.4-.6a3 3 0 002.1-2.1A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.8zM9.75 15.02V8.98L15.5 12z"/>
                            </svg>
                        </button>
                        <button onclick="openExternal('https://instagram.com/')" class="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center hover:bg-pink-200 dark:hover:bg-pink-900/50 transition-colors">
                            <svg class="w-5 h-5 text-pink-600 dark:text-pink-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3.5A5.5 5.5 0 1017.5 13 5.5 5.5 0 0012 7.5zm0 2A3.5 3.5 0 1115.5 13 3.5 3.5 0 0112 9.5zM18 6.5a1 1 0 11-1-1 1 1 0 011 1z"/>
                            </svg>
                        </button>
                    </div>
                    </div>
            </nav>
        </div>
    </div>
    <div id="sidebar-overlay" class="fixed inset-0 bg-black opacity-0 z-40 hidden transition-opacity duration-300"></div>

    <!-- Modern Main Content Area -->
    <main class="flex-grow overflow-y-auto scrollable-content">
        
        <!-- Home Screen - Clean & Simple -->
        <div id="home" class="content-page active">
            <div class="p-6 pb-20">
                <!-- Main Search Bar -->
                <div class="mb-8">
                <div class="relative">
                        <input id="home-search" type="text" placeholder="Search notes, formulas, questions..." 
                               class="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
                        <svg class="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                    </div>
                    <div id="search-results" class="mt-4 space-y-3 hidden"></div>
                </div>

                <!-- Semester Cards -->
                <div id="semester-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <!-- First Semester -->
                    <button onclick="showSemesterContent('1st-semester')" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 dark:border-slate-700 transform transition-all duration-200 hover:scale-105 group text-left">
                        <div class="flex items-center space-x-4">
                            <div class="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                                1
                            </div>
                            <div class="flex-1">
                                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">First Semester</h3>
                                <p class="text-gray-600 dark:text-gray-300 text-sm">General Chemistry I</p>
                                <div class="mt-2 flex items-center text-xs text-primary-600 dark:text-primary-400">
                                    <span>15 topics</span>
                                    <span class="mx-2">•</span>
                                    <span>25 formulas</span>
                                </div>
                            </div>
                        </div>
                    </button>

                    <!-- Second Semester -->
                    <button onclick="showSemesterContent('2nd-semester')" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 dark:border-slate-700 transform transition-all duration-200 hover:scale-105 group text-left">
                        <div class="flex items-center space-x-4">
                            <div class="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                                2
                            </div>
                            <div class="flex-1">
                                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">Second Semester</h3>
                                <p class="text-gray-600 dark:text-gray-300 text-sm">General Chemistry II</p>
                                <div class="mt-2 flex items-center text-xs text-primary-600 dark:text-primary-400">
                                    <span>12 topics</span>
                                    <span class="mx-2">•</span>
                                    <span>18 formulas</span>
                                </div>
                            </div>
            </div>
                    </button>

                    <!-- Third Semester -->
                    <button onclick="showSemesterContent('3rd-semester')" class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 dark:border-slate-700 transform transition-all duration-200 hover:scale-105 group text-left sm:col-span-2">
                        <div class="flex items-center space-x-4">
                            <div class="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                                3
                            </div>
                            <div class="flex-1">
                                <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">Third Semester</h3>
                                <p class="text-gray-600 dark:text-gray-300 text-sm">Organic Chemistry</p>
                                <div class="mt-2 flex items-center text-xs text-primary-600 dark:text-primary-400">
                                    <span>8 topics</span>
                                    <span class="mx-2">•</span>
                                    <span>15 formulas</span>
                                </div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        </div>

        <!-- Subject Content Screen (Dynamically populated) -->
        <div id="subject-content" class="content-page">
            <header class="flex items-center justify-between mb-6">
                <button onclick="changeTab('home')" class="text-gray-500 hover:text-indigo-500 transition-colors flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" />
                    </svg>
                    Back
                </button>
                <h2 id="subject-title" class="text-2xl font-semibold text-indigo-600 dark:text-indigo-400"></h2>
            </header>
            
            <!-- Tabs for Notes, Questions, Formulas -->
            <div class="flex border-b border-gray-200 mb-6">
                <a href="#" onclick="showSubjectSubTab(event, 'notes-tab')" class="subject-tab-link flex-1 text-center py-4 px-6 block text-gray-700 font-medium border-b-2 border-transparent hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-slate-700 transition-colors">Notes</a>
                <a href="#" onclick="showSubjectSubTab(event, 'questions-tab')" class="subject-tab-link flex-1 text-center py-4 px-6 block text-gray-700 font-medium border-b-2 border-transparent hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-slate-700 transition-colors">Questions</a>
                <a href="#" onclick="showSubjectSubTab(event, 'formulas-tab')" class="subject-tab-link flex-1 text-center py-4 px-6 block text-gray-700 font-medium border-b-2 border-transparent hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-slate-700 transition-colors">Formulas</a>
            </div>

            <div id="notes-tab" class="subject-sub-tab">
                <h3 class="text-xl font-bold mb-4">Lesson-wise Notes</h3>
                <div id="notes-list" class="space-y-4">
                    <!-- Notes will be dynamically populated here -->
                </div>
            </div>
            
            <div id="questions-tab" class="subject-sub-tab hidden">
                <h3 class="text-xl font-bold mb-4">Past Exam Questions</h3>
                <div id="questions-list" class="space-y-4">
                    <!-- Questions will be dynamically populated here -->
                </div>
            </div>
            
            <div id="formulas-tab" class="subject-sub-tab hidden">
                <h3 class="text-xl font-bold mb-4">Essential Formulas</h3>
                <div id="formulas-list" class="space-y-4">
                    <!-- Formulas will be dynamically populated here -->
                </div>
            </div>
        </div>

        <!-- Bookmarks Screen -->
        <div id="bookmarks" class="content-page">
            <h2 class="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400">Bookmarks</h2>
            <div id="bookmarks-list" class="space-y-4">
                <!-- Bookmarked items will be dynamically added here -->
                <p class="text-gray-500 dark:text-gray-400">No bookmarks saved yet.</p>
            </div>
        </div>

        <!-- Global Formula Sheet -->
        <div id="formula" class="content-page">
            <div class="p-6 pb-20">
                <!-- Formula Search -->
                <div class="mb-6">
                    <div class="relative">
                        <input id="formula-search" type="text" placeholder="Search formulas..." 
                               class="w-full pl-12 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" />
                        <svg class="w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                        </svg>
                    </div>
                </div>
                
                <!-- Formula Grid -->
            <div id="global-formulas" class="space-y-4"></div>
            </div>
        </div>

        <!-- Past Questions Screen -->
        <div id="past-questions" class="content-page">
            <h2 class="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400">Past Exam Questions</h2>
            <div id="years-list" class="space-y-4"></div>
        </div>

        <!-- Settings Screen -->
        <div id="settings" class="content-page">
            <h2 class="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400">Settings</h2>
            <div class="space-y-4">
                
                <!-- App Info -->
                <div class="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
                    <h3 class="font-bold text-lg mb-3">App Information</h3>
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-600 dark:text-gray-400">App Name:</span>
                            <span class="font-medium">CtevtChemNote</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600 dark:text-gray-400">Version:</span>
                            <span class="font-medium">1.0.0</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600 dark:text-gray-400">For:</span>
                            <span class="font-medium">Classes 11-12 Chemistry</span>
                        </div>
                    </div>
                </div>

                <!-- Storage Info -->
                <div class="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
                    <h3 class="font-bold text-lg mb-3">Storage</h3>
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-600 dark:text-gray-400">Bookmarks:</span>
                            <span class="font-medium" id="bookmark-count">0</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600 dark:text-gray-400">Theme:</span>
                            <span class="font-medium" id="current-theme">Light</span>
                        </div>
                    </div>
                    <button onclick="clearAllData()" class="mt-3 px-4 py-2 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition-colors">
                        Clear All Data
                    </button>
                </div>

                <!-- Help -->
                <div class="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
                    <h3 class="font-bold text-lg mb-3">Help & Support</h3>
                    <div class="space-y-3">
                        <button onclick="openFeedback()" class="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                            <div class="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                </svg>
                                <span>Send Feedback</span>
                            </div>
                        </button>
                        <button onclick="rateApp()" class="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                            <div class="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.803-2.034a1 1 0 00-1.176 0l-2.803 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                                </svg>
                                <span>Rate this App</span>
                            </div>
                        </button>
                        <button onclick="changeTab('privacy')" class="w-full text-left p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors">
                            <div class="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-3 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <span>Privacy Policy</span>
                            </div>
                        </button>
                    </div>
                </div>

            </div>
        </div>

        <!-- Privacy Policy Screen -->
        <div id="privacy" class="content-page">
            <h2 class="text-2xl font-semibold mb-6 text-indigo-600 dark:text-indigo-400">Privacy Policy</h2>
            <div class="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <p>This app does not collect personal data without your consent. Feedback is sent via email. PDFs are stored locally on your device for offline use.</p>
                <p>We may link to external sites (e.g., Play Store, social media). Those sites have their own privacy policies.</p>
                <p>Contact: <a href="mailto:you@example.com" class="text-indigo-600">you@example.com</a></p>
            </div>
        </div>

    </main>

    <!-- Modern Bottom Navigation -->
    <nav class="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-slate-700/50 px-2 py-2 z-20 sticky bottom-0">
        <div class="flex justify-around items-center max-w-md mx-auto">
            <button id="nav-home" class="nav-item flex flex-col items-center p-3 rounded-2xl active" onclick="changeTab('home')">
                <div class="relative">
                    <svg class="w-6 h-6 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
                    <div class="nav-indicator absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-500 rounded-full opacity-0 transition-opacity"></div>
                </div>
                <span class="text-xs mt-1 font-medium">Home</span>
        </button>
            
            <button id="nav-bookmarks" class="nav-item flex flex-col items-center p-3 rounded-2xl" onclick="changeTab('bookmarks')">
                <div class="relative">
                    <svg class="w-6 h-6 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
            </svg>
                    <div class="nav-indicator absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-500 rounded-full opacity-0 transition-opacity"></div>
                </div>
                <span class="text-xs mt-1 font-medium">Saved</span>
        </button>
            
            <button id="nav-formula" class="nav-item flex flex-col items-center p-3 rounded-2xl" onclick="changeTab('formula')">
                <div class="relative">
                    <svg class="w-6 h-6 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
                    <div class="nav-indicator absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-500 rounded-full opacity-0 transition-opacity"></div>
                </div>
                <span class="text-xs mt-1 font-medium">Formulas</span>
        </button>
            
            <button id="nav-settings" class="nav-item flex flex-col items-center p-3 rounded-2xl" onclick="changeTab('settings')">
                <div class="relative">
                    <svg class="w-6 h-6 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
                    <div class="nav-indicator absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-primary-500 rounded-full opacity-0 transition-opacity"></div>
                </div>
                <span class="text-xs mt-1 font-medium">Settings</span>
        </button>
        </div>
    </nav>

    <!-- Modal for Feedback, Privacy, etc. -->
    <div id="modal-container" class="hidden fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
        <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <!-- Modal Overlay -->
            <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" onclick="hideModal()"></div>

            <!-- Modal Content -->
            <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div class="modal-box inline-block align-middle bg-white dark:bg-slate-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full max-h-[90vh] overflow-y-auto">
                <div class="bg-white dark:bg-slate-800 px-4 pt-5 pb-4 sm:p-6">
                    <div class="flex justify-between items-start mb-4">
                        <h3 class="text-xl leading-6 font-medium text-gray-900 dark:text-gray-100" id="modal-title">
                            Placeholder Title
                        </h3>
                        <button onclick="hideModal()" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div id="modal-content">
                        This is a placeholder for a modal dialog.
                    </div>
                </div>
                <div class="bg-gray-50 dark:bg-slate-700 px-4 py-3 sm:px-6 flex justify-end">
                    <button type="button" class="inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none sm:text-sm transition-colors" onclick="hideModal()">
                        Close
                    </button>
                </div>
            </div>
        </div>
    </div>

</body>
<script src="Javascript/script.js"></script>

</html> // Check for dark mode preference on page load to prevent a flash of unstyled content
        function initDarkMode() {
            if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
            } else {
                document.documentElement.classList.remove('dark');
            }
        }
        
        // Initialize dark mode immediately
        initDarkMode();

        // --- Mock Data ---
        // This object holds all the content for different semesters
        const semesterData = {
            '1st-semester': {
                title: 'First Semester',
                notes: [
                    { id: 'chap1', title: 'Basic Concepts of Chemistry', desc: 'Introduction, atoms, molecules, moles.' },
                    { id: 'chap2', title: 'Atomic Structure', desc: 'Electrons, protons, neutrons, quantum numbers.' },
                    { id: 'first_sem_all', title: 'First Semester All Notes (PDF)', desc: 'Full compilation of first semester notes' },
                ],
                questions: [
                    { id: 'q2078', title: 'Year 2078', desc: 'Chemistry Board Exam (I)' },
                    { id: 'q2076', title: 'Year 2076', desc: 'Chemistry Board Exam (I)' },
                    { id: 'q2075', title: 'Year 2075', desc: 'Chemistry Board Exam (I)' },
                ],
                formulas: [
                    { id: 'f1', text: 'Density = Mass / Volume' },
                    { id: 'f2', text: 'pH = -log₁₀[H⁺]' },
                    { id: 'f3', text: 'Number of moles = mass / molar mass' },
                    { id: 'f4', text: 'Percentage by mass = (mass of solute / mass of solution) × 100' },
                ],
            },
            '2nd-semester': {
                title: 'Second Semester',
                notes: [
                    { id: 'chap3', title: 'Chemical Bonding', desc: 'Ionic and Covalent bonds.' },
                    { id: 'chap4', title: 'Thermodynamics', desc: 'Enthalpy, entropy, Gibbs free energy.' },
                ],
                questions: [
                    { id: 'q2076', title: 'Year 2076', desc: 'Chemistry Board Exam (II)' },
                ],
                formulas: [
                    { id: 'f5', text: 'ΔG = ΔH - TΔS (Gibbs Free Energy)' },
                    { id: 'f6', text: 'PV = nRT (Ideal Gas Law)' },
                    { id: 'f7', text: 'ΔH = H(products) - H(reactants)' },
                    { id: 'f8', text: 'Entropy change: ΔS = S(products) - S(reactants)' },
                ],
            },
            '3rd-semester': {
                title: 'Third Semester',
                notes: [
                    { id: 'chap5', title: 'Introduction to Organic Chemistry', desc: 'Hydrocarbons, nomenclature.' },
                ],
                questions: [
                    { id: 'q2080', title: 'Year 2080', desc: 'Organic Chemistry Practice Questions' },
                ],
                formulas: [
                    { id: 'f9', text: 'Alkane: CₙH₂ₙ₊₂' },
                    { id: 'f10', text: 'Alkene: CₙH₂ₙ' },
                    { id: 'f11', text: 'Alkyne: CₙH₂ₙ₋₂' },
                    { id: 'f12', text: 'Benzene: C₆H₆' },
                ]
            },
        };

        // Global collections for Formula and Past Questions (year-wise)
        const globalFormulaList = [
            { id: 'gf1', text: 'Molarity (M) = moles of solute / liters of solution' },
            { id: 'gf2', text: 'Normality (N) = equivalents / liters of solution' },
            { id: 'gf3', text: 'PV = nRT (Ideal Gas Law)' },
            { id: 'gf4', text: 'pH = -log₁₀[H⁺]' },
            { id: 'gf5', text: 'pOH = -log₁₀[OH⁻]' },
            { id: 'gf6', text: 'pH + pOH = 14 (at 25°C)' },
            { id: 'gf7', text: 'Density = mass / volume' },
            { id: 'gf8', text: 'Kw = [H⁺][OH⁻] = 1 × 10⁻¹⁴' },
            { id: 'gf9', text: 'ΔG = ΔH - TΔS (Gibbs Free Energy)' },
            { id: 'gf10', text: 'ΔG° = -RT ln K (Equilibrium)' },
            { id: 'gf11', text: 'Avogadro Number = 6.022 × 10²³' },
            { id: 'gf12', text: 'R = 8.314 J/(mol·K) (Gas Constant)' },
        ];

        const pastQuestionsByYear = [
            { year: '2078', file: 'Note/Engineering-Chemistry-I-2078-Paper.pdf', size: '—' },
            { year: '2076', file: 'Note/Engineering_Chemistry_I_2076_paper.pdf', size: '—' },
            { year: '2075', file: 'Note/Eng_Chemistry_I_paper_2075.pdf', size: '—' },
        ];

        // --- Core App Functionality ---

        // Function to switch between main content tabs
        function changeTab(tabId) {
            // Hide all content pages
            document.querySelectorAll('.content-page').forEach(page => page.classList.remove('active'));
            // Show the selected page
            const activePage = document.getElementById(tabId);
            if (activePage) {
                activePage.classList.add('active');
            }

            // Handle bottom navigation icons
            const navItems = document.querySelectorAll('.nav-item');
            const correspondingNavItem = document.getElementById('nav-' + tabId);
            
            // Deactivate all nav items
            navItems.forEach(item => item.classList.remove('active'));

            // If a corresponding nav item exists, activate it
            if (correspondingNavItem) {
                correspondingNavItem.classList.add('active');
            }

            // Update bookmarks list when the bookmarks tab is clicked
            if (tabId === 'bookmarks') {
                renderBookmarks();
            }

            if (tabId === 'formula') {
                renderGlobalFormulas();
            }

            if (tabId === 'past-questions') {
                renderPastQuestions();
            }

            if (tabId === 'settings') {
                updateSettingsInfo();
            }
        }
        
        // Function to handle showing the subject content page after a semester is selected
        let currentSemesterId = '';
        function showSemesterContent(semesterId) {
            currentSemesterId = semesterId;
            const data = semesterData[semesterId];

            // Populate the title
            document.getElementById('subject-title').innerText = data.title;
            
            // Populate the notes list
            const notesList = document.getElementById('notes-list');
            notesList.innerHTML = '';
            if (data.notes.length > 0) {
                data.notes.forEach(note => {
                    notesList.innerHTML += `
                        <div class="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md card-clickable" onclick="openNotePDF('${note.id}')">
                            <div class="flex justify-between items-center">
                                <div class="flex items-center flex-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3 text-indigo-500 dark:text-indigo-300" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                                        <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h1a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H10z" clip-rule="evenodd" />
                                    </svg>
                                    <div>
                                        <h3 class="font-bold">${note.title}</h3>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">${note.desc}</p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-2">
                                    <button class="text-gray-500 hover:text-indigo-500 transition-colors" onclick="event.stopPropagation(); toggleBookmark('notes', '${note.id}')">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 bookmark-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-type="notes" data-id="${note.id}">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                        </svg>
                                    </button>
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    `;
                });
            } else {
                notesList.innerHTML = '<p class="text-gray-500 dark:text-gray-400">No notes available for this semester.</p>';
            }
            
            // Populate the questions list
            const questionsList = document.getElementById('questions-list');
            questionsList.innerHTML = '';
            if (data.questions.length > 0) {
                data.questions.forEach(q => {
                    questionsList.innerHTML += `
                        <div class="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md card-clickable" onclick="openQuestionPDF('${q.id}')">
                            <div class="flex justify-between items-center">
                                <div class="flex items-center flex-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3 text-indigo-500 dark:text-indigo-300" viewBox="0 0 20 20" fill="currentColor">
                                        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                                    </svg>
                                    <div>
                                        <h3 class="font-bold">${q.title}</h3>
                                        <p class="text-sm text-gray-500 dark:text-gray-400">${q.desc}</p>
                                    </div>
                                </div>
                                <div class="flex items-center space-x-2">
                                    <button class="text-gray-500 hover:text-indigo-500 transition-colors" onclick="event.stopPropagation(); toggleBookmark('questions', '${q.id}')">
                                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 bookmark-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" data-type="questions" data-id="${q.id}">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                        </svg>
                                    </button>
                                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    `;
                });
            } else {
                questionsList.innerHTML = '<p class="text-gray-500 dark:text-gray-400">No past questions available for this semester.</p>';
            }

            // Populate the formulas list
            const formulasList = document.getElementById('formulas-list');
            formulasList.innerHTML = '';
            if (data.formulas.length > 0) {
                data.formulas.forEach(f => {
                    formulasList.innerHTML += `
                        <div class="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md flex justify-between items-center">
                            <p class="font-mono text-lg">${f.text}</p>
                            <button class="p-2 rounded-full bg-indigo-100 text-indigo-600 dark:bg-slate-700 dark:text-indigo-300 hover:bg-indigo-200 dark:hover:bg-slate-600 transition-colors" onclick="copyToClipboard('${f.text}')">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M8 2a2 2 0 00-2 2v2H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V8a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H8zM6 4a.5.5 0 01.5-.5h5a.5.5 0 01.5.5v1H6V4zm2 5a.5.5 0 01.5-.5h3a.5.5 0 010 1h-3A.5.5 0 018 9z" />
                                </svg>
                            </button>
                        </div>
                    `;
                });
            } else {
                formulasList.innerHTML = '<p class="text-gray-500 dark:text-gray-400">No formulas available for this semester.</p>';
            }

            // Switch to the subject-content page and show the first sub-tab
            changeTab('subject-content');
            showSubjectSubTab(null, 'notes-tab');
            updateBookmarkIcons();
        }

        // Function to switch between sub-tabs (Notes, Questions, Formulas)
        function showSubjectSubTab(event, subTabId) {
            if (event) event.preventDefault();

            // Hide all sub-tabs
            document.querySelectorAll('.subject-sub-tab').forEach(tab => tab.classList.add('hidden'));
            // Show the selected sub-tab
            document.getElementById(subTabId).classList.remove('hidden');

            // Deactivate all sub-tab links
            document.querySelectorAll('.subject-tab-link').forEach(link => {
                link.classList.remove('border-indigo-500', 'text-indigo-600');
                link.classList.add('border-transparent', 'text-gray-700', 'dark:text-gray-300');
            });
            
            // Activate the selected sub-tab link
            const activeLink = event ? event.target : document.querySelector(`.subject-tab-link[onclick*="${subTabId}"]`);
            if (activeLink) {
                activeLink.classList.remove('border-transparent', 'text-gray-700', 'dark:text-gray-300');
                activeLink.classList.add('border-indigo-500', 'text-indigo-600');
            }
        }
        
        // Map note and question IDs to actual files in www/Note/
        const noteFilesMap = {
            chap1: 'Note/Eng_Chemistry_I_Notes.pdf',
            chap2: 'Note/Eng_Chemistry_I_Notes.pdf',
            first_sem_all: 'Note/First-semester_Diploma_in_Engineering-All-[www.arjun00.com.np].pdf',
        };

        const questionFilesMap = {
            q2078: 'Note/Engineering-Chemistry-I-2078-Paper.pdf',
            q2076: 'Note/Engineering_Chemistry_I_2076_paper.pdf',
            q2075: 'Note/Eng_Chemistry_I_paper_2075.pdf',
        };

        // --- Note PDF Link Functionality ---
        function openNotePDF(noteId) {
            console.log('openNotePDF called with noteId:', noteId);
            console.log('noteFilesMap:', noteFilesMap);
            
            const file = noteFilesMap[noteId];
            console.log('Mapped file for noteId', noteId, ':', file);
            
            if (file) {
                openPDF(file);
            } else {
                console.error('No file mapping found for noteId:', noteId);
                showModal('note-pdf');
                modalTitle.innerText = 'PDF Mapping Not Found';
                modalContent.innerHTML = `
                    <div class="text-center space-y-3">
                        <p class="text-sm text-gray-600 dark:text-gray-400">No PDF mapped for note id <strong>${noteId}</strong>.</p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">Available mappings: ${Object.keys(noteFilesMap).join(', ')}</p>
                    </div>
                `;
            }
        }

        function openQuestionPDF(questionId) {
            console.log('openQuestionPDF called with questionId:', questionId);
            console.log('questionFilesMap:', questionFilesMap);
            
            const file = questionFilesMap[questionId];
            console.log('Mapped file for questionId', questionId, ':', file);
            
            if (file) {
                openPDF(file);
            } else {
                console.error('No file mapping found for questionId:', questionId);
                showModal('note-pdf');
                modalTitle.innerText = 'PDF Mapping Not Found';
                modalContent.innerHTML = `
                    <div class="text-center space-y-3">
                        <p class="text-sm text-gray-600 dark:text-gray-400">No PDF mapped for question id <strong>${questionId}</strong>.</p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">Available mappings: ${Object.keys(questionFilesMap).join(', ')}</p>
                    </div>
                `;
            }
        }

        // --- Dark Mode Functionality ---

        function setupDarkModeToggle() {
            const darkModeToggle = document.getElementById('dark-mode-toggle');
            if (darkModeToggle) {
                console.log('Dark mode toggle found, setting up...');
                
                // Update toggle switch position based on current mode
                function updateToggleSwitch() {
                    const isDarkMode = document.documentElement.classList.contains('dark');
                    const toggleSwitch = darkModeToggle.querySelector('span');
                    if (toggleSwitch) {
                        if (isDarkMode) {
                            toggleSwitch.classList.add('translate-x-6');
                            darkModeToggle.classList.add('bg-primary-600');
                            darkModeToggle.classList.remove('bg-gray-200');
                        } else {
                            toggleSwitch.classList.remove('translate-x-6');
                            darkModeToggle.classList.remove('bg-primary-600');
                            darkModeToggle.classList.add('bg-gray-200');
                        }
                    }
                    console.log('Toggle updated, dark mode:', isDarkMode);
                }
                
                // Initial toggle update
                updateToggleSwitch();
                
                darkModeToggle.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Dark mode toggle clicked');
                    
                    const isDarkMode = document.documentElement.classList.contains('dark');
                    
                    if (isDarkMode) {
                        // Switch to light mode
                        document.documentElement.classList.remove('dark');
                        localStorage.setItem('theme', 'light');
                        console.log('Switched to light mode');
                        showTemporaryMessage('Light mode enabled', 1500, 'info');
                    } else {
                        // Switch to dark mode
                        document.documentElement.classList.add('dark');
                        localStorage.setItem('theme', 'dark');
                        console.log('Switched to dark mode');
                        showTemporaryMessage('Dark mode enabled', 1500, 'info');
                    }
                    
                    // Update toggle switch
                    updateToggleSwitch();
                    
                    // Close sidebar after toggle
                    setTimeout(() => {
                        closeSidebar();
                    }, 300);
                });
            } else {
                console.error('Dark mode toggle button not found');
            }
        }

        // --- Bookmark Functionality ---

        let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || {};

        function toggleBookmark(type, id) {
            const bookmarkId = `${currentSemesterId}_${type}_${id}`;
            const isBookmarked = bookmarks[bookmarkId];
            
            if (isBookmarked) {
                delete bookmarks[bookmarkId];
            } else {
                let title = '';
                let desc = '';
                let parentTitle = semesterData[currentSemesterId].title;

                if (type === 'notes') {
                    const note = semesterData[currentSemesterId].notes.find(n => n.id === id);
                    if (note) {
                        title = note.title;
                        desc = note.desc;
                    }
                } else if (type === 'questions') {
                    const question = semesterData[currentSemesterId].questions.find(q => q.id === id);
                    if (question) {
                        title = question.title;
                        desc = question.desc;
                    }
                }
                bookmarks[bookmarkId] = { type, id, title, desc, parentTitle };
            }

            localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
            updateBookmarkIcons();
            showTemporaryMessage(
                isBookmarked ? 'Bookmark removed' : 'Bookmark added!', 
                2000, 
                isBookmarked ? 'info' : 'success'
            );
        }

        function updateBookmarkIcons() {
            const bookmarkIcons = document.querySelectorAll('.bookmark-icon');
            bookmarkIcons.forEach(icon => {
                const type = icon.dataset.type;
                const id = icon.dataset.id;
                const bookmarkId = `${currentSemesterId}_${type}_${id}`;
                if (bookmarks[bookmarkId]) {
                    icon.setAttribute('fill', 'currentColor');
                } else {
                    icon.setAttribute('fill', 'none');
                }
            });
        }
        
        function renderBookmarks() {
            const bookmarksList = document.getElementById('bookmarks-list');
            bookmarksList.innerHTML = '';

            const bookmarkedItems = Object.keys(bookmarks).map(key => bookmarks[key]);
            if (bookmarkedItems.length === 0) {
                bookmarksList.innerHTML = '<p class="text-gray-500 dark:text-gray-400">No bookmarks saved yet.</p>';
                return;
            }

            bookmarkedItems.forEach(bookmark => {
                let iconSvg = '';
                if (bookmark.type === 'notes') {
                    iconSvg = `<path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h1a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h.01a1 1 0 100-2H10zm3 0a1 1 0 000 2h.01a1 1 0 100-2H13zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H10z" clip-rule="evenodd" />`;
                } else if (bookmark.type === 'questions') {
                    iconSvg = `<path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />`;
                }

                const bookmarkElement = document.createElement('div');
                bookmarkElement.className = 'bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md card-clickable';
                
                // Make bookmark clickable to open PDF
                bookmarkElement.onclick = () => {
                    if (bookmark.type === 'notes') {
                        openNotePDF(bookmark.id);
                    } else if (bookmark.type === 'questions') {
                        openQuestionPDF(bookmark.id);
                    }
                };
                
                bookmarkElement.innerHTML = `
                    <div class="flex justify-between items-center">
                        <div class="flex items-center flex-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3 text-indigo-500 dark:text-indigo-300" viewBox="0 0 20 20" fill="currentColor">
                                ${iconSvg}
                            </svg>
                            <div>
                                <h3 class="font-bold">${bookmark.title}</h3>
                                <p class="text-sm text-gray-500 dark:text-gray-400">${bookmark.desc} <span class="text-xs text-blue-500">(${bookmark.parentTitle})</span></p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-2">
                            <button class="p-2 rounded-full text-red-500 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors" onclick="event.stopPropagation(); removeBookmark('${Object.keys(bookmarks).find(key => bookmarks[key] === bookmark)}')">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 000-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                                </svg>
                            </button>
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                            </svg>
                        </div>
                    </div>
                `;
                bookmarksList.appendChild(bookmarkElement);
            });
        }
        
        function removeBookmark(key) {
            delete bookmarks[key];
            localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
            renderBookmarks();
            updateBookmarkIcons();
        }

        // --- Copy to Clipboard Functionality ---

        function copyToClipboard(text) {
            try {
                // Try modern clipboard API first
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        showTemporaryMessage('Copied to clipboard!', 2000, 'success');
                    }).catch(() => {
                        // Fall back to old method
                        fallbackCopyTextToClipboard(text);
                    });
                } else {
                    // Fall back to old method
                    fallbackCopyTextToClipboard(text);
                }
            } catch (err) {
                fallbackCopyTextToClipboard(text);
            }
        }
        
        function fallbackCopyTextToClipboard(text) {
            const tempInput = document.createElement('input');
            tempInput.value = text;
            document.body.appendChild(tempInput);
            tempInput.select();
            tempInput.setSelectionRange(0, 99999); // For mobile devices
            
            try {
                const successful = document.execCommand('copy');
                if (successful) {
                    showTemporaryMessage('Copied to clipboard!', 2000, 'success');
                } else {
                    showTemporaryMessage('Copy failed', 2000, 'error');
                }
            } catch (err) {
                console.error('Copy failed:', err);
                showTemporaryMessage('Copy failed', 2000, 'error');
            }
            
            document.body.removeChild(tempInput);
        }
        
        // --- Modal Functionality ---
        const modalContainer = document.getElementById('modal-container');
        const modalTitle = document.getElementById('modal-title');
        const modalContent = document.getElementById('modal-content');

        function showModal(type) {
            let title = '';
            let content = '';

            switch(type) {
                case 'feedback':
                    title = 'Send Feedback & Corrections';
                    content = 'This feature would allow you to send us your suggestions and report any errors you find. The form would be a simple text input and submit button.';
                    break;
                case 'search':
                    title = 'Search';
                    content = 'The search bar would appear here, allowing you to quickly find notes, formulas, or questions by keywords.';
                    break;
                case 'syllabus-pdf':
                    title = 'Syllabus PDF';
                    content = 'This would open a link to the complete syllabus PDF in a new tab. You would need to provide the actual URL.';
                    break;
                default:
                    title = 'Info';
                    content = 'This is a general information modal.';
            }
            
            modalTitle.innerText = title;
            modalContent.innerText = content;
            modalContainer.classList.remove('hidden');
        }

        function hideModal() {
            modalContainer.classList.add('hidden');
            
            // Remove fullscreen class if it was added
            const modalBox = document.querySelector('.modal-box');
            if (modalBox) {
                modalBox.classList.remove('modal-fullscreen');
            }
        }

        // Home inline search
        const homeSearch = document.getElementById('home-search');
        const searchResults = document.getElementById('search-results');
        function performSearch(query) {
            const q = (query || '').trim().toLowerCase();
            if (!q) {
                searchResults.classList.add('hidden');
                searchResults.innerHTML = '';
                return;
            }

            const matches = [];
            Object.keys(semesterData).forEach(semId => {
                const sem = semesterData[semId];
                sem.notes.forEach(n => {
                    if (n.title.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q)) {
                        matches.push({ type: 'Note', title: n.title, desc: `${sem.title} · ${n.desc}`, action: `showSemesterContent('${semId}')` });
                    }
                });
                sem.questions.forEach(qq => {
                    if (qq.title.toLowerCase().includes(q) || qq.desc.toLowerCase().includes(q)) {
                        matches.push({ type: 'Question', title: qq.title, desc: `${sem.title} · ${qq.desc}`, action: `showSemesterContent('${semId}')` });
                    }
                });
                sem.formulas.forEach(f => {
                    if (f.text.toLowerCase().includes(q)) {
                        matches.push({ type: 'Formula', title: f.text, desc: sem.title, action: `showSemesterContent('${semId}')` });
                    }
                });
            });

            globalFormulaList.forEach(f => {
                if (f.text.toLowerCase().includes(q)) {
                    matches.push({ type: 'Formula', title: f.text, desc: 'Global', action: `changeTab('formula')` });
                }
            });

            pastQuestionsByYear.forEach(y => {
                if (y.year.includes(q)) {
                    matches.push({ type: 'Past Qn', title: `Year ${y.year}`, desc: y.size, action: `changeTab('past-questions')` });
                }
            });

            if (matches.length === 0) {
                searchResults.innerHTML = '<p class="text-gray-500 dark:text-gray-400">No results.</p>';
                searchResults.classList.remove('hidden');
                return;
            }

            searchResults.innerHTML = matches.slice(0, 8).map(m => `
                <a href="#" class="block bg-white dark:bg-slate-800 p-3 rounded-lg shadow hover:bg-gray-50 dark:hover:bg-slate-700" onclick="${m.action}">
                    <div class="text-xs text-indigo-500">${m.type}</div>
                    <div class="font-medium">${m.title}</div>
                    <div class="text-xs text-gray-500 dark:text-gray-400">${m.desc}</div>
                </a>
            `).join('');
            searchResults.classList.remove('hidden');
        }
        if (homeSearch) {
            homeSearch.addEventListener('input', (e) => performSearch(e.target.value));
        }

        // Enhanced menu functionality
        const menuBtn = document.getElementById('menu-btn');
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const closeSidebarBtn = document.getElementById('close-sidebar');
        
        function openSidebar() {
            sidebar.classList.remove('translate-x-full');
            sidebarOverlay.classList.remove('hidden');
            sidebarOverlay.classList.remove('opacity-0');
            sidebarOverlay.classList.add('opacity-100');
        }
        
        function closeSidebar() {
            sidebar.classList.add('translate-x-full');
            sidebarOverlay.classList.add('hidden');
            sidebarOverlay.classList.remove('opacity-100');
            sidebarOverlay.classList.add('opacity-0');
        }
        
        menuBtn.addEventListener('click', openSidebar);
        closeSidebarBtn?.addEventListener('click', closeSidebar);
        sidebarOverlay.addEventListener('click', closeSidebar);
        
        // Enhanced search functionality for header search button
        const searchBtn = document.getElementById('search-btn');
        
        function focusMainSearch() {
            // If on home tab, focus the main search
            if (document.getElementById('home').classList.contains('active')) {
                document.getElementById('home-search').focus();
            } else {
                // Switch to home and focus search
                changeTab('home');
                setTimeout(() => {
                    document.getElementById('home-search').focus();
                }, 100);
            }
        }
        
        searchBtn?.addEventListener('click', focusMainSearch);

        // --- Enhanced Toast Notifications ---
        function showTemporaryMessage(message, duration = 2000, type = 'info') {
            // Remove existing toasts
            document.querySelectorAll('.toast').forEach(toast => toast.remove());
            
            const toast = document.createElement('div');
            toast.className = 'toast';
            
            // Add icon based on type
            let icon = '';
            let colorClass = '';
            switch(type) {
                case 'success':
                    icon = '✓';
                    colorClass = 'bg-green-600';
                    break;
                case 'error':
                    icon = '✕';
                    colorClass = 'bg-red-600';
                    break;
                case 'warning':
                    icon = '⚠';
                    colorClass = 'bg-amber-600';
                    break;
                default:
                    icon = 'ℹ';
                    colorClass = 'bg-blue-600';
            }
            
            toast.className += ` ${colorClass}`;
            toast.innerHTML = `
                <div class="flex items-center space-x-2">
                    <span class="text-lg">${icon}</span>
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
            }, duration);
        }
        
        // --- Global Formula Render with Search ---
        let filteredFormulas = [...globalFormulaList];
        
        function renderGlobalFormulas(formulas = filteredFormulas) {
            const container = document.getElementById('global-formulas');
            if (!container) return;
            container.innerHTML = '';
            
            if (formulas.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-8">
                        <div class="w-16 h-16 bg-gray-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                            </svg>
                        </div>
                        <p class="text-gray-500 dark:text-gray-400">No formulas found</p>
                    </div>
                `;
                return;
            }
            
            formulas.forEach(f => {
                const row = document.createElement('div');
                row.className = 'bg-white dark:bg-slate-800 p-5 rounded-2xl shadow-lg border border-gray-100 dark:border-slate-700 flex justify-between items-center hover:shadow-xl transition-all duration-200';
                const safeText = f.text.replace(/'/g, "\\'");
                row.innerHTML = `
                    <div class="flex-1">
                        <p class="font-mono text-lg text-gray-900 dark:text-white">${f.text}</p>
                    </div>
                    <button class="ml-4 p-3 rounded-xl bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-900/50 transition-colors" onclick="copyToClipboard('${safeText}')">
                        <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M8 2a2 2 0 00-2 2v2H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V8a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H8zM6 4a.5.5 0 01.5-.5h5a.5.5 0 01.5.5v1H6V4zm2 5a.5.5 0 01.5-.5h3a.5.5 0 010 1h-3A.5.5 0 018 9z" />
                        </svg>
                    </button>
                `;
                container.appendChild(row);
            });
        }
        
        // Formula search functionality
        function setupFormulaSearch() {
            const formulaSearch = document.getElementById('formula-search');
            if (formulaSearch) {
                formulaSearch.addEventListener('input', (e) => {
                    const query = e.target.value.toLowerCase().trim();
                    if (query === '') {
                        filteredFormulas = [...globalFormulaList];
                    } else {
                        filteredFormulas = globalFormulaList.filter(formula => 
                            formula.text.toLowerCase().includes(query)
                        );
                    }
                    renderGlobalFormulas(filteredFormulas);
                });
            }
        }

        // --- Past Questions Render ---
        function renderPastQuestions() {
            const container = document.getElementById('years-list');
            if (!container) return;
            container.innerHTML = '';
            pastQuestionsByYear.forEach(item => {
                const row = document.createElement('div');
                row.className = 'bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md card-clickable';
                row.onclick = () => openPDF(item.file);
                row.innerHTML = `
                    <div class="flex justify-between items-center">
                        <div class="flex items-center flex-1">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3 text-indigo-500 dark:text-indigo-300" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                            </svg>
                            <div>
                                <h3 class="font-bold">Year ${item.year}</h3>
                                <p class="text-sm text-gray-500 dark:text-gray-400">PDF · ${item.size}</p>
                            </div>
                        </div>
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </div>
                `;
                container.appendChild(row);
            });
        }

        function openPDF(path) {
            console.log('Opening PDF:', path);
            
            // Check if file exists by trying to fetch it
            checkPDFExists(path).then(exists => {
                if (!exists) {
                    showModal('note-pdf');
                    modalTitle.innerText = 'PDF Not Found';
                    modalContent.innerHTML = `
                        <div class="text-center space-y-3">
                            <div class="text-red-500">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p class="text-sm text-gray-600 dark:text-gray-400">File not found: <code class="bg-gray-100 dark:bg-gray-700 px-1 rounded">${path}</code></p>
                            <p class="text-xs text-gray-500 dark:text-gray-400">Please make sure the PDF file exists in the correct location.</p>
                        </div>
                    `;
                    return;
                }
                
                try {
                    if (window.cordova && window.cordova.plugins && window.cordova.plugins.fileOpener2) {
                        // For Cordova app, try to open with native PDF viewer
                        window.cordova.plugins.fileOpener2.open(path, 'application/pdf', {
                            error: function(e) {
                                console.log('Error opening file:', e);
                                showWebPreview(path);
                            },
                            success: function() {
                                console.log('File opened successfully');
                            }
                        });
                        return;
                    }
                } catch (e) {
                    console.log('Cordova fileOpener2 not available:', e);
                }
                
                // Web preview fallback
                showWebPreview(path);
            }).catch(err => {
                console.error('Error checking PDF:', err);
                showWebPreview(path);
            });
        }
        
        function checkPDFExists(path) {
            return fetch(path, { method: 'HEAD' })
                .then(response => {
                    console.log('PDF check response:', response.status);
                    return response.ok;
                })
                .catch(err => {
                    console.log('PDF check failed:', err);
                    return false;
                });
        }
        
        function showWebPreview(path) {
            showModal('note-pdf');
            modalTitle.innerText = 'PDF Preview';
            
            // Make modal fullscreen
            const modalBox = document.querySelector('.modal-box');
            if (modalBox) {
                modalBox.classList.add('modal-fullscreen');
            }
            
            modalContent.innerHTML = `
                <div class="h-full flex flex-col">
                    <div class="flex justify-between items-center mb-2 bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded text-xs">
                        <span class="text-gray-600 dark:text-gray-400 truncate">${path.split('/').pop()}</span>
                        <div class="flex gap-1">
                            <a href="${path}" target="_blank" class="px-2 py-1 bg-blue-500 text-white rounded text-xs">Open</a>
                            <a href="${path}" download class="px-2 py-1 bg-green-500 text-white rounded text-xs">Save</a>
                        </div>
                    </div>
                    <div class="flex-1 border border-gray-300 dark:border-gray-600 rounded overflow-hidden">
                        <iframe src="${path}" width="100%" height="100%" class="block w-full h-full" style="min-height: 75vh;" onload="console.log('PDF loaded')" onerror="console.log('PDF error')">
                            <div class="p-6 text-center">
                                <div class="text-4xl mb-3">📄</div>
                                <p class="text-gray-600 dark:text-gray-400 mb-3">Cannot preview PDF</p>
                                <a class="text-blue-500 underline" href="${path}" target="_blank">Open PDF</a>
                            </div>
                        </iframe>
                    </div>
                </div>
            `;
        }

        // --- Sidebar actions ---
        function openExternal(url) {
            try {
                if (window.cordova && window.cordova.InAppBrowser) {
                    window.cordova.InAppBrowser.open(url, '_system');
                } else {
                    window.open(url, '_blank');
                }
            } catch (e) {
                window.open(url, '_blank');
            }
        }

        function rateApp() {
            // Replace with actual Play Store listing URL
            openExternal('https://play.google.com/store/apps/details?id=io.ctevt.chemnote');
        }

        function openFeedback() {
            // Simple mailto for now; can be replaced with in-app form
            window.location.href = 'mailto:you@example.com?subject=CtevtChemNote%20Feedback';
        }

        // --- Settings Functions ---
        function updateSettingsInfo() {
            // Update bookmark count
            const bookmarkCount = Object.keys(bookmarks).length;
            const bookmarkCountEl = document.getElementById('bookmark-count');
            if (bookmarkCountEl) {
                bookmarkCountEl.textContent = bookmarkCount;
            }

            // Update current theme
            const isDarkMode = document.documentElement.classList.contains('dark');
            const currentThemeEl = document.getElementById('current-theme');
            if (currentThemeEl) {
                currentThemeEl.textContent = isDarkMode ? 'Dark' : 'Light';
            }
        }

        function clearAllData() {
            if (confirm('Are you sure you want to clear all data? This will remove all bookmarks and reset settings.')) {
                // Clear bookmarks
                bookmarks = {};
                localStorage.removeItem('bookmarks');
                
                // Reset theme to light
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                
                // Update settings display
                updateSettingsInfo();
                
                // Update toggle text
                const span = document.querySelector('#dark-mode-toggle span');
                if (span) span.textContent = 'Dark Mode';
                
                showTemporaryMessage('All data cleared successfully', 2000, 'success');
            }
        }
        
        // Initial setup
        window.addEventListener('load', () => {
            console.log('App loaded, initializing...');
            initDarkMode();
            setupDarkModeToggle();
            setupFormulaSearch();
            changeTab('home');
            renderGlobalFormulas();
            console.log('App initialization complete');
        });
        
        // Also set up on DOM ready if window.load doesn't fire
        document.addEventListener('DOMContentLoaded', () => {
            console.log('DOM ready, initializing...');
            initDarkMode();
            setupDarkModeToggle();
            setupFormulaSearch();
        });
/* Modern ChemNote App Styles - Student Friendly Design */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

/* CSS Custom Properties for Consistent Design */
:root {
    --primary-50: #f0f9ff;
    --primary-100: #e0f2fe;
    --primary-500: #3b82f6;
    --primary-600: #2563eb;
    --primary-700: #1d4ed8;
    --primary-900: #1e3a8a;
    
    --accent-400: #34d399;
    --accent-500: #10b981;
    
    --gray-50: #f8fafc;
    --gray-100: #f1f5f9;
    --gray-200: #e2e8f0;
    --gray-300: #cbd5e1;
    --gray-400: #94a3b8;
    --gray-500: #64748b;
    --gray-600: #475569;
    --gray-700: #334155;
    --gray-800: #1e293b;
    --gray-900: #0f172a;
    
    --success: #10b981;
    --warning: #f59e0b;
    --error: #ef4444;
    
    --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
    --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
    --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
    --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
    
    --radius-sm: 0.375rem;
    --radius-md: 0.5rem;
    --radius-lg: 0.75rem;
    --radius-xl: 1rem;
    --radius-2xl: 1.5rem;
    
    --transition-fast: 150ms ease-in-out;
    --transition-medium: 300ms ease-in-out;
    --transition-slow: 500ms ease-in-out;
}

/* Dark mode variables */
.dark {
    --bg-primary: #0f172a;
    --bg-secondary: #1e293b;
    --bg-tertiary: #334155;
    --text-primary: #f8fafc;
    --text-secondary: #cbd5e1;
    --border-color: #475569;
}

/* Light mode variables */
:root {
    --bg-primary: #ffffff;
    --bg-secondary: #f8fafc;
    --bg-tertiary: #f1f5f9;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
    --border-color: #e2e8f0;
}

/* Base Styles */
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    color: var(--text-primary);
    background: var(--bg-primary);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
}

/* Hide content pages by default */
.content-page {
    display: none;
    animation: fadeIn 0.3s ease-in-out;
}

.content-page.active {
    display: block;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}

/* Enhanced Navigation Styles */
.nav-item {
    position: relative;
    color: var(--gray-500);
    transition: all var(--transition-fast);
    min-height: 48px;
    min-width: 48px;
    border-radius: var(--radius-xl);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.nav-item:hover {
    background-color: var(--gray-100);
    color: var(--primary-600);
    transform: translateY(-1px);
}

.dark .nav-item:hover {
    background-color: var(--gray-800);
    color: var(--primary-400);
}

.nav-item.active {
    color: var(--primary-600);
    background-color: var(--primary-50);
}

.dark .nav-item.active {
    color: var(--primary-400);
    background-color: rgba(59, 130, 246, 0.1);
}

.nav-item.active .nav-indicator {
    opacity: 1;
    transform: translateX(-50%) scale(1);
}

.nav-indicator {
    transition: all var(--transition-fast);
    transform: translateX(-50%) scale(0);
}

/* Enhanced Card Styles */
.card-clickable {
    cursor: pointer;
    transition: all var(--transition-medium);
    position: relative;
    overflow: hidden;
}

.card-clickable:hover {
    transform: translateY(-4px);
    box-shadow: var(--shadow-xl);
}

.card-clickable:active {
    transform: translateY(-2px);
}

.dark .card-clickable:hover {
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.4);
}

/* Button Enhancements */
button, .btn {
    font-family: inherit;
    cursor: pointer;
    border: none;
    outline: none;
    transition: all var(--transition-fast);
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    position: relative;
    overflow: hidden;
}

button:focus-visible, .btn:focus-visible {
    outline: 2px solid var(--primary-500);
    outline-offset: 2px;
}

/* Loading Animation */
.loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 2px solid transparent;
    border-top: 2px solid currentColor;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* Smooth Scrolling */
.scrollable-content {
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
}

/* Touch Optimizations */
* {
    -webkit-tap-highlight-color: transparent;
    -webkit-touch-callout: none;
    -webkit-user-select: none;
    user-select: none;
}

input, textarea {
    -webkit-user-select: text;
    user-select: text;
}

/* Enhanced Input Styles */
input[type="text"], input[type="search"], textarea {
    font-family: inherit;
    border: 1px solid var(--border-color);
    background-color: var(--bg-primary);
    color: var(--text-primary);
    transition: all var(--transition-fast);
}

input:focus, textarea:focus {
    border-color: var(--primary-500);
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Backdrop Effects */
.backdrop-blur {
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
}

/* Animation Classes */
.animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

.animate-bounce {
    animation: bounce 1s infinite;
}

@keyframes bounce {
    0%, 100% { transform: translateY(-25%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
    50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
}

/* Enhanced Modal Styles */
.modal-fullscreen {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    right: 0 !important;
    bottom: 0 !important;
    width: 100vw !important;
    height: 100vh !important;
    max-width: 100vw !important;
    max-height: 100vh !important;
    margin: 0 !important;
    transform: none !important;
    border-radius: 0 !important;
    z-index: 9999;
}

/* Search Results Styling */
#search-results a {
    transition: all var(--transition-fast);
    border-left: 3px solid transparent;
}

#search-results a:hover {
    border-left-color: var(--primary-500);
    background-color: var(--primary-50);
    transform: translateX(4px);
}

.dark #search-results a:hover {
    background-color: rgba(59, 130, 246, 0.1);
}

/* Improved Typography */
h1, h2, h3, h4, h5, h6 {
    font-weight: 600;
    line-height: 1.25;
    color: var(--text-primary);
}

p {
    color: var(--text-secondary);
    line-height: 1.6;
}

/* Enhanced Spacing System */
.space-y-2 > * + * { margin-top: 0.5rem; }
.space-y-3 > * + * { margin-top: 0.75rem; }
.space-y-4 > * + * { margin-top: 1rem; }
.space-y-6 > * + * { margin-top: 1.5rem; }
.space-y-8 > * + * { margin-top: 2rem; }

.space-x-2 > * + * { margin-left: 0.5rem; }
.space-x-3 > * + * { margin-left: 0.75rem; }
.space-x-4 > * + * { margin-left: 1rem; }

/* Responsive Design Enhancements */
@media (max-width: 640px) {
    .container {
        padding-left: 1rem;
        padding-right: 1rem;
    }
    
    h1 { font-size: 1.5rem; }
    h2 { font-size: 1.25rem; }
    h3 { font-size: 1.125rem; }
    
    .card-clickable:hover {
        transform: translateY(-2px);
    }
}

@media (max-width: 480px) {
    .grid-cols-2 {
        grid-template-columns: 1fr;
    }
    
    .sm\\:col-span-2 {
        grid-column: span 1;
    }
}

/* Accessibility Improvements */
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
    :root {
        --border-color: #000000;
        --text-secondary: #000000;
    }
    
    .dark {
        --border-color: #ffffff;
        --text-secondary: #ffffff;
    }
}

/* Performance Optimizations */
.card-clickable, .nav-item, button {
    will-change: transform;
}

/* Print Styles */
@media print {
    .no-print {
        display: none !important;
    }
    
    .print-only {
        display: block !important;
    }
    
    body {
        background: white !important;
        color: black !important;
    }
}

/* Content-specific styles */
.formula-text {
    font-family: 'Courier New', 'Monaco', monospace;
    background-color: var(--bg-secondary);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    padding: 0.75rem;
    font-size: 1.1rem;
    letter-spacing: 0.025em;
}

/* Success/Error States */
.success-state {
    background-color: rgba(16, 185, 129, 0.1);
    border-color: var(--success);
    color: var(--success);
}

.error-state {
    background-color: rgba(239, 68, 68, 0.1);
    border-color: var(--error);
    color: var(--error);
}

/* Loading States */
.loading-placeholder {
    background: linear-gradient(90deg, var(--gray-200) 25%, var(--gray-100) 50%, var(--gray-200) 75%);
    background-size: 200% 100%;
    animation: loading 1.5s infinite;
}

.dark .loading-placeholder {
    background: linear-gradient(90deg, var(--gray-700) 25%, var(--gray-600) 50%, var(--gray-700) 75%);
    background-size: 200% 100%;
}

@keyframes loading {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
}

/* Floating Action Button Style */
.fab {
    position: fixed;
    bottom: 90px;
    right: 20px;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-500), var(--accent-500));
    color: white;
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    transition: all var(--transition-medium);
}

.fab:hover {
    transform: scale(1.1);
    box-shadow: var(--shadow-xl);
}

/* Notification Toast */
.toast {
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--gray-800);
    color: white;
    padding: 12px 24px;
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-lg);
    z-index: 9999;
    opacity: 0;
    transition: all var(--transition-medium);
}

.toast.show {
    opacity: 1;
    transform: translateX(-50%) translateY(-10px);
}

.dark .toast {
    background: var(--gray-200);
    color: var(--gray-900);
}
