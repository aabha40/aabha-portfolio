import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Home, UserRound, Code2, BriefcaseBusiness, FolderGit2, Trophy, Mail, Github, Linkedin, ExternalLink, Download, ArrowUpRight, Menu, X, MapPin, Sparkles, Terminal, GitBranch, Globe, Send, ChevronDown } from 'lucide-react';

const nav = [
  { id: 'home', label: 'Home', Icon: Home }, { id: 'about', label: 'About', Icon: UserRound },
  { id: 'skills', label: 'Skills', Icon: Code2 }, { id: 'experience', label: 'Experience', Icon: BriefcaseBusiness },
  { id: 'projects', label: 'Projects', Icon: FolderGit2 }, { id: 'achievements', label: 'Achievements', Icon: Trophy }, { id: 'contact', label: 'Contact', Icon: Mail },
];
const skillGroups = [
  { title: 'Languages', items: ['C++', 'C#', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'Core Computer Science', items: ['Data Structures & Algorithms', 'System Design', 'Object-Oriented Programming', 'Operating Systems', 'DBMS', 'Computer Networks', 'Unit Testing'] },
  { title: 'Backend & Frontend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Socket.io', 'React', 'HTML', 'CSS', 'Microservices', 'Event-Driven Architectures'] },
  { title: 'Databases & Distributed Systems', items: ['MongoDB', 'Redis', 'HBase', 'Apache Phoenix', 'Hadoop', 'HDFS', 'Hive', 'NoSQL', 'Distributed Systems'] },
  { title: 'Cloud, DevOps & Tools', items: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'GitHub', 'Linux', 'Lambda', 'DynamoDB', 'S3', 'EC2'] },
  { title: 'AI & Machine Learning', items: ['PyTorch', 'TensorFlow / Keras', 'Pandas', 'NumPy', 'Deep Learning', 'Generative AI', 'LLMs', 'Coqui TTS', 'Speech Synthesis', 'Audio Signal Processing'] },
  { title: 'Additional reference skills', items: ['Spring Boot', 'System Design', 'Redis', 'REST APIs', 'Machine Learning'] },
];
const orbitSkills = ['Python', 'JavaScript', 'Java', 'C++', 'TypeScript', 'Node.js', 'SQL', 'AWS', 'Docker', 'Kubernetes', 'Redis', 'MongoDB', 'TensorFlow', 'Pandas', 'NumPy', 'S3', 'EC2', 'Lambda', 'DynamoDB', 'Spring Boot', 'CI/CD', 'Linux', 'Generative AI', 'LLMs', 'Distributed Systems', 'Microservices', 'REST APIs', 'System Design'];
const projects = [
  { name: 'SwiftAid', subtitle: 'Smart Emergency Ride Allocation System', date: 'JAN 2026', desc: 'A real-time ambulance dispatch platform that matches ambulances with hospitals using distance, bed availability and specialty. Includes severity-based priority dispatch, Redis geospatial indexing, atomic locking and role-based access.', stack: ['Node.js', 'Redis', 'Socket.io', 'React', 'Docker', 'MongoDB', 'JWT'], github: 'https://github.com/aabha40/SwiftAid', type: '01 / REAL-TIME SYSTEMS', image: '/assets/swiftaid.webp' },
  { name: 'Breast Aware', subtitle: 'Breast Cancer Detection System', date: 'FEB 2025', desc: 'A CNN-based image classification system to identify Benign, Malignant and Normal cases, paired with a React interface for image uploads and prediction results.', stack: ['Python', 'TensorFlow', 'Keras', 'React', 'Flask'], github: 'https://github.com/aabha40/Breast_Aware', type: '02 / DEEP LEARNING', image: '/assets/breast-aware.webp' },
  { name: 'AI Course Builder', subtitle: 'Generative AI learning experience', date: 'DEC 2024', desc: 'A full-stack application that transforms a topic into a structured course of modules and lessons using generative AI, with a modular React client and backend API.', stack: ['React', 'REST APIs', 'Generative AI'], github: 'https://github.com/aabha40/AI-Course-builder', type: '03 / GENERATIVE AI', image: '/assets/ai-course-builder.webp' },
  { name: 'Quiz Maker', subtitle: 'Interactive quiz creation platform', date: 'PROJECT', desc: 'A study-focused quiz maker designed to help learners create and practise quizzes. Explore the repository for implementation details and the latest features.', stack: ['Repository details to verify'], github: 'https://github.com/aabha40/study-quiz-maker', type: '04 / WEB APPLICATION', image: '/assets/quiz-maker.webp' },
];
const achievements = [
  { title: 'Futureforce Women in Tech Summit', org: 'Salesforce', date: '2024', detail: 'Selected among 120 students nationwide from nearly 20 universities to attend Salesforce’s Futureforce Women in Tech Summit.', mark: '120', unit: 'STUDENTS' },
  { title: 'Python Certification', org: 'Banasthali Vidyapith', date: 'CERTIFICATION', detail: 'Successfully completed the Python certification offered by Banasthali Vidyapith.', mark: 'PY', unit: 'PYTHON' },
  { title: 'GitHub Copilot Certification', org: 'GitHub', date: 'CERTIFICATION', detail: 'Completed the GitHub Copilot certification, building familiarity with AI-assisted software development workflows.', mark: 'AI', unit: 'COPILOT' },
  { title: 'Technical Lead', org: 'GeeksforGeeks Campus Club', date: 'COLLEGE', detail: 'Served as Technical Lead, supporting the campus technical community and its learning initiatives.', mark: 'GFG', unit: 'CAMPUS CLUB' },
  { title: 'Hack Celestia', org: 'College-level Hackathon', date: 'RUNNER-UP', detail: 'Achieved runner-up position in the college-level hackathon.', mark: '02', unit: 'PLACE' },
  { title: 'LeetCode Practice', org: 'Problem Solving', date: '700+ PROBLEMS', detail: 'Solved more than 700 LeetCode problems, consistently strengthening data structures, algorithms and problem-solving skills.', mark: '700+', unit: 'PROBLEMS' },
  { title: 'Green Belt', org: 'Karate', date: 'MARTIAL ARTS', detail: 'Earned a Green Belt in Karate.', mark: 'G', unit: 'BELT' },
];
const social = [
  { label: 'GitHub', value: 'github.com/aabha40', href: 'https://github.com/aabha40', Icon: Github },
  { label: 'LinkedIn', value: 'linkedin.com/in/aabha-shukla', href: 'https://www.linkedin.com/in/aabha-shukla/', Icon: Linkedin },
  { label: 'LeetCode', value: 'leetcode.com/u/aabha7534', href: 'https://leetcode.com/u/aabha7534/', Icon: Code2 },
  { label: 'Medium', value: 'medium.com/@aabhasiddhishukla', href: 'https://medium.com/@aabhasiddhishukla', Icon: Globe },
  { label: 'Email', value: 'aabhasiddhishukla@gmail.com', href: 'mailto:aabhasiddhishukla@gmail.com', Icon: Mail },
];
function Stars() { return <div className="starfield" aria-hidden="true">
  {Array.from({ length: 190 }, (_, i) => <i key={i} style={{
    left: `${(i * 37.7) % 100}%`, top: `${(i * 61.3) % 100}%`,
    animationDelay: `${(i % 17) * -.63}s`,
    animationDuration: `${2.2 + (i % 8) * .8}s`,
    opacity: .25 + (i % 7) * .1,
    width: i % 13 === 0 ? '3px' : '2px',
    height: i % 13 === 0 ? '3px' : '2px'
  }} />)}
  {Array.from({ length: 28 }, (_, i) => <b className="drifting-particle" key={`p${i}`} style={{
    left: `${(i * 29.7) % 100}%`, top: `${(i * 43.9) % 100}%`,
    animationDelay: `${(i % 11) * -1.4}s`,
    animationDuration: `${12 + (i % 9) * 2}s`,
    opacity: .25 + (i % 5) * .12
  }} />)}
  <span className="comet comet-one"/><span className="comet comet-two"/><span className="comet comet-three"/>
</div>; }
function Planet() { return <div className="planet-scene" aria-hidden="true"><div className="planet-halo"/><div className="planet-orbit orbit-one"/><div className="planet-orbit orbit-two"/><div className="planet-core"/><span className="moon moon-one"/><span className="moon moon-two"/></div>; }
function App() {
  const [active, setActive] = useState('home'); const [mobileOpen, setMobileOpen] = useState(false); const cursorRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll(); const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  useEffect(() => { const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-35% 0px -55% 0px' }); nav.forEach(n => { const el = document.getElementById(n.id); if (el) observer.observe(el); }); return () => observer.disconnect(); }, []);
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setActive(id); setMobileOpen(false); };
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || window.matchMedia('(pointer: coarse)').matches) return;
    const move = (event: MouseEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.style.opacity = '1';
    };
    const down = () => cursor.classList.add('is-pressed');
    const up = () => cursor.classList.remove('is-pressed');
    const over = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      cursor.classList.toggle('is-hovering', !!target?.closest('a, button, [role="button"], .project-card, .achievement-card, .timeline-card'));
    };
    const leave = () => { cursor.style.opacity = '0'; };
    document.addEventListener('mousemove', move);
    document.addEventListener('mousedown', down);
    document.addEventListener('mouseup', up);
    document.addEventListener('mouseover', over);
    document.addEventListener('mouseleave', leave);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mousedown', down);
      document.removeEventListener('mouseup', up);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
    };
  }, []);

  return <div className="app-shell"><div className="custom-cursor" ref={cursorRef} aria-hidden="true"/><Stars/><div className="aurora aurora-one"/><div className="aurora aurora-two"/><div className="nebula nebula-a"/><div className="nebula nebula-b"/><motion.div className="scroll-progress" style={{ scaleX: progress }}/>
    <header className="mobile-top"><a className="brand-mini" href="#home">AS<span>.</span></a><button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button></header>
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <button className="profile-link" onClick={() => go('home')}><img src="/assets/aabha-profile.webp" alt="Aabha Shukla"/><span className="profile-name">AABHA SHUKLA</span><span className="profile-role">SOFTWARE ENGINEER</span></button>
      <div className="side-line"/>
      <nav aria-label="Main navigation">{nav.map(({ id, label, Icon }) => <button key={id} className={`nav-item ${active === id ? 'active' : ''}`} onClick={() => go(id)} title={label}><Icon size={18}/><span>{label}</span></button>)}</nav>
</aside>
    <main className="main-content">
      <section id="home" className="hero section-shell"><div className="hero-copy"><p className="eyebrow"><span className="live-dot"/> AVAILABLE FOR OPPORTUNITIES</p><motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}><h1>Hi,<br/>I'm <em>Aabha</em>,<br/><span className="hero-role">software engineer.</span></h1><p className="hero-description">I build thoughtful software at the intersection of <b>backend engineering</b>, <b>distributed systems</b> and <b>AI</b>.</p><div className="hero-actions"><button className="button-primary" onClick={() => go('contact')}>LET'S CONNECT <ArrowUpRight size={15}/></button><a className="button-ghost" href="https://drive.google.com/file/d/1vsZun6UNsQu585-XDrPLoV8kR6rDMUSx/view?usp=sharing" target="_blank" rel="noreferrer">VIEW RESUME <Download size={14}/></a></div></motion.div><div className="hero-foot"><span>SCROLL TO EXPLORE</span><ChevronDown size={14}/></div></div><div className="hero-visual"><div className="visual-frame"><img src="/assets/aabha-profile.webp" alt="Aabha standing outdoors"/><div className="image-caption"><span>BASED IN INDIA</span><span><MapPin size={12}/> OPEN TO RELOCATION</span></div></div><div className="hero-orbit-label label-top">BUILD · LEARN · REPEAT</div><div className="hero-orbit-label label-bottom">CS — ARTIFICIAL INTELLIGENCE</div><Planet/></div><div className="hero-index">01 <span>—</span> 07</div></section>
      <section id="about" className="section-shell content-section about-section"><div className="section-intro"><p className="eyebrow">A LITTLE ABOUT ME / 01</p><h2>Curious by nature.<br/><em>Engineer by choice.</em></h2><p className="section-lede">I enjoy turning complex problems into reliable, useful products.</p></div><div className="about-body"><div className="about-text"><p>I'm Aabha Shukla, a Computer Science – Artificial Intelligence graduate from <b>Banasthali Vidyapith</b>, where I completed my B.Tech with a CGPA of 9.18. I’m passionate about software engineering and enjoy working on problems that require a mix of strong fundamentals, thoughtful design and practical implementation. My interests span backend engineering, distributed systems, cloud technologies and applied artificial intelligence.</p><p>During my internship with the Big Data Storage and Computing team at <b>Salesforce</b>, I worked with technologies such as HBase, Apache Phoenix, Hadoop and HDFS. I contributed to performance testing and release validation workflows, worked with large HBase datasets, designed an HDFS-backed hash-key store for efficient single-row lookups, and benchmarked workloads under hot-cache and cold-cache conditions. This experience strengthened my understanding of data-intensive systems, performance measurement, caching and reliability at scale.</p><p>At <b>CDAC</b>, I worked on a deep learning-based, zero-shot voice cloning pipeline using Coqui TTS and PyTorch. I implemented an end-to-end workflow involving audio preprocessing, speaker embedding extraction and speech synthesis, and explored how model and embedding choices affect naturalness and speaker similarity. The project helped me deepen my practical experience with Python, neural networks and audio signal processing.</p><p>Beyond internships, I enjoy building projects that connect engineering concepts with real-world use cases. From SwiftAid, a real-time emergency ride allocation platform, to Breast Aware and an AI-powered course builder, I like taking an idea from architecture and implementation through to a usable product. I’m also continuously improving my problem-solving skills through coding practice and exploring tools that make software development more effective.</p><p>I value curiosity, ownership and continuous learning. I enjoy collaborating with people, understanding how systems work beneath the surface, and improving solutions through iteration. Outside technology, I like watching cricket and cooking.</p><div className="about-tags"><span>BACKEND ENGINEERING</span><span>DISTRIBUTED SYSTEMS</span><span>APPLIED AI</span></div></div><a className="resume-card" href="https://drive.google.com/file/d/1vsZun6UNsQu585-XDrPLoV8kR6rDMUSx/view?usp=sharing" target="_blank" rel="noreferrer"><div className="resume-glow"><Sparkles size={22}/></div><span className="eyebrow">AABHA SHUKLA / CV</span><strong>My Resume</strong><span className="resume-link">OPEN DOCUMENT <ArrowUpRight size={14}/></span></a></div></section>
      <section id="skills" className="section-shell content-section skills-section"><div className="section-intro"><p className="eyebrow">TOOLS OF THE TRADE / 02</p><h2>My <em>Skills</em></h2><p className="section-lede">A growing toolkit for building, shipping and scaling ideas.</p></div><div className="skills-layout"><div className="skill-groups">{skillGroups.map(g => <div className="skill-group" key={g.title}><h3>{g.title}</h3><div className="skill-chips">{g.items.map(s => <span key={s}>{s}</span>)}</div></div>)}</div><div className="orbit-panel"><div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><div className="orbit-ring ring-c"/><div className="orbit-center"><Code2 size={26}/><small>BUILDING<br/>IN ORBIT</small></div>{orbitSkills.map((s,i) => <span className={`orbit-word word-${i}`} key={s}>{s}</span>)}</div></div></section>
      <section id="experience" className="section-shell content-section experience-section"><div className="section-intro"><p className="eyebrow">WHERE I'VE BEEN / 03</p><h2>My <em>Experience</em></h2><p className="section-lede">Learning from real systems, real scale and real-world constraints.</p></div><div className="timeline">
        <article className="timeline-item"><div className="timeline-date">MAY 2025 — JUL 2025 <span>HYDERABAD, INDIA</span></div><div className="timeline-card"><div className="timeline-heading"><div><h3>Software Engineering Intern</h3><p>Salesforce <span>· Big Data Storage & Computing</span></p></div><span className="company-mark">SF</span></div><ul><li>Integrated Business Rule Engine performance tests into the big-data release sign-off pipeline, automating performance validation before releases.</li><li>Ran Phoenix SQL UPSERT and read workloads on 10M+ row HBase tables using a multithreaded Java test framework; reported latency percentiles from P90 to P99.9.</li><li>Designed an HDFS-backed hash-key store for direct single-row HBase lookups, avoiding full table scans and large in-memory key lists.</li><li>Benchmarked hot-cache and cold-cache reads, verified row counts after upserts, and measured roughly 40× lower per-row cost with larger UPSERT batches.</li></ul><div className="stack-line">HBASE · APACHE PHOENIX · HADOOP · HDFS · JAVA · DISTRIBUTED SYSTEMS</div></div></article>
        <article className="timeline-item"><div className="timeline-date">JAN 2026 — JUN 2026 <span>PUNE, INDIA</span></div><div className="timeline-card"><div className="timeline-heading"><div><h3>Project Intern</h3><p>CDAC <span>· Speech & AI</span></p></div><span className="company-mark">CDAC</span></div><ul><li>Built a zero-shot voice cloning pipeline using Coqui TTS and pretrained models to generate speaker-consistent speech from short audio samples.</li><li>Implemented an end-to-end Python and PyTorch workflow covering audio preprocessing, speaker embedding extraction and TTS-based synthesis.</li><li>Evaluated voice-cloning architectures and speaker embedding techniques against naturalness and speaker-similarity criteria.</li></ul><div className="stack-line">PYTHON · PYTORCH · COQUI TTS · DEEP LEARNING · AUDIO SIGNAL PROCESSING</div></div></article>
      </div></section>
      <section id="projects" className="section-shell content-section projects-section"><div className="section-intro"><p className="eyebrow">THINGS I'VE MADE / 04</p><h2>Selected <em>Projects</em></h2><p className="section-lede">A few problems I've enjoyed solving — with more experiments on GitHub.</p></div><div className="project-grid">{projects.map((p,i) => <motion.article className="project-card" key={p.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ delay: i*.08 }}><div className="project-art"><img className="project-art-image" src={p.image} alt={`${p.name} project visual`} loading="lazy"/><div className="project-art-shade"/><span className="art-index">{String(i+1).padStart(2,'0')}</span><span className="art-type">{p.type}</span></div><div className="project-info"><div className="project-topline"><span>{p.date}</span><span>0{i+1} / 04</span></div><h3>{p.name}</h3><p className="project-subtitle">{p.subtitle}</p><p className="project-desc">{p.desc}</p><div className="project-stack">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-links"><a href={p.github} target="_blank" rel="noreferrer"><Github size={15}/> SOURCE CODE <ArrowUpRight size={13}/></a></div></div></motion.article>)}</div></section>
      <section id="achievements" className="section-shell content-section achievements-section"><div className="section-intro"><p className="eyebrow">MILESTONES & RECOGNITION / 05</p><h2>My <em>Achievements</em></h2><p className="section-lede">A few moments and milestones I'm proud of.</p></div><div className="achievement-grid">{achievements.map((a,i) => <motion.article className="achievement-card" key={a.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*.07 }}><div className="achievement-number">{String(i+1).padStart(2,'0')} <span>✳</span></div><div className="achievement-mark">{a.mark}<small>{a.unit}</small></div><div className="achievement-copy"><span className="achievement-date">{a.date}</span><h3>{a.title}</h3><p className="achievement-org">{a.org}</p><p>{a.detail}</p></div></motion.article>)}</div></section>
      <section id="contact" className="section-shell content-section contact-section"><div className="section-intro"><p className="eyebrow">HAVE A GOOD ONE IN MIND? / 06</p><h2>Let's build<br/><em>something great.</em></h2><p className="section-lede">Open to software engineering opportunities, interesting problems and thoughtful collaborations.</p></div><div className="contact-layout"><div className="contact-main"><span className="contact-kicker">GET IN TOUCH</span><a className="email-link" href="mailto:aabhasiddhishukla@gmail.com">aabhasiddhishukla<br/><em>@gmail.com</em><ArrowUpRight size={25}/></a><div className="contact-meta"><span><MapPin size={14}/> INDIA · OPEN TO RELOCATION</span><span><Send size={14}/> TYPICALLY REPLIES SOON</span></div></div><div className="social-list">{social.map(({label,value,href,Icon}) => <a key={label} href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer"><span className="social-icon"><Icon size={18}/></span><span><small>{label}</small><strong>{value}</strong></span><ArrowUpRight size={16}/></a>)}</div></div><footer><span>DESIGNED & BUILT WITH CURIOSITY BY AABHA SHUKLA</span><span>© 2026 · ALL SYSTEMS NOMINAL</span><button onClick={() => go('home')}>BACK TO TOP ↑</button></footer></section>
    </main>
  </div>;
}
export default App;
