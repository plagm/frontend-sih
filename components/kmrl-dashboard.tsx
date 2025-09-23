"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useAuth } from "./auth-context"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"

// NOTE: All constant data (text, getSidebarItems, mockStats, etc.) is unchanged.
const text = {
  en: {
    welcome: "Welcome back",
    kmrlSystem: "KMRL Document Management System",
    logout: "Logout",
    dashboard: "Dashboard",
    uploadDocuments: "Upload Documents",
    maintenance: "Maintenance",
    incidentReport: "Incident Report",
    vendorInvoices: "Vendor Invoices",
    po: "PO",
    hr: "HR",
    totalDocuments: "Total Documents",
    pendingApprovals: "Pending Approvals",
    recentUploads: "Recent Uploads",
    activeDepartments: "Active Departments",
    recentActivity: "Recent Activity",
    latestDocumentActivities: "Latest document activities across all departments",
    viewAll: "View All",
    selectDepartment: "Select Department",
    chooseDepartment: "Choose department",
    dropFilesHere: "Drop files here or click to upload",
    supportedFiles: "Support for PDF, DOC, XLS, PPT and image files up to 10MB",
    browseFiles: "Browse Files",
    description: "Description (Optional)",
    addDescription: "Add a description for these documents...",
    selectedFiles: "Selected Files",
    clearAll: "Clear All",
    documents: "Documents",
    noDocumentsYet: "No Documents Yet",
    uploadToThisDepartment: "Upload documents to this department using the Upload Documents section",
    goToUpload: "Go to Upload",
    addDocument: "Add Document",
    download: "Download",
    uploaded: "Uploaded",
    documentManagement: "Document Management",
    overviewAndStatistics: "Overview and statistics",
    uploadNewFiles: "Upload new files",
    maintenanceRecords: "Maintenance records",
    reportIncidents: "Report incidents",
    manageInvoices: "Manage invoices",
    purchaseOrders: "Purchase orders",
    hrDocuments: "HR documents",
    fromLastMonth: "from last month",
    fromLastWeek: "from last week",
    fromYesterday: "from yesterday",
    allSystemsOperational: "All systems operational",
    documentUploaded: "Document uploaded",
    invoiceProcessed: "Invoice processed",
    poApproved: "PO approved",
    incidentReported: "Incident reported",
    hoursAgo: "hours ago",
    dayAgo: "day ago",
    by: "by",
    chatWithAI: "Chat with AI",
    aiAssistant: "AI Assistant",
    aiAssistantDesc: "Get help summarizing or describing your documents. AI integration coming soon.",
    openAssistant: "Open Assistant",
    describeWithAI: "Describe with AI",
    typeMessage: "Type a message…",
    send: "Send",
    close: "Close",
    documentAITools: "Document AI Tools",
    postUploadTitle: "Document ready",
    postUploadDesc: "You can now chat with this document or request a quick summary.",
    chatWithDocument: "Chat with Document",
    summarize: "Summarize",
    docAssistant: "Document Assistant",
    askAboutThisDocument: "Ask anything about the uploaded document(s). AI integration coming soon.",
    summaryQueued: "Summary request noted. We will show it here soon.",
    postUploadTitleSummary: "Add a summary",
    postUploadDescSummary: "Write a brief, editable summary for the uploaded document(s). Confirm to proceed.",
    summaryLabel: "Document summary",
    enterSummaryPlaceholder: "Write a brief summary here…",
    confirmSummary: "Confirm Summary",
    summaryConfirmedNote: "Summary confirmed. You can chat with the document or upload now.",
    proceedToChat: "Chat with Document",
    uploadNow: "Upload Now",
    back: "Back",
    skipChatUpload: "Upload without chat",
  },
  ml: {
    welcome: "സ്വാഗതം",
    kmrlSystem: "കെഎംആർഎൽ ഡോക്ക്യുമെന്റ് മാനേജ്മെന്റ് സിസ്റ്റം",
    logout: "ലോഗ് ഔട്ട്",
    dashboard: "ഡാഷ്ബോർഡ്",
    uploadDocuments: "ഡോക്ക്യൂമെന്റുകൾ അപ്‌ലോഡ് ചെയ്യുക",
    maintenance: "മെയിന്റനൻസ്",
    incidentReport: "സംഭവ റിപ്പോർട്ട്",
    vendorInvoices: "വെണ്ടർ ഇൻവോയ്സുകൾ",
    po: "പിഒ",
    hr: "എച്ച്ആർ",
    totalDocuments: "മൊത്തം ഡോക്ക്യൂമെന്റുകൾ",
    pendingApprovals: "അനുമതി കാത്തിരിക്കുന്നവ",
    recentUploads: "സമീപകാല അപ്‌ലോഡുകൾ",
    activeDepartments: "സജീവ വകുപ്പുകൾ",
    recentActivity: "സമീപകാല പ്രവർത്തനം",
    latestDocumentActivities: "എല്ലാ വകുപ്പുകളിലെയും ഏറ്റവും പുതിയ ഡോക്ക്യൂമെന്റ് പ്രവർത്തനങ്ങൾ",
    viewAll: "എല്ലാം കാണുക",
    selectDepartment: "വകുപ്പ് തിരഞ്ഞെടുക്കുക",
    chooseDepartment: "വകുപ്പ് തിരഞ്ഞെടുക്കുക",
    dropFilesHere: "ഫയലുകൾ ഇവിടെ ഇടുക അല്ലെങ്കിൽ അപ്‌ലോഡ് ചെയ്യാൻ ക്ലിക്ക് ചെയ്യുക",
    supportedFiles: "10MB വരെയുള്ള PDF, DOC, XLS, PPT, ഇമേജ് ഫയലുകൾക്കുള്ള പിന്തുണ",
    browseFiles: "ഫയലുകൾ ബ്രൗസ് ചെയ്യുക",
    description: "വിവരണം (ഓപ്ഷണൽ)",
    addDescription: "ഈ ഡോക്ക്യൂമെന്റുകൾക്കായി ഒരു വിവരണം ചേർക്കുക...",
    selectedFiles: "തിരഞ്ഞെടുത്ത ഫയലുകൾ",
    clearAll: "എല്ലാം മായ്ക്കുക",
    documents: "ഡോക്ക്യൂമെന്റുകൾ",
    noDocumentsYet: "ഇതുവരെ ഡോക്ക്യൂമെന്റുകളില്ല",
    uploadToThisDepartment: "അപ്‌ലോഡ് ഡോക്ക്യൂമെന്റുകൾ വിഭാഗം ഉപയോഗിച്ച് ഈ വകുപ്പിലേക്ക് ഡോക്ക്യൂമെന്റുകൾ അപ്‌ലോഡ് ചെയ്യുക",
    goToUpload: "അപ്‌ലോഡിലേക്ക് പോകുക",
    addDocument: "ഡോക്ക്യൂമെന്റ് ചേർക്കുക",
    download: "ഡൗൺലോഡ്",
    uploaded: "അപ്‌ലോഡ് ചെയ്തത്",
    documentManagement: "ഡോക്ക്യൂമെന്റ് മാനേജ്മെന്റ്",
    overviewAndStatistics: "അവലോകനവും സ്ഥിതിവിവരക്കണക്കുകളും",
    uploadNewFiles: "പുതിയ ഫയലുകൾ അപ്‌ലോഡ് ചെയ്യുക",
    maintenanceRecords: "മെയിന്റനൻസ് രേഖകൾ",
    reportIncidents: "സംഭവങ്ങൾ റിപ്പോർട്ട് ചെയ്യുക",
    manageInvoices: "ഇൻവോയ്സുകൾ കൈകാര്യം ചെയ്യുക",
    purchaseOrders: "പർച്ചേസ് ഓർഡറുകൾ",
    hrDocuments: "എച്ച്ആർ ഡോക്ക്യൂമെന്റുകൾ",
    fromLastMonth: "കഴിഞ്ഞ മാസത്തിൽ നിന്ന്",
    fromLastWeek: "കഴിഞ്ഞ ആഴ്ചയിൽ നിന്ന്",
    fromYesterday: "ഇന്നലെ മുതൽ",
    allSystemsOperational: "എല്ലാ സിസ്റ്റങ്ങളും പ്രവർത്തനക്ഷമം",
    documentUploaded: "ഡോക്ക്യൂമെന്റ് അപ്‌ലോഡ് ചെയ്തു",
    invoiceProcessed: "ഇൻവോയ്സ് പ്രോസസ്സ് ചെയ്തു",
    poApproved: "പിഒ അംഗീകരിച്ചു",
    incidentReported: "സംഭവം റിപ്പോർട്ട് ചെയ്തു",
    hoursAgo: "മണിക്കൂർ മുമ്പ്",
    dayAgo: "ദിവസം മുമ്പ്",
    by: "എഴുതിയത്",
    chatWithAI: "AI ചാറ്റ്",
    aiAssistant: "AI സഹായി",
    aiAssistantDesc: "ഡോക്ക്യൂമെന്റുകൾ സംഗ്രഹിക്കാനും വിവരണം തയ്യാറാക്കാനും സഹായം. AI ഇന്റഗ്രേഷൻ ഉടൻ.",
    openAssistant: "സഹായിയെ തുറക്കുക",
    describeWithAI: "AI ഉപയോഗിച്ച് വിവരണം",
    typeMessage: "സന്ദേശം ടൈപ്പ് ചെയ്യുക…",
    send: "അയയ്ക്കുക",
    close: "അടയ്ക്കുക",
    documentAITools: "ഡോക്ക്യൂമെന്റ് AI ടൂൾസ്",
    postUploadTitle: "ഡോക്ക്യൂമെന്റ് തയ്യാറായി",
    postUploadDesc: "ഇപ്പോൾ നിങ്ങൾക്ക് ഈ ഡോക്ക്യൂമെന്റുമായി ചാറ്റ് ചെയ്യാം അല്ലെങ്കിൽ ഒരു ചുരുക്കം ആവശ്യപ്പെടാം.",
    chatWithDocument: "ഡോക്ക്യൂമെന്റുമായി ചാറ്റ്",
    summarize: "സംഗ്രഹിക്കുക",
    docAssistant: "ഡോക്ക്യൂമെന്റ് സഹായി",
    askAboutThisDocument: "അപ്‌ലോഡ് ചെയ്ത ഡോക്ക്യൂമെന്റിനെക്കുറിച്ച് എന്തും ചോദിക്കാം. AI ഇന്റഗ്രേഷൻ ഉടൻ.",
    summaryQueued: "സംഗ്രഹ ആവശ്യകം രേഖപ്പെടുത്തി. ഉടൻ ഇവിടെ കാണിക്കും.",
    postUploadTitleSummary: "ഒരു ചുരുക്കം ചേർക്കുക",
    postUploadDescSummary: "അപ്‌ലോഡ് ചെയ്ത ഡോക്ക്യൂമെന്റുകൾക്കായി ചെറിയ, എഡിറ്റ് ചെയ്യാവുന്ന സംഗ്രഹം എഴുതുക. തുടരാൻ സ്ഥിരീകരിക്കുക.",
    summaryLabel: "ഡോക്ക്യൂമെന്റ് സംഗ്രഹം",
    enterSummaryPlaceholder: "ഇവിടെ ഒരു ചെറിയ സംഗ്രഹം എഴുതുക…",
    confirmSummary: "സംഗ്രഹം സ്ഥിരീകരിക്കുക",
    summaryConfirmedNote: "സംഗ്രഹം സ്ഥിരീകരിച്ചു. ഇപ്പോൾ ചാറ്റ് ചെയ്യാം അല്ലെങ്കിൽ അപ്‌ലോഡ് ചെയ്യാം.",
    proceedToChat: "ഡോക്ക്യൂമെന്റുമായി ചാറ്റ്",
    uploadNow: "ഇപ്പോൾ അപ്‌ലോഡ് ചെയ്യുക",
    back: "തിരികെ",
    skipChatUpload: "ചാറ്റ് ഇല്ലാതെ അപ്‌ലോഡ് ചെയ്യുക",
  },
}

const getSidebarItems = (language: "en" | "ml") => [
  {
    id: "dashboard",
    name: text[language].dashboard,
    icon: "📊",
    description: text[language].overviewAndStatistics,
  },
  { id: "upload", name: text[language].uploadDocuments, icon: "📤", description: text[language].uploadNewFiles },
  {
    id: "maintenance",
    name: text[language].maintenance,
    icon: "🏢",
    description: text[language].maintenanceRecords,
  },
  {
    id: "incident",
    name: text[language].incidentReport,
    icon: "⚠️",
    description: text[language].reportIncidents,
  },
  { id: "vendor", name: text[language].vendorInvoices, icon: "🧾", description: text[language].manageInvoices },
  { id: "po", name: text[language].po, icon: "📄", description: text[language].purchaseOrders },
  { id: "hr", name: text[language].hr, icon: "👥", description: text[language].hrDocuments },
]

const departments = ["Maintenance", "Incident Reports", "Vendor Invoices", "PO", "HR"]

const mockStats = {
  totalDocuments: 1247,
  pendingApprovals: 23,
  recentUploads: 156,
  departments: 4,
}

const recentActivity = [
  {
    id: 1,
    action: "Document uploaded",
    file: "Safety_Protocol_2024.pdf",
    user: "John Doe",
    time: "2 hours ago",
    status: "success",
  },
  {
    id: 2,
    action: "Invoice processed",
    file: "INV-2024-001.pdf",
    user: "Sarah Wilson",
    time: "4 hours ago",
    status: "success",
  },
  {
    id: 3,
    action: "PO approved",
    file: "PO-2024-045.pdf",
    user: "Mike Johnson",
    time: "6 hours ago",
    status: "success",
  },
  {
    id: 4,
    action: "Incident reported",
    file: "INC-2024-012.pdf",
    user: "Emma Davis",
    time: "1 day ago",
    status: "warning",
  },
]

const documentsByDepartment: Record<string, any[]> = {
  Maintenance: [
    {
      name: "Equipment_Maintenance_Log.pdf",
      size: 2048576,
      uploadDate: "2024-01-15",
      description: "Monthly maintenance records",
    },
    { name: "Safety_Inspection_Report.pdf", size: 1536000, uploadDate: "2024-01-10" },
  ],
  "Incident Reports": [
    {
      name: "Incident_Report_001.pdf",
      size: 1024000,
      uploadDate: "2024-01-12",
      description: "Platform safety incident",
    },
  ],
  "Vendor Invoices": [
    { name: "Invoice_VEN_001.pdf", size: 512000, uploadDate: "2024-01-14", description: "Cleaning services invoice" },
    { name: "Invoice_VEN_002.pdf", size: 768000, uploadDate: "2024-01-13" },
  ],
  PO: [{ name: "PO_2024_001.pdf", size: 1280000, uploadDate: "2024-01-11", description: "Equipment purchase order" }],
  HR: [
    {
      name: "Employee_Handbook.pdf",
      size: 3072000,
      uploadDate: "2024-01-09",
      description: "Updated employee guidelines",
    },
  ],
}

export function KMRLDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard")
  const [isDark, setIsDark] = useState(false)
  const [language, setLanguage] = useState<"en" | "ml">("en")
  const { user, logout } = useAuth()

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [selectedDepartment, setSelectedDepartment] = useState("")
  const [description, setDescription] = useState("")
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [documents, setDocuments] = useState(documentsByDepartment)

  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState("")
  const [chatMessages, setChatMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([])

  const [showDocChat, setShowDocChat] = useState(false)
  const [docChatInput, setDocChatInput] = useState("")
  const [docChatMessages, setDocChatMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([])

  const [showDocPopup, setShowDocPopup] = useState(false)
  const [docFlowStep, setDocFlowStep] = useState<"summary" | "chat">("summary")
  const [summaryText, setSummaryText] = useState("")
  const [summaryLocked, setSummaryLocked] = useState(false)
  const [pendingFiles, setPendingFiles] = useState<File[]>([])
  const [pendingDepartment, setPendingDepartment] = useState("")
  const [lastUploadedFileNames, setLastUploadedFileNames] = useState<string[]>([])

  const openChat = (prefill?: string) => {
    setIsChatOpen(true)
    if (prefill) setChatInput(prefill)
  }

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault()
    const value = chatInput.trim()
    if (!value) return
    setChatMessages((prev) => [
      ...prev,
      { role: "user", content: value },
      {
        role: "assistant",
        content: "Thanks! Once AI is connected, I'll generate a concise description or answer your query.",
      },
    ])
    setChatInput("")
  }

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle("dark")
  }

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ml" : "en")
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files)
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const files = Array.from(e.target.files)
      setUploadedFiles((prev) => [...prev, ...files])
    }
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleUpload = () => {
    if (uploadedFiles.length === 0) {
      alert("Please select files to upload first.")
      return
    }
    if (!selectedDepartment) {
      alert("Please select a department.")
      return
    }

    setPendingFiles(uploadedFiles)
    setPendingDepartment(selectedDepartment)
    setLastUploadedFileNames(uploadedFiles.map((f) => f.name))

    const hardcodedSummary = `**Subject:** Weekend Service Suspension for Track Maintenance

**Affected Route:** No metro service between Maharaja's College and M.G. Road stations.

**Date & Time:**
- Starts: Saturday, September 27, 2025, at 6:00 AM.
- Ends: Sunday, September 28, 2025, at 10:00 PM.

**Reason:** Urgent track maintenance and signaling work is scheduled to ensure passenger safety and service reliability.

**Resumption of Service:** Normal services will resume on all lines from the first train on Monday, September 29, 2025.
`

    setSummaryText(description.trim() ? description.trim() : hardcodedSummary)

    setSummaryLocked(false)
    setDocFlowStep("summary")
    setShowDocPopup(true)
  }

  const finalizeUpload = () => {
    if (pendingFiles.length === 0 || !pendingDepartment) {
      setShowDocPopup(false)
      return
    }

    const today = new Date().toISOString().split("T")[0]
    const newDocuments = pendingFiles.map((file) => ({
      name: file.name,
      size: file.size,
      uploadDate: today,
      description: summaryText.trim() ? summaryText.trim() : undefined,
    }))

    setDocuments((prev) => ({
      ...prev,
      [pendingDepartment]: [...(prev[pendingDepartment] || []), ...newDocuments],
    }))

    setUploadedFiles([])
    setSelectedDepartment("")
    setDescription("")
    setPendingFiles([])
    setPendingDepartment("")
    setSummaryText("")
    setSummaryLocked(false)
    setDocFlowStep("summary")
    setShowDocPopup(false)
  }

  // --- MODIFIED: New welcome message for the doc chat ---
  const openDocChat = () => {
    setShowDocChat(true)
    setDocChatMessages([
      {
        role: "assistant",
        content: "Hello! I have read the document about the service suspension. Ask me anything about the affected route, dates, or the reason for the maintenance.",
      },
    ])
  }
  // --- End of modification ---


  // --- MODIFIED: Demo chatbot logic ---
  const handleDocChatSend = (e: React.FormEvent) => {
    e.preventDefault()
    const value = docChatInput.trim()
    if (!value) return

    const lowerCaseValue = value.toLowerCase()
    let assistantResponse = "I can only answer questions about the service suspension notice. Please ask about the route, date, or reason for the maintenance."

    if (lowerCaseValue.includes("hello") || lowerCaseValue.includes("hi")) {
      assistantResponse = "Hello! How can I help you with the service suspension document?"
    } else if (lowerCaseValue.includes("what") || lowerCaseValue.includes("subject") || lowerCaseValue.includes("issue")) {
      assistantResponse = "The document is about a planned Weekend Service Suspension for track maintenance."
    } else if (lowerCaseValue.includes("where") || lowerCaseValue.includes("route") || lowerCaseValue.includes("station")) {
      assistantResponse = "The service suspension is between Maharaja's College and M.G. Road stations."
    } else if (lowerCaseValue.includes("when") || lowerCaseValue.includes("date") || lowerCaseValue.includes("start")) {
        assistantResponse = "The suspension starts on Saturday, September 27, 2025, at 6:00 AM and ends on Sunday, September 28, 2025, at 10:00 PM."
    } else if (lowerCaseValue.includes("end") || lowerCaseValue.includes("finish") || lowerCaseValue.includes("over")) {
      assistantResponse = "The work is scheduled to end on Sunday, September 28, 2025, at 10:00 PM."
    } else if (lowerCaseValue.includes("resume") || lowerCaseValue.includes("normal") || lowerCaseValue.includes("back")) {
      assistantResponse = "Normal train services will resume from the first train on Monday, September 29, 2025."
    } else if (lowerCaseValue.includes("why") || lowerCaseValue.includes("reason")) {
      assistantResponse = "The suspension is due to urgent track maintenance and signaling work to ensure passenger safety."
    }
    
    setDocChatMessages((prev) => [
      ...prev,
      { role: "user", content: value },
      { role: "assistant", content: assistantResponse },
    ])
    setDocChatInput("")
  }
  // --- End of modification ---


  const sidebarItems = getSidebarItems(language)

  const renderDashboardContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{text[language].totalDocuments}</CardTitle>
                  <span className="text-2xl">📄</span>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStats.totalDocuments}</div>
                  <p className="text-xs text-muted-foreground">+12% {text[language].fromLastMonth}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{text[language].pendingApprovals}</CardTitle>
                  <span className="text-2xl">⏰</span>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStats.pendingApprovals}</div>
                  <p className="text-xs text-muted-foreground">-3% {text[language].fromLastWeek}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{text[language].recentUploads}</CardTitle>
                  <span className="text-2xl">📈</span>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStats.recentUploads}</div>
                  <p className="text-xs text-muted-foreground">+8% {text[language].fromYesterday}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{text[language].activeDepartments}</CardTitle>
                  <span className="text-2xl">🏢</span>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStats.departments}</div>
                  <p className="text-xs text-muted-foreground">{text[language].allSystemsOperational}</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border border-border shadow-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">{text[language].recentActivity}</CardTitle>
                    <CardDescription>{text[language].latestDocumentActivities}</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="bg-background">
                    {text[language].viewAll}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="activity-item group">
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-2 rounded-full ${
                            activity.status === "success"
                              ? "bg-green-500/10 text-green-500"
                              : activity.status === "warning"
                                ? "bg-orange-500/10 text-orange-500"
                                : "bg-red-500/10 text-red-500"
                          }`}
                        >
                          {activity.status === "success" ? "✅" : activity.status === "warning" ? "⚠️" : "❌"}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-foreground">
                              {language === "ml"
                                ? activity.action === "Document uploaded"
                                  ? text[language].documentUploaded
                                  : activity.action === "Invoice processed"
                                    ? text[language].invoiceProcessed
                                    : activity.action === "PO approved"
                                      ? text[language].poApproved
                                      : activity.action === "Incident reported"
                                        ? text[language].incidentReported
                                        : activity.action
                                : activity.action}
                            </p>
                            <span className="text-xs text-muted-foreground">
                              {language === "ml"
                                ? activity.time.includes("hours")
                                  ? activity.time.replace("hours ago", ` ${text[language].hoursAgo}`)
                                  : activity.time.includes("day")
                                    ? activity.time.replace("day ago", ` ${text[language].dayAgo}`)
                                    : activity.time
                                : activity.time}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {activity.file} {text[language].by} {activity.user}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case "upload":
        return (
          <div className="space-y-6">
            <Card className="bg-card border border-border shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">{text[language].uploadDocuments}</CardTitle>
                <CardDescription>Upload files to specific departments with descriptions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="department" className="text-sm font-medium">
                    {text[language].selectDepartment}
                  </Label>
                  <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue placeholder={text[language].chooseDepartment} />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {language === "ml"
                            ? dept === "Maintenance"
                              ? text[language].maintenance
                              : dept === "Incident Reports"
                                ? text[language].incidentReport
                                : dept === "Vendor Invoices"
                                  ? text[language].vendorInvoices
                                  : dept === "PO"
                                    ? text[language].po
                                    : dept === "HR"
                                      ? text[language].hr
                                      : dept
                            : dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div
                  className={`border-2 border-dashed border-border rounded-lg p-8 text-center transition-colors ${
                    dragActive ? "border-primary bg-primary/5" : ""
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                    <span className="text-4xl">📤</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{text[language].dropFilesHere}</h3>
                  <p className="text-muted-foreground mb-6">{text[language].supportedFiles}</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                  <Button variant="outline" onClick={handleBrowseClick} className="bg-background">
                    ➕ {text[language].browseFiles}
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">{text[language].description}</Label>
                  <Textarea
                    id="description"
                    placeholder={text[language].addDescription}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                  />
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="font-semibold text-foreground">
                      {text[language].selectedFiles} ({uploadedFiles.length})
                    </h4>
                    <div className="space-y-3">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg group">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-lg">
                              <span className="text-xl">📄</span>
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{file.name}</p>
                              <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFile(index)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
                          >
                            🗑️
                          </Button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button
                        onClick={handleUpload}
                        disabled={!selectedDepartment}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        📤 {text[language].uploadDocuments}
                      </Button>
                      <Button variant="outline" onClick={() => setUploadedFiles([])} className="bg-background">
                        {text[language].clearAll}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )
      default:
        const departmentName = sidebarItems.find((item) => item.id === activeSection)?.name
        const departmentDocs = documents[departmentName || ""] || []

        return (
          <div className="space-y-6">
            <Card className="bg-card border border-border shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">
                      {departmentName} {text[language].documents}
                    </CardTitle>
                    <CardDescription>
                      {departmentDocs.length > 0
                        ? `${departmentDocs.length} document(s) in this department`
                        : text[language].noDocumentsYet}
                    </CardDescription>
                  </div>
                  {departmentDocs.length > 0 && (
                    <Button variant="outline" size="sm" className="bg-background">
                      ➕ {text[language].addDocument}
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {departmentDocs.length > 0 ? (
                  <div className="space-y-3">
                    {departmentDocs.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg group">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-primary/10 rounded-lg">
                            <span className="text-2xl">📄</span>
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-foreground">{doc.name}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <span>{formatFileSize(doc.size)}</span>
                              <span>•</span>
                              <span>
                                {text[language].uploaded}: {doc.uploadDate}
                              </span>
                            </div>
                            {doc.description && (
                              <p className="text-sm text-muted-foreground mt-2 bg-background rounded px-2 py-1 inline-block">
                                {doc.description}
                              </p>
                            )}
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="bg-background opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ⬇️ {text[language].download}
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto mb-4">
                      <span className="text-4xl">📄</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{text[language].noDocumentsYet}</h3>
                    <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
                      {text[language].uploadToThisDepartment}
                    </p>
                    <Button variant="outline" onClick={() => setActiveSection("upload")} className="bg-background">
                      📤 {text[language].goToUpload}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )
    }
  }

  return (
    <div className={`flex h-screen bg-background ${isDark ? "dark" : ""}`}>
      {/* Sidebar */}
      <div className="w-72 bg-sidebar-background border-r border-sidebar-border flex-col hidden lg:flex shadow-sm">
        <div className="p-6 border-b border-sidebar-border bg-sidebar-primary">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/15 rounded-lg">
              <span className="text-2xl">🏢</span>
            </div>
            <div>
              <h1 className="text-lg font-semibold text-sidebar-primary-foreground">KMRL</h1>
              <p className="text-xs text-sidebar-primary-foreground/70">{text[language].documentManagement}</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4">
          <div className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                  activeSection === item.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:shadow-sm"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p
                    className={`text-xs transition-colors ${
                      activeSection === item.id ? "text-primary-foreground/80" : "text-sidebar-foreground/60"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </nav>
        <div className="p-4 border-t border-sidebar-border bg-sidebar-primary">
          <div className="flex items-center gap-3 mb-4">
            <Avatar className="h-10 w-10 border-2 border-primary/20">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {user?.username?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-primary-foreground truncate">{user?.username}</p>
              <p className="text-xs text-sidebar-primary-foreground/70 truncate">{user?.department}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={logout}
            className="w-full bg-sidebar-background border-sidebar-border hover:bg-sidebar-accent"
          >
            🚪 {text[language].logout}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-card/80 backdrop-blur-sm border-b border-border px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">
                {sidebarItems.find((item) => item.id === activeSection)?.name || text[language].dashboard}
              </h2>
              <p className="text-muted-foreground mt-1">
                {text[language].welcome}, {user?.username}!
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={toggleTheme}
                className="h-9 w-9 bg-background border-border hover:bg-muted"
              >
                {isDark ? "☀️" : "🌙"}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLanguage}
                className="h-9 px-3 bg-background border-border hover:bg-muted"
              >
                🌐 {language === "en" ? "മലയാളം" : "English"}
              </Button>
            </div>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-auto bg-muted/30">
          <div className="max-w-7xl mx-auto">{renderDashboardContent()}</div>
        </main>
      </div>

      {/* AI Assistant Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isChatOpen && (
          <Button
            onClick={() => openChat()}
            className="shadow-lg bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-4 py-6 h-auto"
            aria-label={text[language].chatWithAI}
            title={text[language].chatWithAI}
          >
            <span className="mr-2">🤖</span>
            <span className="font-medium">{text[language].chatWithAI}</span>
          </Button>
        )}
        {isChatOpen && (
          <div className="w-[360px] max-w-[92vw] bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/40">
              <div className="flex items-center gap-2">
                <span className="text-xl">🤖</span>
                <p className="font-semibold text-foreground">{text[language].aiAssistant}</p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="bg-background"
                onClick={() => setIsChatOpen(false)}
                aria-label={text[language].close}
                title={text[language].close}
              >
                ✖
              </Button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-2">
              {chatMessages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`px-3 py-2 rounded-lg text-sm leading-relaxed ${
                      m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleChatSend} className="p-3 border-t border-border bg-background flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={text[language].typeMessage}
                className="flex-1 h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                aria-label={text[language].typeMessage}
              />
              <Button type="submit" className="h-10">
                {text[language].send}
              </Button>
            </form>
          </div>
        )}
      </div>

      {/* Post-upload Popup */}
      <Dialog open={showDocPopup} onOpenChange={setShowDocPopup}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {docFlowStep === "summary" ? text[language].postUploadTitleSummary : text[language].docAssistant}
            </DialogTitle>
            <DialogDescription>
              {docFlowStep === "summary" ? text[language].postUploadDescSummary : text[language].askAboutThisDocument}
            </DialogDescription>
          </DialogHeader>

          {lastUploadedFileNames.length > 0 && (
            <div className="rounded-md bg-muted/50 p-2 text-sm text-muted-foreground mb-2">
              {lastUploadedFileNames.join(", ")}
            </div>
          )}

          {docFlowStep === "summary" && (
            <div className="space-y-2">
              <Label htmlFor="summaryText" className="text-sm font-medium">
                {text[language].summaryLabel}
              </Label>
              <Textarea
                id="summaryText"
                value={summaryText}
                onChange={(e) => setSummaryText(e.target.value)}
                placeholder={text[language].enterSummaryPlaceholder}
                rows={10}
                disabled={summaryLocked}
              />
              {summaryLocked && <p className="text-xs text-muted-foreground">{text[language].summaryConfirmedNote}</p>}
            </div>
          )}

          {docFlowStep === "chat" && (
            <div className="space-y-3">
              <div className="rounded-md border bg-background p-3 text-sm">
                <p className="text-foreground mb-2">{text[language].summaryLabel}</p>
                <div className="rounded bg-muted p-2 text-foreground whitespace-pre-wrap">{summaryText || "—"}</div>
              </div>
              <div className="rounded-md border bg-background p-3 text-sm">
                <p className="text-foreground mb-2">{text[language].proceedToChat}</p>
                <div className="flex gap-2">
                  <Button onClick={openDocChat}>🤖 {text[language].proceedToChat}</Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSummaryLocked(false)
                      setDocFlowStep("summary")
                    }}
                    className="bg-background"
                  >
                    ← {text[language].back}
                  </Button>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            {docFlowStep === "summary" ? (
              <Button
                className="bg-primary text-primary-foreground"
                onClick={() => {
                  setSummaryLocked(true)
                  setDocFlowStep("chat")
                }}
                disabled={summaryText.trim().length === 0}
              >
                ✅ {text[language].confirmSummary}
              </Button>
            ) : (
              <>
                <Button className="bg-primary text-primary-foreground" onClick={finalizeUpload}>
                  ⬆️ {text[language].uploadNow}
                </Button>
                <Button variant="outline" className="bg-background" onClick={finalizeUpload}>
                  {text[language].skipChatUpload}
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Document Assistant Chat */}
      <Dialog open={showDocChat} onOpenChange={setShowDocChat}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{text[language].docAssistant}</DialogTitle>
            <DialogDescription>{text[language].askAboutThisDocument}</DialogDescription>
          </DialogHeader>
          <div className="max-h-[50vh] overflow-y-auto space-y-2 p-1">
            {docChatMessages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`px-3 py-2 rounded-lg text-sm leading-relaxed max-w-[85%] ${
                    m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleDocChatSend} className="flex items-center gap-2 pt-2">
            <input
              type="text"
              value={docChatInput}
              onChange={(e) => setDocChatInput(e.target.value)}
              placeholder={text[language].typeMessage}
              className="flex-1 h-10 rounded-md border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-primary"
              aria-label={text[language].typeMessage}
            />
            <Button type="submit" className="h-10">
              {text[language].send}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}