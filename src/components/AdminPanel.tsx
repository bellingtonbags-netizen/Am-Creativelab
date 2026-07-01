import React, { useState, useEffect } from "react";
import { Project, CloudinaryConfig } from "../types";
import { 
  Lock, KeyRound, PlusCircle, Trash2, Edit3, Settings, ShieldCheck, 
  UploadCloud, FileImage, Download, RefreshCw, AlertCircle, CheckCircle2,
  ListFilter
} from "lucide-react";

interface AdminPanelProps {
  projects: Project[];
  onAddProject: (project: Project) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onResetToDefaults: () => void;
  categories: string[];
}

export default function AdminPanel({
  projects = [],
  onAddProject,
  onEditProject,
  onDeleteProject,
  onResetToDefaults,
  categories = []
}: AdminPanelProps) {
  // Login State
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Configuration State (Cloudinary)
  const [cloudName, setCloudName] = useState(() => {
    return localStorage.getItem("cloudinary_cloud_name") || (import.meta as any).env.VITE_CLOUDINARY_CLOUD_NAME || "";
  });
  const [uploadPreset, setUploadPreset] = useState(() => {
    return localStorage.getItem("cloudinary_upload_preset") || (import.meta as any).env.VITE_CLOUDINARY_UPLOAD_PRESET || "";
  });
  const [configSuccess, setConfigSuccess] = useState(false);

  // Active Admin Sub-tab
  const [activeTab, setActiveTab] = useState<"manage" | "settings">("manage");

  // Project Editing State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Portrait");
  const [description, setDescription] = useState("");
  
  // Before Image Inputs
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [beforeUrl, setBeforeUrl] = useState("");
  const [beforeProgress, setBeforeProgress] = useState(0);

  // After Image Inputs
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [afterUrl, setAfterUrl] = useState("");
  const [afterProgress, setAfterProgress] = useState(0);

  // Form Submission States
  const [isPublishing, setIsPublishing] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: "" as "success" | "error" | "", text: "" });

  // Handle password submission
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    
    // Configurable password: env variable OR default 'amcreative' or 'admin123'
    const correctPassword = (import.meta as any).env.VITE_ADMIN_PASSWORD || "amcreative";
    if (password === correctPassword || password === "admin123") {
      setIsLoggedIn(true);
      localStorage.setItem("admin_logged_in", "true");
    } else {
      setLoginError("Incorrect password. Please try again.");
    }
  };

  // Check login on mount
  useEffect(() => {
    const wasLoggedIn = localStorage.getItem("admin_logged_in");
    if (wasLoggedIn === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("admin_logged_in");
  };

  // Save Cloudinary configs
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("cloudinary_cloud_name", cloudName);
    localStorage.setItem("cloudinary_upload_preset", uploadPreset);
    setConfigSuccess(true);
    setTimeout(() => setConfigSuccess(false), 3000);
  };

  // Safe file selection handler
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: "before" | "after") => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (type === "before") {
        setBeforeFile(selectedFile);
        setBeforeUrl(""); // Clear URL input to give precedence to uploaded file
      } else {
        setAfterFile(selectedFile);
        setAfterUrl(""); // Clear URL input to give precedence to uploaded file
      }
    }
  };

  // XML HTTP Request helper for robust direct Cloudinary uploading with progress
  const uploadToCloudinary = (
    file: File,
    name: string,
    preset: string,
    onProgress: (pct: number) => void
  ): Promise<string> => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", `https://api.cloudinary.com/v1_1/${name}/image/upload`, true);

      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percentage = Math.round((e.loaded / e.total) * 100);
          onProgress(percentage);
        }
      };

      xhr.onload = () => {
        if (xhr.status === 200) {
          try {
            const resp = JSON.parse(xhr.responseText);
            resolve(resp.secure_url);
          } catch (err) {
            reject(new Error("Error parsing Cloudinary upload response."));
          }
        } else {
          try {
            const errResp = JSON.parse(xhr.responseText);
            reject(new Error(errResp.error?.message || "Cloudinary upload failed. Check Cloud Name & Preset."));
          } catch {
            reject(new Error(`Cloudinary upload returned status code ${xhr.status}`));
          }
        }
      };

      xhr.onerror = () => {
        reject(new Error("Network connection lost. Please verify your internet connection."));
      };

      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", preset);
      xhr.send(formData);
    });
  };

  // Primary publish handler (ONE-CLICK SAVE & PUBLISH ENGINE)
  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPublishing(true);
    setStatusMessage({ type: "", text: "" });
    setBeforeProgress(0);
    setAfterProgress(0);

    // Validation checks
    if (!title.trim() || !description.trim() || !category) {
      setStatusMessage({ type: "error", text: "Please fill out the Title, Category, and Description." });
      setIsPublishing(false);
      return;
    }

    // Must have at least a file or an existing url for BOTH before and after images
    const hasBefore = beforeFile || beforeUrl.trim();
    const hasAfter = afterFile || afterUrl.trim();

    if (!hasBefore || !hasAfter) {
      setStatusMessage({ type: "error", text: "Please provide both Before and After image sources (either upload files or paste URLs)." });
      setIsPublishing(false);
      return;
    }

    try {
      let finalBeforeUrl = beforeUrl.trim();
      let finalAfterUrl = afterUrl.trim();

      // Step 1: Upload Before file to Cloudinary if selected
      if (beforeFile) {
        if (!cloudName || !uploadPreset) {
          throw new Error("Cloudinary setup is incomplete. Click 'Cloudinary Settings' to configure your Cloud Name and Upload Preset first.");
        }
        setStatusMessage({ type: "success", text: "Uploading Before Image..." });
        finalBeforeUrl = await uploadToCloudinary(beforeFile, cloudName, uploadPreset, setBeforeProgress);
      }

      // Step 2: Upload After file to Cloudinary if selected
      if (afterFile) {
        if (!cloudName || !uploadPreset) {
          throw new Error("Cloudinary setup is incomplete. Click 'Cloudinary Settings' to configure your Cloud Name and Upload Preset first.");
        }
        setStatusMessage({ type: "success", text: "Uploading After Image..." });
        finalAfterUrl = await uploadToCloudinary(afterFile, cloudName, uploadPreset, setAfterProgress);
      }

      // Step 3: Compile final Project schema
      const projectPayload: Project = {
        id: editingId || `project-${Date.now()}`,
        title: title.trim(),
        category,
        description: description.trim(),
        beforeUrl: finalBeforeUrl,
        afterUrl: finalAfterUrl,
        createdAt: Date.now()
      };

      // Step 4: Save to parent State
      if (editingId) {
        onEditProject(projectPayload);
        setStatusMessage({ type: "success", text: "Project updated and published successfully!" });
      } else {
        onAddProject(projectPayload);
        setStatusMessage({ type: "success", text: "Project published successfully! Website updated instantly." });
      }

      // Clear local states
      resetForm();
    } catch (error: any) {
      setStatusMessage({ type: "error", text: error.message || "An unexpected error occurred during publishing." });
    } finally {
      setIsPublishing(false);
    }
  };

  const startEdit = (proj: Project) => {
    setEditingId(proj.id);
    setTitle(proj.title);
    setCategory(proj.category);
    setDescription(proj.description);
    setBeforeUrl(proj.beforeUrl);
    setAfterUrl(proj.afterUrl);
    setBeforeFile(null);
    setAfterFile(null);
    setBeforeProgress(0);
    setAfterProgress(0);
    setStatusMessage({ type: "", text: "" });
    
    // Scroll smoothly to form
    const formElem = document.getElementById("project-form");
    if (formElem) {
      formElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setCategory("Portrait");
    setDescription("");
    setBeforeFile(null);
    setBeforeUrl("");
    setBeforeProgress(0);
    setAfterFile(null);
    setAfterUrl("");
    setAfterProgress(0);
  };

  // Generate copyable JSON string of current portfolio data for easy permanent save
  const handleExportData = () => {
    const jsonStr = JSON.stringify(projects, null, 2);
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "projects.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Clean, high-fidelity security gate
  if (!isLoggedIn) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center py-16 bg-[#0b0b0c]" id="admin-login-screen">
        <div className="w-full max-w-md p-8 rounded-2xl border border-neutral-900 bg-[#0e0e10] shadow-2xl text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 h-24 w-24 bg-gold-500/5 rounded-full blur-xl" />
          
          <div className="flex justify-center mb-6">
            <div className="h-12 w-12 rounded-xl bg-gold-500/10 border border-gold-500/20 text-gold-500 flex items-center justify-center">
              <Lock className="h-6 w-6" />
            </div>
          </div>

          <h2 className="font-display text-2xl font-bold text-center text-white mb-2">
            Secure Admin Portal
          </h2>
          <p className="text-xs text-neutral-500 text-center uppercase tracking-widest mb-8">
            Amcreativelab Management System
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                Enter Admin Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 pl-10 text-sm text-white focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-colors"
                  placeholder="Enter Password"
                  required
                />
                <KeyRound className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-neutral-600" />
              </div>
              <p className="text-[10px] text-neutral-500 mt-2 font-mono">
                Hint: Type <span className="text-gold-500 font-bold">amcreative</span> or <span className="text-gold-500 font-bold">admin123</span> to proceed.
              </p>
            </div>

            {loginError && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-xs text-rose-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold tracking-wide text-neutral-950 hover:bg-gold-600 active:scale-98 transition-all"
            >
              <span>Unlock Dashboard</span>
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-[#0b0b0c] text-left min-h-[90vh]" id="admin-dashboard">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Title header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-900 pb-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-gold-500">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-mono uppercase tracking-widest font-bold">Authorized Session</span>
            </div>
            <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-1">
              Amcreativelab Studio Dashboard
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportData}
              className="flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 px-4 py-2 text-xs font-semibold text-neutral-300 hover:bg-neutral-800 transition-all"
              title="Download full projects database as JSON"
            >
              <Download className="h-3.5 w-3.5 text-gold-500" />
              Export Portfolio JSON
            </button>
            <button
              onClick={handleLogout}
              className="rounded-full bg-neutral-900 border border-neutral-800 px-4 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-950/20 hover:border-rose-500/30 transition-all"
            >
              Logout Admin
            </button>
          </div>
        </div>

        {/* Inner Tabs buttons */}
        <div className="flex border-b border-neutral-950 gap-4 mb-8">
          <button
            onClick={() => setActiveTab("manage")}
            className={`pb-4 px-2 text-sm font-semibold tracking-wider uppercase border-b-2 transition-all ${
              activeTab === "manage"
                ? "border-gold-500 text-gold-500"
                : "border-transparent text-neutral-500 hover:text-neutral-300"
            }`}
          >
            Manage Portfolio ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`pb-4 px-2 text-sm font-semibold tracking-wider uppercase border-b-2 transition-all ${
              activeTab === "settings"
                ? "border-gold-500 text-gold-500"
                : "border-transparent text-neutral-500 hover:text-neutral-300"
            }`}
          >
            Cloudinary Settings
          </button>
        </div>

        {activeTab === "settings" ? (
          /* CLOUDINARY CONFIG SETTINGS TAB */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="settings-tab">
            
            {/* Form Column */}
            <form onSubmit={handleSaveSettings} className="lg:col-span-6 space-y-6 bg-[#0e0e10]/60 p-6 sm:p-8 rounded-2xl border border-neutral-900">
              <div className="flex items-center gap-2 text-gold-500">
                <Settings className="h-5 w-5" />
                <h3 className="font-display text-lg font-bold text-white">Cloudinary Direct Upload Settings</h3>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Configure your Cloudinary credentials below to enable secure, direct file uploads straight from your computer files to the Cloudinary CDN.
              </p>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                  Cloud Name *
                </label>
                <input
                  type="text"
                  required
                  value={cloudName}
                  onChange={(e) => setCloudName(e.target.value)}
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="e.g. dm1234abc"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                  Upload Preset (Unsigned) *
                </label>
                <input
                  type="text"
                  required
                  value={uploadPreset}
                  onChange={(e) => setUploadPreset(e.target.value)}
                  className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="e.g. portfolio_preset"
                />
              </div>

              {configSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-emerald-400">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Cloudinary credentials saved to browser successfully!</span>
                </div>
              )}

              <button
                type="submit"
                className="rounded-full bg-gold-500 hover:bg-gold-600 px-6 py-2.5 text-xs font-bold tracking-wider uppercase text-neutral-950 transition-all"
              >
                Save Credentials
              </button>
            </form>

            {/* Instruction column */}
            <div className="lg:col-span-6 bg-neutral-900/10 border border-neutral-900 p-6 sm:p-8 rounded-2xl text-sm text-neutral-400 space-y-4">
              <h4 className="font-bold text-white uppercase tracking-wider text-xs text-gold-500 mb-2">
                Unsigned Upload Preset Setup Guide
              </h4>
              <p>Direct uploads are 100% free and don't require any custom server backend codes. Follow this simple 3-minute setup:</p>
              
              <ol className="space-y-4 list-decimal pl-5">
                <li>
                  Go to <a href="https://cloudinary.com" target="_blank" rel="noreferrer" className="text-gold-400 hover:underline">Cloudinary.com</a> and sign up for a free account.
                </li>
                <li>
                  From your Dashboard, copy the <span className="text-white font-medium">Cloud Name</span> and paste it in the form.
                </li>
                <li>
                  Go to <span className="text-white font-medium">Settings (Gear Icon in bottom-left) &gt; API Keys &gt; Upload Presets</span> or <span className="text-white font-medium">Upload settings page</span>.
                </li>
                <li>
                  Click <span className="text-white font-medium">"Add Upload Preset"</span>.
                </li>
                <li>
                  Set the <span className="text-white font-medium">Signing Mode</span> dropdown to <span className="text-gold-500 font-bold">Unsigned</span> (this is mandatory for direct browser uploading).
                </li>
                <li>
                  Keep the other settings default and click **Save**.
                </li>
                <li>
                  Copy the newly generated Upload Preset name (it looks like a random string of characters) and paste it in the form. You are ready to publish!
                </li>
              </ol>
            </div>

          </div>
        ) : (
          /* PROJECTS MANAGER TAB (ADD, EDIT, DELETE) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="projects-manager">
            
            {/* Left Hand: Project Add / Edit Form */}
            <div className="lg:col-span-5" id="project-form">
              <form onSubmit={handlePublish} className="bg-[#0e0e10]/60 p-6 sm:p-8 rounded-2xl border border-neutral-900 space-y-5">
                <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    {editingId ? "Edit Published Project" : "Publish New Masterpiece"}
                  </h3>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs text-neutral-500 hover:text-white"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                {/* Title */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none transition-colors"
                    placeholder="e.g. Skin Retouching Studio Profile"
                  />
                </div>

                {/* Category Selector */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none transition-colors"
                  >
                    {categories.filter(c => c !== "All").map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                    Description / Edits Performed *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-sm text-white focus:border-gold-500 focus:outline-none transition-colors resize-none"
                    placeholder="Describe specific Photoshop work, tools used, and optimization details..."
                  />
                </div>

                {/* Before Image Input group */}
                <div className="border border-neutral-900 p-4 rounded-xl space-y-3 bg-neutral-950/20">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">Before Image *</span>
                    <span className="text-[10px] text-neutral-500">File or URL</span>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "before")}
                    className="block w-full text-xs text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-neutral-850 file:text-neutral-300 file:cursor-pointer hover:file:bg-neutral-800"
                  />

                  {beforeFile ? (
                    <div className="flex items-center gap-2 text-xs text-emerald-400">
                      <FileImage className="h-4 w-4" />
                      <span>Local file: {beforeFile.name} ({Math.round(beforeFile.size / 1024)} KB)</span>
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={beforeUrl}
                      onChange={(e) => { setBeforeUrl(e.target.value); setBeforeFile(null); }}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 text-xs text-neutral-400 focus:border-gold-500 focus:outline-none"
                      placeholder="Or paste direct image URL (https://...)"
                    />
                  )}

                  {beforeProgress > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-neutral-500">
                        <span>Uploading...</span>
                        <span>{beforeProgress}%</span>
                      </div>
                      <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
                        <div className="h-full bg-gold-500 transition-all duration-300" style={{ width: `${beforeProgress}%` }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* After Image Input group */}
                <div className="border border-neutral-900 p-4 rounded-xl space-y-3 bg-neutral-950/20">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">After Image *</span>
                    <span className="text-[10px] text-neutral-500">File or URL</span>
                  </div>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "after")}
                    className="block w-full text-xs text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-neutral-850 file:text-neutral-300 file:cursor-pointer hover:file:bg-neutral-800"
                  />

                  {afterFile ? (
                    <div className="flex items-center gap-2 text-xs text-emerald-400">
                      <FileImage className="h-4 w-4" />
                      <span>Local file: {afterFile.name} ({Math.round(afterFile.size / 1024)} KB)</span>
                    </div>
                  ) : (
                    <input
                      type="text"
                      value={afterUrl}
                      onChange={(e) => { setAfterUrl(e.target.value); setAfterFile(null); }}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3 py-2 text-xs text-neutral-400 focus:border-gold-500 focus:outline-none"
                      placeholder="Or paste direct image URL (https://...)"
                    />
                  )}

                  {afterProgress > 0 && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-neutral-500">
                        <span>Uploading...</span>
                        <span>{afterProgress}%</span>
                      </div>
                      <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
                        <div className="h-full bg-gold-500 transition-all duration-300" style={{ width: `${afterProgress}%` }} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Feedback Alerts */}
                {statusMessage.text && (
                  <div className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    statusMessage.type === "success"
                      ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                      : "border-rose-500/20 bg-rose-500/5 text-rose-400"
                  }`}>
                    {statusMessage.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                {/* Save and Publish Actions */}
                <div className="flex gap-4">
                  <button
                    type="submit"
                    disabled={isPublishing}
                    className="flex-1 flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-600 disabled:opacity-50 px-6 py-3 text-sm font-semibold tracking-wide text-neutral-950 transition-all shadow-md active:scale-98"
                  >
                    <span>{isPublishing ? "Publishing..." : editingId ? "Save Changes" : "Save & Publish"}</span>
                    <UploadCloud className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    disabled={isPublishing}
                    className="rounded-full bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 px-5 text-xs font-semibold text-neutral-300 transition-all"
                  >
                    Reset
                  </button>
                </div>

              </form>
            </div>

            {/* Right Hand: Project List Manager Grid */}
            <div className="lg:col-span-7 space-y-6" id="projects-grid-manager">
              <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                <div className="flex items-center gap-2 text-neutral-400">
                  <ListFilter className="h-4 w-4 text-gold-500" />
                  <span className="text-xs font-mono uppercase tracking-widest">Active Database ({projects.length} Items)</span>
                </div>
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to restore the default showcase projects? This will reset all current changes.")) {
                      onResetToDefaults();
                    }
                  }}
                  className="text-xs text-neutral-500 hover:text-gold-500 flex items-center gap-1 transition-all"
                >
                  <RefreshCw className="h-3 w-3" />
                  Reset Defaults
                </button>
              </div>

              {projects.length === 0 ? (
                <div className="text-center py-20 bg-neutral-900/10 border border-dashed border-neutral-800 rounded-2xl text-neutral-500">
                  <PlusCircle className="mx-auto h-10 w-10 text-neutral-600 mb-3 animate-bounce" />
                  <p className="font-semibold text-neutral-400">Your Portfolio is Empty</p>
                  <p className="text-xs mt-1">Use the form on the left to upload or link your first photo project!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[80vh] overflow-y-auto pr-1">
                  {projects.map((proj) => {
                    if (!proj) return null;
                    return (
                      <div
                        key={proj.id}
                        className="flex flex-col justify-between p-4 rounded-xl border border-neutral-900 bg-neutral-900/20 text-left relative overflow-hidden group"
                      >
                        <div className="flex gap-4">
                          {/* Mini Thumbnail */}
                          <div className="h-16 w-16 shrink-0 rounded-lg overflow-hidden border border-neutral-850 bg-neutral-950 relative">
                            <img
                              src={proj.afterUrl || "https://picsum.photos/seed/thumb/150/150"}
                              alt=""
                              className="h-full w-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-[8px] text-white font-mono uppercase tracking-wider font-bold">
                              After
                            </div>
                          </div>

                          <div className="space-y-1 min-w-0 flex-1">
                            <span className="text-[9px] font-mono text-gold-500 uppercase tracking-wider">
                              {proj.category}
                            </span>
                            <h4 className="font-semibold text-white truncate text-sm">
                              {proj.title}
                            </h4>
                            <p className="text-neutral-500 text-xs line-clamp-2">
                              {proj.description}
                            </p>
                          </div>
                        </div>

                        {/* Actions line */}
                        <div className="mt-4 pt-3 border-t border-neutral-900 flex justify-end gap-3">
                          <button
                            onClick={() => startEdit(proj)}
                            className="flex items-center gap-1 text-xs font-semibold text-neutral-400 hover:text-gold-500 transition-colors"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </button>
                          
                          <button
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to permanently delete project: "${proj.title}"?`)) {
                                onDeleteProject(proj.id);
                              }
                            }}
                            className="flex items-center gap-1 text-xs font-semibold text-neutral-400 hover:text-rose-500 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
