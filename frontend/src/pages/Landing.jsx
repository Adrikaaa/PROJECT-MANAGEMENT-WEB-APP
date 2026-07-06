import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="bg-[#f8fafc] text-[#1e293b] antialiased min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="max-w-7xl w-full mx-auto px-6 py-5 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 no-underline text-inherit cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#2563eb] to-[#3b82f6] flex items-center justify-center shadow-sm">
            <span className="text-white font-black text-lg tracking-tighter">C</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#0f172a]">Project Camp</span>
        </Link>

        <div className="flex items-center space-x-8">
          <nav className="hidden md:flex space-x-6 text-sm font-medium text-[#475569]">
            <a href="#features" className="hover:text-[#2563eb] transition no-underline">Features</a>
            <a href="#roles" className="hover:text-[#2563eb] transition no-underline">Team</a>
            <a href="#about" className="hover:text-[#2563eb] transition no-underline">About</a>
          </nav>
          <div className="flex items-center space-x-3">
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-[#334155] border border-[#cbd5e1] rounded-lg hover:bg-slate-50 transition no-underline"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 text-sm font-medium text-white bg-[#2563eb] rounded-lg hover:bg-[#1d4ed8] transition shadow-sm no-underline"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-6 flex-1">
        {/* Hero Section */}
        <section className="py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#0f172a] leading-[1.15] tracking-tight">
              Your All-in-One Collaborative Project Management Hub
            </h1>
            <p className="text-lg text-[#475569] font-normal leading-relaxed max-w-xl">
              Streamline your workflow with project, task, and team management - all in one place.
            </p>
            <div>
              <Link
                to="/register"
                className="inline-block px-6 py-3.5 text-base font-medium text-white bg-[#2563eb] rounded-lg hover:bg-[#1d4ed8] transition shadow-md no-underline"
              >
                Get Started for Free
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            {/* SVG Visual Mockup */}
            <svg viewBox="0 0 500 350" className="w-full max-w-[480px] h-auto drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="500" height="330" rx="12" fill="white"/>
              <rect x="0" y="0" width="130" height="330" rx="12" fill="#0f172a"/>
              <rect x="15" y="20" width="24" height="24" rx="6" fill="#2563eb"/>
              <rect x="48" y="28" width="60" height="8" rx="4" fill="#334155"/>
              <circle cx="27" cy="80" r="4" fill="#475569"/> <rect x="42" y="77" width="65" height="6" rx="3" fill="#475569"/>
              <circle cx="27" cy="110" r="4" fill="#475569"/> <rect x="42" y="107" width="55" height="6" rx="3" fill="#475569"/>
              <circle cx="27" cy="140" r="4" fill="#475569"/> <rect x="42" y="137" width="60" height="6" rx="3" fill="#475569"/>
              
              <rect x="150" y="20" width="70" height="12" rx="4" fill="#cbd5e1"/>
              
              <rect x="150" y="50" width="100" height="120" rx="8" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1"/>
              <rect x="162" y="62" width="20" height="20" rx="4" fill="#3b82f6" fillOpacity="0.2"/>
              <rect x="162" y="94" width="76" height="6" rx="3" fill="#94a3b8"/>
              <rect x="162" y="106" width="50" height="6" rx="3" fill="#cbd5e1"/>
              <circle cx="170" cy="142" r="8" fill="#e2e8f0"/>
              <circle cx="184" cy="142" r="8" fill="#cbd5e1"/>
              
              <rect x="265" y="50" width="100" height="120" rx="8" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1"/>
              <rect x="277" y="62" width="20" height="20" rx="4" fill="#10b981" fillOpacity="0.2"/>
              <rect x="277" y="94" width="76" height="6" rx="3" fill="#94a3b8"/>
              <rect x="277" y="106" width="60" height="6" rx="3" fill="#cbd5e1"/>
              <circle cx="285" cy="142" r="8" fill="#cbd5e1"/>

              <rect x="380" y="50" width="100" height="120" rx="8" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1"/>
              <rect x="392" y="62" width="20" height="20" rx="4" fill="#f59e0b" fillOpacity="0.2"/>
              <rect x="392" y="94" width="76" height="6" rx="3" fill="#94a3b8"/>
              
              <rect x="150" y="185" width="100" height="120" rx="8" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="1"/>
              <circle cx="162" cy="202" r="8" fill="#cbd5e1"/>
              <rect x="162" y="225" width="76" height="6" rx="3" fill="#94a3b8"/>

              <path d="M100 240 C100 220, 120 220, 120 240 L120 310 L112 310 L112 270 L108 270 L108 310 L100 310 Z" fill="#334155"/>
              <circle cx="110" cy="205" r="10" fill="#e2e8f0"/>
              <path d="M100 225 L85 245" stroke="#334155" strokeWidth="6" strokeLinecap="round"/>
              <path d="M120 225 L135 210" stroke="#334155" strokeWidth="6" strokeLinecap="round"/>
              <path d="M440 245 C440 225, 460 225, 460 245 L464 310 L455 310 L452 275 L448 275 L445 310 L436 310 Z" fill="#1e293b"/>
              <circle cx="450" cy="210" r="10" fill="#f87171"/>
              <path d="M440 230 L425 245" stroke="#1e293b" strokeWidth="5" strokeLinecap="round"/>
              <circle cx="310" cy="260" r="9" fill="#cbd5e1"/>
              <path d="M295 285 C295 275, 325 275, 325 285 L320 315 L300 315 Z" fill="#2563eb"/>
            </svg>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-12 border-t border-slate-100">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0f172a] mb-2">Features</h2>
            <p className="text-[#64748b] font-medium">Everything Your Team Needs</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-20">
            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition duration-200">
              <div className="flex items-center space-x-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#2563eb]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0f172a]">Project CRUD</h3>
              </div>
              <h4 className="font-semibold text-sm text-[#0f172a] mb-3">Effortless Project Management</h4>
              <ul className="space-y-2 text-sm text-[#475569] pl-0 list-none">
                <li className="flex items-start">
                  <span className="text-slate-400 mr-2">•</span>
                  <span>Create and organize projects instantly</span>
                </li>
                <li class="flex items-start">
                  <span className="text-slate-400 mr-2">•</span>
                  <span>Track progress with intuitive tools</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition duration-200">
              <div className="flex items-center space-x-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#2563eb]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0f172a]">Task Management</h3>
              </div>
              <h4 className="font-semibold text-sm text-[#0f172a] mb-3">Powerful Task Tracking</h4>
              <ul className="space-y-2 text-sm text-[#475569] pl-0 list-none">
                <li className="flex items-start">
                  <span className="text-slate-400 mr-2">•</span>
                  <span>Complete Task CRUD lifecycle</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-400 mr-2">•</span>
                  <span>Assign and prioritize tasks with subtasks</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition duration-200">
              <div className="flex items-center space-x-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-[#2563eb]">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#0f172a]">Team Collaboration</h3>
              </div>
              <h4 className="font-semibold text-sm text-[#0f172a] mb-3">Seamless Collaboration & Notes</h4>
              <ul className="space-y-2 text-sm text-[#475569] pl-0 list-none">
                <li className="flex items-start">
                  <span className="text-slate-400 mr-2">•</span>
                  <span>In-app notes and shared team communication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-400 mr-2">•</span>
                  <span>Real-time updates with role validation</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Roles Section */}
        <section id="roles" className="py-12 border-t border-slate-100">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0f172a]">Built for Every Role</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 pb-20">
            <div className="text-center flex flex-col items-center px-4">
              <div className="relative mb-4">
                <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
                  <svg className="w-10 h-10 text-slate-500 transform translate-y-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div className="absolute bottom-0 right-0 bg-[#2563eb] text-white p-1 rounded-full border-2 border-white">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/></svg>
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#0f172a]">Admin</h3>
              <p className="text-xs font-semibold text-[#475569] mt-0.5 mb-3">Admin Control</p>
              <p className="text-sm text-[#64748b] leading-relaxed max-w-xs">
                Full Platform Oversight, Project Updates & User Role Assignment.
              </p>
            </div>

            <div className="text-center flex flex-col items-center px-4">
              <div className="relative mb-4">
                <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
                  <svg className="w-10 h-10 text-slate-500 transform translate-y-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div className="absolute bottom-0 right-0 bg-[#2563eb] text-white p-1 rounded-full border-2 border-white">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138z"/></svg>
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#0f172a]">Project Admin</h3>
              <p className="text-xs font-semibold text-[#475569] mt-0.5 mb-3">Project Leadership</p>
              <p className="text-sm text-[#64748b] leading-relaxed max-w-xs">
                Manage project tasks, assign owners, and track milestone progressions.
              </p>
            </div>

            <div className="text-center flex flex-col items-center px-4">
              <div className="relative mb-4">
                <div className="w-16 h-16 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
                  <svg className="w-10 h-10 text-slate-500 transform translate-y-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
                  </svg>
                </div>
                <div className="absolute bottom-0 right-0 bg-[#2563eb] text-white p-1 rounded-full border-2 border-white">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                </div>
              </div>
              <h3 className="text-lg font-bold text-[#0f172a]">Team Member</h3>
              <p className="text-xs font-semibold text-[#475569] mt-0.5 mb-3">Active Contributor</p>
              <p className="text-sm text-[#64748b] leading-relaxed max-w-xs">
                Access assigned tasks, complete subtasks, and contribute to project notes.
              </p>
            </div>
          </div>
        </section>

        {/* Stack section */}
        <section id="about" className="my-12">
          <div className="bg-[#0f172a] rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between shadow-lg">
            <div className="space-y-2 text-center md:text-left mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-white tracking-tight">Modern Technology Stack</h3>
              <p className="text-slate-400 text-sm">
                Built with the MERN Stack (MongoDB, Express, React, Node.js) and Tailwind CSS for speed, responsiveness and reliability.
              </p>
            </div>
            
            <div className="flex items-center space-x-6 text-white opacity-90">
              <span className="text-sm font-semibold tracking-wider text-green-500 font-mono">node</span>
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-xs text-white font-bold shadow-sm">M</div>
              <div className="flex space-x-0.5">
                <div className="w-4 h-4 bg-cyan-400 rounded-tl-full rounded-br-full"></div>
                <div className="w-4 h-4 bg-cyan-500 rounded-tl-full rounded-br-full -translate-x-1"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto px-6 pt-6 pb-12 text-center text-xs text-slate-500 space-y-3 border-t border-slate-100 mt-12">
        <div className="flex justify-center space-x-6 font-medium text-slate-600">
          <a href="#" className="hover:text-[#2563eb] transition no-underline">About</a>
          <a href="#" className="hover:text-[#2563eb] transition no-underline">Contact</a>
          <a href="#" className="hover:text-[#2563eb] transition no-underline">Privacy Policy</a>
        </div>
        <p className="pt-2">Copyright © Project Camp. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Landing;
