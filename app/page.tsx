"use client";
import React, { useState } from 'react';
import { 
  Github, Mail, MapPin, ArrowUpRight, ArrowLeft, Play, Cpu, Clock, Terminal, 
  Code, Database, Layout, PenTool, Server, ChevronDown, 
  MessageCircle, Brain, Users, Zap, Monitor, Smile, Search, Plus, Trash2, RefreshCw,
  Phone, Briefcase, User, Home as HomeIcon, Info, ExternalLink, Settings, RotateCcw, BarChart3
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

// --- CPU SCHEDULER COMPONENT ---
function CpuScheduler({ onNavigate }: CommonPageProps) {
  // --- Colors & Styles matching the image ---
  const PROCESS_COLORS = [
    'bg-pink-500',   // P1
    'bg-purple-500', // P2
    'bg-red-500',    // P3
    'bg-green-500',  // P4
    'bg-lime-400',   // P5
    'bg-blue-500',
    'bg-yellow-500',
    'bg-cyan-500',
  ];

  const TEXT_COLORS = [
    'text-pink-500',
    'text-purple-500',
    'text-red-500',
    'text-green-500',
    'text-lime-400',
    'text-blue-500',
    'text-yellow-500',
    'text-cyan-500',
  ];

  // --- Algorithm Functions ---
  const solveFCFS = (processes: any[]) => {
    let currentTime = 0;
    const gantt: any[] = [];
    const solvedProcesses: any[] = [];

    const sorted = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);

    sorted.forEach((p) => {
      if (currentTime < p.arrivalTime) {
        currentTime = p.arrivalTime;
      }
      
      const startTime = currentTime;
      const completionTime = startTime + p.burstTime;
      const turnaroundTime = completionTime - p.arrivalTime;
      const waitingTime = turnaroundTime - p.burstTime;

      gantt.push({
        processId: p.id,
        startTime,
        endTime: completionTime,
        color: p.color
      });

      solvedProcesses.push({
        ...p,
        completionTime,
        turnaroundTime,
        waitingTime
      });

      currentTime = completionTime;
    });

    return { gantt, solvedProcesses };
  };

  const solveSJF = (processes: any[]) => {
    let currentTime = 0;
    let completed = 0;
    const n = processes.length;
    const gantt: any[] = [];
    const solvedProcesses: any[] = [];
    const isCompleted = new Array(n).fill(false);
    const proc = processes.map((p) => ({ ...p, remainingTime: p.burstTime }));

    while (completed < n) {
      let idx = -1;
      let minBurst = Infinity;

      for (let i = 0; i < n; i++) {
        if (!isCompleted[i] && proc[i].arrivalTime <= currentTime) {
          if (proc[i].burstTime < minBurst) {
            minBurst = proc[i].burstTime;
            idx = i;
          }
        }
      }

      if (idx !== -1) {
        const p = proc[idx];
        const startTime = currentTime;
        const completionTime = startTime + p.burstTime;
        
        gantt.push({
          processId: p.id,
          startTime,
          endTime: completionTime,
          color: p.color
        });

        solvedProcesses.push({
          ...processes[idx],
          completionTime,
          turnaroundTime: completionTime - p.arrivalTime,
          waitingTime: (completionTime - p.arrivalTime) - p.burstTime
        });

        isCompleted[idx] = true;
        completed++;
        currentTime = completionTime;
      } else {
        currentTime++;
      }
    }
    
    solvedProcesses.sort((a, b) => parseInt(a.id) - parseInt(b.id));

    return { gantt, solvedProcesses };
  };

  const solveRoundRobin = (processes: any[], quantum: number) => {
    let sortedProcesses = processes.map((p) => ({ ...p, remainingTime: p.burstTime })).sort((a, b) => a.arrivalTime - b.arrivalTime);
    
    let currentTime = 0;
    const gantt: any[] = [];
    const solvedProcesses: any[] = [];
    const readyQueue: any[] = [];
    const n = sortedProcesses.length;
    let completed = 0;
    
    let i = 0;
    if (n > 0 && sortedProcesses[0].arrivalTime > currentTime) {
      currentTime = sortedProcesses[0].arrivalTime;
    }

    while (i < n && sortedProcesses[i].arrivalTime <= currentTime) {
      readyQueue.push(sortedProcesses[i]);
      i++;
    }

    while (completed < n) {
      if (readyQueue.length === 0) {
        if (i < n) {
          currentTime = sortedProcesses[i].arrivalTime;
          while (i < n && sortedProcesses[i].arrivalTime <= currentTime) {
            readyQueue.push(sortedProcesses[i]);
            i++;
          }
        } else {
          break;
        }
      }

      const currentProcess = readyQueue.shift();
      const executeTime = Math.min(quantum, currentProcess.remainingTime);

      gantt.push({
        processId: currentProcess.id,
        startTime: currentTime,
        endTime: currentTime + executeTime,
        color: currentProcess.color
      });

      currentTime += executeTime;
      currentProcess.remainingTime -= executeTime;

      while (i < n && sortedProcesses[i].arrivalTime <= currentTime) {
        readyQueue.push(sortedProcesses[i]);
        i++;
      }

      if (currentProcess.remainingTime > 0) {
        readyQueue.push(currentProcess);
      } else {
        completed++;
        const completionTime = currentTime;
        const turnaroundTime = completionTime - currentProcess.arrivalTime;
        const waitingTime = turnaroundTime - currentProcess.burstTime;
        
        solvedProcesses.push({
          ...currentProcess,
          completionTime,
          turnaroundTime,
          waitingTime
        });
      }
    }

    solvedProcesses.sort((a, b) => parseInt(a.id) - parseInt(b.id));

    return { gantt, solvedProcesses };
  };

  // --- State Management ---
  const [algorithm, setAlgorithm] = useState('RR');
  const [timeQuantum, setTimeQuantum] = useState(4);
  const [processes, setProcesses] = useState([
    { id: '1', arrivalTime: 0, burstTime: 8, color: 'bg-pink-500', textColor: 'text-pink-500' },
    { id: '2', arrivalTime: 1, burstTime: 6, color: 'bg-purple-500', textColor: 'text-purple-500' },
    { id: '3', arrivalTime: 3, burstTime: 3, color: 'bg-red-500', textColor: 'text-red-500' },
    { id: '4', arrivalTime: 5, burstTime: 2, color: 'bg-green-500', textColor: 'text-green-500' },
    { id: '5', arrivalTime: 6, burstTime: 4, color: 'bg-lime-400', textColor: 'text-lime-400' },
  ]);
  
  const [newArrival, setNewArrival] = useState(0);
  const [newBurst, setNewBurst] = useState(1);

  const [results, setResults] = useState<any>({ gantt: [], solvedProcesses: [], avgWait: 0, avgTurnaround: 0, utilization: 0, throughput: 0 });

  React.useEffect(() => {
    let res: any = { gantt: [], solvedProcesses: [] };
    if (processes.length === 0) {
        setResults({ gantt: [], solvedProcesses: [], avgWait: 0, avgTurnaround: 0, utilization: 0, throughput: 0 });
        return;
    }

    if (algorithm === 'RR') {
      res = solveRoundRobin(processes, Number(timeQuantum));
    } else if (algorithm === 'FCFS') {
      res = solveFCFS(processes);
    } else if (algorithm === 'SJF') {
      res = solveSJF(processes);
    }

    const totalWait = res.solvedProcesses.reduce((acc: number, p: any) => acc + p.waitingTime, 0);
    const totalTurnaround = res.solvedProcesses.reduce((acc: number, p: any) => acc + p.turnaroundTime, 0);
    const lastCompletionTime = Math.max(...res.solvedProcesses.map((p: any) => p.completionTime));
    const firstArrivalTime = Math.min(...processes.map((p: any) => p.arrivalTime));
    const totalDuration = lastCompletionTime - firstArrivalTime;

    const throughput = totalDuration > 0 ? processes.length / totalDuration : 0;
    const totalBurst = processes.reduce((acc: number, p: any) => acc + p.burstTime, 0);
    const utilization = totalDuration > 0 ? (totalBurst / totalDuration) * 100 : 0;

    setResults({
      ...res,
      avgWait: parseFloat((totalWait / processes.length).toFixed(1)),
      avgTurnaround: parseFloat((totalTurnaround / processes.length).toFixed(1)),
      throughput: parseFloat(throughput.toFixed(2)),
      utilization: parseFloat(utilization.toFixed(0))
    });

  }, [processes, algorithm, timeQuantum]);

  const addProcess = () => {
    const newId = processes.length > 0 ? (Math.max(...processes.map((p) => parseInt(p.id))) + 1).toString() : '1';
    const colorIdx = (parseInt(newId) - 1) % PROCESS_COLORS.length;
    
    const newProcess = {
      id: newId,
      arrivalTime: Number(newArrival),
      burstTime: Number(newBurst),
      color: PROCESS_COLORS[colorIdx],
      textColor: TEXT_COLORS[colorIdx]
    };
    
    setProcesses([...processes, newProcess]);
  };

  const removeProcess = (id: string) => {
    setProcesses(processes.filter((p) => p.id !== id));
  };

  const clearProcesses = () => {
    setProcesses([]);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 font-mono p-4 md:p-8 relative overflow-hidden">
      {/* Background Stars Effect */}
      <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              animation: `pulse ${Math.random() * 3 + 2}s infinite`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        
        {/* Header with Back Button */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-widest text-white">
            CPU SCHEDULING SIMULATOR
          </h1>
          <button 
            onClick={onNavigate}
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors font-bold group bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
            <span className="hidden sm:inline">BACK</span>
          </button>
        </div>

        {/* Top Section: Controls & Process List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Panel: Algorithm Settings */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" /> Configuration
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Select Algorithm</label>
                <select 
                  value={algorithm} 
                  onChange={(e) => setAlgorithm(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="RR">Round Robin</option>
                  <option value="FCFS">First Come First Serve (FCFS)</option>
                  <option value="SJF">Shortest Job First (SJF)</option>
                </select>
              </div>

              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 text-sm text-gray-400 leading-relaxed">
                {algorithm === 'RR' && "Each process gets a fixed time quantum in circular order. Fair and responsive for time-sharing systems."}
                {algorithm === 'FCFS' && "Processes are executed in the order they arrive. Simple but can lead to the convoy effect."}
                {algorithm === 'SJF' && "Process with the smallest burst time is executed first. Minimizes average waiting time but can cause starvation."}
              </div>

              {algorithm === 'RR' && (
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Time Quantum</label>
                  <input 
                    type="number" 
                    min="1"
                    value={timeQuantum}
                    onChange={(e) => setTimeQuantum(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              )}

              <button className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2">
                Simulate <Play className="w-4 h-4 fill-current" />
              </button>
            </div>
          </div>

          {/* Right Panel: Processes */}
          <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-semibold">Processes</h2>
                <p className="text-sm text-gray-500">Add a process to simulate it</p>
              </div>
              <button onClick={clearProcesses} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 border border-red-900/50 px-2 py-1 rounded bg-red-900/20">
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Process Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {processes.map((p) => (
                <div key={p.id} className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex items-center gap-4 group relative">
                  <div className={`w-12 h-12 rounded-lg ${p.color} flex items-center justify-center text-black font-bold text-xl shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
                    P{p.id}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-1">Process {p.id}</div>
                    <div className="text-xs text-gray-400">Arrival: <span className="text-gray-200">{p.arrivalTime}</span></div>
                    <div className="text-xs text-gray-400">Burst: <span className="text-gray-200">{p.burstTime}</span></div>
                  </div>
                  <button 
                    onClick={() => removeProcess(p.id)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {/* Add New Process Card */}
              <div className="bg-gray-800/30 border border-gray-700 border-dashed rounded-lg p-4 flex flex-col gap-3 justify-center">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] uppercase text-gray-500 font-bold">Arrival</label>
                    <input 
                      type="number" 
                      min="0"
                      value={newArrival}
                      onChange={(e) => setNewArrival(Number(e.target.value))}
                      className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-gray-500 font-bold">Burst</label>
                    <input 
                      type="number" 
                      min="1"
                      value={newBurst}
                      onChange={(e) => setNewBurst(Number(e.target.value))}
                      className="w-full bg-gray-900 border border-gray-700 rounded px-2 py-1 text-sm text-white"
                    />
                  </div>
                </div>
                <button 
                  onClick={addProcess}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-white text-sm py-1.5 rounded transition-colors flex items-center justify-center gap-1"
                >
                  <Plus className="w-3 h-3" /> Add Process
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section: Gantt Chart */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 md:p-8 shadow-xl">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" /> Gantt Chart
          </h2>
          
          <div className="relative pt-4 pb-12 overflow-x-auto">
            {results.gantt.length > 0 ? (
              <div className="flex h-12 sm:h-14 md:h-16 min-w-full gap-0.5 sm:gap-0">
                {results.gantt.map((block: any, idx: number) => {
                  const duration = block.endTime - block.startTime;
                  // Responsive width: smaller on mobile, larger on desktop
                  const width = `clamp(35px, ${duration * 6}vw, ${Math.max(duration * 40, 40)}px)`;
                  
                  return (
                    <div 
                      key={idx} 
                      style={{ width: width, flexShrink: 0 }}
                      className={`${block.color} relative flex items-center justify-center border-r border-gray-900/20 text-black font-bold text-xs sm:text-sm transition-all hover:brightness-110 rounded-sm sm:rounded-none`}
                    >
                      <span className="hidden sm:inline">P{block.processId}</span>
                      <span className="sm:hidden text-[10px]">{block.processId}</span>
                      
                      <span className="absolute -bottom-5 sm:-bottom-6 md:-bottom-7 left-0 text-[8px] sm:text-xs text-gray-400 font-mono whitespace-nowrap">
                        {block.startTime}
                      </span>
                      {idx === results.gantt.length - 1 && (
                        <span className="absolute -bottom-5 sm:-bottom-6 md:-bottom-7 right-0 text-[8px] sm:text-xs text-gray-400 font-mono whitespace-nowrap">
                          {block.endTime}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="h-12 sm:h-14 md:h-16 flex items-center justify-center text-gray-600 border border-dashed border-gray-800 rounded text-xs sm:text-base">
                No simulation data generated yet
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section: Table & Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Table */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-xl overflow-hidden">
            <h2 className="text-lg font-semibold mb-4">Detailed Metrics</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-gray-500 border-b border-gray-800">
                    <th className="pb-3 font-medium">Process ID</th>
                    <th className="pb-3 font-medium text-center">Arrival</th>
                    <th className="pb-3 font-medium text-center">Burst</th>
                    <th className="pb-3 font-medium text-center">Waiting</th>
                    <th className="pb-3 font-medium text-center">Turnaround</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {results.solvedProcesses.map((p: any) => (
                    <tr key={p.id} className="group hover:bg-gray-800/30 transition-colors">
                      <td className="py-3 font-medium">
                        <span className={`inline-block w-6 h-6 text-center leading-6 rounded ${p.color} text-black text-xs mr-2`}>
                          {p.id}
                        </span>
                      </td>
                      <td className="py-3 text-center text-gray-300">{p.arrivalTime}</td>
                      <td className="py-3 text-center text-gray-300">{p.burstTime}</td>
                      <td className="py-3 text-center text-gray-300">{p.waitingTime}</td>
                      <td className="py-3 text-center text-gray-300">{p.turnaroundTime}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-800/50 font-bold">
                    <td className="py-3 pl-2" colSpan={3}>Total</td>
                    <td className="py-3 text-center text-white">{results.solvedProcesses.reduce((acc: number, p: any) => acc + p.waitingTime, 0)}</td>
                    <td className="py-3 text-center text-white">{results.solvedProcesses.reduce((acc: number, p: any) => acc + p.turnaroundTime, 0)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Metrics Dashboard */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col items-center justify-center text-center">
              <Clock className="w-8 h-8 text-blue-500 mb-2 opacity-80" />
              <div className="text-sm text-gray-500 mb-1">Avg Waiting Time</div>
              <div className="text-3xl font-bold text-white">{results.avgWait}</div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col items-center justify-center text-center">
              <RefreshCw className="w-8 h-8 text-green-500 mb-2 opacity-80" />
              <div className="text-sm text-gray-500 mb-1">Avg Turnaround Time</div>
              <div className="text-3xl font-bold text-white">{results.avgTurnaround}</div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col items-center justify-center text-center">
              <Code className="w-8 h-8 text-purple-500 mb-2 opacity-80" />
              <div className="text-sm text-gray-500 mb-1">Throughput</div>
              <div className="text-3xl font-bold text-white">{results.throughput}</div>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col items-center justify-center text-center">
              <Monitor className="w-8 h-8 text-pink-500 mb-2 opacity-80" />
              <div className="text-sm text-gray-500 mb-1">CPU Utilization</div>
              <div className="text-3xl font-bold text-white bg-blue-600 px-2 rounded">
                {results.utilization}%
              </div>
            </div>
          </div>
        </div>

        {/* GitHub Project Link Section */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 md:p-8 shadow-xl">
          <h2 className="text-lg md:text-xl font-semibold mb-4 flex items-center gap-2">
            <Github className="w-5 h-5" /> Project Repository
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* GitHub Link */}
            <a
              href="https://github.com/yourusername/cpu-scheduling-simulator"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gray-800/50 border border-gray-700 hover:border-gray-500 rounded-lg p-4 md:p-6 transition-all hover:bg-gray-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Github className="w-4 h-4 md:w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  <h3 className="font-semibold text-white text-sm md:text-base">View on GitHub</h3>
                </div>
                <p className="text-xs md:text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  Check out the source code and contribute to the project
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-blue-400 group-hover:text-blue-300 text-xs md:text-sm font-medium">
                github.com/yourusername/cpu-scheduling-simulator
                <ArrowUpRight className="w-3 h-3 md:w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>

            {/* Live Demo Link */}
            <a
              href="https://your-live-demo-url.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-gradient-to-br from-gray-800/50 to-gray-800/30 border border-gray-700 hover:border-blue-500/50 rounded-lg p-4 md:p-6 transition-all hover:bg-gray-800/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <ExternalLink className="w-4 h-4 md:w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                  <h3 className="font-semibold text-white text-sm md:text-base">Live Demo</h3>
                </div>
                <p className="text-xs md:text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                  Try the simulator in action
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-blue-400 group-hover:text-blue-300 text-xs md:text-sm font-medium">
                Open Demo
                <ArrowUpRight className="w-3 h-3 md:w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </a>
          </div>

          <div className="mt-6 p-3 md:p-4 bg-blue-900/20 border border-blue-800/30 rounded-lg">
            <p className="text-xs md:text-sm text-blue-300">
              <strong>Note:</strong> Replace the GitHub URL and demo link with your actual repository and deployed project links.
            </p>
          </div>
        </div>

      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #1f2937; 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #374151; 
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #4b5563; 
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
      `}</style>
    </div>
  );
}

// --- ROUND ROBIN PAGE WRAPPER ---
function RoundRobinPage({ onNavigate }: CommonPageProps) {
  return <CpuScheduler onNavigate={onNavigate} />;
} 