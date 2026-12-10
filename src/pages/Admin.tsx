import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Calendar, Image, MessageSquare, Users, LogOut, Plus, Trash2, Edit, Download, Eye, FileText, Mail, EyeOff, Shield, BarChart3, Settings, Home, User, Menu, X, Upload, Key, Lock, CheckCircle2, AlertCircle, ArrowLeft, RefreshCw, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Announcement {
  id: string;
  title: string;
  description: string | null;
  type: string | null;
  urgent: boolean | null;
  created_at: string;
}

interface Event {
  id: string;
  title: string;
  description: string | null;
  date: string;
  time: string | null;
  venue: string | null;
  image_url: string | null;
}

interface PastEvent extends Event {
  photos: string[];
}

interface AdmissionEnquiry {
  id: string;
  student_name: string;
  parent_name: string;
  email: string;
  phone: string;
  class_applied: string;
  additional_info: string | null;
  status: string | null;
  created_at: string;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  read: boolean | null;
  created_at: string;
}

interface GalleryImage {
  id: string;
  title: string;
  category: string | null;
  year: string | null;
  image_url: string;
}

interface Document {
  id: string;
  category: string;
  title: string;
  description: string | null;
  type: string | null;
  size: string | null;
  lastUpdated: string | null;
  required: boolean | null;
  file_url: string | null;
}

interface TeacherApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  post: string;
  subject: string;
  qualification?: string;
  experience?: string;
  resume_url: string | null;
  status: string | null;
  created_at: string;
}

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  // Security & Password states
  const [showPassword, setShowPassword] = useState(false);
  const [adminProfile, setAdminProfile] = useState<{ username: string; email: string; updatedAt: string } | null>(null);

  // Forgot Password / Recovery dialog state
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [recoveryMode, setRecoveryMode] = useState<'otp' | 'key'>('otp');
  const [recoveryStep, setRecoveryStep] = useState<'request' | 'verify'>('request');
  const [recoveryIdentifier, setRecoveryIdentifier] = useState('IAS');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [recoveryKey, setRecoveryKey] = useState('');
  const [recoveryNewPassword, setRecoveryNewPassword] = useState('');
  const [recoveryConfirmPassword, setRecoveryConfirmPassword] = useState('');
  const [recoveryLoading, setRecoveryLoading] = useState(false);
  const [showRecoveryPassword, setShowRecoveryPassword] = useState(false);

  // Authenticated Change Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [changePasswordLoading, setChangePasswordLoading] = useState(false);

  // Data states
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [pastEvents, setPastEvents] = useState<PastEvent[]>([]);
  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [teacherApplications, setTeacherApplications] = useState<TeacherApplication[]>([]);
  const [siteImages, setSiteImages] = useState<{id: number; slot_key: string; label: string; category: string; image_url: string; updated_at: string}[]>([]);
  const [heroSlides, setHeroSlides] = useState<{id: number; title: string; subtitle: string; description: string; accent: string; image_url: string; sort_order: number}[]>([]);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [newHeroSlide, setNewHeroSlide] = useState({ title: '', subtitle: '', description: '', accent: '', sort_order: '0', image: null as File | null });
  const [editingHeroSlide, setEditingHeroSlide] = useState<{id: number; title: string; subtitle: string; description: string; accent: string; image_url: string; sort_order: number} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dataState, setDataState] = useState({
    announcements: { loading: true, error: null as string | null },
    events: { loading: true, error: null as string | null },
    pastEvents: { loading: true, error: null as string | null },
    enquiries: { loading: true, error: null as string | null },
    messages: { loading: true, error: null as string | null },
    gallery: { loading: true, error: null as string | null },
    documents: { loading: true, error: null as string | null },
    teacherApplications: { loading: true, error: null as string | null },
    siteImages: { loading: true, error: null as string | null },
  });

  // Form states
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [newAnnouncement, setNewAnnouncement] = useState({ title: "", description: "", type: "general", urgent: false });
  const [newEvent, setNewEvent] = useState({ title: "", description: "", date: "", time: "", venue: "", image: null as File | null });
  const [newPastEvent, setNewPastEvent] = useState({ title: "", description: "", date: "", time: "", venue: "", photos: null as FileList | null });
  const [newGalleryImage, setNewGalleryImage] = useState({ title: "", category: "general", year: new Date().getFullYear().toString(), images: null as FileList | null });
  const [editingDocument, setEditingDocument] = useState<Document | null>(null);
  const [newDocument, setNewDocument] = useState({ category: "", title: "", description: "", type: "", size: "", lastUpdated: "", required: false, file_url: "" });

  // PDF Viewer state
  const [pdfViewer, setPdfViewer] = useState<{ url: string; title: string } | null>(null);
  const [dialogOpen, setDialogOpen] = useState<string | null>(null);
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; url: string; successMessage: string } | null>(null);
  const [activeSection, setActiveSection] = useState<string>("dashboard");

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");
    if (token) {
      setIsLoggedIn(true);
      fetchAllData();
      fetchAdminProfile();
    }
    setLoading(false);
  }, []);

  const safeFormat = (dateStr?: string | null, fmt: string = "MMM dd, yyyy") => {
    if (!dateStr) return "-";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return "Invalid date";
      return format(d, fmt);
    } catch (e) {
      return "Invalid date";
    }
  };

  const fetchAllData = async () => {
    setDataState(prev => ({ ...prev, announcements: { loading: true, error: null }, events: { loading: true, error: null }, pastEvents: { loading: true, error: null }, enquiries: { loading: true, error: null }, messages: { loading: true, error: null }, gallery: { loading: true, error: null }, documents: { loading: true, error: null }, teacherApplications: { loading: true, error: null }, siteImages: { loading: true, error: null } }));
    try {
      const fetchData = async (url: string, key: keyof typeof dataState) => {
        try {
          const token = sessionStorage.getItem("adminToken");
          const res = await fetch(url, {
            headers: token ? { 'Authorization': `Bearer ${token}` } : {},
          });
          if (!res.ok) throw new Error(`Failed to fetch ${key}`);
          const data = await res.json();
          setDataState(prev => ({ ...prev, [key]: { loading: false, error: null } }));
          return data;
        } catch (error: unknown) {
          const message = error instanceof Error ? error.message : 'Unknown error';
          setDataState(prev => ({ ...prev, [key]: { loading: false, error: message } }));
          toast({ title: `Error fetching ${key}`, description: message, variant: "destructive" });
          return [];
        }
      };

      const [announcementsRes, eventsRes, pastEventsRes, enquiriesRes, messagesRes, galleryRes, documentsRes, teacherApplicationsRes] = await Promise.all([
        fetchData('/api/announcements', 'announcements'),
        fetchData('/api/events', 'events'),
        fetchData('/api/past-events', 'pastEvents'),
        fetchData('/api/admission-enquiries', 'enquiries'),
        fetchData('/api/contact-messages', 'messages'),
        fetchData('/api/gallery', 'gallery'),
        fetchData('/api/documents', 'documents'),
        fetchData('/api/teacher-applications', 'teacherApplications'),
      ]);

      setAnnouncements(announcementsRes);
      setEvents(eventsRes);
      setPastEvents(pastEventsRes);
      setEnquiries(enquiriesRes);
      setMessages(messagesRes);
      setGallery(galleryRes);
      setDocuments(documentsRes);
      setTeacherApplications(teacherApplicationsRes);

      // Fetch site images separately (seed if empty)
      try {
        const token = sessionStorage.getItem("adminToken");
        const siteImgRes = await fetch('/api/site-images');
        let siteImgData = await siteImgRes.json();
        if (Array.isArray(siteImgData) && siteImgData.length === 0 && token) {
          const seedRes = await fetch('/api/site-images/seed', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
          });
          siteImgData = await seedRes.json();
        }
        setSiteImages(Array.isArray(siteImgData) ? siteImgData : []);
        setDataState(prev => ({ ...prev, siteImages: { loading: false, error: null } }));
      } catch {
        setDataState(prev => ({ ...prev, siteImages: { loading: false, error: 'Failed to fetch site images' } }));
      }

      // Fetch hero slides
      try {
        const heroRes = await fetch('/api/hero-slides');
        const heroData = await heroRes.json();
        setHeroSlides(Array.isArray(heroData) ? heroData : []);
      } catch {
        console.warn('Failed to fetch hero slides');
      }

    } catch (error) {
      console.error('Error fetching data:', error);
      toast({ title: "Error", description: "An unexpected error occurred while fetching data.", variant: "destructive" });
    }
  };

  const fetchAdminProfile = async () => {
    try {
      const token = sessionStorage.getItem("adminToken");
      if (!token) return;
      const res = await fetch('/api/admin/profile', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setAdminProfile(data);
      }
    } catch {
      // ignore
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (response.ok && data.token) {
        sessionStorage.setItem("adminToken", data.token);
        setIsLoggedIn(true);
        fetchAllData();
        fetchAdminProfile();
        toast({ title: "Login Successful", description: "Welcome to Indo American School Admin Panel" });
      } else {
        toast({ title: "Login Failed", description: data.error || "Invalid credentials", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Login Failed", description: "Network error connecting to backend.", variant: "destructive" });
    }
  };

  // Request 6-digit recovery OTP code
  const handleRequestResetCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryIdentifier.trim()) {
      toast({ title: "Input Required", description: "Please enter your username or registered email.", variant: "destructive" });
      return;
    }
    setRecoveryLoading(true);
    try {
      const res = await fetch('/api/admin/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrUsername: recoveryIdentifier.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: "Recovery Code Dispatched", description: data.message });
        setRecoveryStep('verify');
      } else {
        toast({ title: "Request Failed", description: data.error || "Unable to send recovery code", variant: "destructive" });
      }
    } catch {
      toast({ title: "Network Error", description: "Could not reach password recovery service.", variant: "destructive" });
    } finally {
      setRecoveryLoading(false);
    }
  };

  // Verify 6-digit OTP code and set new password
  const handleVerifyAndReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryCode.trim() || !recoveryNewPassword) {
      toast({ title: "Input Required", description: "Please enter the recovery code and your new password.", variant: "destructive" });
      return;
    }
    if (recoveryNewPassword.length < 8) {
      toast({ title: "Password Too Short", description: "New password must be at least 8 characters long.", variant: "destructive" });
      return;
    }
    if (recoveryNewPassword !== recoveryConfirmPassword) {
      toast({ title: "Password Mismatch", description: "New password and confirmation do not match.", variant: "destructive" });
      return;
    }
    setRecoveryLoading(true);
    try {
      const res = await fetch('/api/admin/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: recoveryCode.trim(),
          newPassword: recoveryNewPassword,
          confirmPassword: recoveryConfirmPassword,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: "Password Reset Successful", description: "Your new password is now active. Please sign in." });
        setForgotModalOpen(false);
        setRecoveryStep('request');
        setRecoveryCode('');
        setRecoveryNewPassword('');
        setRecoveryConfirmPassword('');
        setPassword(recoveryNewPassword);
      } else {
        toast({ title: "Reset Failed", description: data.error || "Invalid code or request", variant: "destructive" });
      }
    } catch {
      toast({ title: "Network Error", description: "Could not reach reset service.", variant: "destructive" });
    } finally {
      setRecoveryLoading(false);
    }
  };

  // Emergency Master Key Reset
  const handleEmergencyKeyReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryKey.trim() || !recoveryNewPassword) {
      toast({ title: "Input Required", description: "Please enter the recovery key and your new password.", variant: "destructive" });
      return;
    }
    if (recoveryNewPassword.length < 8) {
      toast({ title: "Password Too Short", description: "New password must be at least 8 characters long.", variant: "destructive" });
      return;
    }
    if (recoveryNewPassword !== recoveryConfirmPassword) {
      toast({ title: "Password Mismatch", description: "New password and confirmation do not match.", variant: "destructive" });
      return;
    }
    setRecoveryLoading(true);
    try {
      const res = await fetch('/api/admin/reset-with-recovery-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recoveryKey: recoveryKey.trim(),
          newPassword: recoveryNewPassword,
          confirmPassword: recoveryConfirmPassword,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: "Emergency Reset Succeeded", description: "Password reset with emergency master key. Please sign in." });
        setForgotModalOpen(false);
        setRecoveryKey('');
        setRecoveryNewPassword('');
        setRecoveryConfirmPassword('');
        setPassword(recoveryNewPassword);
      } else {
        toast({ title: "Reset Failed", description: data.error || "Invalid recovery key", variant: "destructive" });
      }
    } catch {
      toast({ title: "Network Error", description: "Could not reach reset service.", variant: "destructive" });
    } finally {
      setRecoveryLoading(false);
    }
  };

  // Change Password while logged in
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      toast({ title: "Input Required", description: "Please enter both current and new passwords.", variant: "destructive" });
      return;
    }
    if (newPassword.length < 8) {
      toast({ title: "Password Too Short", description: "New password must be at least 8 characters long.", variant: "destructive" });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast({ title: "Password Mismatch", description: "New password and confirmation do not match.", variant: "destructive" });
      return;
    }
    setChangePasswordLoading(true);
    try {
      const token = sessionStorage.getItem("adminToken");
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          confirmPassword: confirmNewPassword
        }),
      });
      const data = await res.json();
      if (res.ok) {
        toast({ title: "Password Updated", description: "Your administrator password has been updated successfully." });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmNewPassword('');
        fetchAdminProfile();
      } else {
        toast({ title: "Change Failed", description: data.error || "Current password incorrect", variant: "destructive" });
      }
    } catch {
      toast({ title: "Network Error", description: "Could not update password.", variant: "destructive" });
    } finally {
      setChangePasswordLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    setIsLoggedIn(false);
    toast({ title: "Logged Out", description: "You have been logged out of the admin panel." });
  };

  // Generic CRUD functions
  const addItem = async (url: string, body: Record<string, unknown> | FormData, successMessage: string, isFormData = false) => {
    try {
      let requestBody: string | FormData;
      if (isFormData) {
        requestBody = body as FormData;
      } else {
        requestBody = JSON.stringify(body);
      }
      const token = sessionStorage.getItem("adminToken");
      const options: RequestInit = {
        method: 'POST',
        body: requestBody,
        headers: {},
      };
      if (!isFormData) {
        (options.headers as Record<string, string>)['Content-Type'] = 'application/json';
      }
      if (token) {
        (options.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
      }
      const response = await fetch(url, options);
      if (response.ok) {
        toast({ title: successMessage });
        setDialogOpen(null);
        fetchAllData();
      } else {
        const errorData = await response.json();
        toast({ title: "Error", description: errorData.message || `Failed to add item.`, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Network error", variant: "destructive" });
    }
  };

  const updateItem = async (url: string, body: Record<string, unknown> | FormData, successMessage: string, isFormData = false) => {
    try {
      let requestBody: string | FormData;
      if (isFormData) {
        requestBody = body as FormData;
      } else {
        requestBody = JSON.stringify(body);
      }
      const token = sessionStorage.getItem("adminToken");
      const options: RequestInit = {
        method: 'PUT',
        body: requestBody,
        headers: {},
      };
      if (!isFormData) {
        (options.headers as Record<string, string>)['Content-Type'] = 'application/json';
      }
      if (token) {
        (options.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
      }
      const response = await fetch(url, options);
      if (response.ok) {
        toast({ title: successMessage });
        setEditingAnnouncement(null);
        setEditingEvent(null);
        setEditingDocument(null);
        fetchAllData();
      } else {
        const errorData = await response.json();
        toast({ title: "Error", description: errorData.message || `Failed to update item.`, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Network error", variant: "destructive" });
    }
  };

  const deleteItem = async (url: string, successMessage: string) => {
    setDeleteDialog({ open: true, url, successMessage });
  };

  const confirmDelete = async () => {
    if (!deleteDialog) return;
    try {
      const token = sessionStorage.getItem("adminToken");
      const response = await fetch(deleteDialog.url, {
        method: 'DELETE',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {},
      });
      if (response.ok) {
        toast({ title: deleteDialog.successMessage });
        fetchAllData();
      } else {
        const errorData = await response.json();
        toast({ title: "Error", description: errorData.message || "Failed to delete item.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Network error", variant: "destructive" });
    } finally {
      setDeleteDialog(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-muted flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0A0A0C] text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-sky-500/30 selection:text-white">
        {/* Ambient Radial Highlights */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />

        <div className="w-full max-w-md relative z-10">
          <div className="bg-[#121217]/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)]">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-400 flex items-center justify-center mx-auto mb-4 shadow-[0_0_25px_rgba(56,189,248,0.25)]">
                <Shield className="w-8 h-8" />
              </div>
              <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                Admin <span className="ice-gradient-text font-black">Portal</span>
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1.5 font-normal">
                Indo American School Management System
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <Label htmlFor="username" className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                  <User size={14} className="text-sky-400" />
                  Username
                </Label>
                <Input
                  id="username"
                  placeholder="e.g. IAS"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoComplete="username"
                  className="h-12 bg-white/[0.04] border-white/15 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 rounded-xl px-4 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <Lock size={14} className="text-sky-400" />
                    Password
                  </Label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotModalOpen(true);
                      setRecoveryStep('request');
                      setRecoveryMode('otp');
                      setRecoveryCode('');
                      setRecoveryNewPassword('');
                      setRecoveryConfirmPassword('');
                    }}
                    className="text-xs text-sky-400 hover:text-sky-300 hover:underline transition-colors font-semibold"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    className="h-12 bg-white/[0.04] border-white/15 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-1 focus:ring-sky-400/30 rounded-xl pl-4 pr-11 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400 hover:opacity-95 text-slate-950 font-black tracking-wider text-sm rounded-xl shadow-lg shadow-sky-500/25 hover:scale-[1.01] transition-all"
              >
                <Shield className="w-4 h-4 mr-2" />
                Access Admin Panel
              </Button>
            </form>

            {/* Bottom Links */}
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <Link to="/" className="flex items-center gap-1.5 hover:text-sky-400 transition-colors">
                <Home size={14} />
                <span>Return to Website</span>
              </Link>
              <div className="flex items-center gap-1.5 text-slate-400">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>256-Bit SSL Encrypted</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-slate-500">
              © 2026 Indo American School. All rights reserved.
            </p>
          </div>
        </div>

        {/* Password Recovery Dialog */}
        <Dialog open={forgotModalOpen} onOpenChange={setForgotModalOpen}>
          <DialogContent className="sm:max-w-md bg-[#121217] border border-white/15 text-slate-100 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-2xl">
            <DialogHeader className="text-left pb-2">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-400/20 text-sky-400 flex items-center justify-center mb-3">
                <Key className="w-6 h-6" />
              </div>
              <DialogTitle className="font-heading font-bold text-xl text-white">
                Password Recovery
              </DialogTitle>
              <p className="text-slate-400 text-xs mt-1">
                Securely reset your administrator credentials.
              </p>
            </DialogHeader>

            {/* Mode Switch Tabs */}
            <div className="grid grid-cols-2 p-1 bg-white/[0.04] border border-white/10 rounded-xl mb-4 text-xs font-semibold">
              <button
                type="button"
                onClick={() => { setRecoveryMode('otp'); setRecoveryStep('request'); }}
                className={`py-2 rounded-lg transition-all ${recoveryMode === 'otp' ? 'bg-sky-500 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                Email OTP Code
              </button>
              <button
                type="button"
                onClick={() => setRecoveryMode('key')}
                className={`py-2 rounded-lg transition-all ${recoveryMode === 'key' ? 'bg-sky-500 text-slate-950 font-bold shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                Emergency Master Key
              </button>
            </div>

            {recoveryMode === 'otp' ? (
              recoveryStep === 'request' ? (
                <form onSubmit={handleRequestResetCode} className="space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Enter your admin username (e.g. <span className="text-sky-400 font-semibold">IAS</span>) or registered email address. We will generate a 6-digit one-time code valid for 15 minutes.
                  </p>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Username or Email</Label>
                    <Input
                      placeholder="e.g. IAS or american.indo2@gmail.com"
                      value={recoveryIdentifier}
                      onChange={(e) => setRecoveryIdentifier(e.target.value)}
                      required
                      className="h-11 bg-white/[0.04] border-white/15 text-white rounded-xl text-sm"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={recoveryLoading}
                    className="w-full h-11 bg-gradient-to-r from-sky-400 to-sky-500 text-slate-950 font-bold rounded-xl shadow-md"
                  >
                    {recoveryLoading ? "Dispatching Code..." : "Send Recovery Code"}
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerifyAndReset} className="space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Enter the 6-digit verification code dispatched for <span className="text-sky-400 font-semibold">{recoveryIdentifier}</span> and set your new password.
                  </p>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">6-Digit Recovery Code</Label>
                    <Input
                      placeholder="e.g. 123456"
                      value={recoveryCode}
                      onChange={(e) => setRecoveryCode(e.target.value)}
                      required
                      maxLength={6}
                      className="h-11 bg-white/[0.04] border-white/15 text-white tracking-widest text-center text-lg font-mono font-bold rounded-xl"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">New Password (Min 8 Characters)</Label>
                    <div className="relative">
                      <Input
                        type={showRecoveryPassword ? "text" : "password"}
                        placeholder="Enter secure new password"
                        value={recoveryNewPassword}
                        onChange={(e) => setRecoveryNewPassword(e.target.value)}
                        required
                        className="h-11 bg-white/[0.04] border-white/15 text-white pr-10 rounded-xl text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRecoveryPassword(!showRecoveryPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                      >
                        {showRecoveryPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Confirm New Password</Label>
                    <Input
                      type="password"
                      placeholder="Re-enter new password"
                      value={recoveryConfirmPassword}
                      onChange={(e) => setRecoveryConfirmPassword(e.target.value)}
                      required
                      className="h-11 bg-white/[0.04] border-white/15 text-white rounded-xl text-sm"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={recoveryLoading}
                    className="w-full h-11 bg-gradient-to-r from-sky-400 to-sky-500 text-slate-950 font-bold rounded-xl shadow-md"
                  >
                    {recoveryLoading ? "Resetting Password..." : "Confirm & Set New Password"}
                  </Button>
                  <button
                    type="button"
                    onClick={() => setRecoveryStep('request')}
                    className="text-xs text-slate-400 hover:text-white block mx-auto text-center pt-1"
                  >
                    ← Request a new code
                  </button>
                </form>
              )
            ) : (
              <form onSubmit={handleEmergencyKeyReset} className="space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed">
                  If email access is unavailable, enter your master emergency recovery key to instantly restore administrator access.
                </p>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Master Emergency Key</Label>
                  <Input
                    placeholder="e.g. IAS-RECOVERY-2026-KEY"
                    value={recoveryKey}
                    onChange={(e) => setRecoveryKey(e.target.value)}
                    required
                    className="h-11 bg-white/[0.04] border-white/15 text-white font-mono rounded-xl text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">New Password (Min 8 Characters)</Label>
                  <div className="relative">
                    <Input
                      type={showRecoveryPassword ? "text" : "password"}
                      placeholder="Enter secure new password"
                      value={recoveryNewPassword}
                      onChange={(e) => setRecoveryNewPassword(e.target.value)}
                      required
                      className="h-11 bg-white/[0.04] border-white/15 text-white pr-10 rounded-xl text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowRecoveryPassword(!showRecoveryPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                    >
                      {showRecoveryPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold uppercase tracking-wider text-slate-300">Confirm New Password</Label>
                  <Input
                    type="password"
                    placeholder="Re-enter new password"
                    value={recoveryConfirmPassword}
                    onChange={(e) => setRecoveryConfirmPassword(e.target.value)}
                    required
                    className="h-11 bg-white/[0.04] border-white/15 text-white rounded-xl text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={recoveryLoading}
                  className="w-full h-11 bg-gradient-to-r from-sky-400 to-sky-500 text-slate-950 font-bold rounded-xl shadow-md"
                >
                  {recoveryLoading ? "Resetting Password..." : "Reset With Master Key"}
                </Button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-slate-200">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0D0D12] border-r border-white/10 shadow-2xl transform transition-transform duration-200 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
        <div className="flex flex-col h-full">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3 px-6 py-4 border-b border-white/10">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-500 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/20">
              <Shield className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-white">Admin Panel</h2>
              <p className="text-xs text-slate-400">Indo American School</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            <div className="space-y-1">
              <button
                onClick={() => { setActiveSection("dashboard"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "dashboard" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <BarChart3 size={18} />
                Dashboard
              </button>

              <button
                onClick={() => { setActiveSection("announcements"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "announcements" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Bell size={18} />
                Announcements
              </button>

              <button
                onClick={() => { setActiveSection("events"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "events" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Calendar size={18} />
                Events
              </button>

              <button
                onClick={() => { setActiveSection("pastEvents"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "pastEvents" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Calendar size={18} />
                Past Events
              </button>

              <button
                onClick={() => { setActiveSection("enquiries"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "enquiries" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Users size={18} />
                Admission Enquiries
              </button>

              <button
                onClick={() => { setActiveSection("teacherApplications"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "teacherApplications" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <FileText size={18} />
                Teacher Applications
              </button>

              <button
                onClick={() => { setActiveSection("messages"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "messages" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Mail size={18} />
                Contact Messages
              </button>

              <button
                onClick={() => { setActiveSection("gallery"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "gallery" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Image size={18} />
                Gallery
              </button>

              <button
                onClick={() => { setActiveSection("documents"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "documents" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <FileText size={18} />
                Documents
              </button>

              <button
                onClick={() => { setActiveSection("siteImages"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "siteImages" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Settings size={18} />
                Site Images
              </button>

              <div className="my-3 border-t border-white/5" />

              <button
                onClick={() => { setActiveSection("security"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${activeSection === "security" ? "bg-sky-400/10 text-sky-400 border border-sky-400/20" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
              >
                <Key size={18} />
                Security & Account
              </button>
            </div>
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 bg-sky-400/10 rounded-full flex items-center justify-center">
                <User size={16} className="text-sky-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">{adminProfile?.username || 'Administrator'}</p>
                <p className="text-xs text-slate-500">Logged in</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => { setActiveSection("security"); setIsMobileMenuOpen(false); }}
                className="flex-1 justify-center border-white/10 text-slate-400 hover:text-white hover:bg-white/5 text-xs h-8"
                size="sm"
              >
                <Key size={14} className="mr-1.5" />
                Password
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="flex-1 justify-center border-white/10 text-slate-400 hover:text-red-400 hover:bg-red-400/5 text-xs h-8"
                size="sm"
              >
                <LogOut size={14} className="mr-1.5" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="bg-[#0D0D12]/90 backdrop-blur-xl border-b border-white/10 px-4 lg:px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden text-slate-400 hover:text-white hover:bg-white/5"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </Button>
              <div>
                <h1 className="text-xl lg:text-2xl font-heading font-bold text-white">
                  {activeSection === "dashboard" ? "Dashboard" :
                    activeSection === "announcements" ? "Announcements Management" :
                      activeSection === "events" ? "Events Management" :
                        activeSection === "pastEvents" ? "Past Events Management" :
                          activeSection === "enquiries" ? "Admission Enquiries" :
                            activeSection === "teacherApplications" ? "Teacher Applications" :
                              activeSection === "messages" ? "Contact Messages" :
                        activeSection === "gallery" ? "Gallery Management" :
                                  activeSection === "documents" ? "Documents Management" :
                                    activeSection === "siteImages" ? "Site Images Management" :
                                      activeSection === "security" ? "Security & Account" : "Dashboard"}
                </h1>
                <p className="text-slate-500 text-xs lg:text-sm">Welcome back, {adminProfile?.username || 'Administrator'}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-slate-300">{new Date().toLocaleDateString()}</p>
                <p className="text-xs text-slate-500">{new Date().toLocaleTimeString()}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-4 lg:p-6">
          {activeSection === "dashboard" && (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
                <div className="bg-[#121217] border border-white/10 rounded-2xl p-4 lg:p-6 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-400">Announcements</p>
                        <p className="text-2xl font-bold text-white">{announcements.length}</p>
                      </div>
                      <div className="w-10 h-10 lg:w-12 lg:h-12 bg-sky-400/10 rounded-xl flex items-center justify-center">
                        <Bell className="w-5 h-5 lg:w-6 lg:h-6 text-sky-400" />
                      </div>
                    </div>
                </div>

                <div className="bg-[#121217] border border-white/10 rounded-2xl p-4 lg:p-6 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-400">Events</p>
                        <p className="text-2xl font-bold text-white">{events.length}</p>
                      </div>
                      <div className="w-10 h-10 lg:w-12 lg:h-12 bg-emerald-400/10 rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 lg:w-6 lg:h-6 text-emerald-400" />
                      </div>
                    </div>
                </div>

                <div className="bg-[#121217] border border-white/10 rounded-2xl p-4 lg:p-6 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-400">Enquiries</p>
                        <p className="text-2xl font-bold text-white">{enquiries.length}</p>
                      </div>
                      <div className="w-10 h-10 lg:w-12 lg:h-12 bg-amber-400/10 rounded-xl flex items-center justify-center">
                        <Users className="w-5 h-5 lg:w-6 lg:h-6 text-amber-400" />
                      </div>
                    </div>
                </div>

                <div className="bg-[#121217] border border-white/10 rounded-2xl p-4 lg:p-6 hover:border-white/20 transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-400">Messages</p>
                        <p className="text-2xl font-bold text-white">{messages.length}</p>
                      </div>
                      <div className="w-10 h-10 lg:w-12 lg:h-12 bg-purple-400/10 rounded-xl flex items-center justify-center">
                        <Mail className="w-5 h-5 lg:w-6 lg:h-6 text-purple-400" />
                      </div>
                    </div>
                </div>
              </div>
            </>
          )}

          {activeSection === "announcements" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <Bell size={20} className="text-sky-400" />
                  Announcements
                </CardTitle>
                <Button
                  onClick={() => setDialogOpen("announcement")}
                  className="h-9 px-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-all shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </Button>
              </CardHeader>
              <CardContent>
                {dataState.announcements.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.announcements.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.announcements.error}</p>
                  </div>
                ) : announcements.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Bell size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No announcements yet</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Urgent</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {announcements.map((announcement) => (
                          <TableRow key={announcement.id}>
                            <TableCell className="font-medium min-w-[150px]">{announcement.title}</TableCell>
                            <TableCell className="max-w-xs truncate min-w-[200px]" title={announcement.description}>
                              {(announcement.description ?? '').length > 100 ? `${(announcement.description ?? '').substring(0, 100)}...` : (announcement.description ?? 'No description')}
                            </TableCell>
                            <TableCell className="min-w-[100px]">
                              <Badge variant={announcement.urgent ? "destructive" : "secondary"}>
                                {announcement.type || 'General'}
                              </Badge>
                            </TableCell>
                            <TableCell className="min-w-[80px]">
                              {announcement.urgent ? <Badge variant="destructive">Yes</Badge> : <Badge variant="secondary">No</Badge>}
                            </TableCell>
                            <TableCell className="min-w-[120px]">{safeFormat(announcement.created_at, "MMM dd, yyyy")}</TableCell>
                            <TableCell className="min-w-[120px]">
                              <div className="flex items-center gap-1.5">
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => { setEditingAnnouncement(announcement); setDialogOpen("announcement"); }}>
                                  <Edit className="w-3.5 h-3.5" />
                                </Button>
                                <Button variant="destructive" size="icon" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => deleteItem(`/api/announcements/${announcement.id}`, "Announcement deleted")}>
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "events" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <Calendar size={20} className="text-sky-400" />
                  Events
                </CardTitle>
                <Button
                  onClick={() => setDialogOpen("event")}
                  className="h-9 px-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-all shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </Button>
              </CardHeader>
              <CardContent>
                {dataState.events.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.events.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.events.error}</p>
                  </div>
                ) : events.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No events yet</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Time</TableHead>
                          <TableHead>Venue</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {events.map((event) => (
                          <TableRow key={event.id}>
                            <TableCell className="font-medium min-w-[150px]">{event.title}</TableCell>
                            <TableCell className="max-w-xs truncate min-w-[200px]" title={event.description}>
                              {(event.description ?? '').length > 100 ? `${(event.description ?? '').substring(0, 100)}...` : (event.description ?? 'No description')}
                            </TableCell>
                            <TableCell className="min-w-[120px]">{safeFormat(event.date, "MMM dd, yyyy")}</TableCell>
                            <TableCell className="min-w-[100px]">{event.time}</TableCell>
                            <TableCell className="min-w-[120px]">{event.venue}</TableCell>
                            <TableCell className="min-w-[120px]">
                              <div className="flex items-center gap-1.5">
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => { setEditingEvent(event); setDialogOpen("event"); }}>
                                  <Edit className="w-3.5 h-3.5" />
                                </Button>
                                <Button variant="destructive" size="icon" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => deleteItem(`/api/events/${event.id}`, "Event deleted")}>
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "pastEvents" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <Calendar size={20} className="text-sky-400" />
                  Past Events
                </CardTitle>
                <Button
                  onClick={() => setDialogOpen("pastEvent")}
                  className="h-9 px-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-all shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </Button>
              </CardHeader>
              <CardContent>
                {dataState.pastEvents.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.pastEvents.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.pastEvents.error}</p>
                  </div>
                ) : pastEvents.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No past events yet</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Venue</TableHead>
                        <TableHead>Photos</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pastEvents.map((event) => (
                        <TableRow key={event.id}>
                          <TableCell className="font-medium">{event.title}</TableCell>
                          <TableCell className="max-w-xs truncate" title={event.description}>
                            {(event.description ?? '').length > 100 ? `${(event.description ?? '').substring(0, 100)}...` : (event.description ?? 'No description')}
                          </TableCell>
                          <TableCell>{safeFormat(event.date, "MMM dd, yyyy")}</TableCell>
                          <TableCell>{event.time}</TableCell>
                          <TableCell>{event.venue}</TableCell>
                          <TableCell>{event.photos?.length || 0} photos</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5">
                              <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => { setEditingEvent(event); setDialogOpen("pastEvent"); }}>
                                <Edit className="w-3.5 h-3.5" />
                              </Button>
                              <Button variant="destructive" size="icon" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => deleteItem(`/api/past-events/${event.id}`, "Past event deleted")}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "enquiries" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <Users size={20} className="text-sky-400" />
                  Admission Enquiries
                </CardTitle>
              </CardHeader>
              <CardContent>
                {dataState.enquiries.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.enquiries.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.enquiries.error}</p>
                  </div>
                ) : enquiries.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No enquiries found.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Student Name</TableHead>
                          <TableHead>Parent Name</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Class Applied</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Submitted</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {enquiries.map((enquiry) => (
                          <TableRow key={enquiry.id}>
                            <TableCell className="font-medium min-w-[140px]">{enquiry.student_name}</TableCell>
                            <TableCell className="min-w-[140px]">{enquiry.parent_name}</TableCell>
                            <TableCell className="min-w-[200px]">
                              <a href={`mailto:${enquiry.email}`} className="text-sky-400 hover:underline">{enquiry.email}</a>
                            </TableCell>
                            <TableCell className="min-w-[120px]">{enquiry.phone}</TableCell>
                            <TableCell className="min-w-[120px]">{enquiry.class_applied}</TableCell>
                            <TableCell className="min-w-[100px]">
                              <Select
                                defaultValue={enquiry.status || "pending"}
                                onValueChange={(value) => updateItem(`/api/admission-enquiries/${enquiry.id}`, { status: value }, "Status updated")}
                              >
                                <SelectTrigger className="w-32">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">Pending</SelectItem>
                                  <SelectItem value="reviewed">Reviewed</SelectItem>
                                  <SelectItem value="approved">Approved</SelectItem>
                                  <SelectItem value="rejected">Rejected</SelectItem>
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell>{safeFormat(enquiry.created_at, "MMM dd, yyyy HH:mm")}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1.5">
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => alert(`Additional Info: ${enquiry.additional_info || 'None'}`)}>
                                  <Eye className="w-3.5 h-3.5" />
                                </Button>
                                <Button variant="destructive" size="icon" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => deleteItem(`/api/admission-enquiries/${enquiry.id}`, "Enquiry deleted")}>
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "teacherApplications" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <FileText size={20} className="text-sky-400" />
                  Teacher Applications
                </CardTitle>
              </CardHeader>
              <CardContent>
                {dataState.teacherApplications.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.teacherApplications.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.teacherApplications.error}</p>
                  </div>
                ) : teacherApplications.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No teacher applications found.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Post</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Submitted</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {teacherApplications.map((application) => (
                        <TableRow key={application.id}>
                          <TableCell className="font-medium">{application.name}</TableCell>
                          <TableCell>
                            <a href={`mailto:${application.email}`} className="text-sky-400 hover:underline">{application.email}</a>
                          </TableCell>
                          <TableCell>{application.phone}</TableCell>
                          <TableCell>{application.post}</TableCell>
                          <TableCell>{application.subject}</TableCell>
                          <TableCell>
                            <Select
                              defaultValue={application.status || "pending"}
                              onValueChange={(value) => updateItem(`/api/teacher-applications/${application.id}`, { status: value }, "Status updated")}
                            >
                              <SelectTrigger className="w-32">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="reviewed">Reviewed</SelectItem>
                                <SelectItem value="approved">Approved</SelectItem>
                                <SelectItem value="rejected">Rejected</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell>{safeFormat(application.created_at, "MMM dd, yyyy HH:mm")}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5">
                              <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => alert(`Post: ${application.post}\nSubject: ${application.subject}`)}>
                                <Eye className="w-3.5 h-3.5" />
                              </Button>
                              {application.resume_url && (
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => {
                                  const rUrl = application.resume_url;
                                  const target = rUrl.startsWith('http') ? rUrl : `/uploads/${rUrl.split('/').pop()}`;
                                  setPdfViewer({ url: target, title: `${(application as any).full_name || application.name || 'Applicant'}'s Resume` });
                                }}>
                                  <FileText className="w-3.5 h-3.5 text-sky-400" />
                                </Button>
                              )}
                              <Button variant="destructive" size="icon" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => deleteItem(`/api/teacher-applications/${application.id}`, "Application deleted")}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "messages" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <Mail size={20} className="text-sky-400" />
                  Contact Messages
                </CardTitle>
              </CardHeader>
              <CardContent>
                {dataState.messages.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.messages.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.messages.error}</p>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Mail size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No messages found.</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Subject</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Received</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {messages.map((message) => (
                        <TableRow key={message.id}>
                          <TableCell className="font-medium">{message.name}</TableCell>
                          <TableCell>
                            <a href={`mailto:${message.email}`} className="text-sky-400 hover:underline">{message.email}</a>
                          </TableCell>
                          <TableCell>{message.phone || '-'}</TableCell>
                          <TableCell>{message.subject || 'No Subject'}</TableCell>
                          <TableCell className="max-w-xs truncate" title={message.message}>
                            {message.message.length > 100 ? `${message.message.substring(0, 100)}...` : message.message}
                          </TableCell>
                          <TableCell>{safeFormat(message.created_at, "MMM dd, yyyy HH:mm")}</TableCell>
                          <TableCell>
                            <Badge variant={message.read ? "secondary" : "default"}>
                              {message.read ? "Read" : "Unread"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5">
                              {!message.read && (
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => updateItem(`/api/contact-messages/${message.id}`, { read: true }, "Marked as read")}>
                                  <Eye className="w-3.5 h-3.5" />
                                </Button>
                              )}
                              <Button variant="destructive" size="icon" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => deleteItem(`/api/contact-messages/${message.id}`, "Message deleted")}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "gallery" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <Image size={20} className="text-sky-400" />
                  Gallery Management
                </CardTitle>
                <Button
                  onClick={() => setDialogOpen("gallery")}
                  className="h-9 px-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-all shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Images</span>
                </Button>
              </CardHeader>
              <CardContent>
                {dataState.gallery.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.gallery.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.gallery.error}</p>
                  </div>
                ) : gallery.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Image size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No images in gallery</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {gallery.map((image) => (
                      <div key={image.id} className="relative group rounded-xl overflow-hidden border border-white/10 bg-[#0D0D12] hover:border-white/20 transition-all flex flex-col justify-between">
                        <div className="relative aspect-video sm:h-48 w-full overflow-hidden bg-black/40">
                          <img src={`${image.image_url}?width=400&height=300&quality=80&format=webp`} alt={image.title || 'Gallery image'} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-200 backdrop-blur-[2px] flex items-center justify-center p-3">
                            <Button 
                              variant="destructive" 
                              size="sm" 
                              className="h-9 px-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-xs shadow-xl shadow-red-950/60 hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-1.5 cursor-pointer" 
                              onClick={() => deleteItem(`/api/gallery/${image.id}`, "Image deleted")}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </Button>
                          </div>
                        </div>
                        {image.title && (
                          <div className="p-2.5 bg-[#121217] border-t border-white/5">
                            <p className="text-xs font-medium text-slate-300 text-center truncate" title={image.title}>{image.title}</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "documents" && (
            <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                  <FileText size={20} className="text-sky-400" />
                  Documents Management
                </CardTitle>
                <Button
                  onClick={() => setDialogOpen("document")}
                  className="h-9 px-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-all shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </Button>
              </CardHeader>
              <CardContent>
                {dataState.documents.loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                  </div>
                ) : dataState.documents.error ? (
                  <div className="text-center py-8 text-destructive">
                    <p>{dataState.documents.error}</p>
                  </div>
                ) : documents.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText size={48} className="mx-auto mb-4 opacity-50" />
                    <p>No documents yet</p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Size</TableHead>
                        <TableHead>Required</TableHead>
                        <TableHead>Last Updated</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {documents.map((doc) => (
                        <TableRow key={doc.id}>
                          <TableCell className="font-medium">{doc.title}</TableCell>
                          <TableCell>{doc.category}</TableCell>
                          <TableCell className="max-w-xs truncate" title={doc.description}>
                            {(doc.description ?? '').length > 100 ? `${(doc.description ?? '').substring(0, 100)}...` : (doc.description ?? 'No description')}
                          </TableCell>
                          <TableCell>{doc.type}</TableCell>
                          <TableCell>{doc.size}</TableCell>
                          <TableCell>
                            {doc.required ? <Badge variant="destructive">Required</Badge> : <Badge variant="secondary">Optional</Badge>}
                          </TableCell>
                          <TableCell>{doc.lastUpdated}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5">
                              <Button variant="outline" size="icon" className="h-8 w-8 rounded-lg border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer" onClick={() => { setEditingDocument(doc); setDialogOpen("document"); }}>
                                <Edit className="w-3.5 h-3.5" />
                              </Button>
                              <Button variant="destructive" size="icon" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => deleteItem(`/api/documents/${doc.id}`, "Document deleted")}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "siteImages" && (
            <div className="space-y-6">
              {/* ===== HERO SLIDES MANAGEMENT ===== */}
              <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                      <Image size={20} className="text-sky-400" />
                      Hero Slides
                    </CardTitle>
                    <p className="text-sm text-slate-400 mt-1">
                      Add, edit, or delete homepage hero slider images. Upload from your device.
                    </p>
                  </div>
                  <Button
                    onClick={() => { setEditingHeroSlide(null); setNewHeroSlide({ title: '', subtitle: '', description: '', accent: '', sort_order: '0', image: null }); setDialogOpen('heroSlide'); }}
                    className="h-9 px-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-all shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Slide</span>
                  </Button>
                </CardHeader>
                <CardContent>
                  {heroSlides.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Image size={48} className="mx-auto mb-4 opacity-50" />
                      <p>No hero slides yet. Add your first slide above.</p>
                      <p className="text-xs mt-1">The homepage will show default slides until you add custom ones.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {heroSlides.map((slide) => (
                        <div key={slide.id} className="border border-white/10 rounded-xl overflow-hidden bg-[#0D0D12] hover:border-sky-400/30 transition-all">
                          <div className="aspect-video bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                            <img src={slide.image_url} alt={slide.title} className="w-full h-full object-cover" />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                              <p className="text-white text-sm font-bold truncate">{slide.title}</p>
                              {slide.subtitle && <p className="text-white/70 text-xs truncate">{slide.subtitle}</p>}
                            </div>
                          </div>
                          <div className="p-3">
                            {slide.accent && <Badge variant="secondary" className="text-[10px] mb-2">{slide.accent}</Badge>}
                            <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{slide.description}</p>
                            <div className="flex items-center gap-2">
                              <Button size="sm" variant="outline" className="flex-1 h-8 rounded-lg text-xs font-medium border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer" onClick={() => {
                                setEditingHeroSlide(slide);
                                setNewHeroSlide({ title: slide.title, subtitle: slide.subtitle || '', description: slide.description || '', accent: slide.accent || '', sort_order: String(slide.sort_order || 0), image: null });
                                setDialogOpen('heroSlide');
                              }}>
                                <Edit className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </Button>
                              <Button size="icon" variant="destructive" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => {
                                if (confirm('Delete this hero slide?')) {
                                  deleteItem(`/api/hero-slides/${slide.id}`, 'Hero slide deleted');
                                }
                              }}>
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* ===== ABOUT / SITE IMAGES MANAGEMENT ===== */}
              <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2 font-heading font-bold text-white text-lg">
                      <Settings size={20} className="text-sky-400" />
                      Section Images
                    </CardTitle>
                    <p className="text-sm text-slate-400 mt-1">
                      Manage about section and other site images. Upload, replace, or delete.
                    </p>
                  </div>
                  <Button
                    className="h-9 px-3.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-semibold text-xs transition-all shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                    onClick={() => {
                    const label = prompt('Image label (e.g. "About Image 4")');
                    if (!label) return;
                    const category = prompt('Category (e.g. "About Section")', 'About Section');
                    if (!category) return;
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = 'image/*';
                    input.onchange = async (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0];
                      if (!file) return;
                      try {
                        const formData = new FormData();
                        formData.append('image', file);
                        formData.append('label', label);
                        formData.append('category', category);
                        const token = sessionStorage.getItem('adminToken');
                        const res = await fetch('/api/site-images', {
                          method: 'POST',
                          headers: token ? { 'Authorization': `Bearer ${token}` } : {},
                          body: formData,
                        });
                        if (res.ok) {
                          toast({ title: 'Image added successfully!' });
                          fetchAllData();
                        } else {
                          const err = await res.json();
                          toast({ title: 'Failed to add', description: err.error, variant: 'destructive' });
                        }
                      } catch {
                        toast({ title: 'Failed to add', description: 'Network error', variant: 'destructive' });
                      }
                    };
                    input.click();
                  }}>
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Image</span>
                  </Button>
                </CardHeader>
                <CardContent>
                  {dataState.siteImages.loading ? (
                    <div className="flex items-center justify-center py-8">
                      <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                    </div>
                  ) : (() => {
                    const categories = [...new Set(siteImages.map(img => img.category))];
                    return categories.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <Image size={48} className="mx-auto mb-4 opacity-50" />
                        <p>No section images yet. Click "Add Image" to start.</p>
                      </div>
                    ) : (
                      <div className="space-y-8">
                        {categories.map(category => (
                          <div key={category}>
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-primary"></span>
                              {category}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                              {siteImages.filter(img => img.category === category).map(img => (
                                <div key={img.slot_key} className="border border-white/10 rounded-xl overflow-hidden bg-[#0D0D12] hover:border-sky-400/30 transition-all">
                                  <div className="aspect-video bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                                    {img.image_url ? (
                                      <img src={img.image_url} alt={img.label} className="w-full h-full object-cover" />
                                    ) : (
                                      <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground">
                                        <Image size={32} className="opacity-30 mb-2" />
                                        <span className="text-xs">No image uploaded</span>
                                      </div>
                                    )}
                                    {uploadingSlot === img.slot_key && (
                                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                        <div className="animate-spin w-8 h-8 border-3 border-white border-t-transparent rounded-full"></div>
                                      </div>
                                    )}
                                  </div>
                                  <div className="p-3">
                                    <p className="text-sm font-medium mb-2 truncate">{img.label}</p>
                                    <div className="flex gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        className="flex-1 text-xs"
                                        disabled={uploadingSlot === img.slot_key}
                                        onClick={() => {
                                          setUploadingSlot(img.slot_key);
                                          const input = document.createElement('input');
                                          input.type = 'file';
                                          input.accept = 'image/*';
                                          input.onchange = async (e) => {
                                            const file = (e.target as HTMLInputElement).files?.[0];
                                            if (!file) { setUploadingSlot(null); return; }
                                            try {
                                              const formData = new FormData();
                                              formData.append('image', file);
                                              const token = sessionStorage.getItem('adminToken');
                                              const res = await fetch(`/api/site-images/${img.slot_key}`, {
                                                method: 'PUT',
                                                headers: token ? { 'Authorization': `Bearer ${token}` } : {},
                                                body: formData,
                                              });
                                              if (res.ok) {
                                                toast({ title: 'Image updated!' });
                                                fetchAllData();
                                              } else {
                                                const err = await res.json();
                                                toast({ title: 'Upload failed', description: err.error, variant: 'destructive' });
                                              }
                                            } catch { toast({ title: 'Upload failed', variant: 'destructive' }); }
                                            finally { setUploadingSlot(null); }
                                          };
                                          input.click();
                                        }}
                                      >
                                        <Upload size={12} />
                                        {img.image_url ? 'Replace' : 'Upload'}
                                      </Button>
                                      <Button size="icon" variant="destructive" className="h-8 w-8 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all shadow-sm cursor-pointer" onClick={() => {
                                        if (confirm(`Delete "${img.label}"?`)) {
                                          deleteItem(`/api/site-images/${img.slot_key}`, 'Image deleted');
                                        }
                                      }}>
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </CardContent>
              </Card>
            </div>
          )}

          {activeSection === "security" && (
            <div className="space-y-6 animate-in fade-in-50 duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Profile & Auth Status Card */}
                <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl flex flex-col justify-between">
                  <CardHeader className="pb-4 border-b border-white/5">
                    <CardTitle className="text-lg font-heading font-bold text-white flex items-center gap-2">
                      <User className="w-5 h-5 text-sky-400" />
                      Administrator Profile
                    </CardTitle>
                    <p className="text-xs text-slate-400">Current authentication credentials and storage status.</p>
                  </CardHeader>
                  <CardContent className="pt-6 space-y-5 flex-1">
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                        <div>
                          <span className="text-xs uppercase tracking-wider text-slate-400 block font-semibold">Username</span>
                          <span className="text-base font-bold text-white font-mono mt-0.5 block">
                            {adminProfile?.username || username || 'IAS'}
                          </span>
                        </div>
                        <Badge className="bg-sky-500/15 text-sky-300 border border-sky-500/30 font-medium">
                          Primary Admin
                        </Badge>
                      </div>

                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                        <div>
                          <span className="text-xs uppercase tracking-wider text-slate-400 block font-semibold">Registered Recovery Email</span>
                          <span className="text-sm font-medium text-slate-200 mt-0.5 block">
                            {adminProfile?.email || 'american.indo2@gmail.com'}
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs border-white/10 text-slate-400">
                          Verified
                        </Badge>
                      </div>

                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                        <div>
                          <span className="text-xs uppercase tracking-wider text-slate-400 block font-semibold">Credential Storage & Hash</span>
                          <span className="text-xs text-emerald-400 flex items-center gap-1.5 mt-1 font-mono">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Bcrypt 12-round salted hash
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">
                          {adminProfile?.updatedAt ? `Updated: ${format(new Date(adminProfile.updatedAt), 'MMM dd, yyyy HH:mm')}` : 'Backend managed'}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-sky-500/5 border border-sky-500/10 space-y-2">
                      <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold uppercase tracking-wider">
                        <Lock className="w-3.5 h-3.5" />
                        Disaster Recovery Key
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        In case of emergency where the email OTP cannot be accessed, the emergency recovery key configured in your backend allows instant credential reset from the login screen.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Change Password Card */}
                <Card className="bg-[#121217] border-white/10 text-slate-200 rounded-2xl shadow-xl">
                  <CardHeader className="pb-4 border-b border-white/5">
                    <CardTitle className="text-lg font-heading font-bold text-white flex items-center gap-2">
                      <Key className="w-5 h-5 text-sky-400" />
                      Update Password
                    </CardTitle>
                    <p className="text-xs text-slate-400">Enter your current password and choose a new, secure one.</p>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <form onSubmit={handleChangePassword} className="space-y-4">
                      <div>
                        <Label className="text-xs font-medium text-slate-300">Current Password</Label>
                        <div className="relative mt-1">
                          <Input
                            type={showCurrentPassword ? "text" : "password"}
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="Enter current password"
                            className="bg-black/40 border-white/10 text-white placeholder:text-slate-600 pr-10 focus:border-sky-400/50"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                          >
                            {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <Label className="text-xs font-medium text-slate-300">New Password</Label>
                        <div className="relative mt-1">
                          <Input
                            type={showNewPassword ? "text" : "password"}
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Minimum 8 characters"
                            className="bg-black/40 border-white/10 text-white placeholder:text-slate-600 pr-10 focus:border-sky-400/50"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                          >
                            {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <Label className="text-xs font-medium text-slate-300">Confirm New Password</Label>
                        <div className="relative mt-1">
                          <Input
                            type="password"
                            value={confirmNewPassword}
                            onChange={(e) => setConfirmNewPassword(e.target.value)}
                            placeholder="Re-type new password"
                            className="bg-black/40 border-white/10 text-white placeholder:text-slate-600 focus:border-sky-400/50"
                            required
                          />
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/5 space-y-1.5 text-xs text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <div className={`w-1.5 h-1.5 rounded-full ${newPassword.length >= 8 ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                          <span>At least 8 characters</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className={`w-1.5 h-1.5 rounded-full ${newPassword && newPassword === confirmNewPassword ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                          <span>Passwords match</span>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={changePasswordLoading || !currentPassword || !newPassword || newPassword !== confirmNewPassword}
                        className="w-full bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-slate-950 font-semibold shadow-lg shadow-sky-500/20 transition-all cursor-pointer h-10"
                      >
                        {changePasswordLoading ? (
                          <div className="flex items-center gap-2">
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Updating Password...
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Key className="w-4 h-4" />
                            Update Password
                          </div>
                        )}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>

        {/* Hero Slide Add/Edit Dialog */}
        <Dialog open={dialogOpen === "heroSlide"} onOpenChange={() => { setDialogOpen(null); setEditingHeroSlide(null); }}>
          <DialogContent className="sm:max-w-lg bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>{editingHeroSlide ? 'Edit Hero Slide' : 'Add Hero Slide'}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Title *</Label>
                <Input value={newHeroSlide.title} onChange={(e) => setNewHeroSlide(prev => ({ ...prev, title: e.target.value }))} placeholder="Welcome to Indo American School" />
              </div>
              <div>
                <Label>Subtitle</Label>
                <Input value={newHeroSlide.subtitle} onChange={(e) => setNewHeroSlide(prev => ({ ...prev, subtitle: e.target.value }))} placeholder="Excellence in Education" />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea value={newHeroSlide.description} onChange={(e) => setNewHeroSlide(prev => ({ ...prev, description: e.target.value }))} placeholder="Short description..." rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Accent Text</Label>
                  <Input value={newHeroSlide.accent} onChange={(e) => setNewHeroSlide(prev => ({ ...prev, accent: e.target.value }))} placeholder="23+ Years of Trust" />
                </div>
                <div>
                  <Label>Sort Order</Label>
                  <Input type="number" value={newHeroSlide.sort_order} onChange={(e) => setNewHeroSlide(prev => ({ ...prev, sort_order: e.target.value }))} />
                </div>
              </div>
              <div>
                <Label>Image {editingHeroSlide ? '(leave empty to keep current)' : '*'}</Label>
                <Input type="file" accept="image/*" onChange={(e) => setNewHeroSlide(prev => ({ ...prev, image: e.target.files?.[0] || null }))} />
                {editingHeroSlide && editingHeroSlide.image_url && (
                  <div className="mt-2 rounded-lg overflow-hidden border h-24">
                    <img src={editingHeroSlide.image_url} alt="Current" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <Button
                className="w-full"
                disabled={!newHeroSlide.title || (!editingHeroSlide && !newHeroSlide.image)}
                onClick={async () => {
                  try {
                    const formData = new FormData();
                    formData.append('title', newHeroSlide.title);
                    formData.append('subtitle', newHeroSlide.subtitle);
                    formData.append('description', newHeroSlide.description);
                    formData.append('accent', newHeroSlide.accent);
                    formData.append('sort_order', newHeroSlide.sort_order);
                    if (newHeroSlide.image) formData.append('image', newHeroSlide.image);
                    if (editingHeroSlide) formData.append('image_url', editingHeroSlide.image_url);
                    const token = sessionStorage.getItem('adminToken');
                    const url = editingHeroSlide ? `/api/hero-slides/${editingHeroSlide.id}` : '/api/hero-slides';
                    const method = editingHeroSlide ? 'PUT' : 'POST';
                    const res = await fetch(url, {
                      method,
                      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
                      body: formData,
                    });
                    if (res.ok) {
                      toast({ title: editingHeroSlide ? 'Slide updated!' : 'Slide added!' });
                      setDialogOpen(null);
                      setEditingHeroSlide(null);
                      fetchAllData();
                    } else {
                      const err = await res.json();
                      toast({ title: 'Failed', description: err.error, variant: 'destructive' });
                    }
                  } catch {
                    toast({ title: 'Failed', description: 'Network error', variant: 'destructive' });
                  }
                }}
              >
                {editingHeroSlide ? 'Save Changes' : 'Add Slide'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Modals/Dialogs */}
        <Dialog open={dialogOpen === "announcement"} onOpenChange={() => { setDialogOpen(null); setEditingAnnouncement(null); }}>
          <DialogContent className="bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>{editingAnnouncement ? "Edit Announcement" : "Add Announcement"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Title" value={editingAnnouncement?.title || newAnnouncement.title} onChange={(e) => editingAnnouncement ? setEditingAnnouncement({ ...editingAnnouncement, title: e.target.value }) : setNewAnnouncement({ ...newAnnouncement, title: e.target.value })} />
              <Textarea placeholder="Description" value={editingAnnouncement?.description || newAnnouncement.description} onChange={(e) => editingAnnouncement ? setEditingAnnouncement({ ...editingAnnouncement, description: e.target.value }) : setNewAnnouncement({ ...newAnnouncement, description: e.target.value })} />
              <select value={editingAnnouncement?.type || newAnnouncement.type} onChange={(e) => editingAnnouncement ? setEditingAnnouncement({ ...editingAnnouncement, type: e.target.value }) : setNewAnnouncement({ ...newAnnouncement, type: e.target.value })}>
                <option value="general">General</option>
                <option value="academic">Academic</option>
                <option value="admission">Admission</option>
                <option value="holiday">Holiday</option>
              </select>
              <div className="flex items-center space-x-2">
                <Switch id="urgent" checked={editingAnnouncement?.urgent || newAnnouncement.urgent} onCheckedChange={(checked) => editingAnnouncement ? setEditingAnnouncement({ ...editingAnnouncement, urgent: checked }) : setNewAnnouncement({ ...newAnnouncement, urgent: checked })} />
                <Label htmlFor="urgent">Urgent</Label>
              </div>
              <Button onClick={() => {
                const body = {
                  title: editingAnnouncement?.title || newAnnouncement.title,
                  description: editingAnnouncement?.description || newAnnouncement.description,
                  type: editingAnnouncement?.type || newAnnouncement.type,
                  urgent: editingAnnouncement?.urgent || newAnnouncement.urgent,
                };
                if (editingAnnouncement) {
                  updateItem(`/api/announcements/${editingAnnouncement.id}`, body, "Announcement updated");
                } else {
                  addItem('/api/announcements', body, "Announcement added");
                }
              }}>{editingAnnouncement ? "Update" : "Add"}</Button>
            </div>
          </DialogContent>
        </Dialog>
        <Dialog open={dialogOpen === "event"} onOpenChange={() => { setDialogOpen(null); setEditingEvent(null); }}>
          <DialogContent className="bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>{editingEvent ? "Edit Event" : "Add Event"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Title" value={editingEvent?.title || newEvent.title} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, title: e.target.value }) : setNewEvent({ ...newEvent, title: e.target.value })} />
              <Textarea placeholder="Description" value={editingEvent?.description || newEvent.description} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, description: e.target.value }) : setNewEvent({ ...newEvent, description: e.target.value })} />
              <Input type="date" value={editingEvent?.date || newEvent.date} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, date: e.target.value }) : setNewEvent({ ...newEvent, date: e.target.value })} />
              <Input placeholder="Time" value={editingEvent?.time || newEvent.time} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, time: e.target.value }) : setNewEvent({ ...newEvent, time: e.target.value })} />
              <Input placeholder="Venue" value={editingEvent?.venue || newEvent.venue} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, venue: e.target.value }) : setNewEvent({ ...newEvent, venue: e.target.value })} />
              <Label htmlFor="image">Image</Label>
              <Input id="image" type="file" onChange={(e) => {
                const file = e.target.files?.[0] || null;
                if (editingEvent) {
                  setNewEvent({ ...newEvent, image: file });
                  setEditingEvent({ ...editingEvent, image_url: file ? URL.createObjectURL(file) : null });
                } else {
                  setNewEvent({ ...newEvent, image: file });
                }
              }} />
              <Button onClick={() => {
                const formData = new FormData();
                formData.append('title', editingEvent?.title || newEvent.title);
                formData.append('description', editingEvent?.description || newEvent.description);
                formData.append('date', editingEvent?.date || newEvent.date);
                formData.append('time', editingEvent?.time || newEvent.time);
                formData.append('venue', editingEvent?.venue || newEvent.venue);

                if (editingEvent) {
                  if (newEvent.image) {
                    formData.append('image', newEvent.image);
                  }
                  updateItem(`/api/events/${editingEvent.id}`, formData, "Event updated", true);
                } else {
                  if (newEvent.image) {
                    formData.append('image', newEvent.image);
                  }
                  addItem('/api/events', formData, "Event added", true);
                }
              }}>{editingEvent ? "Update" : "Add"}</Button>
            </div>
          </DialogContent>
        </Dialog>
        <Dialog open={dialogOpen === "pastEvent"} onOpenChange={() => { setDialogOpen(null); setEditingEvent(null); }}>
          <DialogContent className="bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>{editingEvent ? "Edit Past Event" : "Add Past Event"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Title" value={editingEvent?.title || newPastEvent.title} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, title: e.target.value }) : setNewPastEvent({ ...newPastEvent, title: e.target.value })} />
              <Textarea placeholder="Description" value={editingEvent?.description || newPastEvent.description} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, description: e.target.value }) : setNewPastEvent({ ...newPastEvent, description: e.target.value })} />
              <Input type="date" value={editingEvent?.date || newPastEvent.date} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, date: e.target.value }) : setNewPastEvent({ ...newPastEvent, date: e.target.value })} />
              <Input placeholder="Time" value={editingEvent?.time || newPastEvent.time} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, time: e.target.value }) : setNewPastEvent({ ...newPastEvent, time: e.target.value })} />
              <Input placeholder="Venue" value={editingEvent?.venue || newPastEvent.venue} onChange={(e) => editingEvent ? setEditingEvent({ ...editingEvent, venue: e.target.value }) : setNewPastEvent({ ...newPastEvent, venue: e.target.value })} />
              <Label htmlFor="photos">Photos</Label>
              <Input id="photos" type="file" multiple onChange={(e) => setNewPastEvent({ ...newPastEvent, photos: e.target.files })} />
              <Button onClick={() => {
                const formData = new FormData();
                formData.append('title', editingEvent?.title || newPastEvent.title);
                formData.append('description', editingEvent?.description || newPastEvent.description);
                formData.append('date', editingEvent?.date || newPastEvent.date);
                formData.append('time', editingEvent?.time || newPastEvent.time);
                formData.append('venue', editingEvent?.venue || newPastEvent.venue);
                if (newPastEvent.photos) {
                  Array.from(newPastEvent.photos).forEach(file => formData.append('photos', file));
                }
                if (editingEvent) {
                  updateItem(`/api/past-events/${editingEvent.id}`, formData, "Past event updated", true);
                } else {
                  addItem('/api/past-events', formData, "Past event added", true);
                }
              }}>{editingEvent ? "Update" : "Add"}</Button>
            </div>
          </DialogContent>
        </Dialog>
        <Dialog open={dialogOpen === "gallery"} onOpenChange={() => setDialogOpen(null)}>
          <DialogContent className="bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>Add Gallery Images</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Title (optional, will use filename if empty)" value={newGalleryImage.title} onChange={(e) => setNewGalleryImage({ ...newGalleryImage, title: e.target.value })} />
              <Select value={newGalleryImage.category} onValueChange={(value) => setNewGalleryImage({ ...newGalleryImage, category: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General</SelectItem>
                  <SelectItem value="academic">Academic</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="cultural">Cultural</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="Year" value={newGalleryImage.year} onChange={(e) => setNewGalleryImage({ ...newGalleryImage, year: e.target.value })} />
              <Label htmlFor="images">Images</Label>
              <Input id="images" type="file" multiple onChange={(e) => setNewGalleryImage({ ...newGalleryImage, images: e.target.files })} />
              <Button onClick={() => {
                const formData = new FormData();
                formData.append('title', newGalleryImage.title);
                formData.append('category', newGalleryImage.category);
                formData.append('year', newGalleryImage.year);
                if (newGalleryImage.images) {
                  Array.from(newGalleryImage.images).forEach(file => formData.append('images', file));
                }
                addItem('/api/gallery', formData, "Images added", true);
              }}>Add Images</Button>
            </div>
          </DialogContent>
        </Dialog>
        <Dialog open={dialogOpen === "document"} onOpenChange={() => { setDialogOpen(null); setEditingDocument(null); }}>
          <DialogContent className="bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>{editingDocument ? "Edit Document" : "Add Document"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input placeholder="Category" value={editingDocument?.category || newDocument.category} onChange={(e) => editingDocument ? setEditingDocument({ ...editingDocument, category: e.target.value }) : setNewDocument({ ...newDocument, category: e.target.value })} />
              <Input placeholder="Title" value={editingDocument?.title || newDocument.title} onChange={(e) => editingDocument ? setEditingDocument({ ...editingDocument, title: e.target.value }) : setNewDocument({ ...newDocument, title: e.target.value })} />
              <Textarea placeholder="Description" value={editingDocument?.description || newDocument.description} onChange={(e) => editingDocument ? setEditingDocument({ ...editingDocument, description: e.target.value }) : setNewDocument({ ...newDocument, description: e.target.value })} />
              <Input placeholder="Type" value={editingDocument?.type || newDocument.type} onChange={(e) => editingDocument ? setEditingDocument({ ...editingDocument, type: e.target.value }) : setNewDocument({ ...newDocument, type: e.target.value })} />
              <Input placeholder="Size" value={editingDocument?.size || newDocument.size} onChange={(e) => editingDocument ? setEditingDocument({ ...editingDocument, size: e.target.value }) : setNewDocument({ ...newDocument, size: e.target.value })} />
              <Input placeholder="Last Updated" value={editingDocument?.lastUpdated || newDocument.lastUpdated} onChange={(e) => editingDocument ? setEditingDocument({ ...editingDocument, lastUpdated: e.target.value }) : setNewDocument({ ...newDocument, lastUpdated: e.target.value })} />
              <div className="flex items-center space-x-2">
                <Switch id="required" checked={editingDocument?.required || newDocument.required} onCheckedChange={(checked) => editingDocument ? setEditingDocument({ ...editingDocument, required: checked }) : setNewDocument({ ...newDocument, required: checked })} />
                <Label htmlFor="required">Required</Label>
              </div>
              <Label htmlFor="file_url">File URL (for external links like Google Drive)</Label>
              <Input id="file_url" placeholder="https://drive.google.com/..." value={editingDocument?.file_url || newDocument.file_url} onChange={(e) => editingDocument ? setEditingDocument({ ...editingDocument, file_url: e.target.value }) : setNewDocument({ ...newDocument, file_url: e.target.value })} />
              <Button onClick={() => {
                const body = {
                  category: editingDocument?.category || newDocument.category,
                  title: editingDocument?.title || newDocument.title,
                  description: editingDocument?.description || newDocument.description,
                  type: editingDocument?.type || newDocument.type,
                  size: editingDocument?.size || newDocument.size,
                  lastUpdated: editingDocument?.lastUpdated || newDocument.lastUpdated,
                  required: editingDocument?.required || newDocument.required,
                  file_url: editingDocument?.file_url || newDocument.file_url,
                };
                if (editingDocument) {
                  updateItem(`/api/documents/${editingDocument.id}`, body, "Document updated");
                } else {
                  addItem('/api/documents', body, "Document added");
                }
              }}>{editingDocument ? "Update" : "Add"}</Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Enquiries Dialog */}
        <Dialog open={dialogOpen === "enquiries"} onOpenChange={() => setDialogOpen(null)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>Admission Enquiries</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {dataState.enquiries.loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                </div>
              ) : dataState.enquiries.error ? (
                <div className="text-center py-8 text-destructive">
                  <p>{dataState.enquiries.error}</p>
                </div>
              ) : enquiries.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Users size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No enquiries found.</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Parent Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Class Applied</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {enquiries.map((enquiry) => (
                      <TableRow key={enquiry.id}>
                        <TableCell className="font-medium">{enquiry.student_name}</TableCell>
                        <TableCell>{enquiry.parent_name}</TableCell>
                        <TableCell>
                          <a href={`mailto:${enquiry.email}`} className="text-sky-400 hover:underline">{enquiry.email}</a>
                        </TableCell>
                        <TableCell>{enquiry.phone}</TableCell>
                        <TableCell>{enquiry.class_applied}</TableCell>
                        <TableCell>
                          <Select
                            defaultValue={enquiry.status || "pending"}
                            onValueChange={(value) => updateItem(`/api/admission-enquiries/${enquiry.id}`, { status: value }, "Status updated")}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="reviewed">Reviewed</SelectItem>
                              <SelectItem value="approved">Approved</SelectItem>
                              <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>{safeFormat(enquiry.created_at, "MMM dd, yyyy HH:mm")}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => alert(`Additional Info: ${enquiry.additional_info || 'None'}`)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="destructive" size="sm" onClick={() => deleteItem(`/api/admission-enquiries/${enquiry.id}`, "Enquiry deleted")}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Teacher Applications Dialog */}
        <Dialog open={dialogOpen === "teacherApplications"} onOpenChange={() => setDialogOpen(null)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>Teacher Applications</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {dataState.teacherApplications.loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                </div>
              ) : dataState.teacherApplications.error ? (
                <div className="text-center py-8 text-destructive">
                  <p>{dataState.teacherApplications.error}</p>
                </div>
              ) : teacherApplications.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No teacher applications found.</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Post</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teacherApplications.map((application) => (
                      <TableRow key={application.id}>
                        <TableCell className="font-medium">{application.name}</TableCell>
                        <TableCell>
                          <a href={`mailto:${application.email}`} className="text-sky-400 hover:underline">{application.email}</a>
                        </TableCell>
                        <TableCell>{application.phone}</TableCell>
                        <TableCell>{application.post}</TableCell>
                        <TableCell>{application.subject}</TableCell>
                        <TableCell>
                          <Select
                            defaultValue={application.status || "pending"}
                            onValueChange={(value) => updateItem(`/api/teacher-applications/${application.id}`, { status: value }, "Status updated")}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="reviewed">Reviewed</SelectItem>
                              <SelectItem value="approved">Approved</SelectItem>
                              <SelectItem value="rejected">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>{format(new Date(application.created_at), "MMM dd, yyyy HH:mm")}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={() => alert(`Post: ${application.post}\nSubject: ${application.subject}`)}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            {application.resume_url && (
                              <Button variant="outline" size="sm" onClick={() => {
                                const rUrl = application.resume_url;
                                const target = rUrl.startsWith('http') ? rUrl : `${import.meta.env.VITE_API_BASE_URL || ''}/uploads/${rUrl.split('/').pop()}`;
                                setPdfViewer({ url: target, title: `${(application as any).full_name || application.name || 'Applicant'}'s Resume` });
                              }}>
                                <Eye className="w-4 h-4" />
                              </Button>
                            )}
                            <Button variant="destructive" size="sm" onClick={() => deleteItem(`/api/teacher-applications/${application.id}`, "Application deleted")}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Messages Dialog */}
        <Dialog open={dialogOpen === "messages"} onOpenChange={() => setDialogOpen(null)}>
          <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle>Contact Messages</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {dataState.messages.loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
                </div>
              ) : dataState.messages.error ? (
                <div className="text-center py-8 text-destructive">
                  <p>{dataState.messages.error}</p>
                </div>
              ) : messages.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Mail size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No messages found.</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>Received</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {messages.map((message) => (
                      <TableRow key={message.id}>
                        <TableCell className="font-medium">{message.name}</TableCell>
                        <TableCell>
                          <a href={`mailto:${message.email}`} className="text-sky-400 hover:underline">{message.email}</a>
                        </TableCell>
                        <TableCell>{message.phone || '-'}</TableCell>
                        <TableCell>{message.subject || 'No Subject'}</TableCell>
                        <TableCell className="max-w-xs truncate" title={message.message}>
                          {message.message.length > 100 ? `${message.message.substring(0, 100)}...` : message.message}
                        </TableCell>
                        <TableCell>{format(new Date(message.created_at), "MMM dd, yyyy HH:mm")}</TableCell>
                        <TableCell>
                          <Badge variant={message.read ? "secondary" : "default"}>
                            {message.read ? "Read" : "Unread"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {!message.read && (
                              <Button variant="outline" size="sm" onClick={() => updateItem(`/api/contact-messages/${message.id}`, { read: true }, "Marked as read")}>
                                <Eye className="w-4 h-4" />
                              </Button>
                            )}
                            <Button variant="destructive" size="sm" onClick={() => deleteItem(`/api/contact-messages/${message.id}`, "Message deleted")}>
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog open={deleteDialog?.open || false} onOpenChange={(open) => !open && setDeleteDialog(null)}>
          <DialogContent className="sm:max-w-md bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Trash2 className="w-5 h-5 text-destructive" />
                Confirm Deletion
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Are you sure you want to delete this item? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setDeleteDialog(null)}
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={confirmDelete}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* PDF Viewer Dialog */}
        <Dialog open={!!pdfViewer} onOpenChange={() => setPdfViewer(null)}>
          <DialogContent className="max-w-6xl h-[90vh] flex flex-col bg-[#121217] border border-white/10 text-slate-100 rounded-2xl shadow-2xl">
            <DialogHeader className="flex-shrink-0">
              <DialogTitle className="flex items-center justify-between">
                <span>{pdfViewer?.title}</span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(pdfViewer?.url, '_blank')}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </DialogTitle>
            </DialogHeader>

            {/* PDF Content */}
            <div className="flex-1 bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden">
              {pdfViewer && (
                <iframe
                  src={pdfViewer.url.startsWith('http') && !pdfViewer.url.includes('docs.google.com')
                    ? `https://docs.google.com/viewer?url=${encodeURIComponent(pdfViewer.url)}&embedded=true`
                    : pdfViewer.url}
                  className="w-full h-full border-0 rounded-lg"
                  title={pdfViewer.title}
                  allowFullScreen
                />
              )}
            </div>

            {/* Footer with helpful text */}
            <div className="flex-shrink-0 mt-4 p-4 bg-[#0D0D12] border border-white/5 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <FileText className="w-4 h-4 text-sky-400" />
                <span>Use browser controls to zoom, navigate pages, and search within the PDF</span>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Admin;


