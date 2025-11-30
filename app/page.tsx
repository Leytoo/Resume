"use client";
import React, { useState } from 'react';
import { 
  Github, Mail, MapPin, ArrowUpRight, ArrowLeft, Play, Cpu, Clock, Terminal, 
  Code, Database, Layout, PenTool, Server, ChevronDown, 
  MessageCircle, Brain, Users, Zap, Monitor, Smile, Search, Plus, Trash2, RefreshCw,
  Phone, Briefcase, User, Home as HomeIcon, Info, ExternalLink
} from 'lucide-react';

// --- TYPESCRIPT INTERFACES ---
interface Process {
  id: string;
  arrival: number;
  burst: number;
  remaining: number;
  completed: boolean;
  waitingTime?: number;
  turnAroundTime?: number;
}

interface GanttBlock {
  pid: string;
  startTime: number;
  endTime: number;
}

interface HomePageProps {
  onNavigateToProject: () => void;
  onNavigateToSkills: () => void;
  onNavigateToAbout: () => void;
}

interface CommonPageProps {
  onNavigate: () => void;
}

// --- MAIN APP COMPONENT ---
export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  return (
    <div className="min-h-screen text-gray-200 font-sans selection:bg-orange-500 selection:text-white transition-colors duration-500 bg-[#0a0a0a]">
      
      {/* GLOBAL BACKGROUND STYLES */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[#050505]"></div>
        {/* Orange Glow (Top Right / Center) matching the image */}
        <div 
          className="absolute top-[-10%] right-[-10%] w-[80vh] h-[80vh] rounded-full blur-[120px] opacity-40"
          style={{ background: 'radial-gradient(circle, #ff6b00 0%, transparent 70%)' }}
        ></div>
        {/* Subtle Blue/Purple Glow (Bottom Left) for contrast */}
         <div 
          className="absolute bottom-[-10%] left-[-10%] w-[60vh] h-[60vh] rounded-full blur-[100px] opacity-20"
          style={{ background: 'radial-gradient(circle, #4f46e5 0%, transparent 70%)' }}
        ></div>
      </div>

      {/* CONTENT AREA */}
      <div className="relative z-10 w-full h-full">
        {currentPage === 'home' && (
          <HomePage 
            onNavigateToProject={() => setCurrentPage('project')} 
            onNavigateToSkills={() => setCurrentPage('skills')}
            onNavigateToAbout={() => setCurrentPage('about')}
          />
        )}
        {currentPage === 'project' && (
          <RoundRobinPage onNavigate={() => setCurrentPage('home')} />
        )}
        {currentPage === 'skills' && (
          <SkillsPage onNavigate={() => setCurrentPage('home')} />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={() => setCurrentPage('home')} />
        )}
      </div>

    </div>
  );
}

// --- HOME PAGE COMPONENT (Design Match: Albety Ramos) ---
function HomePage({ onNavigateToProject, onNavigateToSkills, onNavigateToAbout }: HomePageProps) {
  return (
    <main className="min-h-screen w-full relative flex flex-col justify-center px-6 md:px-12 lg:px-24 overflow-hidden">
      
      {/* 1. TOP LEFT: Status */}
      <div className="absolute top-8 left-6 md:left-12 flex items-center space-x-3 z-50">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <span className="text-sm font-medium text-gray-300 tracking-wide">Open to work</span>
      </div>

      {/* 2. TOP RIGHT: CTA Button */}
      <div className="absolute top-8 right-6 md:right-12 z-50">
        <button className="bg-[#ff9d00] hover:bg-[#ffb74d] text-black font-bold py-3 px-8 rounded-full transition-all shadow-[0_0_20px_rgba(255,157,0,0.3)] hover:shadow-[0_0_30px_rgba(255,157,0,0.5)] text-sm">
          Download CV
        </button>
      </div>

      {/* 3. MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto h-full mt-20 md:mt-0 pb-24 md:pb-0">
        
        {/* LEFT COLUMN: Typography */}
        <div className="space-y-8 z-20 order-2 md:order-1">
            <div>
              <h2 className="text-[#ff9d00] font-bold text-xl md:text-2xl mb-4 tracking-wide">BSIT Student / Developer</h2>
              <h1 className="text-6xl md:text-7xl lg:text-9xl font-bold text-white leading-[0.9] tracking-tighter">
                Joselito<br />
                Panimdim
              </h1>
            </div>

            <div className="space-y-5 text-gray-400 pt-4">
               <div className="flex items-center space-x-4 group cursor-pointer">
                  <div className="text-[#ff9d00] group-hover:scale-110 transition-transform"><Mail size={22} /></div>
                  <span className="text-lg group-hover:text-white transition-colors">panimdim217@gmail.com</span>
               </div>
               <div className="flex items-center space-x-4 group cursor-pointer">
                  <div className="text-[#ff9d00] group-hover:scale-110 transition-transform"><Phone size={22} /></div>
                  <span className="text-lg group-hover:text-white transition-colors">+63 991 733 1365</span>
               </div>
               <div className="flex items-center space-x-4 group cursor-pointer">
                  <div className="text-[#ff9d00] group-hover:scale-110 transition-transform"><MapPin size={22} /></div>
                  <span className="text-lg group-hover:text-white transition-colors">Centro,Ibabao,Cordova, Cebu</span>
               </div>
            </div>
        </div>

        {/* RIGHT COLUMN: Moody Portrait */}
        <div className="relative flex justify-center md:justify-end h-[400px] md:h-auto items-center order-1 md:order-2">
            {/* Cinematic Orange Backlight */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#ff6b00] rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
            
            {/* Image Container */}
            <div className="relative w-full max-w-sm aspect-3/4 rounded-4xl overflow-hidden border border-white/10 shadow-2xl group grayscale hover:grayscale-0 transition-all duration-700">
               
               {/* User's Picture */}
               <img 
                  src="1.jpg" 
                  alt="Joselito Panimdim" 
                  className="w-full h-full object-cover"
               />
               
               {/* Overlay Content */}
               <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-90"></div>
               <div className="absolute bottom-8 left-0 right-0 text-center z-10 pb-6">
                   <p className="text-[#ff9d00] text-xs font-bold uppercase tracking-[0.2em] mb-2">Portfolio 2024</p>
               </div>
            </div>
        </div>
      </div>

      {/* 4. FLOATING BOTTOM NAV (Glass Pill) */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4">
        <div className="flex items-center justify-between bg-black/40 backdrop-blur-xl border border-white/10 rounded-full p-2 shadow-2xl gap-1">
          <button className="flex items-center space-x-2 px-5 py-3 bg-white text-black rounded-full font-bold transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            <HomeIcon size={18} />
            <span className="hidden sm:inline">Home</span>
          </button>
          
          <button 
             onClick={onNavigateToAbout}
             className="flex items-center space-x-2 px-5 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-full font-medium transition-all"
          >
            <Info size={18} />
            <span className="hidden sm:inline">About</span>
          </button>

          <button 
             onClick={onNavigateToProject}
             className="flex items-center space-x-2 px-5 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-full font-medium transition-all"
          >
            <Briefcase size={18} />
            <span className="hidden sm:inline">Projects</span>
          </button>

          <button 
             onClick={onNavigateToSkills}
             className="flex items-center space-x-2 px-5 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-full font-medium transition-all"
          >
            <User size={18} />
            <span className="hidden sm:inline">Skills</span>
          </button>
        </div>
      </div>

    </main>
  );
}

// --- ABOUT PAGE COMPONENT ---
function AboutPage({ onNavigate }: CommonPageProps) {
  return (
    <div className="min-h-screen p-6 md:p-12 max-w-6xl mx-auto flex flex-col pt-24 relative overflow-hidden">
       <nav className="fixed top-8 left-6 md:left-12 z-50">
        <button 
          onClick={onNavigate}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center flex-1">
        {/* Left Column: Image with new 1.jpg */}
        <div className="relative order-2 md:order-1 flex justify-center">
           <div className="absolute inset-0 bg-[#ff6b00] blur-[120px] opacity-10 rounded-full"></div>
           <div className="relative z-10 w-full max-w-md aspect-square rounded-[3rem] overflow-hidden border border-white/5 bg-white/2">
              <img 
                src="1.jpg" 
                alt="Joselito Panimdim" 
                className="w-full h-full object-cover"
              />
           </div>
        </div>

        {/* Right Column: Content */}
        <div className="order-1 md:order-2 space-y-8">
          <div>
            <h2 className="text-[#ff9d00] font-medium text-lg tracking-wide mb-2">About Me</h2>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Who I Am</h1>
          </div>
          
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p className="border-l-4 border-[#ff9d00] pl-6 italic text-white/90">
              "I'm Joselito Panimdim, a 3rd-year college student currently pursuing a Bachelor of Science in Information Technology (BSIT)."
            </p>
            
            <p>
              My journey in technology is driven by a genuine curiosity for how things work under the hood. As a student, I am constantly exploring new programming languages, frameworks, and design principles to build applications that are not only functional but also intuitive to use.
            </p>
            
            <p>
              I focus on bridging the gap between complex logic and clean design. Whether it's solving algorithmic problems or crafting user interfaces, I approach every project with a mindset to learn and improve.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-4">
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300">
               🎓 3rd Year BSIT
             </div>
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300">
               📍 Cordova, Cebu
             </div>
             <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300">
               💻 Web Developer
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- SKILLS PAGE COMPONENT ---
function SkillsPage({ onNavigate }: CommonPageProps) {
  const techSkills = [
    { name: "React.js", icon: <Code size={20} className="text-blue-400" /> },
    { name: "Next.js", icon: <Terminal size={20} className="text-white" /> },
    { name: "Tailwind CSS", icon: <Layout size={20} className="text-cyan-400" /> },
    { name: "Java", icon: <Cpu size={20} className="text-red-400" /> },
    { name: "MySQL", icon: <Database size={20} className="text-blue-300" /> },
    { name: "Git & GitHub", icon: <Github size={20} className="text-gray-400" /> },
  ];

  const softSkills = [
    { name: "Communication", icon: <MessageCircle size={20} className="text-green-400" /> },
    { name: "Problem Solving", icon: <Brain size={20} className="text-yellow-400" /> },
    { name: "Leadership", icon: <Users size={20} className="text-orange-400" /> },
    { name: "Adaptability", icon: <Zap size={20} className="text-purple-400" /> },
    { name: "Computer Literacy", icon: <Monitor size={20} className="text-blue-500" /> },
    { name: "Customer Service", icon: <Smile size={20} className="text-pink-400" /> },
    { name: "Active Listening", icon: <Search size={20} className="text-teal-400" /> },
  ];

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-6xl mx-auto flex flex-col pt-24">
       <nav className="fixed top-8 left-6 md:left-12 z-50">
        <button 
          onClick={onNavigate}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </button>
      </nav>

      <div className="space-y-4 mb-16">
        <h2 className="text-[#ff9d00] font-medium text-lg tracking-wide">Competencies</h2>
        <h1 className="text-5xl md:text-6xl font-bold text-white">Skills & Expertise</h1>
        <p className="text-gray-400 max-w-2xl text-lg leading-relaxed">
          A comprehensive overview of my technical stack and professional capabilities.
        </p>
      </div>

      <div className="mb-16">
        <h3 className="text-white font-bold text-xl mb-8 flex items-center space-x-3 border-b border-white/10 pb-4">
          <Cpu size={24} className="text-[#ff9d00]"/>
          <span>Technical Skills</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {techSkills.map((skill, index) => (
            <div key={index} className="bg-white/3 border border-white/10 p-5 rounded-2xl flex items-center justify-between hover:bg-white/8 hover:border-[#ff9d00]/30 transition-all cursor-default group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-black/40 rounded-xl group-hover:scale-110 transition-transform shadow-inner">
                  {skill.icon}
                </div>
                <span className="font-medium text-gray-200 text-lg">{skill.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-white font-bold text-xl mb-8 flex items-center space-x-3 border-b border-white/10 pb-4">
          <Users size={24} className="text-[#ff9d00]"/>
          <span>Soft Skills</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {softSkills.map((skill, index) => (
            <div key={index} className="bg-white/3 border border-white/10 p-5 rounded-2xl flex items-center justify-between hover:bg-white/8 hover:border-[#ff9d00]/30 transition-all cursor-default group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                  {skill.icon}
                </div>
                <span className="font-medium text-gray-200 text-lg">{skill.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-20 text-center pb-12">
        <button 
           onClick={onNavigate}
           className="text-[#ff9d00] hover:text-white text-lg font-medium underline underline-offset-8 decoration-[#ff9d00]/50 hover:decoration-white transition-all"
        >
          View my Project Portfolio
        </button>
      </div>
    </div>
  );
}

// --- ROUND ROBIN PAGE COMPONENT ---
function RoundRobinPage({ onNavigate }: CommonPageProps) {
  // ***************************************************************
  // 👇 PASTE YOUR LINKS HERE 👇
  const githubLink = "https://github.com/YourUsername/round-robin-simulation"; 
  const vercelLink = "https://appsdev-1.vercel.app/"; 
  // ***************************************************************

  const [processes, setProcesses] = useState<Process[]>([
    { id: 'P1', arrival: 0, burst: 8, remaining: 8, completed: false },
    { id: 'P2', arrival: 1, burst: 6, remaining: 6, completed: false },
    { id: 'P3', arrival: 3, burst: 3, remaining: 3, completed: false },
    { id: 'P4', arrival: 5, burst: 2, remaining: 2, completed: false },
    { id: 'P5', arrival: 6, burst: 4, remaining: 4, completed: false },
  ]);
  const [quantum, setQuantum] = useState<number>(4);
  const [ganttChart, setGanttChart] = useState<GanttBlock[]>([]);
  const [readyQueueHistory, setReadyQueueHistory] = useState<string[]>([]);
  const [avgTurnaround, setAvgTurnaround] = useState<string | number>(0);
  const [avgWaiting, setAvgWaiting] = useState<string | number>(0);

  const addProcess = () => {
    const newId = `P${processes.length + 1}`;
    setProcesses([...processes, { id: newId, arrival: 0, burst: 5, remaining: 5, completed: false }]);
  };

  const removeProcess = (index: number) => {
    const newProc = [...processes];
    newProc.splice(index, 1);
    setProcesses(newProc);
  };

  const handleInputChange = (index: number, field: keyof Process, value: string) => {
    const newProc = [...processes];
    if (field === 'arrival' || field === 'burst') {
        // @ts-ignore
        newProc[index][field] = Number(value);
    }
    if(field === 'burst') newProc[index].remaining = Number(value);
    setProcesses(newProc);
  };

  const runSimulation = () => {
    let currentTime = 0;
    let completedCount = 0;
    
    let gantt: GanttBlock[] = [];
    let queueHistory: string[] = []; 
    
    let procList: Process[] = processes.map(p => ({ 
        ...p, 
        remaining: p.burst, 
        completed: false, 
        waitingTime: 0, 
        turnAroundTime: 0 
    }));
    const n = procList.length;

    let pending = [...procList].sort((a, b) => a.arrival - b.arrival);
    let readyQ: Process[] = [];
    
    while(pending.length > 0 && pending[0].arrival <= currentTime) {
        // @ts-ignore
        readyQ.push(pending.shift() as Process);
    }

    while (completedCount < n) {
        if (readyQ.length === 0) {
            if (pending.length > 0) {
                currentTime = pending[0].arrival;
                while(pending.length > 0 && pending[0].arrival <= currentTime) {
                    // @ts-ignore
                    readyQ.push(pending.shift() as Process);
                }
            } else {
                break; 
            }
        }

        let currentProc = readyQ.shift();

        if (currentProc) {
            queueHistory.push(currentProc.id);

            let executeTime = Math.min(quantum, currentProc.remaining);
            
            gantt.push({
                pid: currentProc.id,
                startTime: currentTime,
                endTime: currentTime + executeTime
            });

            currentProc.remaining -= executeTime;
            currentTime += executeTime;

            while(pending.length > 0 && pending[0].arrival <= currentTime) {
                // @ts-ignore
                readyQ.push(pending.shift() as Process);
            }

            if (currentProc.remaining > 0) {
                readyQ.push(currentProc);
            } else {
                currentProc.completed = true;
                completedCount++;
                currentProc.turnAroundTime = currentTime - currentProc.arrival;
                currentProc.waitingTime = (currentProc.turnAroundTime || 0) - currentProc.burst;
                
                let originalIndex = procList.findIndex(p => p.id === currentProc!.id);
                procList[originalIndex] = currentProc;
            }
        }
    }

    setGanttChart(gantt);
    setReadyQueueHistory(queueHistory);

    const totalWT = procList.reduce((acc, p) => acc + (p.waitingTime || 0), 0);
    const totalTAT = procList.reduce((acc, p) => acc + (p.turnAroundTime || 0), 0);
    setAvgWaiting((totalWT / n).toFixed(2));
    setAvgTurnaround((totalTAT / n).toFixed(2));
  };

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-5xl mx-auto flex flex-col pt-24 relative">
      
      {/* HEADER NAV & LINKS */}
      <nav className="fixed top-8 left-6 md:left-12 z-50 flex items-center justify-between w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] pointer-events-none">
        <button 
          onClick={onNavigate} 
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors font-bold group bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 pointer-events-auto"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> <span>BACK</span>
        </button>

        <div className="flex gap-3 pointer-events-auto">
          {/* GITHUB LINK BUTTON */}
          <a 
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer" 
            className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full backdrop-blur-md transition-all border border-white/10"
          >
            <Github size={18} />
            <span className="hidden sm:inline">Source Code</span>
          </a>

          {/* VERCEL/LIVE LINK BUTTON */}
          <a 
            href={vercelLink}
            target="_blank"
            rel="noopener noreferrer" 
            className="flex items-center space-x-2 bg-[#ff9d00] hover:bg-[#ffb74d] text-black px-4 py-2 rounded-full transition-all shadow-[0_0_15px_rgba(255,157,0,0.3)] font-bold"
          >
            <ArrowUpRight size={18} />
            <span className="hidden sm:inline">Another Project</span>
          </a>
        </div>
      </nav>

      <div className="mb-8 mt-8">
        <h1 className="text-3xl font-bold text-white mb-2">ROUND ROBIN SIMULATION</h1>
        <p className="text-gray-400">CPU Scheduling Algorithm</p>
      </div>

      {/* 1. INPUT TABLE */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-4">
            <h2 className="font-bold text-lg text-[#ff9d00]">TIME SLICE = {quantum}</h2>
            <div className="flex gap-2">
                 <button onClick={() => setQuantum(q => Math.max(1, q-1))} className="bg-white/10 text-white px-3 py-1 rounded hover:bg-white/20">-</button>
                 <button onClick={() => setQuantum(q => q+1)} className="bg-white/10 text-white px-3 py-1 rounded hover:bg-white/20">+</button>
            </div>
        </div>
        
        <div className="border border-green-700/50 rounded-xl overflow-hidden shadow-lg shadow-green-900/10">
            <table className="w-full text-center border-collapse">
                <thead>
                    <tr className="bg-[#4caf50] text-black">
                        <th rowSpan={2} className="border border-green-800 p-3 font-bold">PROCESS</th>
                        <th rowSpan={2} className="border border-green-800 p-3 font-bold">ARRIVAL TIME</th>
                        <th colSpan={2} className="border border-green-800 p-3 font-bold">BURST TIME</th>
                        <th rowSpan={2} className="border border-green-800 p-3 w-16">Act</th>
                    </tr>
                    <tr className="bg-[#66bb6a] text-black">
                        <th className="border border-green-800 p-3 font-bold">TOTAL</th>
                        <th className="border border-green-800 p-3 font-bold">REMAINING</th>
                    </tr>
                </thead>
                <tbody>
                    {processes.map((p, i) => (
                        <tr key={i} className="bg-black/20 hover:bg-white/5 transition-colors text-gray-200">
                            <td className="border border-white/10 p-3 font-bold">{p.id}</td>
                            <td className="border border-white/10 p-3">
                                <input 
                                  type="number" 
                                  value={p.arrival} 
                                  onChange={(e) => handleInputChange(i, 'arrival', e.target.value)} 
                                  className="w-20 text-center border border-white/20 bg-black/40 rounded text-white focus:border-[#4caf50] outline-none p-1"
                                />
                            </td>
                            <td className="border border-white/10 p-3">
                                <input 
                                  type="number" 
                                  value={p.burst} 
                                  onChange={(e) => handleInputChange(i, 'burst', e.target.value)} 
                                  className="w-20 text-center border border-white/20 bg-black/40 rounded text-white focus:border-[#4caf50] outline-none p-1"
                                />
                            </td>
                            <td className="border border-white/10 p-3 font-mono text-gray-400">
                                {p.remaining}
                            </td>
                            <td className="border border-white/10 p-3">
                                <button onClick={() => removeProcess(i)} className="text-red-400 hover:text-red-300 transition-colors"><Trash2 size={18}/></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        <div className="flex justify-between mt-6">
            <button onClick={addProcess} className="flex items-center space-x-2 text-[#4caf50] font-bold hover:text-green-300 bg-white/5 px-4 py-2 rounded-lg transition-colors">
                <Plus size={18}/> <span>Add Process</span>
            </button>
            <button 
                onClick={runSimulation}
                className="bg-[#4caf50] hover:bg-green-500 text-black font-bold py-2 px-8 rounded-lg shadow-[0_0_15px_rgba(76,175,80,0.3)] flex items-center space-x-2 transition-all"
            >
                <Play size={18} fill="black" /> <span>SIMULATE</span>
            </button>
        </div>
      </div>

      {/* 2. READY QUEUE STRIP */}
      {readyQueueHistory.length > 0 && (
          <div className="mb-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="font-bold mb-3 uppercase text-gray-400 text-sm tracking-wider">Ready Queue (Execution Order):</h3>
            <div className="flex flex-wrap border border-white/20 rounded-lg overflow-hidden">
                {readyQueueHistory.map((pid, idx) => (
                    <div key={idx} className="flex-1 min-w-12 border-r border-white/20 p-3 text-center font-bold bg-white/5 text-white last:border-r-0">
                        {pid}
                    </div>
                ))}
            </div>
          </div>
      )}

      {/* 3. GANTT CHART */}
      {ganttChart.length > 0 && (
          <div className="mb-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h3 className="font-bold mb-3 uppercase text-gray-400 text-sm tracking-wider">Gantt Chart:</h3>
            <div className="flex items-start overflow-x-auto pb-6 custom-scrollbar">
                {ganttChart.map((block, idx) => (
                    <div key={idx} className="flex flex-col items-start relative mr-1">
                        {/* The Green Bubble */}
                        <div 
                           className="h-14 bg-[#4caf50] border-2 border-green-800/50 flex items-center justify-center font-bold text-black text-lg shadow-[0_4px_10px_rgba(76,175,80,0.2)]"
                           style={{ 
                               width: `${(block.endTime - block.startTime) * 40}px`, 
                               minWidth: '50px',
                               borderRadius: '16px',
                           }}
                        >
                            {block.pid}
                        </div>
                        
                        {/* Time Markers */}
                        <div className="w-full flex justify-between text-xs font-bold mt-2 px-1 text-gray-400">
                            <span>{block.startTime}</span>
                            {idx === ganttChart.length - 1 && <span className="absolute right-0">{block.endTime}</span>}
                        </div>
                    </div>
                ))}
            </div>
            
            {/* Stats */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 bg-white/3 rounded-xl border border-white/10">
                   <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">Average Waiting Time</p>
                   <p className="text-3xl font-bold text-white">{avgWaiting} <span className="text-sm text-gray-500">ms</span></p>
                </div>
                <div className="p-6 bg-white/3 rounded-xl border border-white/10">
                   <p className="text-gray-400 text-sm uppercase tracking-wide mb-1">Average Turnaround Time</p>
                   <p className="text-3xl font-bold text-white">{avgTurnaround} <span className="text-sm text-gray-500">ms</span></p>
                </div>
            </div>
          </div>
      )}

    </div>
  );
} 