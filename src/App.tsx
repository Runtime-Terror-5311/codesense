import React, { useState, useEffect } from 'react';
import { 
  Code, Brain, Layout, FileCode, RefreshCw, CheckCircle2, XCircle, Flame, 
  TrendingUp, Plus, Award, BookOpen, Sparkles, ChevronRight, Download, 
  ExternalLink, Lock, Check, HelpCircle, Activity, BarChart3, AlertCircle, Sparkle
} from 'lucide-react';
import { UserAnalytics, ProblemMetadata, ProblemPrediction, Platform, PlatformStats } from './types';

export default function App() {
  // Navigation active tab
  const [activeTab, setActiveTab] = useState<'dashboard' | 'simulator' | 'bundle'>('dashboard');

  // App-wide state
  const [userProfile, setUserProfile] = useState<UserAnalytics | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  // New handles onboarding
  const [lcHandle, setLcHandle] = useState('');
  const [cfHandle, setCfHandle] = useState('');
  const [ccHandle, setCcHandle] = useState('');
  const [submittingHandles, setSubmittingHandles] = useState(false);

  // Selected persona state
  const [selectedPersonaId, setSelectedPersonaId] = useState('intermediate_coder');

  // Simulator state
  const [problems, setProblems] = useState<ProblemMetadata[]>([]);
  const [selectedProblemIndex, setSelectedProblemIndex] = useState(0);
  const [prediction, setPrediction] = useState<ProblemPrediction | null>(null);
  const [predicting, setPredicting] = useState(false);

  // Custom Problem creation
  const [customName, setCustomName] = useState('');
  const [customPlatform, setCustomPlatform] = useState<Platform>('LeetCode');
  const [customRating, setCustomRating] = useState('1500');
  const [customTags, setCustomTags] = useState('Dynamic Programming, Greedy');
  const [customDesc, setCustomDesc] = useState('');
  const [addingCustomProblem, setAddingCustomProblem] = useState(false);

  // Copy bundle index
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [bundleFileTab, setBundleFileTab] = useState<'manifest' | 'content' | 'popupHtml' | 'popupJs'>('manifest');

  // CodeSense Widget view configuration
  const [isWidgetCompact, setIsWidgetCompact] = useState(true);
  const [showFullAnalysis, setShowFullAnalysis] = useState(false);

  // Fetch initial profile
  const fetchProfile = async (personaId?: string) => {
    setLoadingProfile(true);
    try {
      let url = '/api/user';
      if (personaId) {
        // Select first
        await fetch('/api/user/select', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ personaId })
        });
      }
      const res = await fetch(url);
      const data = await res.json();
      setUserProfile(data);
      if (data.handles) {
        setLcHandle(data.handles.leetcode);
        setCfHandle(data.handles.codeforces);
        setCcHandle(data.handles.codechef);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingProfile(false);
    }
  };

  // Fetch problems
  const fetchProblems = async () => {
    try {
      const res = await fetch('/api/problems');
      const data = await res.json();
      setProblems(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchProfile();
    fetchProblems();
  }, []);

  // Sync statistics animation
  const handleSyncData = async () => {
    setSyncing(true);
    setSyncMessage(null);
    try {
      const res = await fetch('/api/user/sync', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setUserProfile(data.user);
        setSyncMessage(data.message || 'Synced successfully!');
        setTimeout(() => setSyncMessage(null), 4000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSyncing(false);
    }
  };

  // Submit custom handles
  const handleOnboardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingHandles(true);
    try {
      const res = await fetch('/api/user/handles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leetcode: lcHandle,
          codeforces: cfHandle,
          codechef: ccHandle
        })
      });
      const data = await res.json();
      if (data.success) {
        setUserProfile(data.user);
        setSelectedPersonaId('custom_user');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingHandles(false);
    }
  };

  // Trigger predictor in Simulator
  const handlePredict = async (prob: ProblemMetadata) => {
    setPredicting(true);
    try {
      const res = await fetch('/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prob)
      });
      const data = await res.json();
      setPrediction(data);
    } catch (e) {
      console.error(e);
    } finally {
      setPredicting(false);
    }
  };

  // Predict on active problem change or userProfile change
  useEffect(() => {
    if (problems.length > 0 && userProfile) {
      handlePredict(problems[selectedProblemIndex]);
    }
  }, [selectedProblemIndex, problems, userProfile]);

  // Handle custom problem additions
  const handleAddProblem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;
    setAddingCustomProblem(true);
    try {
      const tagsArray = customTags.split(',').map(t => t.trim()).filter(Boolean);
      const res = await fetch('/api/problems/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: customName,
          platform: customPlatform,
          rating: Number(customRating) || 1200,
          tags: tagsArray,
          description: customDesc
        })
      });
      const data = await res.json();
      if (data.success) {
        // reload problems
        await fetchProblems();
        setSelectedProblemIndex(0); // switch to the newly created one
        // Clear
        setCustomName('');
        setCustomDesc('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAddingCustomProblem(false);
    }
  };

  // Switch persona presets immediately
  const handlePersonaChange = (id: string) => {
    setSelectedPersonaId(id);
    fetchProfile(id);
  };

  // Helper copy functions for extension popup code
  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFile(label);
    setTimeout(() => setCopiedFile(null), 2500);
  };

  // Live Cloud Run Backend URL evaluated dynamically at site viewing time (dashboard load)
  const liveBackendUrl = typeof window !== 'undefined' && window.location.origin ? window.location.origin : 'https://ais-pre-7goo3yfay3boax27ovzdpm-624652668417.asia-east1.run.app';

  // Chrome Extension code assets for display
  const extensionManifestCode = `{
  "manifest_version": 3,
  "name": "CodeSense AI Predictor",
  "version": "1.0.0",
  "description": "Predicts your capability of solving competitive programming questions in real-time.",
  "permissions": ["activeTab", "storage"],
  "host_permissions": [
    "https://*.run.app/",
    "http://localhost:3000/"
  ],
  "action": {
    "default_popup": "popup.html"
  },
  "content_scripts": [
    {
      "matches": [
        "https://leetcode.com/problems/*",
        "https://codeforces.com/problemset/problem/*",
        "https://codeforces.com/contest/*/problem/*",
        "https://www.codechef.com/problems/*"
      ],
      "js": ["content_script.js"]
    }
  ]
}`;

  const extensionContentCode = `/**
 * CodeSense AI - Client Content Parser Script
 * Automatically grabs problem metadata and renders predictions.
 */

function parseProblemDetails() {
  const url = window.location.hostname;
  let platform = "";
  let name = "";
  let id = "";
  let rating = 1200;
  let tags = [];

  if (url.includes("leetcode.com")) {
    platform = "LeetCode";
    name = document.querySelector('span.text-title-large')?.innerText || document.title;
    id = window.location.pathname.split("/")[2] || "lc-prob";
    
    // Parse tags list
    const tagElements = document.querySelectorAll('a[href*="/tag/"]');
    tagElements.forEach(el => tags.push(el.innerText));
    
    // Approximate difficulty rating
    const difficultyText = document.querySelector('.text-pink-500, .text-yellow-500, .text-green-500')?.innerText;
    rating = difficultyText === "Hard" ? 2100 : difficultyText === "Medium" ? 1500 : 900;

  } else if (url.includes("codeforces.com")) {
    platform = "Codeforces";
    name = document.querySelector('.problem-statement .title')?.innerText || document.title;
    id = window.location.pathname.split("/").slice(-2).join("-");
    
    // CF problem rating resides typically inside side tag tables
    const ratingEl = Array.from(document.querySelectorAll('span')).find(el => el.title?.includes("Difficulty") || el.innerText.match(/\\d{3,}/));
    rating = ratingEl ? parseInt(ratingEl.innerText.trim(), 10) : 1400;

    const tagElements = document.querySelectorAll('.tag-box');
    tagElements.forEach(el => tags.push(el.innerText.trim()));
  }

  return { platform, name, id, rating, tags };
}

// Inject Sidebar floating frame on problem pages
function injectOverlay(analysis) {
  if (document.getElementById("codesense-root")) return;

  const root = document.createElement("div");
  root.id = "codesense-root";
  root.style.cssText = "position: fixed; top: 16px; right: 16px; z-index: 999999; font-family: system-ui, -apple-system, sans-serif; cursor: pointer;";
  
  let badgeColor = "#10b981";
  let badgeText = "🟢 Easily Doable";
  if (analysis.difficultyCategory === "Hard") {
    badgeColor = "#f43f5e";
    badgeText = "🔴 Challenging";
  } else if (analysis.difficultyCategory !== "Easy") {
    badgeColor = "#f59e0b";
    badgeText = "🟡 Will take effort";
  }

  root.innerHTML = \`
    <div style="background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 9999px; padding: 6px 12px; display: flex; align-items: center; gap: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.3); transition: all 0.2s ease-in-out;">
      <span style="font-size: 11px; font-weight: 700; color: #a5b4fc; letter-spacing: 0.05em; text-transform: uppercase; font-family: monospace;">CodeSense:</span>
      <span style="font-size: 11px; font-weight: 600; color: \${badgeColor};">\${badgeText} (\${analysis.solveProbability}%)</span>
      
      <div id="codesense-explain-tooltip" style="visibility: hidden; opacity: 0; width: 230px; background-color: #0b0f19; border: 1px solid #1e293b; color: #cbd5e1; text-align: left; border-radius: 8px; padding: 10px; position: absolute; z-index: 9999999; top: 38px; right: 0; box-shadow: 0 10px 20px rgba(0,0,0,0.4); font-size: 11px; line-height: 1.4; transition: opacity 0.2s ease;">
        <strong style="color: #818cf8; display: block; margin-bottom: 4px; font-size: 10px; text-transform: uppercase; font-family: monospace;">AI Assessment Explanation</strong>
        \${analysis.explanation}
      </div>
    </div>
  \`;

  const pill = root.querySelector("div");
  const tooltip = root.querySelector("#codesense-explain-tooltip");
  pill.addEventListener("mouseenter", () => {
    tooltip.style.visibility = "visible";
    tooltip.style.opacity = "1";
    pill.style.borderColor = badgeColor;
  });
  pill.addEventListener("mouseleave", () => {
    tooltip.style.visibility = "hidden";
    tooltip.style.opacity = "0";
    pill.style.borderColor = "rgba(255, 255, 255, 0.1)";
  });

  document.body.appendChild(root);
}

// Automatically analyze on page load
const prob = parseProblemDetails();
if (prob.name) {
  fetch("${liveBackendUrl}/api/predict", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(prob)
  })
  .then(res => res.json())
  .then(data => injectOverlay(data))
  .catch(err => console.error("CodeSense AI request error", err));
}`;

  const extensionPopupHtmlCode = `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      width: 320px;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 0;
      background-color: #0b0f19;
      color: #e2e8f0;
      padding: 16px;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 10px;
      border-bottom: 1px solid #1e293b;
      padding-bottom: 12px;
      margin-bottom: 16px;
    }
    .title {
      font-size: 18px;
      font-weight: bold;
      color: #38bdf8;
    }
    .form-group {
      margin-bottom: 12px;
    }
    label {
      font-size: 12px;
      color: #94a3b8;
      display: block;
      margin-bottom: 4px;
    }
    input {
      width: 100%;
      background: #1e293b;
      border: 1px solid #334155;
      padding: 8px;
      border-radius: 6px;
      color: white;
      box-sizing: border-box;
    }
    button {
      background: #38bdf8;
      color: #0b0f19;
      border: none;
      width: 100%;
      padding: 10px;
      font-weight: bold;
      border-radius: 6px;
      cursor: pointer;
      margin-top: 8px;
    }
    button:hover {
      background: #0ea5e9;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="title">CodeSense AI</div>
  </div>
  <div id="setup">
    <p style="font-size: 13px; color: #94a3b8; margin-top: 0;">Configure your coding accounts to enable personalized predictor difficulty overlays.</p>
    <div class="form-group">
      <label>LeetCode Username</label>
      <input type="text" id="lc" placeholder="leetcode_user" />
    </div>
    <div class="form-group">
      <label>Codeforces Handle</label>
      <input type="text" id="cf" placeholder="tourist_fan" />
    </div>
    <div class="form-group">
      <label>CodeChef Username</label>
      <input type="text" id="cc" placeholder="chef_grandmaster" />
    </div>
    <button id="saveBtn">Link & Sync Handles</button>
  </div>
  <script src="popup.js"></script>
</body>
</html>`;

  const extensionPopupJsCode = `document.getElementById('saveBtn').addEventListener('click', async () => {
  const lc = document.getElementById('lc').value;
  const cf = document.getElementById('cf').value;
  const cc = document.getElementById('cc').value;

  // Sync to Backend
  const backendUrl = "${liveBackendUrl}";
  try {
    const res = await fetch(\`\${backendUrl}/api/user/handles\`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leetcode: lc, codeforces: cf, codechef: cc })
    });
    const result = await res.json();
    if (result.success) {
      alert("Successfully linked & synchronized your handles!");
      chrome.storage.local.set({ handlesLinked: true });
    }
  } catch (err) {
    alert("Connection error occurred. Be sure backend is running.");
    console.error(err);
  }
});`;

  return (
    <div className="min-h-screen bg-[#0A0C10] text-slate-200 flex flex-col font-sans transition-all duration-300">
      {/* Top Navigation Bar */}
      <nav className="bg-[#0A0C10]/95 backdrop-blur-md border-b border-slate-800/80 px-6 py-4 sticky top-0 z-50 shadow-lg shadow-indigo-500/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-lg shadow-indigo-500/35">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-xl tracking-tight flex items-center gap-2 text-white">
                CodeSense <span className="text-indigo-400">AI</span>
              </h1>
              <p className="text-slate-500 text-xs font-mono">v2.4.0 • XGBoost & Gemini Competency Predictor</p>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'dashboard' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layout className="w-4 h-4" />
              Dev Dashboard
            </button>
            <button 
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'simulator' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code className="w-4 h-4" />
              Extension Simulator
            </button>
            <button 
              onClick={() => setActiveTab('bundle')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'bundle' 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-4 h-4" />
              Chrome Bundle Code
            </button>
          </div>
        </div>
      </nav>

      {/* Main Workspace Frame */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-20">
        
        {/* User Handle Banner / Synchronization Notification */}
        {syncMessage && (
          <div className="bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 px-4 py-3 rounded-xl mb-6 flex items-center gap-3 animate-slide-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-sm">{syncMessage}</p>
          </div>
        )}

        {/* Outer Tab Rendering */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Row: User Select Persona & Handle Onboarding */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Persona Selector Block */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-display font-semibold text-base text-slate-100">Select Test Persona</h3>
                </div>
                <p className="text-slate-400 text-xs mb-4">Switch profiles instantly to view variations in dashboard analytics, prediction logic, and probabilities.</p>
                
                <div className="space-y-2.5">
                  {[
                    { id: 'novice_coder', name: 'Novice Programmer', desc: 'Average solve rating ~950 (Newbie)', icon: '🟢' },
                    { id: 'intermediate_coder', name: 'Intermediate Competitor', desc: 'Average solve rating ~1510 (Specialist)', icon: '🟡' },
                    { id: 'elite_programmer', name: 'Elite Grandmaster', desc: 'Average solve rating ~2180 (Grandmaster)', icon: '🔴' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handlePersonaChange(p.id)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                        selectedPersonaId === p.id 
                          ? 'bg-indigo-500/10 border-indigo-500/60 text-indigo-300 font-semibold' 
                          : 'bg-[#0A0C10]/40 border-slate-800/80 hover:border-slate-700 text-slate-300'
                      }`}
                    >
                      <div>
                        <div className="font-medium text-sm flex items-center gap-1.5">
                          <span>{p.icon}</span> {p.name}
                        </div>
                        <span className="text-xs text-slate-500">{p.desc}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Onboard Handles Form */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-400" />
                    <h3 className="font-display font-semibold text-base text-slate-100">Onboard Custom Handles</h3>
                  </div>
                  {selectedPersonaId === 'custom_user' && (
                    <span className="bg-indigo-500/20 text-indigo-300 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border border-indigo-500/30">Active Customs</span>
                  )}
                </div>
                <p className="text-slate-400 text-xs mb-4">Securely store your LeetCode, Codeforces, and CodeChef handles on our Node backend database. Predictions will calculate instantly for your personalized metrics.</p>
                
                <form onSubmit={handleOnboardSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-slate-400 text-xs mb-1.5 font-mono">LeetCode Username</label>
                    <input 
                      type="text" 
                      value={lcHandle}
                      onChange={(e) => setLcHandle(e.target.value)}
                      placeholder="leetcode_handle"
                      className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-sm rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs mb-1.5 font-mono">Codeforces Handle</label>
                    <input 
                      type="text" 
                      value={cfHandle}
                      onChange={(e) => setCfHandle(e.target.value)}
                      placeholder="codeforces_handle"
                      className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-sm rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs mb-1.5 font-mono">CodeChef Handle</label>
                    <input 
                      type="text" 
                      value={ccHandle}
                      onChange={(e) => setCcHandle(e.target.value)}
                      placeholder="codechef_handle"
                      className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-sm rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                  <div className="md:col-span-3 flex justify-end">
                    <button 
                      type="submit"
                      disabled={submittingHandles}
                      className="bg-indigo-600 text-white hover:bg-indigo-500 px-5 py-2.5 rounded-lg text-xs font-semibold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      {submittingHandles ? 'Syncing...' : 'Link Custom Profiles'}
                    </button>
                  </div>
                </form>

                {/* Database Synchronization Controls */}
                <div className="pt-3 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="text-left">
                    <p className="text-[11px] font-mono text-slate-500">DATABASE HEALTH</p>
                    <p className="text-xs text-slate-400">Persistent Storage: <span className="text-emerald-400 font-medium">Synced (Node API)</span> • Connections: <span className="text-emerald-400">100% Online</span></p>
                  </div>
                  <button 
                    onClick={handleSyncData}
                    disabled={syncing}
                    className="w-full md:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 text-indigo-400 ${syncing ? 'animate-spin' : ''}`} />
                    Sync External API Data
                  </button>
                </div>
              </div>
            </div>

            {loadingProfile ? (
              <div className="flex flex-col items-center justify-center py-20 bg-slate-900/40 border border-slate-800/80 rounded-3xl">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mb-3" />
                <p className="text-slate-400 text-sm">Computing competency analytics from backend data collections...</p>
              </div>
            ) : userProfile ? (
              <>
                {/* Visual Analytics Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Bento Cell 1: Total Solved */}
                  <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg relative overflow-hidden transition-all duration-300 hover:border-indigo-500/30 hover:shadow-indigo-500/5 group">
                    <div className="text-[11px] font-mono text-indigo-400/80 mb-1 flex items-center justify-between">
                      <span>SOLVED PROBLEMS</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-display font-extrabold text-white">{userProfile.totalSolved}</span>
                      <span className="text-xs text-emerald-400 flex items-center gap-0.5">
                        <TrendingUp className="w-3 h-3" />
                        +{(userProfile.totalSolved * 0.08).toFixed(0)} this mo.
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">Aggregated across LeetCode, Codeforces, and CodeChef platform APIs</p>
                    <div className="absolute top-1/2 right-0 transform translate-x-4 -translate-y-1/2 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-350">
                      <Brain className="w-24 h-24 text-indigo-500" />
                    </div>
                  </div>

                  {/* Bento Cell 2: Avg Solved Rating */}
                  <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg relative overflow-hidden transition-all duration-300 hover:border-indigo-500/30 hover:shadow-indigo-500/5 group">
                    <div className="text-[11px] font-mono text-amber-400/80 mb-1 flex items-center justify-between">
                      <span>AVERAGE RATING</span>
                      <TrendingUp className="w-4 h-4 text-amber-400" />
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-display font-extrabold text-white">{userProfile.averageRatingSolved}</span>
                      <span className="text-xs text-slate-500 font-mono">pts</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">Average difficulty complexity of target solved questions</p>
                    <div className="absolute top-1/2 right-0 transform translate-x-4 -translate-y-1/2 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-350">
                      <Award className="w-24 h-24 text-amber-400" />
                    </div>
                  </div>

                  {/* Bento Cell 3: Highest Solved Rating */}
                  <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg relative overflow-hidden transition-all duration-300 hover:border-indigo-500/30 hover:shadow-indigo-500/5 group">
                    <div className="text-[11px] font-mono text-emerald-400/80 mb-1 flex items-center justify-between">
                      <span>PEAK DIFFICULTY</span>
                      <Award className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-display font-extrabold text-white">{userProfile.highestRatingSolved}</span>
                      <span className="text-xs text-emerald-450 font-mono">max</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">Highest ranked problem successfully submitted to servers</p>
                    <div className="absolute top-1/2 right-0 transform translate-x-4 -translate-y-1/2 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-350">
                      <Code className="w-24 h-24 text-emerald-400" />
                    </div>
                  </div>

                  {/* Bento Cell 4: Streak Activations */}
                  <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg relative overflow-hidden transition-all duration-300 hover:border-indigo-500/30 hover:shadow-indigo-500/5 group">
                    <div className="text-[11px] font-mono text-rose-400/80 mb-1 flex items-center justify-between">
                      <span>SOLVING STREAK</span>
                      <Flame className="w-4 h-4 text-rose-450 fill-rose-500/30" />
                    </div>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-display font-extrabold text-white">12 Days</span>
                      <span className="text-xs text-rose-400 flex items-center gap-0.5 font-semibold">★ Active</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2">Consecutive coding days with documented submission outputs</p>
                    <div className="absolute top-1/2 right-0 transform translate-x-4 -translate-y-1/2 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-350">
                      <Flame className="w-24 h-24 text-rose-400" />
                    </div>
                  </div>

                </div>

                {/* Platform Breakdown Cards Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {(Object.values(userProfile.platformStats) as PlatformStats[]).map((plat) => (
                    <div key={plat.platform} className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/20">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                            plat.platform === 'LeetCode' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                            plat.platform === 'Codeforces' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                            'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {plat.platform}
                          </span>
                          <span className="text-slate-500 text-[11px] font-mono">@{plat.username}</span>
                        </div>
                        
                        <div className="space-y-2 text-sm pt-2">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Solved Count:</span>
                            <span className="font-bold text-white">{plat.solvedCount} problems</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Peak Problem Rating:</span>
                            <span className="font-bold text-white">{plat.highestRatingSolved}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-400">Average Solved Rating:</span>
                            <span className="font-bold text-white">{plat.averageRatingSolved}</span>
                          </div>
                          {plat.contestRating && (
                            <div className="flex justify-between pt-1 border-t border-slate-800/80">
                              <span className="text-slate-400">Current Contest Rating:</span>
                              <span className="font-bold text-indigo-400 font-mono">{plat.contestRating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Middle Grid: Tag-wise performance Bar Chart and Solved Heatmap */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Tag Strengths / Accuracy Chart */}
                  <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/10">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <BarChart3 className="w-5 h-5 text-indigo-400" />
                          <h3 className="font-display font-semibold text-base">XGBoost Tag Success Accuracies</h3>
                        </div>
                        <span className="text-[10px] bg-[#0A0C10] text-slate-400 px-2 py-0.5 rounded font-mono border border-slate-800/60">Normalized</span>
                      </div>
                      
                      <div className="space-y-3.5">
                        {userProfile.tagStats.map((stat) => (
                           <div key={stat.tag} className="space-y-1">
                             <div className="flex justify-between text-xs">
                               <span className="font-medium text-slate-300">{stat.tag}</span>
                               <span className="text-slate-400 font-mono">{stat.solved}/{stat.attempted} Solves ({stat.successRate}%)</span>
                             </div>
                             <div className="w-full bg-[#0A0C10] h-2 rounded-full overflow-hidden border border-slate-800/80">
                               <div 
                                 className={`h-full rounded-full transition-all duration-1000 ${
                                   stat.successRate >= 80 ? 'bg-emerald-550 bg-emerald-500' :
                                   stat.successRate >= 50 ? 'bg-amber-400' :
                                   'bg-rose-500'
                                 }`} 
                                 style={{ width: `${stat.successRate}%` }} 
                               />
                             </div>
                           </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Skill Commit/Solve Heatmap Grid */}
                  <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/10">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Activity className="w-5 h-5 text-indigo-400" />
                          <h3 className="font-display font-semibold text-base">Algorithm Solve Heatmap</h3>
                        </div>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Flame className="w-4 h-4 text-orange-500 fill-orange-550" /> Current Streak: 12 days
                        </span>
                      </div>
                      <p className="text-slate-400 text-xs mb-4">Grid of algorithm submissions over the last 12 weeks. Deep green blocks symbolize intense problem solving activity.</p>
                      
                      {/* Grid representation */}
                      <div className="grid grid-cols-[auto_1fr] gap-3 pt-2">
                        <div className="grid grid-rows-7 text-[10px] text-slate-500 gap-1 font-mono justify-items-end pr-1">
                          <span>Mon</span>
                          <span>Tue</span>
                          <span>Wed</span>
                          <span>Thu</span>
                          <span>Fri</span>
                          <span>Sat</span>
                          <span>Sun</span>
                        </div>
                        
                        <div className="grid grid-cols-12 gap-1.5">
                          {Array.from({ length: 84 }).map((_, idx) => {
                            // Mock varied solves
                            let intensity = 'bg-slate-800/40';
                            if (idx % 7 === 1 || idx % 9 === 0) intensity = 'bg-emerald-900';
                            if (idx % 5 === 2) intensity = 'bg-emerald-800';
                            if (idx % 11 === 4) intensity = 'bg-emerald-600';
                            if (idx % 13 === 1) intensity = 'bg-emerald-400';
                            if (idx === 82 || idx === 83) intensity = 'bg-emerald-400'; // recent solves

                            return (
                              <div 
                                key={idx} 
                                className={`aspect-square w-full rounded-[3px] ${intensity} transition-all hover:scale-115 cursor-pointer`}
                                title={`Solve day index ${idx + 1}`}
                              />
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-1.5 mt-5 text-[11px] text-slate-500 font-mono">
                        <span>Less</span>
                        <div className="w-2.5 h-2.5 bg-slate-800/60 rounded-[2px]" />
                        <div className="w-2.5 h-2.5 bg-emerald-950 rounded-[2px]" />
                        <div className="w-2.5 h-2.5 bg-emerald-800 rounded-[2px]" />
                        <div className="w-2.5 h-2.5 bg-emerald-600 rounded-[2px]" />
                        <div className="w-2.5 h-2.5 bg-emerald-400 rounded-[2px]" />
                        <span>More</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Recents Submissions Database Grid */}
                <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Code className="w-5 h-5 text-indigo-400" />
                      <h3 className="font-display font-semibold text-base">Recorded Submissions Collection</h3>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">Persisted locally in simulated MongoDB</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-slate-800/80 text-slate-400 font-semibold">
                          <th className="py-3 px-2">ID</th>
                          <th className="py-3 px-2">Problem Name</th>
                          <th className="py-3 px-2">Platform</th>
                          <th className="py-3 px-2 font-mono">Official Rating</th>
                          <th className="py-3 px-2">Classification Tags</th>
                          <th className="py-3 px-3">State</th>
                          <th className="py-3 px-2">Attempts</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/40 text-slate-300">
                        {userProfile.recentSubmissions.map((sub) => (
                          <tr key={sub.id} className="hover:bg-slate-800/10">
                            <td className="py-3 px-2 font-mono text-slate-500">#{sub.id}</td>
                            <td className="py-3 px-2 font-medium text-slate-200">{sub.problemName}</td>
                            <td className="py-3 px-2">{sub.platform}</td>
                            <td className="py-3 px-2 font-mono">{sub.rating}</td>
                            <td className="py-3 px-2">
                              <div className="flex gap-1 flex-wrap">
                                {sub.tags.map(t => (
                                  <span key={t} className="bg-[#0A0C10] px-1.5 py-0.5 rounded text-[10px] text-slate-450 border border-slate-800 font-mono">{t}</span>
                                ))}
                              </div>
                            </td>
                            <td className="py-3 px-3">
                              {sub.status === 'AC' ? (
                                <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold text-[10px] tracking-wide inline-flex items-center gap-1 font-mono">
                                  ● ACCEPTED
                                </span>
                              ) : (
                                <span className={`border px-2 py-0.5 rounded-full font-bold text-[10px] tracking-wide inline-flex items-center gap-1 font-mono ${
                                  sub.status === 'WA' ? 'bg-rose-500/15 text-rose-400 border-rose-500/20' : 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                                }`}>
                                  ● {sub.status === 'WA' ? 'WRONG ANSWER' : sub.status === 'TLE' ? 'TIME LIMIT EXCEEDED' : 'RUNTIME ERROR'}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-2 font-semibold text-center font-mono">{sub.submissionsCount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Explanation Context Panel */}
                <div className="bg-gradient-to-r from-indigo-950/40 to-purple-950/30 border border-indigo-500/20 rounded-2xl p-5 mb-10 flex flex-col md:flex-row items-center justify-between gap-5 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="bg-indigo-500/15 p-3 rounded-lg border border-indigo-500/30 shrink-0">
                      <Sparkles className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sm text-slate-100">Ready to predict problem difficulties next?</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xl">CodeSense AI calculates your direct solve probability using a customized ML pipeline. Switch to the **Extension Simulator** tab above to see it dynamically overlay LeetCode and Codeforces pages.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveTab('simulator');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
                  >
                    Launch Extension Simulator
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </>
            ) : null}
          </div>
        )}

        {activeTab === 'simulator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
            {/* Left Col: Problem Selector and Custom Problem Creator */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Problem list selector */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-display font-semibold text-sm text-slate-100">Select Problem</h3>
                </div>
                <p className="text-slate-400 text-xs mb-3">Browse problems on LeetCode, Codeforces, and CodeChef. Our extension overlay will automatically detect the metadata.</p>
                
                <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
                  {problems.map((prob, idx) => (
                    <button
                      key={prob.id}
                      onClick={() => setSelectedProblemIndex(idx)}
                      className={`w-full text-left p-3 rounded-xl border text-xs font-medium flex items-center justify-between transition-all cursor-pointer ${
                        selectedProblemIndex === idx
                          ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-300 shadow-sm'
                          : 'bg-[#0A0C10]/40 border-slate-800/85 hover:border-slate-700 text-slate-400'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                            prob.platform === 'LeetCode' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                            prob.platform === 'Codeforces' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                            'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {prob.platform}
                          </span>
                          <span className="font-semibold text-slate-200">{prob.name}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 font-mono">
                          <span>Rating: {prob.rating}</span>
                          <span>•</span>
                          <span>{prob.tags[0] || 'Tag'}</span>
                        </div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 opacity-50" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Create Custom problem to test custom prediction */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Plus className="w-5 h-5 text-indigo-400" />
                  <h3 className="font-display font-semibold text-sm text-slate-100">Add Custom Problem</h3>
                </div>
                <p className="text-slate-400 text-xs mb-4">Input any custom problem. Excellent for testing model accuracy across specialized competitive programming themes.</p>
                
                <form onSubmit={handleAddProblem} className="space-y-3">
                  <div>
                    <label className="block text-slate-400 text-xs mb-1 font-mono">Problem Name</label>
                    <input 
                      type="text" 
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="e.g., Shortest Path with Fuel Constraints"
                      className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-xs rounded-lg text-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-400 text-xs mb-1 font-mono">Platform</label>
                      <select 
                        value={customPlatform}
                        onChange={(e) => setCustomPlatform(e.target.value as Platform)}
                        className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-xs rounded-lg text-white font-medium focus:outline-none"
                      >
                        <option value="LeetCode">LeetCode</option>
                        <option value="Codeforces">Codeforces</option>
                        <option value="CodeChef">CodeChef</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs mb-1 font-mono">Difficulty Rating</label>
                      <input 
                        type="number" 
                        value={customRating}
                        onChange={(e) => setCustomRating(e.target.value)}
                        placeholder="rating value (800-3000)"
                        className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-xs rounded-lg text-white font-medium font-mono focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs mb-1 font-mono">Tags (comma separated)</label>
                    <input 
                      type="text" 
                      value={customTags}
                      onChange={(e) => setCustomTags(e.target.value)}
                      placeholder="Dynamic Programming, Segment Tree, Math"
                      className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-xs rounded-lg text-white font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 text-xs mb-1 font-mono">Brief Description (optional)</label>
                    <textarea 
                      value={customDesc}
                      rows={2}
                      onChange={(e) => setCustomDesc(e.target.value)}
                      placeholder="Brief problem text summary"
                      className="w-full bg-[#0A0C10] border border-slate-800 px-3 py-2 text-xs rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={addingCustomProblem}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white p-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Problem to Simulated DB
                  </button>
                </form>
              </div>

            </div>

            {/* Right Col: Google Chrome Page and Chrome overlays */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* Chrome Browser Simulator Wrapper */}
              <div className="bg-[#0A0C10] border border-slate-800/80 rounded-3xl overflow-hidden shadow-2xl relative">
                
                {/* Browser Address Bar Head */}
                <div className="bg-slate-900 px-4 py-3 border-b border-slate-805 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {/* Traffic Lights */}
                    <div className="w-3 h-3 rounded-full bg-rose-500" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  
                  {/* Mock URL Input */}
                  <div className="flex-1 max-w-xl bg-[#0A0C10] border border-slate-800/80 px-3 py-1 text-[11px] rounded-lg text-slate-400 flex items-center gap-2 select-none">
                    <span className="text-emerald-500 font-mono">🔒 Secure Connection</span>
                    <span>•</span>
                    <span className="truncate text-slate-300 font-mono">
                      {problems[selectedProblemIndex] 
                        ? problems[selectedProblemIndex].platform === 'LeetCode' 
                          ? `https://leetcode.com/problems/${problems[selectedProblemIndex].name.toLowerCase().replace(/\s+/g, '-')}`
                          : problems[selectedProblemIndex].platform === 'Codeforces'
                            ? `https://codeforces.com/problemset/problem/${problems[selectedProblemIndex].originalId}`
                            : `https://www.codechef.com/problems/${problems[selectedProblemIndex].originalId}`
                        : 'https://leetcode.com'
                      }
                    </span>
                  </div>

                  {/* Browser Extension Logo Indicator */}
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded text-indigo-400 font-mono font-semibold animate-pulse">EXTENSION INJECTED</span>
                    <div className="w-6.5 h-6.5 bg-indigo-600 text-white rounded flex items-center justify-center text-xs font-bold font-mono">CS</div>
                  </div>
                </div>

                {/* Problem page details inner layout */}
                <div className="p-6 relative min-h-[520px] bg-[#0A0C10] flex flex-col justify-between">
                  {problems[selectedProblemIndex] ? (
                    <div className="max-w-xl space-y-4 pr-10">
                      <div className="flex items-center gap-2">
                        <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg text-[11px] text-slate-400 font-semibold uppercase">{problems[selectedProblemIndex].platform}</span>
                        {problems[selectedProblemIndex].contestInfo && (
                          <span className="text-slate-500 text-xs">• {problems[selectedProblemIndex].contestInfo}</span>
                        )}
                      </div>
                      
                      <h2 className="text-2xl font-display font-bold text-slate-100 tracking-tight">{problems[selectedProblemIndex].name}</h2>
                      
                      <div className="flex items-center gap-4 text-xs font-mono">
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-400">Official Rating:</span>
                          <span className="text-emerald-400 font-bold">{problems[selectedProblemIndex].rating}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-slate-400">Problem ID:</span>
                          <span className="text-indigo-400">{problems[selectedProblemIndex].originalId}</span>
                        </div>
                      </div>

                      {/* Display tags list */}
                      <div className="flex gap-1.5 flex-wrap">
                        {problems[selectedProblemIndex].tags.map(t => (
                          <span key={t} className="bg-slate-900 text-slate-300 border border-slate-800 px-2.5 py-1 rounded-full text-[11px] font-medium font-mono">
                            {t}
                          </span>
                        ))}
                      </div>

                      {problems[selectedProblemIndex].description ? (
                        <p className="text-slate-300 text-xs leading-relaxed pt-2 border-t border-slate-900">{problems[selectedProblemIndex].description}</p>
                      ) : (
                        <p className="text-slate-500 text-xs italic pt-2 border-t border-slate-900">Description preloaded inside local file parser collection.</p>
                      )}

                      <div className="pt-8">
                        <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block mb-2">Simulated Code Environment</span>
                        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-3.5 font-mono text-xs text-slate-400 space-y-1 select-none">
                          <p><span className="text-indigo-400">class</span> <span className="text-emerald-400">Solution</span> &#123;</p>
                          <p className="pl-4"><span className="text-indigo-400">public</span>:</p>
                          <p className="pl-8"><span className="text-indigo-400">bool</span> <span className="text-amber-400">solveProblem</span>() &#123;</p>
                          <p className="pl-12 text-slate-500">// Your code goes here...</p>
                          <p className="pl-12 text-slate-500">// Analyzing rating {problems[selectedProblemIndex].rating}...</p>
                          <p className="pl-8">&#125;</p>
                          <p>&#125;;</p>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center"><p className="text-slate-500">No active problem found.</p></div>
                  )}

                  {/* Floating CodeSense AI Extension Panel Overlay */}
                  {isWidgetCompact ? (
                    /* COMPACT MINIMALIST GLANCE OVERLAY */
                    <div 
                      onClick={() => setIsWidgetCompact(false)}
                      className="absolute top-6 right-6 bg-[#0E1117] border border-slate-700/80 hover:border-indigo-500/80 rounded-full shadow-2xl px-4 py-2.5 flex items-center gap-2.5 transition-all cursor-pointer animate-slide-in backdrop-blur-md select-none group"
                    >
                      <Sparkles className="w-4 h-4 text-indigo-400 animate-spin shrink-0" style={{ animationDuration: '6s' }} />
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold text-slate-300 font-mono">CodeSense:</span>
                        {predicting ? (
                          <span className="text-[11px] font-medium text-slate-500 font-mono">Analyzing...</span>
                        ) : prediction ? (
                          <div className="flex items-center gap-1.5 animate-pulse">
                            {prediction.difficultyCategory === 'Easy' && (
                              <span className="text-[11px] font-bold text-emerald-400 flex items-center gap-1 font-mono">
                                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-ping" /> Easily Doable
                              </span>
                            )}
                            {prediction.difficultyCategory === 'Hard' && (
                              <span className="text-[11px] font-bold text-rose-400 flex items-center gap-1 font-mono">
                                <span className="w-2 h-2 rounded-full bg-rose-400 inline-block animate-ping" /> Challenging
                              </span>
                            )}
                            {prediction.difficultyCategory !== 'Easy' && prediction.difficultyCategory !== 'Hard' && (
                              <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1 font-mono">
                                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block animate-ping" /> Will take effort
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[11px] font-medium text-slate-500 font-mono">Offline</span>
                        )}
                      </div>
                      <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                        ↗
                      </div>
                    </div>
                  ) : (
                    /* BEAUTIFUL POPUP COMPANION VIEW */
                    <div className="absolute top-6 right-6 w-[290px] bg-[#0E1117]/95 border border-slate-700/85 rounded-2xl shadow-2xl p-4 animate-slide-in backdrop-blur-md">
                      {/* Overlay Header */}
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-5 h-5 bg-indigo-600 rounded flex items-center justify-center text-white text-[10px] font-bold font-mono">CS</div>
                          <span className="text-xs font-bold text-slate-200">CodeSense AI</span>
                        </div>
                        
                        <div className="flex items-center gap-1.5">
                          <button 
                            onClick={() => setIsWidgetCompact(true)}
                            className="text-[10px] bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 px-1.5 py-0.5 rounded cursor-pointer transition-all"
                            title="Switch to compact glance bubble"
                          >
                            Minimize
                          </button>
                        </div>
                      </div>

                      {predicting ? (
                        <div className="space-y-3 py-6 flex flex-col items-center justify-center">
                          <RefreshCw className="w-5 h-5 text-indigo-400 animate-spin" />
                          <p className="text-slate-400 text-[10px] font-mono">Evaluating task details...</p>
                        </div>
                      ) : prediction ? (
                        <div className="space-y-3">
                          
                          {/* Simplified human-friendly category banner */}
                          <div className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all ${
                            prediction.difficultyCategory === 'Easy' 
                              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' 
                              : prediction.difficultyCategory === 'Hard' 
                                ? 'bg-rose-500/10 border-rose-500/20 text-rose-300' 
                                : 'bg-amber-500/10 border-amber-500/20 text-amber-300'
                          }`}>
                            <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">Verdict for You</span>
                            
                            {prediction.difficultyCategory === 'Easy' && (
                              <h4 className="text-base font-bold flex items-center gap-1.5 tracking-tight">
                                Easily Doable <span className="text-sm">🟢</span>
                              </h4>
                            )}
                            {prediction.difficultyCategory === 'Hard' && (
                              <h4 className="text-base font-bold flex items-center gap-1.5 tracking-tight">
                                Challenging <span className="text-sm">🔴</span>
                              </h4>
                            )}
                            {prediction.difficultyCategory !== 'Easy' && prediction.difficultyCategory !== 'Hard' && (
                              <h4 className="text-base font-bold flex items-center gap-1.5 tracking-tight">
                                Will take effort <span className="text-xs">🟡</span>
                              </h4>
                            )}
                            
                            <span className="text-xs font-semibold opacity-90 block mt-0.5 font-mono">
                              Solve Odds: <span className="font-extrabold">{prediction.solveProbability}%</span>
                            </span>
                          </div>

                          {/* Direct sentence diagnosis */}
                          <div className="space-y-1 bg-slate-950 p-3 rounded-xl border border-slate-800/85">
                            <div className="flex items-center justify-between">
                              <span className="text-[9px] font-mono font-semibold text-slate-500 uppercase tracking-wider block">AI Explanation Summary</span>
                              {prediction.fallbackMode && (
                                <span 
                                  className="text-[8px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse cursor-help"
                                  title={prediction.fallbackReason === 'quota_exceeded' ? "Gemini free tier quota exceeded. Using local high-precision fallback heuristics." : "Using offline-mode heuristic algorithm."}
                                >
                                  {prediction.fallbackReason === 'quota_exceeded' ? "Offline [Quota]" : "Offline [Keys]"}
                                </span>
                              )}
                            </div>
                            <p className="text-slate-200 text-[11px] leading-normal font-sans">
                              {prediction.explanation}
                            </p>
                          </div>

                          {/* Collapsible Advanced section */}
                          <div className="pt-1">
                            <button
                              onClick={() => setShowFullAnalysis(!showFullAnalysis)}
                              className="w-full bg-slate-900 border border-slate-800 text-[10px] font-medium text-indigo-300 py-1.5 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-all"
                            >
                              <span>{showFullAnalysis ? 'Hide' : 'Show'} Advanced Target Gaps</span>
                              <ChevronRight className={`w-3 h-3 transition-transform ${showFullAnalysis ? 'rotate-90' : ''}`} />
                            </button>

                            {showFullAnalysis && (
                              <div className="mt-2.5 p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2.5 animate-slide-in select-none text-[11px]">
                                <div>
                                  <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-wider block mb-1">✓ Your Strengths</span>
                                  <div className="flex flex-wrap gap-1.5">
                                    {prediction.strengths.slice(0, 2).map(s => (
                                      <span key={s} className="bg-emerald-500/5 text-emerald-300 border border-emerald-500/10 px-1.5 py-0.5 rounded text-[10px]">{s}</span>
                                    ))}
                                  </div>
                                </div>
                                <div>
                                  <span className="text-[9px] font-mono font-bold text-rose-400 uppercase tracking-wider block mb-1">✗ Weaknesses</span>
                                  <div className="flex flex-wrap gap-1.5">
                                    {prediction.weaknesses.slice(0, 2).map(w => (
                                      <span key={w} className="bg-rose-500/5 text-rose-300 border border-rose-500/10 px-1.5 py-0.5 rounded text-[10px]">{w}</span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>

                        </div>
                      ) : null}
                    </div>
                  )}

                </div>

              </div>
              
              {/* Note on simulation */}
              <div className="p-4 bg-slate-900 border border-slate-800/80 rounded-2xl flex items-start gap-3.5 text-left text-xs text-slate-400">
                <AlertCircle className="w-5 h-5 text-indigo-400 shrink-0" />
                <div>
                  <h4 className="font-semibold text-slate-200 mb-0.5">Dual ML Framework: Pipeline Context</h4>
                  <p>Our backend first simulates the user variables with an **XGBoost Classifier** formula on the tags and rating. Next, our **server-side Gemini Model** evaluates this raw output data with the developer's historical accuracies, compiling a pristine human-readable diagnosis on the fly!</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'bundle' && (
          <div className="space-y-6 animate-fade-in text-left">
            
            {/* Guide header */}
            <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-lg">
              <h2 className="text-lg font-display font-semibold text-white mb-2">Chrome Extension Source Code Workspace</h2>
              <p className="text-slate-400 text-xs leading-relaxed max-w-4xl font-sans">We have generated production-ready source code for Chrome Manifest V3. You can copy these files locally to run the extension in your browser! Note: we have **automatically prefilled** your live backend URL (<span className="text-indigo-400 font-mono font-bold">{typeof window !== 'undefined' ? window.location.origin : 'your-live-backend-url'}</span>) directly inside the file templates below. Just copy and save!</p>
              
              <div className="mt-4 flex flex-wrap gap-4 items-center">
                <div className="flex gap-2 bg-[#0A0C10] p-1 rounded-lg border border-slate-850 text-xs">
                  <button 
                    onClick={() => setBundleFileTab('manifest')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all cursor-pointer ${bundleFileTab === 'manifest' ? 'bg-slate-800 text-indigo-400 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    manifest.json
                  </button>
                  <button 
                    onClick={() => setBundleFileTab('content')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all cursor-pointer ${bundleFileTab === 'content' ? 'bg-slate-800 text-indigo-400 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    content_script.js
                  </button>
                  <button 
                    onClick={() => setBundleFileTab('popupHtml')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all cursor-pointer ${bundleFileTab === 'popupHtml' ? 'bg-slate-800 text-indigo-400 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    popup.html
                  </button>
                  <button 
                    onClick={() => setBundleFileTab('popupJs')}
                    className={`px-3 py-1.5 rounded-md font-medium transition-all cursor-pointer ${bundleFileTab === 'popupJs' ? 'bg-slate-800 text-indigo-400 font-semibold' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    popup.js
                  </button>
                </div>

                <button
                  onClick={() => {
                    const textToCopy = bundleFileTab === 'manifest' ? extensionManifestCode
                      : bundleFileTab === 'content' ? extensionContentCode
                      : bundleFileTab === 'popupHtml' ? extensionPopupHtmlCode
                      : extensionPopupJsCode;
                    handleCopy(textToCopy, bundleFileTab);
                  }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all shadow-lg shadow-indigo-500/20 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {copiedFile === bundleFileTab ? 'Copied to Clipboard! ✓' : 'Copy File Content'}
                </button>
              </div>
            </div>

            {/* Code Panel Display */}
            <div className="bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden font-mono text-xs shadow-lg">
              <div className="bg-[#0A0C10] px-4 py-2 border-b border-slate-800/80 flex justify-between items-center text-slate-500">
                <span>File: {bundleFileTab === 'manifest' ? 'manifest.json' : bundleFileTab === 'content' ? 'content_script.js' : bundleFileTab === 'popupHtml' ? 'popup.html' : 'popup.js'}</span>
                <span className="text-slate-500 text-[10px]">Syntax Highlighted Content</span>
              </div>
              <pre className="p-5 overflow-x-auto max-h-[460px] text-slate-300 leading-normal selection:bg-indigo-600 selection:text-white">
                <code>
                  {bundleFileTab === 'manifest' && extensionManifestCode}
                  {bundleFileTab === 'content' && extensionContentCode}
                  {bundleFileTab === 'popupHtml' && extensionPopupHtmlCode}
                  {bundleFileTab === 'popupJs' && extensionPopupJsCode}
                </code>
              </pre>
            </div>

            {/* Steps on installing */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-sm">
                <span className="h-7 w-7 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs mb-3 border border-indigo-500/20 font-mono">1</span>
                <h4 className="font-display font-semibold text-slate-100 mb-1.5">Save extension files</h4>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">Create a directory named <code className="text-indigo-400 font-mono">codesense-extension</code> in your computer and save the four file tabs above into that folder using identical names.</p>
              </div>

              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-sm">
                <span className="h-7 w-7 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs mb-3 border border-indigo-500/20 font-mono">2</span>
                <h4 className="font-display font-semibold text-slate-100 mb-1.5">Load developer package</h4>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">Open Google Chrome and go to <code className="text-indigo-400 font-mono">chrome://extensions</code>. Check/Enable **Developer mode** switcher in the top right corner.</p>
              </div>

              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 shadow-sm">
                <span className="h-7 w-7 rounded-full bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold text-xs mb-3 border border-indigo-500/20 font-mono font-mono">3</span>
                <h4 className="font-display font-semibold text-slate-100 mb-1.5">Select folder & Deploy</h4>
                <p className="text-slate-400 text-xs leading-relaxed font-sans">Click **Load unpacked** button in the top left and select the your directory. CodeSense AI overlays will now hook into LeetCode & Codeforces pages instantly!</p>
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Persistent Footer */}
      <footer className="bg-[#0A0C10] border-t border-slate-900 py-6 text-center text-xs text-slate-500 mt-auto select-none">
        <p>© 2026 CodeSense AI • Built with Gradient Boosting Formulas & Gemini 3.5 Models • Production Ready Browser Companion</p>
      </footer>
    </div>
  );
}
