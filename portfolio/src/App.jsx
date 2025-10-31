"use client"

import { useState, useEffect } from "react"
import "./App.css"
import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  Phone,
  MessageCircle,
  Sun,
  Moon,
  Send,
  Shield,
  Check,
  X,
  Trash2,
  Eye,
  EyeOff,
  Globe,
} from "lucide-react"

const API_URL = "https://portfoliobackend-zqrp.onrender.com"


// Translation dictionaries
const translations = {
  en: {
    // Navigation
    about: "About",
    services: "Services",
    testimonials: "Testimonials",
    contact: "Contact",
    
    // Hero Section
    heroTitle: "Full-Stack Web Development",
    heroSubtitle: "Building modern, scalable web applications with React, Node.js, and MongoDB",
    getStarted: "Get Started",
    learnMore: "Learn More",
    
    // About Section
    aboutTitle: "About Me",
    aboutText1: ` 🌟 Who Are We?

Younes Dev - Your Complete Web Development Partner! 💼✨

We are pioneers in the digital development world, creating exceptional web solutions that combine visual beauty with superior performance. Our young and ambitious team consists of experts in website programming and design. 🎨💻

---

 💎 Why Choose Younes Dev?

✨ Innovative & Attractive Design - We create unique visual identities that express the spirit of your brand  
⚡ Exceptional Performance & High Speed - Fast-loading websites optimized for maximum performance  
🔍 SEO Optimization - We ensure your appearance on first-page results  
📱 Responsive Design - Your site looks amazing on all devices  
🛡️ Security & Protection - We protect your data and your customers' data with the highest security standards  

---

🚀 What Services Can We Offer You?

🎯 Complete Website Development - From idea to execution  
🛒 E-commerce Stores - Complete marketing solutions for your project  
📊 Custom Web Applications - Programming tailored to your specific needs  
🎨User Interface Design - Smooth and engaging user experience  
🔧 Maintenance & Continuous Development - Ongoing technical support for your project's growth  

---

 📈 When You Choose Me, You Start Your Success Journey with a Trusted Digital Partner!**

"From the very first moment, we will listen to you, understand your ambitions, and plan with you step by step. Your project is not just a website - it's a success story we'll write together! 🤝"

We guarantee you unmatched quality, deadline commitment, and continuous support even after project delivery. 🌟

---

Younes Dev - We Transform Your Ideas into Amazing Digital Reality! 🎨🚀`,
    
    aboutText2: "My approach combines clean code, modern design principles, and user-centric development to deliver applications that not only look great but perform exceptionally well.",
    techStack: "Tech Stack",
    
    // Services Section
    servicesTitle: "Why Choose My Services",
    service1Title: "Fast & Scalable",
    service1Desc: "Build applications that grow with your business, optimized for performance and reliability.",
    service2Title: "Modern Design",
    service2Desc: "Beautiful, responsive interfaces that work seamlessly across all devices and screen sizes.",
    service3Title: "Secure & Reliable",
    service3Desc: "Enterprise-grade security practices and robust error handling for peace of mind.",
    service4Title: "Full-Stack Solutions",
    service4Desc: "Complete development from frontend to backend, database design to deployment.",
    
    // Testimonials Section
    testimonialsTitle: "Client Testimonials",
    testimonialsSubtitle: "Trusted by businesses to deliver professional web solutions",
    testimonial1: "Exceptional work! The developer transformed our vision into a stunning, fully functional web application. Highly recommended!",
    testimonial2: "Professional, reliable, and delivers on time. The attention to detail and code quality is outstanding. Will definitely work together again.",
    testimonial3: "The best investment for our business. The web application increased our productivity by 40%. Truly professional service!",
    
    // Comments Section
    commentsTitle: "Community Comments",
    signInPrompt: "Sign in with Google to leave a comment",
    shareThoughts: "Share your thoughts... (Note: Comments require admin approval)",
    postComment: "Post Comment",
    posting: "Posting...",
    loggedInAs: "Logged in as:",
    logout: "Logout",
    noComments: "No comments yet. Be the first to share your thoughts!",
    commentSubmitted: "Comment submitted! It will be visible after admin approval.",
    
    // Contact Section
    contactTitle: "Get In Touch",
    contactSubtitle: "Let's discuss your next project",
    email: "Email",
    phone: "Phone",
    whatsapp: "WhatsApp",
    chatWhatsapp: "Chat on WhatsApp",
    followMe: "Follow Me",
    
    // Footer
    rights: "All rights reserved.",
    crafted: "Crafted with passion for professional web development",
    
    // Admin Panel
    adminPanel: "Admin Panel - Comments Management",
    logoutAdmin: "Logout Admin",
    pendingReview: "Pending Review",
    approved: "Approved",
    publicView: "Public View",
    noPendingComments: "No pending comments for review.",
    noApprovedComments: "No approved comments yet.",
    approve: "Approve",
    approving: "Approving...",
    delete: "Delete",
    approveSuccess: "Comment approved successfully! It's now visible to everyone.",
    deleteSuccess: "Comment deleted successfully!",
    debugData: "Debug Data",
    refreshAll: "Refresh All",
    
    // Admin Login
    adminLogin: "Admin Login",
    username: "Username",
    password: "Password",
    loginAsAdmin: "Login as Admin",
    adminLoginSuccess: "Admin login successful!",
    invalidCredentials: "Invalid admin credentials",
  },
  ar: {
    // Navigation
    about: "من نحن",
    services: "الخدمات",
    testimonials: "آراء العملاء",
    contact: "اتصل بنا",
    
    // Hero Section
    heroTitle: "تطوير الويب الشامل",
    heroSubtitle: "بناء تطبيقات ويب عصرية وقابلة للتوسع باستخدام React, Node.js, و MongoDB",
    getStarted: "ابدأ الآن",
    learnMore: "اعرف المزيد",
    
    // About Section
    aboutTitle: "عنّي",
    aboutText1: ` 🌟 شكون حنا؟

Younes Dev - فريق تطوير الويب المتكامل! 💼✨

نحن رواد في عالم التطوير الرقمي، نبتكر حلولاً ويب استثنائية تجمع بين الجمال البصري والأداء الفائق. فريقنا الشاب والطموح يتكون من خبراء في مجال برمجة وتصميم المواقع الإلكترونية. 🎨💻

---

 💎 علاش تختار Younes Dev؟

💼✨تصميم مبتكر وجذاب - نصنع هوية بصرية فريدة تعبر عن روح علامتك التجارية  
⚡ أداء متميز وسرعة فائقة - مواقع سريعة التحميل محسنة لأقصى أداء  
🔍 تحسين محركات البحث SEO - نضمن ظهورك في الصفحات الأولى  
📱 تصميم متجاوب - موقعك يبدو رائعاً على جميع الأجهزة  
🛡️ أمان وحماية- نحمي بياناتك وبيانات زبائنك بأعلى معايير الأمان  

---

 🚀وشو الخدمات لي تقدّم نقدّمولك؟

🎯 تطوير مواقع ويب متكاملة - من الفكرة إلى التنفيذ  
🛒 متاجر إلكترونية - حلول تسويقية متكاملة لمشروعك  
📊 تطبيقات ويب مخصصة - برمجة حسب احتياجاتك الخاصة  
🎨 تصميم واجهات مستخدم - تجربة مستخدم سلسة وجذابة  
🔧 صيانة وتطوير مستمر - دعم فني دائم لتطوير مشروعك  

---

📈 كي تختارني، بدات رحلة النجاح مع شريك رقمي موثوق!

"من اللحظة الأولى، راح نسمع ليك، نفهم طموحاتك، ونخطط معاك خطوة بخطوة. مشروعك موش مجرد موقع، بل هو قصة نجاح راح نكتبها سوا! 🤝"

نضمن لك جودة لا تضاهى، التزام بالمواعيد، ودعم مستمر حتى بعد تسليم المشروع. 🌟

---

Younes Dev - نحول أفكارك إلى واقع رقمي مذهل!🎨🚀`,
    
    aboutText2: "يجمع أسلوبي بين الكود النظيف، مبادئ التصميم الحديثة، والتطوير المرتكز على المستخدم لتقديم تطبيقات لا تبدو رائعة فحسب، بل تعمل بشكل استثنائي أيضاً.",
    techStack: "التقنيات المستخدمة",
    
    // Services Section
    servicesTitle: "لماذا تختار خدماتي",
    service1Title: "سريع وقابل للتوسع",
    service1Desc: "بناء تطبيقات تنمو مع عملك، مُحسّنة للأداء والموثوقية.",
    service2Title: "تصميم عصري",
    service2Desc: "واجهات جميلة ومستجيبة تعمل بسلاسة عبر جميع الأجهزة وأحجام الشاشات.",
    service3Title: "آمن وموثوق",
    service3Desc: "ممارسات أمنية على مستوى المؤسسات ومعالجة قوية للأخطاء لراحة بالك.",
    service4Title: "حلول شاملة",
    service4Desc: "تطوير كامل من الواجهة الأمامية إلى الخلفية، من تصميم قاعدة البيانات إلى النشر.",
    
    // Testimonials Section
    testimonialsTitle: "آراء العملاء",
    testimonialsSubtitle: "موثوق به من قبل الشركات لتقديم حلول ويب احترافية",
    testimonial1: "عمل استثنائي! قام المطور بتحويل رؤيتنا إلى تطبيق ويب مذهل وكامل الوظائف. موصى به بشدة!",
    testimonial2: "احترافي، موثوق، ويُسلم في الوقت المحدد. الاهتمام بالتفاصيل وجودة الكود متميزان. سأعمل معه بالتأكيد مرة أخرى.",
    testimonial3: "أفضل استثمار لعملك. زاد تطبيق الويب من إنتاجيتنا بنسبة 40٪. خدمة احترافية حقاً!",
    
    // Comments Section
    commentsTitle: "تعليقات المجتمع",
    signInPrompt: "سجل الدخول باستخدام Google لترك تعليق",
    shareThoughts: "شاركنا أفكارك... (ملاحظة: التعليقات تتطلب موافقة المسؤول)",
    postComment: "نشر التعليق",
    posting: "جاري النشر...",
    loggedInAs: "مسجل الدخول كـ:",
    logout: "تسجيل الخروج",
    noComments: "لا توجد تعليقات بعد. كن أول من يشارك أفكاره!",
    commentSubmitted: "تم إرسال التعليق! سيكون مرئياً بعد موافقة المسؤول.",
    
    // Contact Section
    contactTitle: "تواصل معنا",
    contactSubtitle: "دعنا نناقش مشروعك القادم",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    whatsapp: "واتساب",
    chatWhatsapp: "محادثة على واتساب",
    followMe: "تابعني",
    
    // Footer
    rights: "جميع الحقوق محفوظة.",
    crafted: "مصنوع بشغف لتطوير الويب الاحترافي",
    
    // Admin Panel
    adminPanel: "لوحة المسؤول - إدارة التعليقات",
    logoutAdmin: "تسجيل خروج المسؤول",
    pendingReview: "في انتظار المراجعة",
    approved: "تم الموافقة",
    publicView: "العرض العام",
    noPendingComments: "لا توجد تعليقات في انتظار المراجعة.",
    noApprovedComments: "لا توجد تعليقات معتمدة بعد.",
    approve: "موافقة",
    approving: "جاري الموافقة...",
    delete: "حذف",
    approveSuccess: "تمت الموافقة على التعليق بنجاح! أصبح الآن مرئياً للجميع.",
    deleteSuccess: "تم حذف التعليق بنجاح!",
    debugData: "تصحيح البيانات",
    refreshAll: "تحديث الكل",
    
    // Admin Login
    adminLogin: "تسجيل دخول المسؤول",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    loginAsAdmin: "تسجيل الدخول كمسؤول",
    adminLoginSuccess: "تم تسجيل دخول المسؤول بنجاح!",
    invalidCredentials: "بيانات الاعتماد غير صالحة",
  }
}

const App = () => {
  const [isDark, setIsDark] = useState(true)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState("")
  const [userName, setUserName] = useState("")
  const [userEmail, setUserEmail] = useState("")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userPhoto, setUserPhoto] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [language, setLanguage] = useState("en") // 'en' or 'ar'

  // 🔐 Admin States
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminUsername, setAdminUsername] = useState("")
  const [adminPassword, setAdminPassword] = useState("")
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [pendingComments, setPendingComments] = useState([])
  const [approvedComments, setApprovedComments] = useState([])

  // 🔐 Admin Credentials
  const ADMIN_CREDENTIALS = {
    username: "ghassenadmin",
    password: "simbasimba",
  }

  // 🔐 Secret Admin Code
  const SECRET_ADMIN_CODE = "mamapapa2005"

  // Helper function to get translation
  const t = (key) => {
    return translations[language][key] || key
  }

  // Toggle language
  const toggleLanguage = () => {
    setLanguage(prevLang => prevLang === 'en' ? 'ar' : 'en')
  }

  // 🔐 Real Google OAuth login
  const handleGoogleLogin = () => {
    window.location.href = `${API_URL}/auth/google`
  }

  // 🔄 Check for token on page load AND secret admin code
  useEffect(() => {
    // Check for secret admin code in URL
    const urlParams = new URLSearchParams(window.location.search)
    const secretCode = urlParams.get("admin")

    if (secretCode === SECRET_ADMIN_CODE) {
      setShowAdminLogin(true)
      window.history.replaceState({}, document.title, window.location.pathname)
    }

    const token = urlParams.get("token")

    if (token) {
      localStorage.setItem("token", token)
      window.history.replaceState({}, document.title, window.location.pathname)
      fetchUserInfo(token)
    } else {
      const savedToken = localStorage.getItem("token")
      if (savedToken) {
        fetchUserInfo(savedToken)
      }
    }

    fetchComments()

    // Check if admin is already logged in
    const adminToken = localStorage.getItem("adminToken")
    if (adminToken) {
      setIsAdmin(true)
      fetchAllComments()
    }
  }, [])

  // Apply RTL/LTR direction based on language
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    document.documentElement.lang = language
  }, [language])

  // 👤 Fetch user info from backend
  const fetchUserInfo = async (token) => {
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const user = await response.json()
        setUserName(user.name)
        setUserEmail(user.email)
        setUserPhoto(user.photo)
        setIsLoggedIn(true)
      } else {
        handleLogout()
      }
    } catch (error) {
      console.error("Error fetching user info:", error)
      handleLogout()
    }
  }

  // 💬 Fetch public comments (approved only) - UPDATED
  const fetchComments = async () => {
    try {
      console.log("🔄 Fetching public comments...")
      const response = await fetch(`${API_URL}/comments`)
      if (response.ok) {
        const commentsData = await response.json()
        const approved = commentsData.filter((comment) => comment.approved)
        setComments(approved)
        setApprovedComments(approved)
        console.log("✅ Public comments loaded:", approved.length, approved)
      } else {
        console.error("❌ Failed to fetch comments")
      }
    } catch (error) {
      console.error("Error fetching comments:", error)
    }
  }

  // 🔐 Fetch all comments for admin (including pending) - UPDATED
  const fetchAllComments = async () => {
    try {
      console.log("🔄 Fetching all comments for admin...")
      const response = await fetch(`${API_URL}/comments`)
      if (response.ok) {
        const allComments = await response.json()
        const pending = allComments.filter((comment) => !comment.approved)
        const approved = allComments.filter((comment) => comment.approved)

        setPendingComments(pending)
        setApprovedComments(approved)
        setComments(approved) // 🔥 IMPORTANT: Update public view too!

        console.log("📊 Admin comments loaded:", {
          pending: pending.length,
          approved: approved.length,
          total: allComments.length,
        })
      }
    } catch (error) {
      console.error("Error fetching all comments:", error)
    }
  }

  // 📝 Handle comment submission
  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    if (newComment.trim() && isLoggedIn) {
      setIsLoading(true)
      try {
        const token = localStorage.getItem("token")
        const response = await fetch(`${API_URL}/comments`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            text: newComment,
            approved: false,
          }),
        })

        if (response.ok) {
          const comment = await response.json()
          setNewComment("")
          setSuccess(t("commentSubmitted"))
          setTimeout(() => setSuccess(""), 3000)

          if (isAdmin) {
            fetchAllComments()
          } else {
            fetchComments() // Refresh comments for regular users too
          }
        } else {
          setError("Failed to post comment")
          setTimeout(() => setError(""), 3000)
        }
      } catch (error) {
        console.error("Error posting comment:", error)
        setError("Error posting comment")
        setTimeout(() => setError(""), 3000)
      } finally {
        setIsLoading(false)
      }
    }
  }

  // 🚪 Logout function
  const handleLogout = () => {
    localStorage.removeItem("token")
    setIsLoggedIn(false)
    setUserName("")
    setUserEmail("")
    setUserPhoto("")
  }

  // 🔐 Admin Login
  const handleAdminLogin = (e) => {
    e.preventDefault()
    if (adminUsername === ADMIN_CREDENTIALS.username && adminPassword === ADMIN_CREDENTIALS.password) {
      setIsAdmin(true)
      setShowAdminLogin(false)
      localStorage.setItem("adminToken", "true")
      fetchAllComments()
      setSuccess(t("adminLoginSuccess"))
      setTimeout(() => setSuccess(""), 3000)
    } else {
      setError(t("invalidCredentials"))
      setTimeout(() => setError(""), 3000)
    }
  }

  // 🚪 Admin Logout
  const handleAdminLogout = () => {
    setIsAdmin(false)
    localStorage.removeItem("adminToken")
    setSuccess("Admin logged out successfully!")
    setTimeout(() => setSuccess(""), 3000)
    fetchComments() // Switch back to public view
  }

  // ✅ Approve Comment - COMPLETELY FIXED VERSION
  const approveComment = async (commentId) => {
    console.log("🔄 Approving comment:", commentId)

    try {
      setIsLoading(true)

      // Use the simple admin token that backend expects
      const adminToken = "true"

      const response = await fetch(`${API_URL}/comments/${commentId}/approve`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${adminToken}`,
        },
      })

      console.log("📡 Response status:", response.status)

      if (response.ok) {
        const updatedComment = await response.json()
        console.log("✅ Comment approved:", updatedComment)

        // Update ALL states immediately
        setPendingComments((prev) => prev.filter((comment) => comment._id !== commentId))
        setApprovedComments((prev) => [...prev, updatedComment])
        setComments((prev) => [...prev, updatedComment]) // 🔥 CRITICAL: Add to public comments

        setSuccess(t("approveSuccess"))
        setTimeout(() => setSuccess(""), 3000)

        // Force refresh all data to ensure consistency
        setTimeout(() => {
          fetchAllComments()
          fetchComments()
        }, 500)
      } else {
        const errorData = await response.json()
        console.error("❌ Backend error:", errorData)
        setError(errorData.message || "Failed to approve comment")
        setTimeout(() => setError(""), 3000)
      }
    } catch (error) {
      console.error("❌ Network error:", error)
      setError("Network error - please check your connection")
      setTimeout(() => setError(""), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  // ❌ Delete Comment - UPDATED VERSION
  const deleteComment = async (commentId) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return

    console.log("🗑️ Deleting comment:", commentId)

    try {
      setIsLoading(true)
      const adminToken = "true"

      const response = await fetch(`${API_URL}/comments/${commentId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      })

      console.log("📡 Delete response status:", response.status)

      if (response.ok) {
        console.log("✅ Comment deleted successfully")

        // Update ALL states
        setPendingComments((prev) => prev.filter((comment) => comment._id !== commentId))
        setApprovedComments((prev) => prev.filter((comment) => comment._id !== commentId))
        setComments((prev) => prev.filter((comment) => comment._id !== commentId)) // 🔥 Remove from public comments too

        setSuccess(t("deleteSuccess"))
        setTimeout(() => setSuccess(""), 3000)

        // Force refresh
        setTimeout(() => {
          fetchAllComments()
          fetchComments()
        }, 500)
      } else {
        const errorData = await response.json()
        console.error("❌ Delete backend error:", errorData)
        setError(errorData.message || "Failed to delete comment")
        setTimeout(() => setError(""), 3000)
      }
    } catch (error) {
      console.error("❌ Delete network error:", error)
      setError("Network error - please check your connection")
      setTimeout(() => setError(""), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  // Debug function to check data
  const debugCommentsData = () => {
    console.log("=== DEBUG COMMENTS DATA ===")
    console.log("📊 Pending Comments:", pendingComments)
    console.log("📊 Approved Comments:", approvedComments)
    console.log("👥 Public Comments:", comments)
    console.log("🔐 Admin Status:", isAdmin)
    console.log("🔐 Admin Token:", localStorage.getItem("adminToken"))
    console.log("=== END DEBUG ===")
  }

  // Refresh all data
  const refreshAllData = () => {
    fetchAllComments()
    fetchComments()
    setSuccess("Data refreshed!")
    setTimeout(() => setSuccess(""), 2000)
  }

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  // 🔐 Admin Panel Component - UPDATED
  const AdminPanel = () => (
    <div className="admin-panel">
      <div className="admin-header">
        <div className="admin-title">
          <Shield size={24} />
          <h2>{t("adminPanel")}</h2>
        </div>
        <div className="admin-actions">
          <button onClick={debugCommentsData} className="btn btn-secondary">
            {t("debugData")}
          </button>
          <button onClick={refreshAllData} className="btn btn-primary">
            {t("refreshAll")}
          </button>
          <button onClick={handleAdminLogout} className="btn btn-danger">
            {t("logoutAdmin")}
          </button>
        </div>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>{t("pendingReview")}</h3>
          <span className="stat-number">{pendingComments.length}</span>
        </div>
        <div className="stat-card">
          <h3>{t("approved")}</h3>
          <span className="stat-number">{approvedComments.length}</span>
        </div>
        <div className="stat-card">
          <h3>{t("publicView")}</h3>
          <span className="stat-number">{comments.length}</span>
        </div>
      </div>

      {/* Pending Comments Section */}
      <div className="admin-section">
        <h3>{t("pendingReview")} ({pendingComments.length})</h3>
        {pendingComments.length === 0 ? (
          <p className="no-comments">{t("noPendingComments")}</p>
        ) : (
          <div className="comments-list">
            {pendingComments.map((comment) => (
              <div key={comment._id} className="comment-item admin-comment">
                <div className="comment-header">
                  {comment.userId?.photo ? (
                    <img
                      src={comment.userId.photo || "/placeholder.svg"}
                      alt={comment.userId.name}
                      className="comment-avatar"
                    />
                  ) : (
                    <div className="comment-avatar">{comment.userId?.name?.charAt(0).toUpperCase() || "U"}</div>
                  )}
                  <div className="comment-meta">
                    <p className="comment-name">{comment.userId?.name || comment.name}</p>
                    <p className="comment-email">{comment.userId?.email || comment.email}</p>
                    <p className="comment-date">{new Date(comment.timestamp || comment.date).toLocaleString()}</p>
                  </div>
                </div>
                <p className="comment-text">{comment.text}</p>
                <div className="comment-actions">
                  <button
                    onClick={() => approveComment(comment._id)}
                    className="btn btn-success"
                    title="Approve Comment"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <div className="spinner-small"></div>
                        {t("approving")}
                      </>
                    ) : (
                      <>
                        <Check size={16} /> {t("approve")}
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => deleteComment(comment._id)}
                    className="btn btn-danger"
                    title="Delete Comment"
                    disabled={isLoading}
                  >
                    <Trash2 size={16} /> {t("delete")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Approved Comments Section */}
      <div className="admin-section">
        <h3>{t("approved")} ({approvedComments.length})</h3>
        {approvedComments.length === 0 ? (
          <p className="no-comments">{t("noApprovedComments")}</p>
        ) : (
          <div className="comments-list">
            {approvedComments.map((comment) => (
              <div key={comment._id} className="comment-item admin-comment approved">
                <div className="comment-header">
                  {comment.userId?.photo ? (
                    <img
                      src={comment.userId.photo || "/placeholder.svg"}
                      alt={comment.userId.name}
                      className="comment-avatar"
                    />
                  ) : (
                    <div className="comment-avatar">{comment.userId?.name?.charAt(0).toUpperCase() || "U"}</div>
                  )}
                  <div className="comment-meta">
                    <p className="comment-name">{comment.userId?.name || comment.name}</p>
                    <p className="comment-email">{comment.userId?.email || comment.email}</p>
                    <p className="comment-date">{new Date(comment.timestamp || comment.date).toLocaleString()}</p>
                  </div>
                  <span className="approved-badge">{t("approved")}</span>
                </div>
                <p className="comment-text">{comment.text}</p>
                <div className="comment-actions">
                  <button
                    onClick={() => deleteComment(comment._id)}
                    className="btn btn-danger"
                    title="Delete Comment"
                    disabled={isLoading}
                  >
                    <Trash2 size={16} /> {t("delete")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )

  // 🔐 Admin Login Modal
  const AdminLoginModal = () => (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{t("adminLogin")}</h2>
          <button onClick={() => setShowAdminLogin(false)} className="close-btn">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleAdminLogin} className="admin-login-form">
          <div className="form-group">
            <label htmlFor="username">{t("username")}</label>
            <input
              type="text"
              id="username"
              value={adminUsername}
              onChange={(e) => setAdminUsername(e.target.value)}
              required
              dir="auto"
              lang={language}
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">{t("password")}</label>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                required
                dir="auto"
                lang={language}
                autoComplete="current-password"
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            {t("loginAsAdmin")}
          </button>
        </form>
      </div>
    </div>
  )

  // إذا كان الـ Admin مسجل دخول، اعرض الـ Admin Panel فقط
  if (isAdmin) {
    return (
      <div className={`app ${isDark ? "dark" : "light"}`}>
        <AdminPanel />
      </div>
    )
  }

  return (
    <div className={`app ${isDark ? "dark" : "light"}`}>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => window.location.reload()} style={{cursor: 'pointer'}}>
            <div className="logo-animated">
              <img src="\photo_6035129238383430552_w.jpg" alt="Younes Dev Logo" className="logo-image" />
            </div>
            <span className="logo-text">Younes Dev</span>
          </div>
          <div className="nav-links">
            <a href="#about" className="nav-link">
              {t("about")}
            </a>
            <a href="#services" className="nav-link">
              {t("services")}
            </a>
            <a href="#testimonials" className="nav-link">
              {t("testimonials")}
            </a>
            <a href="#contact" className="nav-link">
              {t("contact")}
            </a>
            <button className="language-toggle" onClick={toggleLanguage} aria-label="Toggle language">
              <Globe size={20} />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
            <button className="theme-toggle" onClick={() => setIsDark(!isDark)} aria-label="Toggle dark mode">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      
      {error && <div className="error-message global-message">{error}</div>}
      {success && <div className="success-message global-message">{success}</div>}

      
      {showAdminLogin && <AdminLoginModal />}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-logo-container">
            <img src="\photo_6035129238383430552_w.jpg" alt="Younes Dev" className="hero-logo" />
          </div>
          <h1 className="hero-title">{t("heroTitle")}</h1>
          <p className="hero-subtitle">{t("heroSubtitle")}</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">
              {t("getStarted")}
            </a>
            <a href="#services" className="btn btn-secondary">
              {t("learnMore")}
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">{t("aboutTitle")}</h2>
          <div className="about-content">
            <div className="about-text">
              <div className="markdown-content" 
                   dangerouslySetInnerHTML={{ 
                     __html: t("aboutText1").replace(/\n/g, '<br/>')
                   }} 
              />
              <p>{t("aboutText2")}</p>
              <div className="tech-stack">
                <h3>{t("techStack")}</h3>
                <div className="tech-items">
                  <span className="tech-item">React</span>
                  <span className="tech-item">Node.js</span>
                  <span className="tech-item">MongoDB</span>
                  <span className="tech-item">JavaScript</span>
                  <span className="tech-item">CSS3</span>
                  <span className="tech-item">REST APIs</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">{t("servicesTitle")}</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🚀</div>
              <h3>{t("service1Title")}</h3>
              <p>{t("service1Desc")}</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎨</div>
              <h3>{t("service2Title")}</h3>
              <p>{t("service2Desc")}</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔒</div>
              <h3>{t("service3Title")}</h3>
              <p>{t("service3Desc")}</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💡</div>
              <h3>{t("service4Title")}</h3>
              <p>{t("service4Desc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <h2 className="section-title">{t("testimonialsTitle")}</h2>
          <p className="section-subtitle">{t("testimonialsSubtitle")}</p>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">{t("testimonial1")}</p>
              <div className="testimonial-author">
                <div className="author-avatar">AC</div>
                <div>
                  <p className="author-name">Ahmed Client</p>
                  <p className="author-role">E-commerce Business Owner</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">{t("testimonial2")}</p>
              <div className="testimonial-author">
                <div className="author-avatar">SM</div>
                <div>
                  <p className="author-name">Sarah Martinez</p>
                  <p className="author-role">Startup Founder</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">{t("testimonial3")}</p>
              <div className="testimonial-author">
                <div className="author-avatar">JK</div>
                <div>
                  <p className="author-name">James Kim</p>
                  <p className="author-role">Tech Company Manager</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comments Section */}
      <section className="comments-section">
        <div className="container">
          <h2 className="section-title">{t("commentsTitle")}</h2>

          {!isLoggedIn ? (
            <div className="login-prompt">
              <p>{t("signInPrompt")}</p>
              <button className="btn btn-primary" onClick={handleGoogleLogin}>
                Sign in with Google
              </button>
            </div>
          ) : (
            <div className="comment-form-wrapper">
              <div className="user-info">
                <div className="user-details">
                  {userPhoto ? (
                    <img src={userPhoto || "/placeholder.svg"} alt={userName} className="user-avatar" />
                  ) : (
                    <div className="user-avatar-fallback">{userName.charAt(0).toUpperCase()}</div>
                  )}
                  <p>
                    {t("loggedInAs")} <strong>{userName}</strong>
                  </p>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                  {t("logout")}
                </button>
              </div>
              <form onSubmit={handleCommentSubmit} className="comment-form">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder={t("shareThoughts")}
                  className="comment-input"
                  rows="4"
                  required
                  disabled={isLoading}
                />
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <div className="spinner"></div>
                      {t("posting")}
                    </>
                  ) : (
                    <>
                      <Send size={18} /> {t("postComment")}
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          <div className="comments-list">
            {comments.length === 0 ? (
              <p className="no-comments">{t("noComments")}</p>
            ) : (
              comments.map((comment) => (
                <div key={comment._id || comment.id} className="comment-item">
                  <div className="comment-header">
                    {comment.userId?.photo ? (
                      <img
                        src={comment.userId.photo || "/placeholder.svg"}
                        alt={comment.userId.name}
                        className="comment-avatar"
                      />
                    ) : (
                      <div className="comment-avatar">{comment.userId?.name?.charAt(0).toUpperCase() || "U"}</div>
                    )}
                    <div className="comment-meta">
                      <p className="comment-name">{comment.userId?.name || comment.name}</p>
                      <p className="comment-date">{new Date(comment.timestamp || comment.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">{t("contactTitle")}</h2>
          <p className="section-subtitle">{t("contactSubtitle")}</p>

          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={24} className="contact-icon" />
                <div>
                  <h3>{t("email")}</h3>
                  <a href="mailto:ghassenyounes89@gmail.com">ghassenyounes89@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <Phone size={24} className="contact-icon" />
                <div>
                  <h3>{t("phone")}</h3>
                  <a href="tel:+213775818782">+213775 818 782</a>
                </div>
              </div>
              <div className="contact-item">
                <MessageCircle size={24} className="contact-icon" />
                <div>
                  <h3>{t("whatsapp")}</h3>
                  <a href="https://wa.me/213775818782" target="_blank" rel="noopener noreferrer">
                    {t("chatWhatsapp")}
                  </a>
                </div>
              </div>
            </div>

            <div className="social-links">
              <h3>{t("followMe")}</h3>
              <div className="social-icons">
                <a
                  href="https://github.com/ghassenyounes89-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="GitHub"
                >
                  <Github size={28} />
                </a>
                <a
                  href="https://www.linkedin.com/in/ghassen-boutelba-522050392"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="LinkedIn"
                >
                  <Linkedin size={28} />
                </a>
                <a
                  href="https://www.instagram.com/younes_dev_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="Instagram"
                >
                  <Instagram size={28} />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  title="TikTok"
                >
                  <MessageCircle size={28} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Younes Dev. {t("rights")}</p>
          
        </div>
      </footer>
    </div>
  )
}

export default App