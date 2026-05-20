import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, GraduationCap, Phone, MapPin, Mail, ChevronRight, MessageSquare, Facebook, Twitter, Instagram, Youtube, UserCheck, Trophy, Map, Calendar, Calculator, Monitor, BookOpen, PenTool, Database, Cpu, Layout, Car, Settings, CheckCircle, Search, ArrowRight, User, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';

// --- Components ---

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-brand-gold z-50 origin-left"
      style={{ scaleX }}
    />
  );
};

const Navbar = ({ isDark, toggleTheme, onEnrollClick }: { isDark: boolean, toggleTheme: () => void, onEnrollClick: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Programs', href: '#programs' },
    { name: 'Admissions', href: '#admissions' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="editorial-header">
      <div className="container mx-auto px-4 flex justify-between items-center w-full">
        <div className="flex items-center gap-2">
          <img 
            src="https://res.cloudinary.com/dysfuy1yx/image/upload/v1767566557/CSI-LOGO_hj5xsn.jpg" 
            alt="CSI VTI Logo" 
            className="h-10 w-auto object-contain rounded-md shadow-md" 
          />
        </div>

        <div className="hidden md:flex items-center gap-10 font-bold text-xs uppercase tracking-widest text-slate-900/95">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-brand-green transition-colors">{link.name}</a>
          ))}
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-800">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#admission" onClick={onEnrollClick} className="btn-editorial-primary">Enroll Now</a>
        </div>

        <div className="md:hidden flex items-center gap-4 text-slate-900">
          <button onClick={toggleTheme} className="p-1 hover:bg-slate-100 rounded-full transition-colors text-slate-850">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-1 hover:bg-slate-100 rounded-full transition-colors text-slate-850">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 shadow-xl p-6 flex flex-col gap-6 border-t border-slate-100 dark:border-slate-800 z-50 text-slate-900 dark:text-white"
          >
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold uppercase tracking-widest hover:text-brand-green transition-colors">{link.name}</a>
            ))}
            <a href="#admission" onClick={() => { setIsMobileMenuOpen(false); onEnrollClick(); }} className="btn-editorial-primary text-center">Enroll Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const SocialSidebar = () => {
  return (
    <div className="social-sidebar hidden lg:flex">
      <a 
        href="https://www.facebook.com/share/18tj4GZxgF/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="social-icon-btn bg-[#3b5998] hover:bg-[#3b5998]/90 rounded-l-md shadow-lg"
      >
        <Facebook size={18} />
      </a>
    </div>
  );
};

const Hero = ({ onEnrollClick }: { onEnrollClick: () => void }) => {
  return (
    <section id="home" className="hero-editorial pt-20 overflow-hidden relative">
      <div className="absolute inset-0 z-0 select-none">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/85 via-brand-dark/70 to-brand-dark/20 z-10 pointer-events-none" />
        <motion.img 
          animate={{ scale: [1.02, 1.08, 1.02] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          src="https://res.cloudinary.com/dysfuy1yx/image/upload/v1779227505/mszrdnyhs3lqy3fon1zq.jpg" 
          alt="Hero background" 
          className="w-full h-full object-cover opacity-85"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-0.5 w-12 bg-brand-accent"></div>
            <span className="text-brand-accent font-black uppercase tracking-widest text-sm">EMPOWERING YOUR FUTURE</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-black leading-[1.1] mb-6">
            Learn Tech Skills <br />
            For <span className="text-brand-accent">Career Growth</span>
          </h1>
          
          <div className="inline-flex items-center gap-2 bg-brand-accent/20 border border-brand-accent/40 text-brand-accent px-4 py-2 rounded-full text-xs md:text-sm font-black uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
            AI • Web Design • Digital Skills
          </div>

          <p className="text-lg opacity-90 max-w-xl mb-10 font-medium leading-relaxed">
            Practical technology training for students, workers, and future professionals.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#admission" onClick={onEnrollClick} className="btn-editorial-accent py-4 px-10 flex items-center gap-2">
              <User size={18} />
              Enroll Now
            </a>
            <a href="#programs" className="btn-editorial-white py-4 px-10 flex items-center gap-2">
              <Search size={18} />
              Explore Programs
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden lg:flex justify-end"
        >
          <div className="relative">
            <div className="w-[450px] h-[450px] rounded-full overflow-hidden border-8 border-white/10 relative z-10 shadow-2xl">
              <motion.img 
                whileHover={{ scale: 1.08, rotate: 1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 350, damping: 15 }}
                src="https://res.cloudinary.com/dew5uptfr/image/upload/v1779281051/home_sjanbe.jpg" 
                alt="Student smiling" 
                className="w-full h-full object-cover cursor-pointer"
              />
            </div>
            {/* Decorative dots */}
            <div className="absolute -bottom-10 -left-10 grid grid-cols-5 gap-4 opacity-30">
              {[...Array(25)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-white rounded-full"></div>
              ))}
            </div>
            {/* Circular badge */}
            <div className="absolute -top-5 -right-5 w-32 h-32 bg-brand-accent rounded-full flex flex-col items-center justify-center text-brand-dark p-4 text-center shadow-xl z-20 font-black animate-pulse">
              <div className="text-xs uppercase leading-none">Established</div>
              <div className="text-2xl">2011</div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 right-10 md:right-32 bg-brand-danger text-white py-5 px-10 rounded-t-2xl font-black text-sm tracking-widest shadow-[0_-10px_30px_rgba(0,0,0,0.3)] z-30 flex items-center gap-3">
        <Monitor size={20} />
        A FREE COMPUTER UPON REGISTRATION!
      </div>
    </section>
  );
};

const StatsSection = () => {
  const stats = [
    { label: 'ICT Graduates', value: '6000+', icon: <Monitor /> },
    { label: 'Driving Graduates', value: '3000+', icon: <Car /> },
    { label: 'Counties Reached', value: '10+', icon: <Map /> },
    { label: 'Year Established', value: '2011', icon: <Trophy /> },
  ];

  return (
    <div className="stats-editorial-grid">
      {stats.map((stat, i) => (
        <div key={i} className="stat-editorial-item">
          <div className="stat-val font-display text-3xl font-black text-brand-green">{stat.value}</div>
          <div className="stat-label text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-1">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};const About = ({ onEnrollClick }: { onEnrollClick: () => void }) => {
  return (
    <section id="about" className="py-24 bg-brand-dark text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="curved-image-container before:border-l-brand-accent before:border-b-brand-accent"
          >
            <div className="relative z-10 w-full aspect-square md:aspect-[4/3] rounded-[40px] overflow-hidden border-8 border-brand-dark dark:border-slate-800 shadow-2xl">
              <img 
                src="https://res.cloudinary.com/dysfuy1yx/image/upload/v1767499147/ces-one_gg7ndq.jpg" 
                alt="Students working" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-accent/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-accent font-black text-4xl mb-4 font-display">About Us</h2>
            <div className="w-20 h-1 bg-brand-accent mb-10"></div>
            
            <div className="space-y-6 text-lg tracking-tight leading-relaxed text-white">
              <p className="text-white/90">
                Welcome to CSI Vocational & Technical Institute, a premier technical academy accredited by the Ministry of Education in Liberia. Our institute is dedicated to shaping tech leaders of tomorrow, delivering exceptional hands-on training in various fields of technology.
              </p>
              <p className="text-white/90">
                At CSI, our vision is to build Liberia's most powerful pipeline of tech leaders, innovators, and globally competitive digital creators. Our mission is to equip individuals with in-demand tech skills, real-word experience, and the confidence to build, innovate, and compete on a global scale.
              </p>
              <p className="font-bold border-l-4 border-brand-accent pl-6 py-2 text-white italic">
                "To train youth, middle ages and older people in the field of technology and other vocations, so as to have value in the present and hope for the future."
              </p>
            </div>
            
            <div className="mt-12">
              <a href="#admission" onClick={onEnrollClick} className="btn-white py-4 px-10 text-brand-dark font-black hover:bg-brand-accent hover:text-brand-dark transition-all rounded inline-block text-sm uppercase tracking-wide">View More</a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
;

const ProgramCard = ({ title, items, duration, type, icon }: any) => {
  return (
    <div className="program-card-editorial">
      <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-brand-green mb-4 text-2xl">
        {icon}
      </div>
      <h3 className="text-lg font-bold mb-2 font-display">{title}</h3>
      <p className="text-[12px] opacity-70 mb-4 line-clamp-2">Comprehensive training with professional instructors and modern systems.</p>
      
      <div className="text-[11px] font-bold text-brand-green flex justify-between items-center border-t border-slate-50 pt-4 mt-auto">
        <span className="uppercase tracking-widest">{duration}</span>
        <span className="flex items-center gap-1 cursor-pointer hover:underline">View Details <ArrowRight size={12} /></span>
      </div>
    </div>
  );
};

const Programs = ({ onEnrollClick }: { onEnrollClick: () => void }) => {
  const [filter, setFilter] = useState('All');
  
  const allPrograms = [
    {
      title: "Proficiency I",
      items: ["Intro to Computer", "Professional Typing", "Windows OS", "MS Word", "PowerPoint"],
      duration: "3 Months",
      type: "Certificate",
      icon: <Monitor />,
      category: "Computer"
    },
    {
      title: "Proficiency II",
      items: ["MS Publisher", "MS Excel", "Internet Skills", "Basic Installation"],
      duration: "3 Months",
      type: "Certificate",
      icon: <Layout />,
      category: "Computer"
    },
    {
      title: "Graphic Design",
      items: ["Adobe Photoshop", "CorelDraw", "Digital Arts", "Branding"],
      duration: "4 Months",
      type: "Diploma",
      icon: <PenTool />,
      category: "Design"
    },
    {
      title: "Database Admin",
      items: ["MS Access", "SQL", "QuickBooks", "Data entry"],
      duration: "4 Months",
      type: "Diploma",
      icon: <Database />,
      category: "Development"
    },
    {
      title: "TVET Diploma ICT",
      items: ["Computer Hardware", "Troubleshooting", "Installation", "System Maintenance"],
      duration: "6 Months",
      type: "Advanced Diploma",
      icon: <Cpu />,
      category: "Engineering"
    },
    {
      title: "Architecture",
      items: ["AutoCAD", "Revit", "3D Modeling", "Building Design"],
      duration: "6 Months",
      type: "Professional",
      icon: <BookOpen />,
      category: "Engineering"
    },
    {
      title: "Web Design",
      items: ["HTML5 / CSS3", "Modern Layouts", "Responsive Design", "Portfolio Building"],
      duration: "4 Months",
      type: "Professional",
      icon: <Layout />,
      category: "Development"
    },
    {
      title: "Driving Dept",
      items: ["Professional Driving", "Road Safety", "Vehicle Maintenance", "Traffic Rules"],
      duration: "2 Months",
      type: "Licensing",
      icon: <Car />,
      category: "Vocational"
    }
  ];

  const categories = ['All', 'Computer', 'Design', 'Development', 'Engineering', 'Vocational'];
  const filteredPrograms = filter === 'All' ? allPrograms : allPrograms.filter(p => p.category === filter);

  return (
    <section id="programs" className="section-padding">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-green font-bold uppercase tracking-widest text-sm mb-4"
          >
            Our Educational Programs
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Unlock Your <span className="text-brand-green">Potential</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-300 font-bold uppercase tracking-wider max-w-2xl mx-auto"
          >
            Computer, Design, Development, Engineering, Vocational
          </motion.p>
          
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-brand-green text-white shadow-lg' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredPrograms.map((prog, i) => (
              <motion.div
                key={prog.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProgramCard {...prog} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 bg-brand-green rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 -mr-32 -mt-32 rounded-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-gold/10 -ml-16 -mb-16 rounded-full" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 justify-between">
            <div className="max-w-2xl">
              <span className="inline-block bg-brand-gold text-brand-black text-xs font-bold uppercase py-1 px-4 rounded-full mb-4">Limited Offer</span>
              <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">A Free Computer Upon Registration</h3>
              <p className="text-xl opacity-90">Get a high-performance computer for your studies when you register and pay 50% of your tuition upfront.</p>
            </div>
            <a href="#admission" onClick={onEnrollClick} className="btn-editorial-accent px-10 py-5 text-xl font-bold whitespace-nowrap shadow-xl">Register Now</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Admission = ({ showForm, setShowForm }: { showForm: boolean, setShowForm: React.Dispatch<React.SetStateAction<boolean>> }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [gender, setGender] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  const courses = [
    "Computer Proficiency",
    "Graphic Design",
    "Database Administration",
    "TVET Diploma ICT",
    "Architecture",
    "Web Design",
    "Driving Dept"
  ];

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCourseToggle = (course: string) => {
    setSelectedCourses(prev => {
      if (prev.includes(course)) {
        return prev.filter(c => c !== course);
      } else {
        return [...prev, course];
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }
    if (!contact.trim()) {
      alert("Please enter your contact details (Phone/WhatsApp)");
      return;
    }
    if (!gender) {
      alert("Please select your gender");
      return;
    }
    if (selectedCourses.length === 0) {
      alert("Please select at least one course of interest");
      return;
    }

    const message = `🚀 *New Student Registration - CSI Institute* 🚀\n\n-----------------------------------\n✍️ *Name:* ${name}\n📞 *Contact/WhatsApp:* ${contact}\n🚻 *Gender:* ${gender}\n📸 *Photo:* ${photo ? 'Attached to application' : 'No photo'}\n\n📚 *Courses Interested In:*\n${selectedCourses.map(c => `• ${c}`).join('\n')}\n-----------------------------------\n\n💡 _Hello CSI Admissions, I am interested in registering for the course(s) listed above. Please guide me on my next steps!_`;

    const whatsappUrl = `https://wa.me/231775739608?text=${encodeURIComponent(message)}`;
    
    // Smooth submit feedback
    setIsSubmitSuccess(true);
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitSuccess(false);
    }, 1200);
  };

  return (
    <section id="admissions" className="py-24 bg-slate-50 dark:bg-slate-900/40 relative">
      <div id="admission" className="absolute -top-20"></div>
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Admission details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-brand-accent font-black uppercase tracking-widest text-sm mb-3 block">Admissions</span>
              <h2 className="text-4xl md:text-5xl font-display font-black leading-tight text-slate-900 dark:text-white mb-6">
                Start Your <span className="text-brand-green">Tech Journey</span> Today
              </h2>
              <p className="text-lg opacity-80 leading-relaxed">
                Take the leap and register for our accredited practical programs. Complete the registration form on the right, upload your photo, select the courses you are interested in, and submit your application instantly over WhatsApp.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { step: "01", title: "Fill the Form", text: "Fill in your name, contact details, gender, and upload a profile photo." },
                { step: "02", title: "Choose Your Path", text: "Select one or more courses you would like to register for." },
                { step: "03", title: "Submit to WhatsApp", text: "Your customized enrollment details will be styled and sent directly to our Admissions representative via WhatsApp message." },
                { step: "04", title: "Get Your Free Computer", text: "Pay 50% of your tuition upfront and secure a high performance computer absolutely free!" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group items-start">
                  <div className="text-3xl font-display font-black text-brand-green/30 dark:text-slate-800 group-hover:text-brand-green transition-colors leading-none pt-1">{item.step}</div>
                  <div>
                    <h4 className="text-md font-bold mb-1">{item.title}</h4>
                    <p className="opacity-70 text-xs">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Special Training / Free computer offer reminder card */}
            <div className="bg-brand-black text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-10 font-black text-7xl select-none leading-none -mb-3">FREE</div>
              <h3 className="text-xl font-black mb-3 text-brand-accent flex items-center gap-2">
                <Monitor className="text-brand-accent animate-pulse" size={20} />
                REGISTRATION INCENTIVE
              </h3>
              <p className="text-sm opacity-85 leading-relaxed">
                Secure your spot and receive a <strong>FREE COMPUTER FOR YOUR STUDIES</strong> with a 50% upfront tuition deposit! Easy installment options available.
              </p>
            </div>
          </div>

          {/* Right Column: Stunning Interactive Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!showForm ? (
                <motion.div
                  key="invitation-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 dark:border-slate-700/50 relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-48 h-48 bg-brand-green/5 rounded-full blur-3xl -z-10" />
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-3xl -z-10" />
                  
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-ping" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-brand-green font-mono">Academic Intake Open</span>
                      </div>
                      <span className="bg-brand-accent/10 text-brand-accent font-black text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full">Reserve Seat</span>
                    </div>

                    <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight font-display text-slate-900 dark:text-white mb-4 leading-tight">
                      CSI Technical <br/>
                      <span className="text-brand-accent">Application Portal</span>
                    </h3>

                    <p className="text-slate-600 dark:text-slate-300 text-sm mb-8 leading-relaxed">
                      Begin your professional training in Liberia's most equipped Vocational and Technical academy. Secure high-level certifications and earn your place in the global digital economy.
                    </p>

                    {/* Features list */}
                    <div className="space-y-4 mb-10">
                      {[
                        { title: "Quick Setup", desc: "No registration login required. Fill details and secure slot instantly." },
                        { title: "Direct WhatsApp Line", desc: "Instantly delivers formatted request to admissions desk." },
                        { title: "Incentive Qualification", desc: "Locks in eligibility for your free laptop/computer studies package." }
                      ].map((feat, idx) => (
                        <div key={idx} className="flex gap-3 items-start">
                          <CheckCircle size={18} className="text-brand-green shrink-0 mt-0.5" />
                          <div>
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm leading-tight">{feat.title}</h5>
                            <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">{feat.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowForm(true)}
                      className="w-full bg-brand-green text-white hover:bg-brand-green/95 py-5 px-8 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-brand-green/20"
                    >
                      <UserCheck size={20} />
                      Start Registration Now
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="application-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white dark:bg-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 dark:border-slate-700/50"
                >
                  <div className="border-b border-slate-100 dark:border-slate-700/50 pb-6 mb-8 flex justify-between items-center flex-wrap gap-4">
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="text-xs font-black text-slate-400 hover:text-brand-green mb-2.5 flex items-center gap-1.5 transition-colors group uppercase tracking-wider"
                      >
                        <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform stroke-[2.5]" />
                        Back to overview
                      </button>
                      <h3 className="text-2xl font-black uppercase tracking-tight font-display text-slate-900 dark:text-white">Online Application Form</h3>
                      <p className="text-xs opacity-70 mt-1">Submit directly to admissions over WhatsApp</p>
                    </div>
                    <div className="text-right">
                      <span className="bg-brand-green/10 text-brand-green font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full inline-block">Online Intake Open</span>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    
                    {/* Photo upload and name/gender side-by-side layout */}
                    <div className="grid md:grid-cols-12 gap-6 items-center">
                      
                      {/* Photo Upload Zone */}
                      <div className="md:col-span-4 flex flex-col items-center">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2 block text-center">Profile Photo</label>
                        <div className="relative group w-28 h-28 rounded-full border-4 border-dashed border-slate-200 dark:border-slate-700 hover:border-brand-green bg-slate-50 dark:bg-slate-900/50 flex flex-col items-center justify-center overflow-hidden cursor-pointer transition-colors shadow-inner">
                          {photo ? (
                            <>
                              <img src={photo} alt="Student Preview" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-bold">
                                <User size={16} />
                                <span>Change Photo</span>
                              </div>
                            </>
                          ) : (
                            <div className="text-center p-2 flex flex-col items-center">
                              <User size={32} className="text-slate-400 group-hover:text-brand-green transition-colors" />
                              <span className="text-[9px] font-semibold text-slate-400 mt-1 group-hover:text-brand-green">Upload Photo</span>
                            </div>
                          )}
                          <input 
                            type="file" 
                            accept="image/*" 
                            onChange={handlePhotoChange} 
                            className="absolute inset-0 opacity-0 cursor-pointer" 
                          />
                        </div>
                      </div>

                      {/* Basic text fields */}
                      <div className="md:col-span-8 space-y-4">
                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1.5 block">Full Name <span className="text-brand-danger">*</span></label>
                          <input 
                            type="text" 
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Samuel K. Johnson" 
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-green/50 text-sm font-medium transition-shadow" 
                          />
                        </div>

                        <div>
                          <label className="text-xs font-bold uppercase tracking-wider opacity-70 mb-1.5 block">Contact Number (Phone/WhatsApp) <span className="text-brand-danger">*</span></label>
                          <input 
                            type="tel" 
                            required
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            placeholder="e.g. +231-775-739-608" 
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-green/50 text-sm font-medium transition-shadow" 
                          />
                        </div>
                      </div>

                    </div>

                    {/* Gender Select Grid */}
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider opacity-70 mb-2 block">Gender <span className="text-brand-danger">*</span></label>
                      <div className="grid grid-cols-3 gap-3">
                        {['Male', 'Female', 'Prefer not to say'].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGender(g)}
                            className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 ${gender === g ? 'bg-brand-green text-white border-brand-green shadow-lg shadow-brand-green/20 scale-[1.02]' : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 opacity-80'}`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Courses checkboxes selection */}
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <label className="text-xs font-bold uppercase tracking-wider opacity-70">Courses of Interest <span className="text-brand-danger">*</span></label>
                        <span className="text-[10px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded-full font-bold">{selectedCourses.length} Selected</span>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1 pb-1 scrollbar-thin">
                        {courses.map((course) => {
                          const isSelected = selectedCourses.includes(course);
                          return (
                            <button
                              key={course}
                              type="button"
                              onClick={() => handleCourseToggle(course)}
                              className={`p-3 rounded-xl border text-left text-sm font-medium transition-all duration-200 flex items-center justify-between gap-3 group/item ${isSelected ? 'bg-brand-accent/10 border-brand-accent' : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
                            >
                              <span className={`${isSelected ? 'text-brand-accent font-bold' : 'opacity-80'}`}>{course}</span>
                              <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors shrink-0 ${isSelected ? 'bg-brand-accent border-brand-accent text-brand-dark' : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800'}`}>
                                {isSelected && <CheckCircle size={14} className="stroke-[3]" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Terms disclaimer */}
                    <p className="text-[11px] opacity-65 italic text-center leading-relaxed">
                      Upon submission, you will be directed to WhatsApp with your compiled application to chat directly with our Admissions representative. No login required.
                    </p>

                    {/* Submit button */}
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      type="submit"
                      className={`w-full py-4 px-6 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-brand-green/20 transition-all ${isSubmitSuccess ? 'bg-[#25D366] text-white shadow-[#25D366]/30' : 'bg-brand-green text-white hover:bg-brand-green/90'}`}
                    >
                      {isSubmitSuccess ? (
                        <>
                          <CheckCircle className="animate-bounce" size={18} />
                          Opening WhatsApp Application...
                        </>
                      ) : (
                        <>
                          <Phone size={18} />
                          Secure Slot & Submit via WhatsApp
                        </>
                      )}
                    </motion.button>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

const AssociateDegree = () => {
  return (
    <section className="bg-brand-dark py-12 text-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        <div className="vision-banner">
          <strong className="text-brand-accent tracking-tighter mb-1">Vision 2027 - Coming Soon</strong>
          <span className="text-lg font-display font-bold">Associate of Science in Computer Science</span>
          <p className="opacity-60 text-xs mt-2 uppercase tracking-widest font-semibold flex flex-wrap gap-4">
            <span>• Programming</span>
            <span>• Database Systems</span>
            <span>• Networking</span>
            <span>• Software Engineering</span>
          </p>
        </div>

        <div className="flex items-center gap-4 border-l border-white/10 pl-10">
          <div className="w-12 h-12 bg-slate-800 rounded-full border-2 border-brand-accent overflow-hidden">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="font-bold text-sm">Pst. Timothy W. Sackor Jr.</div>
            <div className="text-[10px] uppercase tracking-widest text-brand-accent font-bold">Founder & President</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    { url: "https://res.cloudinary.com/dew5uptfr/image/upload/v1779281050/lab_rnvzvi.jpg", title: "Computer Lab" },
    { url: "https://res.cloudinary.com/dew5uptfr/image/upload/v1779281050/group_wqf8x0.jpg", title: "Group Session" },
    { url: "https://res.cloudinary.com/dew5uptfr/image/upload/v1779281050/instructor_rmthzz.jpg", title: "Instructor Session" },
    { url: "https://res.cloudinary.com/dew5uptfr/image/upload/v1779281049/graduation_jyt4ji.jpg", title: "Graduation" },
    { url: "https://res.cloudinary.com/dew5uptfr/image/upload/v1779281051/art_aaulyo.jpg", title: "Creative Work" },
    { url: "https://res.cloudinary.com/dew5uptfr/image/upload/v1779281050/lab2_xoewqj.jpg", title: "Practical Training" },
  ];

  return (
    <section id="gallery" className="section-padding">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Life at <span className="text-brand-green">CSI Institute</span></h2>
          <p className="opacity-70 max-w-xl mx-auto">Explore our vibrant campus life, modern facilities, and memorable graduation moments.</p>
        </div>
        
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden group cursor-pointer"
            >
              <img src={img.url} alt={img.title} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-brand-green/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-white font-bold text-xl">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseCSI = () => {
  const points = [
    "Internationally Accredited Tech School",
    "Conducive learning environment",
    "Highly experienced & certified instructors",
    "Project based learning",
    "Career mentorship to land your dream job",
    "Guaranteed Tech internship placement",
    "Internationally Recognized certificate",
  ];

  return (
    <section className="bg-brand-dark py-24 text-white overflow-hidden relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <h2 className="text-4xl md:text-5xl font-display font-black leading-tight">
              Transform your Future with the <span className="text-brand-accent">Right Career Path</span>
            </h2>
            <p className="text-lg opacity-70">
              Get world-class insights and mentorship from CSI Instructors with extensive industry experience, ensuring that our students are well-prepared to secure high-paying jobs in the tech market.
            </p>
            
            <h3 className="text-2xl font-bold mt-4 font-display uppercase tracking-widest text-brand-accent">Why Us</h3>
            <div className="space-y-4">
              {points.map((p, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-6 h-6 rounded-full border border-brand-accent flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-dark transition-all">
                    <ChevronRight size={14} />
                  </div>
                  <span className="font-medium opacity-90">{p}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10 border-4 border-white/5">
              <img 
                src="https://plus.unsplash.com/premium_photo-1663047249302-39f5bccf729e?q=80&w=2070&auto=format&fit=crop" 
                alt="Tech success" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-green/20 rounded-full blur-[100px] -z-0"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Marcus Kamara",
      role: "Graphic Designer",
      stars: 5,
      content: "Highly recommend to those who desire to kickstart career in Tech. This skill helped me navigate the industry with optimum productivity.",
      image: "https://res.cloudinary.com/dysfuy1yx/image/upload/v1767499147/ces-one_gg7ndq.jpg"
    },
    {
      name: "Satta Flomo",
      role: "ICT Specialist",
      stars: 5,
      content: "This is my review concerning CSI Academy, without any reservation it's the best institute with topnotch and excellent tutors. I was privilege to study here.",
      image: "https://res.cloudinary.com/dysfuy1yx/image/upload/v1767499147/ces-one_gg7ndq.jpg"
    },
    {
      name: "James Wolloh",
      role: "Database Admin",
      stars: 5,
      content: "WOW, it's wonderful learning in this academy. I turn me into a 'Guru' in Database Administration and I am very confident in my skill.",
      image: "https://res.cloudinary.com/dysfuy1yx/image/upload/v1767499147/ces-one_gg7ndq.jpg"
    }
  ];

  return (
    <section className="py-32 bg-brand-dark text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-20 z-0">
        <motion.img 
          animate={{ scale: [1, 1.05, 1], y: [0, -10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          src="https://res.cloudinary.com/dysfuy1yx/image/upload/v1779227505/mszrdnyhs3lqy3fon1zq.jpg" 
          className="w-full h-full object-cover" 
          alt="Testimonials background"
        />
        <div className="absolute inset-0 bg-brand-dark/70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-24">
          <p className="text-brand-accent font-bold uppercase tracking-widest text-sm mb-4">Testimonials</p>
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight underline decoration-brand-accent decoration-4 underline-offset-8">What They Say About Us</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12 pt-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="testimonial-card group hover:shadow-2xl transition-all"
            >
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 z-10 w-24 h-24 rounded-full overflow-hidden border-4 border-brand-accent shadow-xl bg-brand-dark">
                <motion.img 
                  whileHover={{ scale: 1.18, rotate: 4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  src={t.image} 
                  alt={t.name} 
                  className="w-full h-full object-cover cursor-pointer" 
                />
              </div>
              <div className="text-center mt-8">
                <h4 className="font-black text-xl mb-1 uppercase tracking-tight">{t.name}</h4>
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(t.stars)].map((_, j) => (
                    <Trophy key={j} size={14} className="text-brand-accent fill-brand-accent" />
                  ))}
                </div>
                <p className="text-sm opacity-80 leading-relaxed font-medium italic">"{t.content}"</p>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-4xl text-brand-accent opacity-20 font-serif">“</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="relative bg-slate-100 dark:bg-slate-950/70 overflow-hidden py-4">
      {/* Background Section Image with slightly increased visibility */}
      <div className="absolute inset-0 opacity-25 z-0 pointer-events-none select-none">
        <motion.img 
          animate={{ scale: [1.03, 1.0, 1.03] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          src="https://res.cloudinary.com/dysfuy1yx/image/upload/v1779227505/mszrdnyhs3lqy3fon1zq.jpg" 
          className="w-full h-full object-cover filter blur-[1px]" 
          alt="Contact Section Background"
        />
        <div className="absolute inset-0 bg-slate-100/30 dark:bg-slate-900/50" />
      </div>

      {/* Banner */}
      <div className="relative h-64 overflow-hidden flex flex-col items-center justify-center text-white z-10 mx-4 my-6 rounded-3xl shadow-xl">
        <div className="absolute inset-0 bg-black/45 z-10" />
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 6 }}
          src="https://res.cloudinary.com/dysfuy1yx/image/upload/v1779227505/mszrdnyhs3lqy3fon1zq.jpg" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Contact Us banner"
        />
        <div className="relative z-20 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black mb-4 uppercase tracking-tighter shadow-sm">Contact Us</h2>
          <div className="text-xs uppercase font-bold tracking-widest opacity-90 bg-brand-green px-4 py-1.5 rounded-full inline-block">Home / Contact Us</div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-16 relative z-20 mb-24 pb-12">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <MapPin size={40} className="text-brand-accent" />, title: "Address", content: "Liberia: 16A South Ajagungbade Ave, Monrovia\nUSA: 30 N Gould St, STE R Sheridan, WY 82801" },
            { icon: <Phone size={40} className="text-brand-accent" />, title: "Phone Number", content: "(+231) 775-739-608\n(+231) 887-369-730" },
            { icon: <Mail size={40} className="text-brand-accent" />, title: "Email Address", content: "csi201182@gmail.com\ninfo@csiinstitute.com" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-brand-dark text-white p-12 rounded-2xl shadow-2xl flex flex-col items-center text-center border-b-8 border-brand-accent group hover:border-brand-green transition-all"
            >
              <div className="mb-8 p-6 bg-white/10 rounded-2xl group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl font-black mb-6 uppercase tracking-tight font-display text-white">{item.title}</h3>
              <p className="text-white/95 whitespace-pre-line font-medium leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://res.cloudinary.com/dysfuy1yx/image/upload/v1767566557/CSI-LOGO_hj5xsn.jpg" 
                alt="CSI VTI Logo" 
                className="h-10 w-auto object-contain rounded" 
              />
              <h1 className="text-xl font-display font-bold text-white">CSI Institute</h1>
            </div>
            <p className="text-white/80 leading-relaxed mb-6">
              Liberia's premier institution for technical and vocational training. Accredited by the Ministry of Education.
            </p>
            <div className="p-4 bg-brand-gold/10 border-l-4 border-brand-gold rounded-r-xl italic text-brand-gold font-medium">
              "Value in the present, hope for the future."
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-white/80">
              {['Home', 'About Us', 'Admissions', 'Student Portal', 'Careers', 'Contact'].map(link => (
                <li key={link}><a href="#" className="hover:text-brand-accent transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Programs</h4>
            <ul className="space-y-3 text-white/80">
              {['Computer Science', 'Graphic Design', 'ICT Diploma', 'Architecture', 'Driving School', 'Database Admin'].map(link => (
                <li key={link}><a href="#" className="hover:text-brand-accent transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-6">Newsletter</h4>
            <p className="text-sm text-white/70 mb-4">Stay updated with our latest news and program schedules.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email Address" className="w-full px-4 py-2 rounded-lg bg-white/15 text-white placeholder:text-white/40 border border-white/20 focus:outline-none focus:ring-2 focus:ring-brand-accent/50" />
              <button className="p-2 bg-brand-accent text-brand-dark hover:bg-brand-green hover:text-white transition-colors rounded-lg"><ChevronRight /></button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} CSI Vocational & Technical Institute. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: 'Hello! I am CSI Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'ai', text: data.text }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, I am having trouble connecting. Please try again later.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-80 md:w-96 glass rounded-2xl shadow-2xl flex flex-col mb-4 overflow-hidden border-2 border-brand-green/30"
          >
            <div className="bg-brand-green p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-brand-green font-bold text-xs shadow-inner">CSI</div>
                <h4 className="font-bold">CSI Assistant</h4>
              </div>
              <button onClick={() => setIsOpen(false)}><X size={20} /></button>
            </div>
            
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-brand-green text-white rounded-tr-none shadow-md' : 'bg-white dark:bg-slate-800 rounded-tl-none shadow-sm shadow-blue-500/5 ring-1 ring-slate-200 dark:ring-slate-700'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none shadow-sm ring-1 ring-slate-200 dark:ring-slate-700 animate-pulse">
                    Typing...
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-grow px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border-none text-sm focus:ring-2 focus:ring-brand-green"
              />
              <button type="submit" className="p-2 bg-brand-green text-white rounded-full"><ArrowRight size={18} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3">
        <a 
          href="https://wa.me/231775739608" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          <Phone size={24} />
        </a>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-brand-green text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        >
          <MessageSquare size={24} />
        </button>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [showAdmissionForm, setShowAdmissionForm] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark');
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      <ScrollProgressBar />
      <SocialSidebar />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} onEnrollClick={() => setShowAdmissionForm(true)} />
      <main>
        <Hero onEnrollClick={() => setShowAdmissionForm(true)} />
        <StatsSection />
        <About onEnrollClick={() => setShowAdmissionForm(true)} />
        <Programs onEnrollClick={() => setShowAdmissionForm(true)} />
        <Admission showForm={showAdmissionForm} setShowForm={setShowAdmissionForm} />
        <AssociateDegree />
        <Gallery />
        <WhyChooseCSI />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}
