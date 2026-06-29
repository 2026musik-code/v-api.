import { Hono } from 'hono'
import { cors } from 'hono/cors'

export type Bindings = {
  AI_CONFIG: {
    get: (key: string) => Promise<string | null> | string | null;
    put: (key: string, value: string) => Promise<void>;
  }
}

const app = new Hono<{ Bindings: Bindings }>()

// Mengaktifkan CORS agar API ini bisa dipanggil dari frontend/domain lain
app.use('/api/*', cors())

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NVIDIA AI Studio</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Inter', sans-serif; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.2); }
    </style>
</head>
<body class="bg-[#050505] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.15),rgba(255,255,255,0))] text-slate-200 min-h-screen flex flex-col items-center pt-20 md:pt-28 px-4 md:px-8 pb-4 md:pb-8 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
    <!-- Top Navigation Bar -->
    <nav class="fixed top-0 left-0 w-full z-50 bg-[#0a0a0a]/90 border-b border-white/[0.08] shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-2xl">
        <div class="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between">
            <!-- Logo & Title -->
            <div class="flex items-center gap-3 md:gap-4">
                <div class="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-400 p-[1px] shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <div class="w-full h-full bg-[#0a0a0a] rounded-[11px] flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:h-6 md:w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                    </div>
                </div>
                <h1 class="text-xl md:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 tracking-tight">RUTE API</h1>
            </div>

            <!-- Menu Button -->
            <div class="relative">
                <button id="menu-btn" class="p-2 md:p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.1] shadow-lg backdrop-blur-xl text-slate-300 hover:bg-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-400 transition-all focus:outline-none group">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 md:h-6 md:w-6 transition-transform group-active:scale-95" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </div>
    </nav>

    <!-- Sidebar Overlay -->
    <div id="sidebar-overlay" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] hidden opacity-0 transition-opacity duration-300"></div>
    
    <!-- Sidebar -->
    <div id="sidebar" class="fixed top-0 right-0 h-full w-[70vw] max-w-[280px] md:w-80 bg-[#0a0a0a]/95 border-l border-white/[0.08] shadow-[0_0_50px_rgba(0,0,0,0.8)] backdrop-blur-3xl z-[70] transform translate-x-full transition-transform duration-300 ease-in-out flex flex-col">
        <div class="p-5 md:p-6 flex items-center justify-between border-b border-white/[0.08]">
            <h2 class="text-lg font-bold text-slate-200 tracking-wide">Menu</h2>
            <button id="close-sidebar-btn" class="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-slate-200 transition-colors focus:outline-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
        <div class="py-5 px-4 flex-1 overflow-y-auto">
            <a href="#" id="menu-profil" class="block px-5 py-3.5 mb-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[14px] font-medium text-slate-200 hover:bg-emerald-500/20 hover:border-emerald-500/40 hover:text-emerald-400 transition-all flex items-center gap-4 shadow-sm shadow-black/20">
                <div class="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
                Profil User
            </a>
            <a href="#" id="menu-chat" class="block px-5 py-3.5 mb-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[14px] font-medium text-slate-200 hover:bg-blue-500/20 hover:border-blue-500/40 hover:text-blue-400 transition-all flex items-center gap-4 shadow-sm shadow-black/20">
                <div class="p-1.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>
                </div>
                Roam Chat Umum
            </a>
            <a href="#" id="menu-getkey" class="block px-5 py-3.5 mb-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[14px] font-medium text-slate-200 hover:bg-amber-500/20 hover:border-amber-500/40 hover:text-amber-400 transition-all flex items-center gap-4 shadow-sm shadow-black/20">
                <div class="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                </div>
                Get Key
            </a>
            <a href="#" id="menu-settings" class="block px-5 py-3.5 mb-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-[14px] font-medium text-slate-200 hover:bg-purple-500/20 hover:border-purple-500/40 hover:text-purple-400 transition-all flex items-center gap-4 shadow-sm shadow-black/20">
                <div class="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                Pengaturan
            </a>
            <div class="my-3 mx-2 border-t border-white/10"></div>
            <a href="#" id="menu-admin" class="block px-5 py-3.5 rounded-xl bg-red-500/[0.05] border border-red-500/[0.1] text-[14px] font-medium text-red-400 hover:bg-red-500/20 hover:border-red-500/40 transition-all flex items-center gap-4 shadow-sm shadow-black/20">
                <div class="p-1.5 rounded-lg bg-red-500/10 text-red-400">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                Admin
            </a>
        </div>
    </div>

    <div class="max-w-7xl w-full mx-auto relative">

        <!-- API Telemetry Dashboard -->
        <div class="mb-3 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <!-- Metric 1: Permintaan Request -->
            <div class="bg-white/[0.01] rounded-2xl p-4 md:p-6 border border-white/[0.03] shadow-2xl backdrop-blur-xl hover:bg-white/[0.02] transition-colors group">
                <div class="flex items-center justify-between mb-4">
                    <span class="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wider uppercase group-hover:text-emerald-400 transition-colors truncate pr-2">Permintaan Request</span>
                    <div class="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    </div>
                </div>
                <div class="flex items-end gap-2">
                    <span class="text-2xl md:text-3xl font-bold text-slate-200">2.4<span class="text-base md:text-lg text-slate-500 font-medium">M</span></span>
                    <span class="text-xs font-medium text-emerald-400 mb-1 flex items-center gap-1">+18%</span>
                </div>
                <div class="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-orange-500 to-amber-400 w-[75%] rounded-full"></div>
                </div>
            </div>

            <!-- Metric 2: Network Latency -->
            <div class="bg-white/[0.01] rounded-2xl p-4 md:p-6 border border-white/[0.03] shadow-2xl backdrop-blur-xl hover:bg-white/[0.02] transition-colors group">
                <div class="flex items-center justify-between mb-4">
                    <span class="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wider uppercase group-hover:text-emerald-400 transition-colors truncate pr-2">Network Latency</span>
                    <div class="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                </div>
                <div class="flex items-end gap-2">
                    <span class="text-2xl md:text-3xl font-bold text-slate-200">24<span class="text-base md:text-lg text-slate-500 font-medium">ms</span></span>
                    <span class="text-xs font-medium text-emerald-400 mb-1 flex items-center gap-1">-12%</span>
                </div>
                <div class="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-400 w-[85%] rounded-full"></div>
                </div>
            </div>

            <!-- Metric 3: Token Utilization -->
            <div class="bg-white/[0.01] rounded-2xl p-4 md:p-6 border border-white/[0.03] shadow-2xl backdrop-blur-xl hover:bg-white/[0.02] transition-colors group">
                <div class="flex items-center justify-between mb-4">
                    <span class="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wider uppercase group-hover:text-emerald-400 transition-colors truncate pr-2">Token Utilization</span>
                    <div class="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    </div>
                </div>
                <div class="flex items-end gap-2">
                    <span class="text-2xl md:text-3xl font-bold text-slate-200">1.2<span class="text-base md:text-lg text-slate-500 font-medium">M</span></span>
                    <span class="text-xs font-medium text-red-400 mb-1 flex items-center gap-1">+5.4%</span>
                </div>
                <div class="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-blue-500 to-indigo-400 w-[60%] rounded-full"></div>
                </div>
            </div>

            <!-- Metric 4: Active Nodes -->
            <div class="bg-white/[0.01] rounded-2xl p-4 md:p-6 border border-white/[0.03] shadow-2xl backdrop-blur-xl hover:bg-white/[0.02] transition-colors group">
                <div class="flex items-center justify-between mb-4">
                    <span class="text-[10px] md:text-xs font-semibold text-slate-500 tracking-wider uppercase group-hover:text-emerald-400 transition-colors truncate pr-2">Active Nodes</span>
                    <div class="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                    </div>
                </div>
                <div class="flex items-end gap-2">
                    <span class="text-2xl md:text-3xl font-bold text-slate-200">14<span class="text-base md:text-lg text-slate-500 font-medium">/16</span></span>
                    <span class="text-xs font-medium text-slate-400 mb-1 flex items-center gap-1">Global</span>
                </div>
                <div class="mt-4 flex gap-1">
                    <div class="h-1 flex-1 bg-purple-500 rounded-full"></div>
                    <div class="h-1 flex-1 bg-purple-500 rounded-full"></div>
                    <div class="h-1 flex-1 bg-purple-500 rounded-full"></div>
                    <div class="h-1 flex-1 bg-purple-500/30 rounded-full"></div>
                </div>
            </div>
        </div>

        <!-- Models Grid -->
        <div class="mb-6">
            <div class="w-full mb-3">
                <div class="w-full py-3 md:py-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)] backdrop-blur-md flex items-center justify-center">
                    <h2 class="text-sm md:text-base font-bold text-emerald-400 tracking-widest uppercase">AI Models Inventory</h2>
                </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
                <!-- Model 1 -->
                <div onclick="openTestModal('google/diffusiongemma-26b-a4b-it')" class="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl p-5 border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.1)] backdrop-blur-xl hover:from-emerald-500/30 hover:to-teal-500/30 hover:border-emerald-400/60 hover:shadow-[0_0_30px_rgba(16,185,129,0.25)] hover:-translate-y-1 active:scale-95 transition-all duration-200 cursor-pointer group relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </div>
                    <h3 class="text-lg font-bold text-slate-200 mb-1.5 group-hover:text-emerald-400 transition-colors">Diffusion Gemma 26B</h3>
                    <p class="text-[11px] text-emerald-500/70 font-mono mb-5 truncate">google/diffusiongemma-26b-a4b-it</p>
                    <div class="flex items-center gap-2 mt-auto">
                        <span class="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider">Vision</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Text</span>
                    </div>
                </div>

                <!-- Model 2 -->
                <div onclick="openTestModal('deepseek-ai/deepseek-v4-pro')" class="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl p-5 border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.1)] backdrop-blur-xl hover:from-purple-500/30 hover:to-pink-500/30 hover:border-purple-400/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:-translate-y-1 active:scale-95 transition-all duration-200 cursor-pointer group relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </div>
                    <h3 class="text-lg font-bold text-slate-200 mb-1.5 group-hover:text-purple-400 transition-colors">DeepSeek V4 Pro</h3>
                    <p class="text-[11px] text-purple-400/70 font-mono mb-5 truncate">deepseek-ai/deepseek-v4-pro</p>
                    <div class="flex items-center gap-2 mt-auto">
                        <span class="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400 text-[10px] font-bold uppercase tracking-wider">Reasoning</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Text</span>
                    </div>
                </div>

                <!-- Model 3 -->
                <div onclick="openTestModal('meta/llama3-70b-instruct')" class="bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-2xl p-5 border border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.1)] backdrop-blur-xl hover:from-orange-500/30 hover:to-amber-500/30 hover:border-orange-400/60 hover:shadow-[0_0_30px_rgba(249,115,22,0.25)] hover:-translate-y-1 active:scale-95 transition-all duration-200 cursor-pointer group relative overflow-hidden">
                    <div class="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </div>
                    <h3 class="text-lg font-bold text-slate-200 mb-1.5 group-hover:text-orange-400 transition-colors">Llama 3 (70B)</h3>
                    <p class="text-[11px] text-orange-400/70 font-mono mb-5 truncate">meta/llama3-70b-instruct</p>
                    <div class="flex items-center gap-2 mt-auto">
                        <span class="px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-bold uppercase tracking-wider">Instruct</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Text</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Integration & Docs Title -->
        <div class="w-full mb-3 mt-4">
            <div class="w-full py-3 md:py-4 rounded-xl bg-blue-500/5 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.05)] backdrop-blur-md flex items-center justify-center">
                <h2 class="text-sm md:text-base font-bold text-blue-400 tracking-widest uppercase">API Integration & Docs</h2>
            </div>
        </div>

        <div class="mb-10 grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
            <!-- /api/chat -->
            <div class="lg:col-span-1 bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-2xl p-5 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.05)] backdrop-blur-xl relative overflow-hidden flex flex-col">
                <div class="flex items-center gap-3 mb-3">
                    <span class="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">POST</span>
                    <h3 class="text-lg font-bold text-slate-200 tracking-wide">/api/chat</h3>
                </div>
                <p class="text-[12px] text-slate-400 mb-4 leading-relaxed flex-1">Execute chat completions or vision analysis via the proxy endpoint. Securely routes requests through Cloudflare Workers to the NVIDIA inference network.</p>
                
                <h4 class="text-[10px] font-bold text-emerald-400/70 uppercase tracking-widest mb-2">Request Body (JSON)</h4>
                <div class="bg-black/40 rounded-xl p-4 border border-emerald-500/10 shadow-inner w-full overflow-x-auto">
<pre class="font-mono text-[11px] leading-snug"><code class="text-slate-300">{
  <span class="text-blue-300">"model"</span>: <span class="text-emerald-300">"..."</span>,
  <span class="text-blue-300">"message"</span>: <span class="text-emerald-300">"..."</span>,
  <span class="text-blue-300">"media"</span>: <span class="text-emerald-300">"..."</span>
}</code></pre>
                </div>
            </div>

            <!-- cURL Examples -->
            <div class="lg:col-span-1 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 rounded-2xl p-5 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.05)] backdrop-blur-xl relative overflow-hidden flex flex-col">
                <h4 class="text-[11px] font-bold text-indigo-400 uppercase tracking-widest mb-3">cURL Implementation</h4>
                <div class="bg-black/40 rounded-xl p-4 border border-indigo-500/10 shadow-inner relative group w-full flex-1 overflow-x-auto">
                    <button class="absolute top-2 right-2 p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-200 transition-colors opacity-0 group-hover:opacity-100 z-10">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                    </button>
<pre class="font-mono text-[11px] leading-snug"><code class="text-slate-300"><span class="text-pink-400">curl</span> -X POST .../api/chat \
  -H <span class="text-emerald-300">"Content-Type: application/json"</span> \
  -d <span class="text-emerald-300">'{
    "model": "deepseek-ai/...",
    "message": "Hello, world!"
  }'</span></code></pre>
                </div>
            </div>

            <!-- SSE Stream -->
            <div class="lg:col-span-1 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl p-5 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.05)] backdrop-blur-xl relative overflow-hidden flex flex-col">
                <h4 class="text-[11px] font-bold text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <div class="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></div>
                    Stream Response (SSE)
                </h4>
                <div class="bg-black/40 rounded-xl p-4 border border-purple-500/10 shadow-inner flex-1 overflow-x-auto">
<div class="font-mono text-[10px] text-slate-500 whitespace-pre">data: {"id":"123","choices":[{"delta":{"content":"Hel"}}]}

data: {"id":"123","choices":[{"delta":{"content":"lo "}}]}

data: {"id":"123","choices":[{"delta":{"content":"world!"}}]}

data: [DONE]</div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Overlay -->
    <div id="test-modal" class="fixed inset-0 bg-black/60 backdrop-blur-md z-50 hidden flex-col items-center justify-center p-4 md:p-8 opacity-0 transition-all duration-300">
        <div id="test-modal-content" class="bg-[#0a0a0a] border border-white/10 rounded-3xl w-full max-w-5xl h-[85vh] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative transform scale-95 transition-all duration-300">
            
            <!-- Modal Header -->
            <div class="bg-white/[0.02] border-b border-white/10 p-5 flex items-center justify-between">
                <div class="flex items-center gap-4">
                    <div class="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    </div>
                    <div>
                        <h2 class="text-lg font-bold text-slate-200">API Sandbox</h2>
                        <p class="text-xs text-emerald-400 font-mono" id="modal-model-label">model_name</p>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <!-- API Key input inside modal header -->
                    <div class="hidden md:flex relative group">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                        </div>
                        <input type="password" id="api-key-input" class="w-64 bg-black/40 text-slate-200 rounded-lg pl-9 pr-20 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 border border-white/5 transition-all placeholder-slate-600 text-xs shadow-inner" placeholder="NVIDIA API Key">
                        <button onclick="saveApiKey()" class="absolute inset-y-1 right-1 bg-white/10 hover:bg-white/20 text-white px-3 rounded font-medium transition-all border border-white/5 text-[10px] uppercase tracking-wider">Save</button>
                    </div>
                    <button onclick="closeTestModal()" class="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>
            </div>

            <!-- Chat Area -->
            <div class="flex-1 bg-[#050505] relative overflow-hidden flex flex-col">
                <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>
                
                <div id="chat-history" class="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 scroll-smooth">
                    <div class="flex justify-start">
                        <div class="bg-white/[0.03] border border-white/[0.05] text-slate-300 px-5 py-4 rounded-2xl rounded-tl-sm max-w-[90%] md:max-w-[80%] shadow-sm leading-relaxed text-sm">
                            <div class="flex items-center gap-2 mb-2">
                                <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                                <span class="text-xs font-semibold text-emerald-400 tracking-wider">SYSTEM SECURE</span>
                            </div>
                            Connected to Sandbox. Input a prompt to test this model.
                        </div>
                    </div>
                </div>

                <!-- Input Area -->
                <div class="p-4 md:p-6 bg-white/[0.02] border-t border-white/[0.05] backdrop-blur-xl relative z-20">
                    <input type="hidden" id="model-input" value="">
                    <div class="flex gap-3">
                        <label class="bg-black/50 hover:bg-black/80 text-slate-300 px-4 py-3.5 rounded-xl cursor-pointer border border-white/10 flex items-center justify-center transition-all shrink-0 hover:border-emerald-500/30 group shadow-inner" title="Upload Media">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-400 group-hover:text-emerald-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                            </svg>
                            <input type="file" id="media-input" accept="image/*,video/*" class="hidden" onchange="handleMediaChange(event)">
                        </label>
                        
                        <div id="media-preview-container" class="hidden items-center justify-center bg-black/50 rounded-xl px-2 shrink-0 border border-white/10 relative group cursor-pointer overflow-hidden transition-all shadow-inner" onclick="clearMedia()">
                            <img id="media-preview" class="h-10 w-10 object-cover rounded shadow-md" src="" alt="Preview">
                            <div class="absolute inset-0 bg-black/60 hidden group-hover:flex items-center justify-center backdrop-blur-sm transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                            </div>
                        </div>
                        
                        <div class="flex-1 relative">
                            <input type="text" id="message-input" class="w-full bg-black/50 text-slate-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 border border-white/10 transition-all placeholder-slate-600 text-sm shadow-inner" placeholder="Initiate query..." onkeypress="handleKeyPress(event)">
                        </div>
                        
                        <button onclick="sendMessage()" id="send-btn" class="bg-emerald-500/90 hover:bg-emerald-400 text-emerald-950 px-8 py-3.5 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] shrink-0 border border-emerald-400/50 flex items-center justify-center gap-2">
                            <span>Execute</span>
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Global Modal Overlay -->
    <div id="modal-overlay" class="fixed inset-0 bg-black/80 backdrop-blur-md z-[80] hidden opacity-0 transition-opacity duration-300 flex items-center justify-center p-4">
        <!-- Generic Modal Content Container -->
        <div id="modal-container" class="bg-[#0a0a0a] border border-white/[0.08] shadow-[0_0_50px_rgba(0,0,0,0.8)] rounded-2xl w-full max-w-md transform scale-95 opacity-0 transition-all duration-300">
            <div class="p-5 border-b border-white/[0.08] flex items-center justify-between">
                <h3 id="modal-title" class="text-lg font-bold text-slate-200">Judul Modal</h3>
                <button id="close-modal-btn" class="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-slate-200 transition-colors focus:outline-none">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>
            <div id="modal-body" class="p-6">
                <!-- Content gets injected here -->
            </div>
        </div>
    </div>

    <script>
        function openTestModal(modelName) {
            document.getElementById('model-input').value = modelName;
            document.getElementById('modal-model-label').textContent = modelName;
            
            const modal = document.getElementById('test-modal');
            const modalContent = document.getElementById('test-modal-content');
            
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                modalContent.classList.remove('scale-95');
                modalContent.classList.add('scale-100');
            }, 10);
        }

        function closeTestModal() {
            const modal = document.getElementById('test-modal');
            const modalContent = document.getElementById('test-modal-content');
            
            modal.classList.add('opacity-0');
            modalContent.classList.remove('scale-100');
            modalContent.classList.add('scale-95');
            
            setTimeout(() => {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }, 300);
        }

        let currentMediaBase64 = null;
        let currentMediaType = null;

        function handleMediaChange(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                currentMediaBase64 = e.target.result; // contains data:image/...;base64,...
                currentMediaType = file.type;
                
                const previewContainer = document.getElementById('media-preview-container');
                const previewImg = document.getElementById('media-preview');
                
                if (file.type.startsWith('image/')) {
                    previewImg.src = currentMediaBase64;
                    previewImg.classList.remove('hidden');
                } else if (file.type.startsWith('video/')) {
                    // For video just show an icon or generic thumbnail
                    previewImg.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="%2310b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>';
                    previewImg.classList.remove('hidden');
                }
                
                previewContainer.classList.remove('hidden');
                previewContainer.classList.add('flex');
            };
            reader.readAsDataURL(file);
        }

        function clearMedia() {
            currentMediaBase64 = null;
            currentMediaType = null;
            document.getElementById('media-input').value = '';
            
            const previewContainer = document.getElementById('media-preview-container');
            previewContainer.classList.add('hidden');
            previewContainer.classList.remove('flex');
        }

        async function saveApiKey() {
            const apiKey = document.getElementById('api-key-input').value.trim();
            if (!apiKey) {
                alert('API Key tidak boleh kosong!');
                return;
            }
            
            try {
                const response = await fetch('/api/set-key', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ apiKey })
                });
                const data = await response.json();
                
                if (data.success) {
                    alert('Berhasil: ' + data.message);
                    document.getElementById('api-key-input').value = '';
                } else {
                    alert('Gagal: ' + data.error);
                }
            } catch (err) {
                alert('Terjadi kesalahan saat menyimpan API Key');
                console.error(err);
            }
        }

        function escapeHtml(unsafe) {
            return (unsafe || '').toString()
                 .replace(/&/g, "&amp;")
                 .replace(/</g, "&lt;")
                 .replace(/>/g, "&gt;")
                 .replace(/"/g, "&quot;")
                 .replace(/'/g, "&#039;");
        }

        function formatText(text) {
            if (!text) return '';
            let escaped = escapeHtml(text);
            return escaped
                .replace(/\\n/g, '<br>')
                .replace(/\\\`\\\`\\\`([\\s\\S]*?)\\\`\\\`\\\`/g, '<pre class="bg-black/40 p-4 rounded-xl my-3 overflow-x-auto text-xs font-mono border border-white/5 shadow-inner"><code>$1</code></pre>')
                .replace(/\\\`([\\s\\S]*?)\\\`/g, '<code class="bg-emerald-400/10 px-1.5 py-0.5 rounded text-emerald-300 font-mono text-[0.9em] border border-emerald-400/20">$1</code>');
        }

        async function sendMessage() {
            const input = document.getElementById('message-input');
            const modelInput = document.getElementById('model-input');
            const chatHistory = document.getElementById('chat-history');
            const btn = document.getElementById('send-btn');
            
            const message = input.value.trim();
            const model = modelInput.value.trim();
            
            if (!message && !currentMediaBase64) return;
            
            // Format user message for display
            let userDisplay = escapeHtml(message);
            if (currentMediaBase64) {
                if (currentMediaType.startsWith('image/')) {
                    userDisplay = '<img src="' + currentMediaBase64 + '" class="max-w-full h-auto rounded-lg mb-2 max-h-48 object-contain"><br>' + userDisplay;
                } else {
                    userDisplay = '<div class="text-sm text-emerald-300 font-mono mb-1">[Video Terlampir]</div>' + userDisplay;
                }
            }

            // Add user message
            chatHistory.insertAdjacentHTML('beforeend', 
                '<div class="flex justify-end"><div class="bg-gradient-to-br from-emerald-500 to-teal-600 text-white px-5 py-4 rounded-2xl rounded-tr-sm max-w-[90%] md:max-w-[80%] shadow-lg shadow-emerald-900/20 leading-relaxed text-sm">' + userDisplay + '</div></div>'
            );
            
            input.value = '';
            input.disabled = true;
            btn.disabled = true;
            btn.classList.add('opacity-50');
            
            const requestMedia = currentMediaBase64;
            clearMedia();
            
            chatHistory.scrollTop = chatHistory.scrollHeight;
            
            const loadingId = 'loading-' + Date.now();
            chatHistory.insertAdjacentHTML('beforeend', 
                '<div id="' + loadingId + '" class="flex justify-start"><div class="bg-white/[0.03] border border-white/[0.05] text-slate-400 px-5 py-4 rounded-2xl rounded-tl-sm max-w-[80%] flex items-center gap-3"><div class="flex gap-1.5"><div class="w-1.5 h-1.5 bg-emerald-500/50 rounded-full animate-bounce" style="animation-delay: 0s"></div><div class="w-1.5 h-1.5 bg-emerald-500/50 rounded-full animate-bounce" style="animation-delay: 0.15s"></div><div class="w-1.5 h-1.5 bg-emerald-500/50 rounded-full animate-bounce" style="animation-delay: 0.3s"></div></div><span class="text-xs uppercase tracking-widest font-semibold">Processing...</span></div></div>'
            );
            chatHistory.scrollTop = chatHistory.scrollHeight;
            
            try {
                const response = await fetch('/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message, model, media: requestMedia })
                });
                
                const loadingEl = document.getElementById(loadingId);
                if (loadingEl) loadingEl.remove();
                
                if (!response.ok) {
                    let errorData;
                    try {
                        errorData = await response.json();
                    } catch(e) {
                        errorData = { error: 'HTTP Error ' + response.status };
                    }
                    chatHistory.insertAdjacentHTML('beforeend', 
                        '<div class="flex justify-start"><div class="bg-red-500/10 text-red-300 border border-red-500/20 px-5 py-4 rounded-2xl rounded-tl-sm max-w-[90%] md:max-w-[80%] shadow-lg backdrop-blur-sm text-sm"><div class="flex items-center gap-2 mb-1"><svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><strong class="uppercase tracking-wider text-xs">Error</strong></div>' + escapeHtml(errorData.error) + '</div></div>'
                    );
                    return;
                }

                const msgId = 'msg-' + Date.now();
                chatHistory.insertAdjacentHTML('beforeend', 
                    '<div class="flex justify-start"><div id="' + msgId + '" class="bg-white/[0.03] border border-white/[0.05] text-slate-200 px-5 py-4 rounded-2xl rounded-tl-sm max-w-[90%] md:max-w-[80%] shadow-sm leading-relaxed text-sm"></div></div>'
                );
                const msgEl = document.getElementById(msgId);
                
                const reader = response.body.getReader();
                const decoder = new TextDecoder("utf-8");
                let done = false;
                let fullText = '';

                while (!done) {
                    const { value, done: readerDone } = await reader.read();
                    done = readerDone;
                    if (value) {
                        const chunk = decoder.decode(value, { stream: true });
                        const lines = chunk.split('\\n');
                        for (const line of lines) {
                            const trimmed = line.trim();
                            if (trimmed.startsWith('data: ') && trimmed !== 'data: [DONE]') {
                                try {
                                    const data = JSON.parse(trimmed.slice(6));
                                    if (data.choices && data.choices.length > 0 && data.choices[0].delta && data.choices[0].delta.content) {
                                        fullText += data.choices[0].delta.content;
                                        msgEl.innerHTML = formatText(fullText);
                                        chatHistory.scrollTop = chatHistory.scrollHeight;
                                    }
                                } catch (e) {
                                    console.error('Error parsing chunk:', trimmed);
                                }
                            }
                        }
                    }
                }
            } catch (err) {
                console.error("Chat error:", err);
                const loadingEl = document.getElementById(loadingId);
                if (loadingEl) loadingEl.remove();
                chatHistory.insertAdjacentHTML('beforeend', 
                    '<div class="flex justify-start"><div class="bg-red-900/40 text-red-200 border border-red-800 px-4 py-3 rounded-2xl rounded-tl-sm max-w-[80%]">Terjadi kesalahan jaringan: ' + escapeHtml(err.message) + '</div></div>'
                );
            } finally {
                input.disabled = false;
                btn.disabled = false;
                btn.classList.remove('opacity-50');
                input.focus();
                chatHistory.scrollTop = chatHistory.scrollHeight;
            }
        }

        function handleKeyPress(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }

        // Sidebar Logic
        const menuBtn = document.getElementById('menu-btn');
        const closeSidebarBtn = document.getElementById('close-sidebar-btn');
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        
        function openSidebar() {
            sidebarOverlay.classList.remove('hidden');
            // Trigger reflow
            void sidebarOverlay.offsetWidth;
            sidebarOverlay.classList.remove('opacity-0');
            sidebar.classList.remove('translate-x-full');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }

        function closeSidebar() {
            sidebarOverlay.classList.add('opacity-0');
            sidebar.classList.add('translate-x-full');
            document.body.style.overflow = '';
            
            setTimeout(() => {
                sidebarOverlay.classList.add('hidden');
            }, 300); // match transition duration
        }

        menuBtn.addEventListener('click', openSidebar);
        closeSidebarBtn.addEventListener('click', closeSidebar);
        sidebarOverlay.addEventListener('click', closeSidebar);

        // Sidebar Modal Logic
        const gModalOverlay = document.getElementById('modal-overlay');
        const gModalContainer = document.getElementById('modal-container');
        const gModalTitle = document.getElementById('modal-title');
        const gModalBody = document.getElementById('modal-body');
        const gCloseModalBtn = document.getElementById('close-modal-btn');

        function openGlobalModal(title, contentHtml) {
            closeSidebar();
            gModalTitle.textContent = title;
            gModalBody.innerHTML = contentHtml;
            
            gModalOverlay.classList.remove('hidden');
            // Trigger reflow
            void gModalOverlay.offsetWidth;
            gModalOverlay.classList.remove('opacity-0');
            gModalContainer.classList.remove('scale-95', 'opacity-0');
            gModalContainer.classList.add('scale-100', 'opacity-100');
            document.body.style.overflow = 'hidden';
        }

        function closeGlobalModal() {
            gModalOverlay.classList.add('opacity-0');
            gModalContainer.classList.remove('scale-100', 'opacity-100');
            gModalContainer.classList.add('scale-95', 'opacity-0');
            
            setTimeout(() => {
                gModalOverlay.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        }

        gCloseModalBtn.addEventListener('click', closeGlobalModal);
        gModalOverlay.addEventListener('click', (e) => {
            if (e.target === gModalOverlay) closeGlobalModal();
        });

        // Setup menu clicks
        document.getElementById('menu-profil').addEventListener('click', (e) => {
            e.preventDefault();
            openGlobalModal('Profil User', \`
                <div class="flex flex-col text-left space-y-4">
                    <div class="flex items-center gap-4">
                        <div class="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </div>
                        <div>
                            <h4 class="text-xl font-bold text-slate-200">Guest User</h4>
                            <p class="text-sm text-slate-400">ID: USER-102938</p>
                        </div>
                    </div>
                    <div class="bg-white/5 rounded-xl p-4 border border-white/10 space-y-3">
                        <div><span class="text-xs text-slate-500 block uppercase tracking-wider mb-1">Email</span><span class="text-sm text-slate-200">guest@rute.api</span></div>
                        <div><span class="text-xs text-slate-500 block uppercase tracking-wider mb-1">Sisa Token / Key</span><span class="text-sm font-mono text-emerald-400">0 Tokens</span></div>
                    </div>
                    
                    <button onclick="document.getElementById('close-modal-btn').click(); setTimeout(() => document.getElementById('menu-getkey').click(), 350);" class="w-full py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 font-medium transition-colors flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                        Beli Key
                    </button>
                    
                    <a href="https://wa.me/6287733745059" target="_blank" class="w-full py-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/20 text-[#25D366] font-medium transition-colors flex items-center justify-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Hubungi Admin
                    </a>
                </div>
            \`);
        });

        document.getElementById('menu-chat').addEventListener('click', (e) => {
            e.preventDefault();
            openGlobalModal('Roam Chat Umum', \`
                <div class="h-64 flex flex-col">
                    <div class="flex-1 overflow-y-auto space-y-4 pr-2 mb-4">
                        <div class="flex items-start gap-3">
                            <div class="w-8 h-8 rounded-full bg-blue-500/20 flex-shrink-0"></div>
                            <div class="bg-white/5 border border-white/10 rounded-2xl rounded-tl-sm p-3 text-sm text-slate-300">Halo semua! Ada yang sedang online?</div>
                        </div>
                        <div class="flex items-start gap-3 flex-row-reverse">
                            <div class="w-8 h-8 rounded-full bg-emerald-500/20 flex-shrink-0"></div>
                            <div class="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl rounded-tr-sm p-3 text-sm text-slate-200">Hai, selamat datang di Roam Chat!</div>
                        </div>
                    </div>
                    <div class="mt-auto relative">
                        <input type="text" placeholder="Ketik pesan..." class="w-full bg-black/50 border border-white/10 rounded-full pl-4 pr-12 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500/50">
                        <button class="absolute right-1.5 top-1.5 p-1.5 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                        </button>
                    </div>
                </div>
            \`);
        });

        document.getElementById('menu-getkey').addEventListener('click', (e) => {
            e.preventDefault();
            openGlobalModal('Dapatkan API Key', \`
                <div class="text-center">
                    <p class="text-sm text-slate-400 mb-4">Scan kode QR di bawah ini untuk membeli Token/Key.</p>
                    <div class="bg-white p-4 rounded-2xl inline-block mb-4">
                        <svg class="w-40 h-40 text-black" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v3h-3v-3zm-3 0h2v2h-2v-2zm3 4h3v3h-3v-3zm-4 4h3v3h-3v-3zm-2-4h2v2h-2v-2zm-2-2h2v2h-2v-2zm0 4h2v3h-2v-3zm4-2h2v2h-2v-2z"/>
                        </svg>
                    </div>
                    <div class="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-left">
                        <p class="text-amber-400 text-sm font-medium mb-2">Instruksi Pembayaran:</p>
                        <ol class="list-decimal pl-4 text-sm text-slate-300 space-y-1">
                            <li>Scan QR dengan aplikasi e-wallet / m-banking Anda.</li>
                            <li>Masukkan nominal sesuai paket token.</li>
                            <li>Simpan bukti pembayaran.</li>
                            <li>Kirim bukti ke <a href="https://wa.me/6287733745059" target="_blank" class="text-amber-400 hover:underline">WA Admin</a> untuk aktivasi.</li>
                        </ol>
                    </div>
                </div>
            \`);
        });

        document.getElementById('menu-settings').addEventListener('click', (e) => {
            e.preventDefault();
            openGlobalModal('Pengaturan', \`
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-2">Ubah Nama</label>
                        <input type="text" placeholder="Nama baru" class="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-purple-500/50 transition-all shadow-inner">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-2">API Key Anda</label>
                        <input type="password" id="settings-api-key" placeholder="Key token..." class="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-purple-500/50 transition-all shadow-inner">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-400 mb-2">Ubah Password</label>
                        <input type="password" placeholder="Password baru" class="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-purple-500/50 transition-all shadow-inner">
                    </div>
                    <div id="settings-alert" class="hidden text-sm p-3 rounded-xl border"></div>
                    <button id="save-settings-btn" class="w-full py-3 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium transition-all shadow-lg shadow-purple-500/25 mt-2">Simpan Perubahan</button>
                </div>
            \`);

            // Attach event listener after modal renders
            setTimeout(() => {
                document.getElementById('save-settings-btn').addEventListener('click', async () => {
                    const btn = document.getElementById('save-settings-btn');
                    const alert = document.getElementById('settings-alert');
                    const keyInput = document.getElementById('settings-api-key').value.trim();
                    
                    if (!keyInput) {
                        alert.className = 'text-sm p-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20';
                        alert.textContent = 'Data tidak boleh kosong.';
                        alert.classList.remove('hidden');
                        return;
                    }

                    btn.disabled = true;
                    btn.innerHTML = '<span class="animate-pulse">Menyimpan...</span>';
                    
                    try {
                        const res = await fetch('/api/set-key', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ apiKey: keyInput })
                        });
                        const data = await res.json();
                        
                        alert.classList.remove('hidden');
                        if (res.ok) {
                            alert.className = 'text-sm p-3 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
                            alert.textContent = 'Perubahan berhasil disimpan!';
                            setTimeout(() => closeGlobalModal(), 1500);
                        } else {
                            alert.className = 'text-sm p-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20';
                            alert.textContent = data.error || 'Terjadi kesalahan.';
                        }
                    } catch (err) {
                        alert.className = 'text-sm p-3 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20';
                        alert.textContent = 'Koneksi error.';
                        alert.classList.remove('hidden');
                    } finally {
                        btn.disabled = false;
                        btn.textContent = 'Simpan Perubahan';
                    }
                });
            }, 0);
        });

        document.getElementById('menu-admin').addEventListener('click', (e) => {
            e.preventDefault();
            openGlobalModal('Area Admin', \`
                <div id="admin-login-view" class="space-y-4">
                    <p class="text-sm text-slate-400 text-center mb-4">Silakan masukkan password admin untuk mengakses panel.</p>
                    <div>
                        <input type="password" id="admin-pass-input" placeholder="Password Admin..." class="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all text-center">
                    </div>
                    <div id="admin-login-alert" class="hidden text-sm p-2 text-center text-red-400"></div>
                    <button id="admin-login-btn" class="w-full py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition-all shadow-lg shadow-red-500/25">Masuk Panel</button>
                </div>
                <div id="admin-panel-view" class="hidden space-y-4">
                    <div class="grid grid-cols-2 gap-3 mb-2">
                        <button class="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-slate-300 transition-colors">List User & Limit</button>
                        <button class="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-slate-300 transition-colors">Manajemen Key</button>
                        <button class="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-slate-300 transition-colors">Key Global NVIDIA</button>
                        <button class="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-slate-300 transition-colors">Atur Harga Token</button>
                        <button class="py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-xs text-slate-300 transition-colors">Key Paymenku</button>
                        <button class="py-2.5 px-3 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-xs text-red-400 transition-colors">Ubah Pass Admin</button>
                    </div>
                    <div class="bg-black/30 rounded-xl p-4 border border-white/10 h-40 flex items-center justify-center text-sm text-slate-500 text-center">
                        Pilih menu di atas untuk mengelola sistem.
                    </div>
                </div>
            \`);

            setTimeout(() => {
                document.getElementById('admin-login-btn').addEventListener('click', () => {
                    const pass = document.getElementById('admin-pass-input').value;
                    const alert = document.getElementById('admin-login-alert');
                    
                    if(pass === 'admin123') { // Simple mock auth
                        document.getElementById('admin-login-view').classList.add('hidden');
                        document.getElementById('admin-panel-view').classList.remove('hidden');
                        document.getElementById('modal-title').textContent = 'Panel Admin';
                    } else {
                        alert.textContent = 'Password salah!';
                        alert.classList.remove('hidden');
                    }
                });
            }, 0);
        });
    </script>
</body>
</html>`)
})

app.get('/api/test', async (c) => {
  const apiKey = await c.env.AI_CONFIG.get('NVIDIA_API_KEY');
  return c.json({ 
    status: 'ok', 
    key: c.env?.AI_CONFIG ? 'exists' : 'missing',
    apiKeyValue: apiKey ? `length: ${apiKey.length}, starts with: ${apiKey.substring(0, 3)}` : 'null',
    apiKeyType: typeof apiKey
  });
})

app.post('/api/set-key', async (c) => {
  try {
    const { apiKey } = await c.req.json()
    if (!apiKey) {
      return c.json({ error: 'API Key tidak boleh kosong' }, 400)
    }
    
    await c.env.AI_CONFIG.put('NVIDIA_API_KEY', apiKey)
    return c.json({ success: true, message: 'API Key berhasil disimpan di KV!' })
  } catch (err: any) {
    console.error("KV Put Error:", err);
    return c.json({ error: 'Gagal menyimpan ke KV: ' + err.message }, 500)
  }
})

app.post('/api/chat', async (c) => {
  try {
    console.log("Received /api/chat request");
    const body = await c.req.json();
    console.log("Parsed body:", body);
    const { message, model, media } = body;
    
    // Mengambil API Key dari KV Storage (Aman, tidak dihardcode)
    let apiKey = null
    try {
        apiKey = await c.env.AI_CONFIG.get('NVIDIA_API_KEY')
        console.log("KV Get success, apiKey exists:", !!apiKey);
    } catch (e) {
        console.error("KV Access Error", e)
    }
    
    if (!apiKey) {
      console.log("No API Key found");
      return c.json({ error: 'NVIDIA_API_KEY tidak ditemukan di KV AI_CONFIG. Harap set key menggunakan wrangler, atau set di .env untuk local preview.' }, 500)
    }

    // Default ke deepseek-ai/deepseek-v4-pro jika kosong
    const targetModel = model || 'google/diffusiongemma-26b-a4b-it'
    console.log("Calling NVIDIA API with model:", targetModel);

    let messageContent: any = message || "";
    if (media) {
      messageContent = [];
      if (message) {
        messageContent.push({ type: "text", text: message });
      }
      messageContent.push({
        type: "image_url",
        image_url: { url: media }
      });
    }

    const payload: any = {
      model: targetModel,
      messages: [{ role: 'user', content: messageContent }],
      max_tokens: 4096,
      temperature: 0.7,
      stream: true,
      chat_template_kwargs: { enable_thinking: true }
    };

    const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        'Accept': 'text/event-stream'
      },
      body: JSON.stringify(payload)
    })
    
    console.log("NVIDIA API response status:", response.status);

    if (!response.ok) {
      const errorData = await response.text()
      console.error("NVIDIA API Error data:", errorData);
      return c.json({ error: `NVIDIA API Error (${response.status}): ${errorData}` }, response.status as any)
    }

    console.log("Streaming response...");
    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      }
    });
    
  } catch (err: any) {
    console.error("Server catch block error:", err);
    return c.json({ error: err.message || String(err) }, 500)
  }
})

export default app
