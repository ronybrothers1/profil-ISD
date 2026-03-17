import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Factory, ShieldHalf, Award, Network, FolderGit2, Leaf, 
  Mail, Linkedin, Send, X, User, ChevronUp
} from 'lucide-react';

// --- DATA ---
const DOMAINS_DATA = [
  {
    num: 'I',
    title: 'Rekayasa Infrastruktur & Sistem',
    desc: 'Perancangan dan evaluasi sistem infrastruktur fisik maupun digital yang mempertimbangkan ketahanan jangka panjang, efisiensi operasional, dan kesesuaian dengan standar teknis nasional dan internasional.',
    icon: Factory
  },
  {
    num: 'II',
    title: 'Tata Kelola Teknologi & Kebijakan Digital',
    desc: 'Analisis kerangka regulasi teknologi dan implikasinya terhadap adopsi inovasi di sektor publik maupun swasta, dengan penekanan pada kebijakan yang adaptif terhadap perubahan teknologi.',
    icon: ShieldHalf
  },
  {
    num: 'III',
    title: 'Standar Teknis & Jaminan Kualitas',
    desc: 'Pemahaman mendalam terhadap standar mutu teknis dalam proses rekayasa dan manajemen proyek, yang memungkinkan penilaian kritis terhadap kualitas deliverable di berbagai konteks institusional.',
    icon: Award
  },
  {
    num: 'IV',
    title: 'Transformasi Institusional',
    desc: 'Pendampingan transformasi institusi dalam konteks adopsi teknologi baru, perubahan proses, dan penguatan kapasitas sumber daya manusia teknis dengan fokus pada keberlanjutan perubahan pasca-intervensi.',
    icon: Network
  },
  {
    num: 'V',
    title: 'Manajemen Proyek Teknis',
    desc: 'Pengelolaan siklus hidup proyek teknis secara komprehensif — dari perencanaan strategis hingga evaluasi pasca-proyek — dengan menjaga integritas teknis dan manajemen risiko berbasis bukti.',
    icon: FolderGit2
  },
  {
    num: 'VI',
    title: 'Keberlanjutan & Perencanaan Jangka Panjang',
    desc: 'Integrasi prinsip keberlanjutan dalam perencanaan teknis dan kebijakan, memastikan solusi yang dirancang tidak menciptakan beban sistem yang tidak proporsional di masa mendatang.',
    icon: Leaf
  }
];

const CREDENTIALS_DATA = [
  {
    id: '01',
    category: 'konstruksi',
    title: 'Pelaksana Lapangan Pekerjaan Gedung',
    institution: 'LSP BKN-BINA KONSTRUKSI NUSANTARA',
    year: '2023–2028',
    iframeSrc: 'https://drive.google.com/file/d/11RzaVAGE6N7n4HnOYPTSUIDRGmruJqil/preview'
  },
  {
    id: '02',
    category: 'desa',
    title: 'Okupasi Nasional Pendamping Lokal Desa (PLD)',
    institution: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    year: '2022–2025',
    iframeSrc: 'https://drive.google.com/file/d/10qeGwEoYTyNl8SHOXm87IUASr1zg_w5G/preview'
  },
  {
    id: '03',
    category: 'desa',
    title: 'Pelatihan Pendamping Koperasi Desa/Kelurahan Merah Putih',
    institution: 'Kementerian Koperasi Republik Indonesia',
    year: '2025',
    iframeSrc: 'https://drive.google.com/file/d/10YNwT7mRIs-f4z1za_B1-vmtqhbArSmL/preview'
  },
  {
    id: '04',
    category: 'kebijakan',
    title: 'Pengenalan Aplikasi Siskeudes',
    institution: 'Pusdiklat Pengawasan BPKP',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1aPclIe1xGnabD93A_BCKftWjtGYBlbBU/preview'
  },
  {
    id: '05',
    category: 'kebijakan',
    title: 'Pelatihan Coretax Portal E-Faktur PPN',
    institution: 'SekolahPajak.id',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1ztMGNoCOfpLrcz56mXito8chI4im-b_o/preview'
  },
  {
    id: '06',
    category: 'teknologi',
    title: 'Associate Data Scientist + Python — Nasional',
    institution: 'Digital Talent Scholarship Komdigi',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1drBHhzlSQuIEqLE13rfPC-c-lcD1SpTi/preview'
  },
  {
    id: '07',
    category: 'teknologi',
    title: 'Data Scientist (Digital Talent Academy)',
    institution: 'Digital Talent Scholarship Komdigi',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1Y4hDw-1PV1xwPK4IiMNvW6pIK758VL6G/preview'
  },
  {
    id: '08',
    category: 'teknologi',
    title: 'Data Scientist Supervisor (Digital Talent Academy)',
    institution: 'Digital Talent Scholarship Komdigi',
    year: '2025',
    iframeSrc: 'https://drive.google.com/file/d/1vNWmptUQCn4Qj9PiyzAsgnxRytmzTydt/preview'
  },
  {
    id: '09',
    category: 'kebijakan',
    title: 'Perencanaan Pembangunan Daerah',
    institution: 'Pusdiklat Pengawasan BPKP',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1WJhhkiP5UJBxx5kfq0XljfMUgu5CAoMF/preview'
  },
  {
    id: '10',
    category: 'kebijakan',
    title: 'Overview K3 Perkantoran',
    institution: 'Pusdiklat Pengawasan BPKP',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1zzlRtDmm8CC8anVIpwtZextC6CJFUMgL/preview'
  },
  {
    id: '11',
    category: 'kebijakan',
    title: 'Sosialisasi UU Nomor 20 Tahun 2025 Tentang KUHAP',
    institution: 'Kementerian Hukum Republik Indonesia',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1lcOWUh9YCAMkJob0UfE-VFQsSlgg-shm/preview'
  },
  {
    id: '12',
    category: 'kebijakan',
    title: 'Analisis dan Evaluasi Peraturan Perundang-Undangan (Ex Post Review)',
    institution: 'Kementerian Hukum Republik Indonesia',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1V4jXEwflulx72tJxjZDHZNWkPmDA9Bqv/preview'
  },
  {
    id: '13',
    category: 'kebijakan',
    title: 'Pelatihan Pengenalan Pengelolaan Perpustakaan',
    institution: 'Perpustakaan Nasional Republik Indonesia',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1jhgJhNaMfIj_7Q8gu3DYdTHUe_8wZJS5/preview'
  },
  {
    id: '14',
    category: 'teknologi',
    title: 'Google IT Support Professional Certificate',
    institution: 'Google',
    year: '2025',
    iframeSrc: 'https://drive.google.com/file/d/1e9hCN3Jb1FJ3Id1yVyCFhJrhkfu5VWHq/preview'
  },
  {
    id: '15',
    category: 'all',
    title: 'Penulis Terpilih Lomba Puisi Batch 10 Volume 3 Nasional',
    institution: 'PT Halo Adil Sejahtera',
    year: '2026',
    iframeSrc: 'https://drive.google.com/file/d/1SCPc1JQEuEoSAmnKOkBVHvODshASG2Vo/preview'
  }
];

const CONTACT_DATA = [
  {
    type: 'Email',
    label: 'Alamat Email Resmi',
    url: 'mailto:rony.poetical@gmail.com',
    icon: Mail,
    target: '_self',
    rel: ''
  },
  {
    type: 'LinkedIn',
    label: 'Profil LinkedIn Resmi',
    url: 'https://www.linkedin.com/in/imam-sahroni-darmawan-61921a18b/',
    icon: Linkedin,
    target: '_blank',
    rel: 'noopener noreferrer'
  }
];

// --- COMPONENTS ---

const ProgressBar = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress((scrolled / total) * 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="fixed top-[60px] left-0 h-[2px] z-[99] transition-[width] duration-100 ease-linear"
      style={{ width: `${progress}%`, background: 'linear-gradient(90deg, var(--color-gold), var(--color-gold-2))' }}
      role="progressbar" 
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
};

const BackToTop = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <a 
      href="#top" 
      className={`fixed bottom-8 right-8 w-11 h-11 bg-night-2 border border-gold/25 rounded-full flex items-center justify-center cursor-pointer z-[80] no-underline transition-all duration-300 hover:border-gold max-sm:hidden ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      aria-label="Kembali ke atas"
    >
      <ChevronUp size={16} className="text-gold" />
    </a>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ['profil', 'keahlian', 'kredensial', 'kontak'];
      let current = '';
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= (element.offsetTop - 200)) {
          current = section;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    // Trigger once on mount to set initial active state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] h-[60px] flex items-center transition-colors duration-300 border-b ${scrolled ? 'bg-night/95 backdrop-blur-md border-gold/10' : 'bg-night/80 backdrop-blur-sm border-transparent'}`} aria-label="Navigasi utama">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14 flex items-center justify-between w-full">
          <span className="font-serif text-[18px] font-medium text-gold-2 tracking-[0.5px]">I.S.D.</span>
          
          <ul className="hidden md:flex gap-9 list-none" role="list">
            {['Profil', 'Keahlian', 'Kredensial', 'Kontak'].map((item) => {
              const isActive = activeSection === item.toLowerCase();
              return (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`} 
                    className={`text-[11px] font-medium tracking-[2.5px] uppercase no-underline transition-colors duration-200 ${isActive ? 'text-gold-2' : 'text-white/70 hover:text-gold-2'}`}
                  >
                    {item}
                  </a>
                </li>
              );
            })}
          </ul>

          <button 
            className="md:hidden flex flex-col justify-center gap-[5px] w-9 h-9 bg-transparent border border-gold/30 rounded-sm p-2 transition-colors duration-200 hover:border-gold"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Buka menu navigasi"
            aria-expanded={isOpen}
          >
            <span className={`block w-full h-[1px] bg-gold-2 transition-all duration-300 ${isOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
            <span className={`block w-full h-[1px] bg-gold-2 transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-full h-[1px] bg-gold-2 transition-all duration-300 ${isOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-[60px] left-0 right-0 bg-night/95 backdrop-blur-md border-b border-gold/10 z-[99] py-4 md:hidden"
          >
            <ul role="list" className="flex flex-col list-none">
              {['Profil', 'Keahlian', 'Kredensial', 'Kontak'].map((item) => {
                const isActive = activeSection === item.toLowerCase();
                return (
                  <li key={item}>
                    <a 
                      href={`#${item.toLowerCase()}`} 
                      onClick={() => setIsOpen(false)}
                      className={`block py-3.5 px-6 text-[13px] font-medium tracking-[2px] uppercase no-underline border-b border-white/5 transition-colors duration-200 hover:text-gold-2 hover:bg-gold/5 ${isActive ? 'text-gold-2 bg-gold/5' : 'text-white/70'}`}
                    >
                      {item}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  return (
    <header className="bg-night min-h-screen relative overflow-hidden flex flex-col pt-[60px]" id="top">
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(196,163,90,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(196,163,90,0.03) 1px, transparent 1px)',
        backgroundSize: '80px 80px'
      }} />
      <div className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] pointer-events-none" style={{
        background: 'radial-gradient(ellipse at center, rgba(196,163,90,0.05) 0%, transparent 65%)'
      }} />

      <div className="flex-1 flex items-center relative z-10">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14 w-full">
          <div className="py-20 pb-18 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-center w-full">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="order-2 lg:order-1"
            >
              <div className="flex items-center gap-3.5 mb-9">
                <span className="font-mono text-[10px] font-normal tracking-[3px] uppercase text-gold px-3.5 py-1.5 border border-gold/30 rounded-sm bg-gold/5">Profil Profesional</span>
                <div className="flex-1 h-[1px] max-w-[60px]" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />
              </div>
              <h1 className="font-serif text-[clamp(52px,6.5vw,88px)] font-light text-white leading-[1.0] tracking-[-2px] mb-2.5">
                Imam<br/>Sahroni<br/><em className="not-italic italic text-gold-2">Darmawan</em>
              </h1>
              <p className="font-serif text-[clamp(16px,1.8vw,21px)] font-normal italic text-gold-3 tracking-[1px] mb-9 opacity-85">
                Sarjana Teknik &ensp;·&ensp; S.T.
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                <div className="h-[1px] w-[80px]" style={{ background: 'linear-gradient(90deg, var(--color-gold), transparent)' }} />
              </div>
              <p className="text-[clamp(14px,1.5vw,16px)] text-white/70 max-w-[48ch] leading-[1.9] font-light">
                Insinyur Sistem & Analis Kebijakan Infrastruktur —
                menjembatani rigor teknik dengan kerangka kebijakan untuk
                solusi berkelanjutan pada level institusi dan tata kelola nasional.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="order-1 lg:order-2 flex justify-center"
            >
              <div className="relative w-[240px] h-[240px] lg:w-[280px] lg:h-[280px]">
                <div className="absolute -inset-2.5 rounded-full border border-gold/25" />
                <img 
                  src="https://lh3.googleusercontent.com/d/1qK4an521jtzhNGDi_eYPPF6xJGHiR35A" 
                  alt="Foto profil Imam Sahroni Darmawan, S.T."
                  className="w-full h-full rounded-full object-cover object-top block border-[3px] border-gold"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    e.currentTarget.nextElementSibling?.classList.add('flex');
                  }}
                />
                <div className="hidden w-full h-full rounded-full border-2 border-gold/30 flex-col items-center justify-center gap-2.5" style={{ background: 'linear-gradient(135deg, rgba(196,163,90,0.08), rgba(196,163,90,0.02))' }}>
                  <User size={52} className="text-gold/35" />
                  <span className="text-[12px] tracking-[2px] uppercase text-white/55 font-mono">Foto Profil</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 border-t border-gold/10 p-0">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14">
          <div className="flex flex-wrap">
            {[
              { label: 'Disiplin', value: 'Rekayasa Sistem & Infrastruktur' },
              { label: 'Fokus', value: 'Kebijakan Teknis & Tata Kelola' },
              { label: 'Sertifikasi', value: '15 Kredensial Formal' },
              { label: 'Status', value: 'Tersedia untuk Konsultasi', valueColor: '#4ade80' }
            ].map((stat, idx) => (
              <div key={idx} className="flex-1 min-w-[160px] py-7 pr-10 mr-10 border-r border-white/5 relative group last:border-r-0 last:mr-0 max-sm:flex-none max-sm:w-full max-sm:border-r-0 max-sm:border-b max-sm:border-white/5 max-sm:py-5 max-sm:mr-0 max-sm:last:border-b-0">
                <div className="absolute top-0 left-0 w-[30px] h-[2px] bg-gold transition-all duration-400 ease-out group-hover:w-[60px]" />
                <span className="font-mono text-[11px] tracking-[2px] uppercase text-white/55 block mb-1.5">{stat.label}</span>
                <span className="font-serif text-[16px] font-medium text-white/90" style={{ color: stat.valueColor || 'rgba(255,255,255,0.88)' }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

const Bio = () => {
  return (
    <section className="bg-bg-card border-t border-rule py-[100px]" id="profil" aria-labelledby="bio-heading">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14">
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-start gap-7 mb-16"
        >
          <span className="font-mono text-[10px] text-faint pt-2 shrink-0 tracking-[1px] opacity-50">01</span>
          <div>
            <span className="font-mono text-[10px] tracking-[3px] uppercase text-gold block mb-3">Pernyataan Strategis</span>
            <h2 id="bio-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-normal text-ink leading-[1.2] tracking-[-0.5px]">
              Latar Belakang &<br/>Orientasi Profesional
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-14 md:gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="text-[17px] text-ink-3 leading-[2.0] font-light space-y-7"
          >
            <p className="first-letter:font-serif first-letter:text-[4.5em] first-letter:font-light first-letter:float-left first-letter:leading-[0.75] first-letter:mr-2.5 first-letter:mt-2 first-letter:text-gold max-sm:first-letter:text-[17px] max-sm:first-letter:font-sans max-sm:first-letter:float-none max-sm:first-letter:leading-[2.0] max-sm:first-letter:mr-0 max-sm:first-letter:mt-0 max-sm:first-letter:text-ink-3">
              Imam Sahroni Darmawan, S.T. adalah seorang insinyur dan analis kebijakan dengan latar belakang teknik formal yang membentuk pendekatannya terhadap persoalan infrastruktur, tata kelola sistem, dan transformasi institusi. Pendidikan teknisnya memberikan fondasi metodologis yang ketat dalam memandang masalah-masalah kompleks sebagai sistem yang dapat diurai, dianalisis, dan dirancang ulang secara sistematis.
            </p>
            <p>
              Sepanjang perjalanan profesionalnya, ia telah mengembangkan kompetensi lintas batas antara dunia teknik dan kebijakan publik — sebuah posisi yang langka namun sangat dibutuhkan dalam konteks pembangunan infrastruktur dan tata kelola teknologi nasional. Kontribusinya berfokus pada bagaimana keputusan teknis memiliki konsekuensi kebijakan, dan sebaliknya, bagaimana regulasi yang dirancang tanpa pemahaman teknis yang memadai seringkali menghasilkan inefisiensi sistemik yang mahal.
            </p>
            <p>
              Perspektif global menjadi bagian tak terpisahkan dari cara pandangnya — dengan keyakinan bahwa solusi lokal yang berkelanjutan hanya dapat dirancang oleh mereka yang memahami konteks internasional, tren teknologi global, dan dinamika yang membentuk lanskap infrastruktur masa depan.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="bg-bg-off border border-rule border-l-[3px] border-l-gold overflow-hidden relative">
              <div className="absolute inset-0 opacity-50 pointer-events-none" style={{
                backgroundImage: 'linear-gradient(rgba(196,163,90,0.01) 1px, transparent 1px), linear-gradient(90deg, rgba(196,163,90,0.01) 1px, transparent 1px)',
                backgroundSize: '40px 40px'
              }} />
              
              {[
                { tag: 'Latar Belakang Akademik', text: 'Sarjana Teknik dengan fondasi kuat pada analisis sistem, rekayasa infrastruktur, dan metodologi pemecahan masalah berbasis bukti.' },
                { tag: 'Kontribusi Kebijakan', text: 'Kajian dan penilaian kritis terhadap kerangka regulasi teknis, standar infrastruktur, dan kesiapan institusi terhadap perubahan teknologi.' },
                { tag: 'Lingkup Pengaruh', text: 'Rekayasa infrastruktur, transformasi institusional, manajemen proyek teknis, dan pengembangan standar kualitas lintas sektor.' },
                { tag: 'Perspektif Global', text: 'Pemahaman mendalam terhadap standar teknis internasional, tren transformasi digital global, dan implikasinya bagi sistem nasional.' }
              ].map((item, idx) => (
                <div key={idx} className="p-5 px-6 border-b border-rule relative z-10 last:border-b-0">
                  <span className="font-mono text-[10px] tracking-[2px] uppercase text-gold block mb-2">{item.tag}</span>
                  <p className="text-[14px] text-ink-3 leading-[1.75] font-light">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Domains = () => {
  return (
    <section className="bg-bg-off border-t border-rule py-[100px]" id="keahlian" aria-labelledby="domain-heading">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14">
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-start gap-7 mb-16"
        >
          <span className="font-mono text-[10px] text-faint pt-2 shrink-0 tracking-[1px] opacity-50">02</span>
          <div>
            <span className="font-mono text-[10px] tracking-[3px] uppercase text-gold block mb-3">Domain Keahlian</span>
            <h2 id="domain-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-normal text-ink leading-[1.2] tracking-[-0.5px]">
              Area Kompetensi<br/>Strategis
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] border border-rule bg-rule">
          {DOMAINS_DATA.map((domain, idx) => {
            const Icon = domain.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 * (idx + 1) }}
                className="bg-bg-card p-11 px-9 transition-all duration-250 ease-out relative overflow-hidden group hover:bg-white hover:-translate-y-[3px] hover:shadow-[0_8px_20px_rgba(0,0,0,0.05)]"
              >
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold transition-all duration-400 ease-out group-hover:w-full" />
                <div className="flex items-center gap-4 mb-5">
                  <Icon className="text-gold-2 transition-all duration-300 group-hover:text-gold group-hover:scale-110" size={28} strokeWidth={1.5} />
                  <span className="font-serif text-[38px] font-light text-gold/10 leading-none transition-colors duration-250 group-hover:text-gold/20">{domain.num}</span>
                </div>
                <h3 className="font-serif text-[19px] font-medium text-ink leading-[1.35] mb-3.5">{domain.title}</h3>
                <p className="text-[13.5px] text-muted leading-[1.85] font-light">{domain.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const CredentialModal: React.FC<{ cred: any, onClose: () => void }> = ({ cred, onClose }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!cred) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-night border border-white/10 rounded-xl overflow-hidden shadow-2xl flex flex-col"
        style={{ maxHeight: '90vh' }}
      >
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-night-2">
          <div>
            <h3 className="text-white font-serif text-[17px] leading-tight">{cred.title}</h3>
            <p className="text-white/50 text-[10px] font-mono uppercase tracking-wider mt-1">{cred.institution}</p>
          </div>
          <button onClick={onClose} className="p-2 text-white/50 hover:text-white transition-colors rounded-lg hover:bg-white/5 shrink-0 ml-4" aria-label="Tutup modal">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 bg-black/50 relative min-h-[50vh] flex items-center justify-center">
          {isLoading && (
            <div className="absolute w-8 h-8 border-2 border-white/15 border-t-gold rounded-full animate-spin" />
          )}
          <iframe 
            src={cred.iframeSrc} 
            className={`w-full h-full absolute inset-0 border-none z-10 bg-black/20 transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
            allowFullScreen 
            loading="lazy" 
            title={cred.title}
            onLoad={() => setIsLoading(false)}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

const CredentialCard: React.FC<{ cred: any, onClick: () => void }> = ({ cred, onClick }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="bg-white/5 border border-white/10 rounded-md overflow-hidden transition-all duration-250 hover:border-gold/35 hover:-translate-y-[2px] cursor-pointer group flex flex-col"
    >
      <div className="p-6 pb-5 border-b border-white/5 flex items-start gap-4 flex-1">
        <div className="shrink-0 w-9 h-9 bg-gold/10 border border-gold/20 rounded-full flex items-center justify-center">
          <span className="font-serif text-[12px] font-medium text-gold-2">{cred.id}</span>
        </div>
        <div className="flex-1 min-w-0">
          <span className="font-mono text-[10px] tracking-[2px] uppercase text-gold block mb-1.5">Sertifikasi {cred.id}</span>
          <p className="font-serif text-[15px] font-medium text-white/85 leading-[1.4] mb-1.5 group-hover:text-gold-2 transition-colors">{cred.title}</p>
          <div className="text-[12px] text-white/55 flex items-center gap-2 flex-wrap">
            <span>{cred.institution}</span>
            <div className="w-[3px] h-[3px] rounded-full bg-white/30 shrink-0" />
            <span className="px-2 py-[2px] bg-gold/10 border border-gold/20 rounded-sm font-mono text-[11px] text-gold-2">{cred.year}</span>
          </div>
        </div>
      </div>
      <div className="bg-black/20 py-3 px-6 flex items-center justify-between text-white/40 text-[11px] font-mono uppercase tracking-wider group-hover:bg-gold/5 group-hover:text-gold transition-colors">
        <span>Lihat Dokumen</span>
        <Send size={14} className="opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out" />
      </div>
    </motion.div>
  );
};

const Credentials = () => {
  const [filter, setFilter] = useState('all');
  const [selectedCred, setSelectedCred] = useState<any>(null);

  const filteredCreds = CREDENTIALS_DATA.filter(c => filter === 'all' || c.category === filter || c.category === 'all');

  return (
    <section className="bg-night border-t border-white/5 py-[100px] pb-[120px] relative overflow-hidden" id="kredensial">
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'linear-gradient(rgba(196,163,90,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(196,163,90,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />
      
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-start gap-7 mb-16"
        >
          <span className="font-mono text-[10px] text-white/20 pt-2 shrink-0 tracking-[1px]">03</span>
          <div>
            <span className="font-mono text-[10px] tracking-[3px] uppercase text-gold block mb-3">Arsip Resmi</span>
            <h2 className="font-serif text-[clamp(30px,3.5vw,46px)] font-normal text-white leading-[1.2] tracking-[-0.5px]">
              Formal Credentials &<br/>Institutional Certifications
            </h2>
            <p className="text-[14px] text-white/60 max-w-[500px] mt-3.5 leading-[1.8] font-light">
              Dokumentasi resmi sertifikasi dan kredensial formal yang diperoleh melalui program institusional terverifikasi.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-10 relative z-10" role="group" aria-label="Filter kredensial">
          {['all', 'konstruksi', 'teknologi', 'kebijakan', 'desa'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`font-mono text-[10px] tracking-[2px] uppercase px-4 py-[7px] border rounded-sm transition-all duration-200 cursor-pointer ${
                filter === f 
                  ? 'border-gold text-gold bg-gold/10' 
                  : 'border-white/15 text-white/60 hover:border-gold hover:text-gold hover:bg-gold/5'
              }`}
            >
              {f === 'all' ? 'Semua' : f === 'teknologi' ? 'Teknologi & Data' : f === 'kebijakan' ? 'Kebijakan & Hukum' : f === 'desa' ? 'Pemberdayaan Desa' : 'Konstruksi'}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
          <AnimatePresence mode="popLayout">
            {filteredCreds.map((cred) => (
              <CredentialCard key={cred.id} cred={cred} onClick={() => setSelectedCred(cred)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCred && (
          <CredentialModal cred={selectedCred} onClose={() => setSelectedCred(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

const Advisory = () => {
  return (
    <section className="bg-bg-card border-t border-rule py-[100px]" id="kontak" aria-labelledby="advisory-heading">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14">
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-start gap-7 mb-16"
        >
          <span className="font-mono text-[10px] text-faint pt-2 shrink-0 tracking-[1px] opacity-50">04</span>
          <div>
            <span className="font-mono text-[10px] tracking-[3px] uppercase text-gold block mb-3">Keterlibatan Profesional</span>
            <h2 id="advisory-heading" className="font-serif text-[clamp(30px,3.5vw,46px)] font-normal text-ink leading-[1.2] tracking-[-0.5px]">
              Konsultasi &<br/>Advisory
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-[5fr_4fr] gap-16 md:gap-20">
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <p className="text-[16px] text-ink-3 leading-[1.95] mb-5 max-w-[520px] font-light">
              Imam Sahroni Darmawan, S.T. terbuka untuk keterlibatan konsultatif dalam kapasitas advisory teknis, kajian kebijakan infrastruktur, serta program peningkatan kapasitas institusional. Keterlibatan dilakukan secara selektif dengan mengutamakan substansi dan relevansi strategis dari setiap permintaan.
            </p>
            <p className="text-[16px] text-ink-3 leading-[1.95] max-w-[520px] font-light">
              Area advisory yang relevan mencakup evaluasi sistem infrastruktur, kajian kebijakan teknis, pengembangan standar kualitas institusional, dan pendampingan transformasi organisasi berbasis rekayasa sistem.
            </p>

            <div className="mt-11 border border-rule rounded-md overflow-hidden">
              {CONTACT_DATA.map((contact, idx) => {
                const Icon = contact.icon;
                return (
                  <div key={idx} className="flex items-center gap-5 p-4 px-6 border-b border-rule last:border-b-0 transition-colors duration-200 hover:bg-bg-off group">
                    <span className="font-mono text-[10px] tracking-[2px] uppercase text-faint min-w-[72px] shrink-0">{contact.type}</span>
                    <a href={contact.url} target={contact.target} rel={contact.rel} className="text-[14.5px] text-ink-2 no-underline transition-colors duration-200 font-normal relative flex items-center gap-2 group-hover:text-gold">
                      <Icon size={14} className="text-gold" /> {contact.label}
                      <span className="absolute -bottom-[1px] left-0 w-0 h-[1px] bg-gold transition-all duration-300 ease-out group-hover:w-full" />
                    </a>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <a href="mailto:rony.poetical@gmail.com" className="px-7 py-3.5 rounded-md no-underline font-sans font-medium text-[15px] tracking-[0.5px] transition-all duration-300 ease-out flex items-center gap-2.5 cursor-pointer bg-gold text-night border border-gold shadow-[0_4px_12px_rgba(196,163,90,0.25)] hover:bg-gold-2 hover:border-gold-2 hover:-translate-y-[2px] hover:shadow-[0_6px_16px_rgba(196,163,90,0.35)]">
                <Send size={16} /> Hubungi Via Email
              </a>
              <a href="https://www.linkedin.com/in/imam-sahroni-darmawan-61921a18b/" target="_blank" rel="noopener noreferrer" className="px-7 py-3.5 rounded-md no-underline font-sans font-medium text-[15px] tracking-[0.5px] transition-all duration-300 ease-out flex items-center gap-2.5 cursor-pointer bg-transparent text-ink-2 border border-rule hover:bg-bg-off hover:border-gold-2 hover:text-gold hover:-translate-y-[2px] group">
                <Linkedin size={16} className="text-ink-3 transition-colors duration-300 group-hover:text-gold" /> Kunjungi LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <div className="bg-gradient-to-br from-bg-off to-bg-card border border-rule rounded-md overflow-hidden sticky top-[80px] shadow-[0_4px_15px_rgba(0,0,0,0.05)]">
              <div className="bg-night p-5 px-6 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#4ade80] shadow-[0_0_8px_rgba(74,222,128,0.5)] animate-[pulse-dot_2.5s_ease-in-out_infinite]" />
                <span className="font-mono text-[10px] tracking-[2px] uppercase text-white/70">Tersedia untuk Kolaborasi</span>
              </div>
              <div className="p-6">
                <p className="text-[13.5px] text-muted leading-[1.85] italic font-light">
                  Seluruh permintaan keterlibatan ditinjau berdasarkan relevansi domain, keselarasan nilai institusional, dan kapasitas yang tersedia. Respons diberikan dalam waktu yang proporsional dengan kompleksitas permintaan.
                </p>
                <div className="mt-5 pt-5 border-t border-rule flex flex-col gap-3">
                  {[
                    { label: 'Advisory', value: 'Terbuka' },
                    { label: 'Konsultasi', value: 'Selektif' },
                    { label: 'Kolaborasi', value: 'Berdasarkan Substansi' }
                  ].map((detail, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <span className="text-[11px] text-faint font-mono tracking-[1px] uppercase">{detail.label}</span>
                      <span className="text-[12px] text-ink-3 font-medium">{detail.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-night border-t border-gold/10">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 md:px-14">
        <div className="py-14 pb-10 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 sm:gap-12 items-start border-b border-white/5">
          <div>
            <p className="font-serif text-[28px] font-normal text-white/80 tracking-[-0.5px] mb-2">Imam Sahroni Darmawan</p>
            <p className="text-[13px] text-white/45 font-light">Sarjana Teknik &ensp;·&ensp; Insinyur & Analis Kebijakan</p>
          </div>
          <nav className="flex flex-col gap-3 sm:items-end" aria-label="Navigasi footer">
            {['Profil', 'Keahlian', 'Kredensial', 'Kontak'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[12px] text-white/45 no-underline font-mono tracking-[1.5px] uppercase transition-colors duration-200 hover:text-gold-2">
                {item}
              </a>
            ))}
          </nav>
        </div>
        <div className="py-5 flex justify-between items-center flex-wrap gap-3">
          <p className="text-[12px] text-white/30">Imam Sahroni Darmawan, S.T. &ensp;·&ensp; Profil Profesional & Arsip Kredensial Formal</p>
          <span className="font-serif text-[14px] italic text-gold tracking-[1px]">I.S.D.</span>
        </div>
      </div>
    </footer>
  );
};

// --- MAIN APP ---

export default function App() {
  return (
    <div className="relative font-sans text-ink bg-bg min-h-screen selection:bg-gold/30 selection:text-ink">
      <ProgressBar />
      <BackToTop />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Bio />
        <Domains />
        <Credentials />
        <Advisory />
      </main>
      <Footer />
    </div>
  );
}
