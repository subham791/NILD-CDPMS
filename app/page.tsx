"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Users, 
  Stethoscope, 
  ClipboardList, 
  Activity, 
  Receipt, 
  ArrowRight,
  Accessibility,
  HeartPulse,
  LayoutDashboard,
  Hospital,
  Building2,
  GraduationCap,
  CheckCircle2
} from 'lucide-react';
import  Navbar  from '../components/navbar';
import ThreeScene from '../components/ThreeScene';

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
};

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string, image: string }> = ({ icon, title, description, image }) => (
  <motion.div 
    variants={itemVariants}
    whileHover={{ y: -10, transition: { duration: 0.2 } }}
    className="group relative rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl transition-all overflow-hidden h-full flex flex-col"
  >
    <div className="h-48 overflow-hidden relative">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
      <div className="absolute bottom-4 left-4 p-2.5 rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20">
        {/* Fix: Cast icon as ReactElement<any> to allow setting 'size' property */}
        {React.cloneElement(icon as React.ReactElement<any>, { size: 20 })}
      </div>
    </div>
    <div className="p-6 grow">
      <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-blue-700 transition-colors">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

const StakeholderCard: React.FC<{ image: string, name: string, role: string, icon: React.ReactNode }> = ({ image, name, role, icon }) => (
  <motion.div 
    variants={itemVariants}
    className="group flex flex-col items-center text-center"
  >
    <div className="relative w-full aspect-4/5 rounded-4xl overflow-hidden mb-5 shadow-lg">
      <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-300" />
      <div className="absolute top-4 right-4 p-2 rounded-full bg-white/90 shadow-md text-blue-700">
        {/* Fix: Cast icon as ReactElement<any> to allow setting 'size' property */}
        {React.cloneElement(icon as React.ReactElement<any>, { size: 16 })}
      </div>
    </div>
    <h4 className="font-bold text-slate-900 text-lg">{name}</h4>
    <p className="text-[10px] text-blue-700 font-bold uppercase tracking-[0.2em] mt-1">{role}</p>
  </motion.div>
);

const LandingPage: React.FC = () => {
  // Define the login handler inside the component
  return (
    <div className="relative overflow-hidden bg-slate-50 min-h-screen selection:bg-blue-100 selection:text-blue-900">
      <Navbar onLoginClick={() => { window.location.href = "/login"; }} />
      
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-24 md:pb-36 px-4 md:px-6 overflow-hidden border-b-4 border-blue-200">
        <ThreeScene />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-800 px-4 py-1.5 rounded-full text-xs font-bold mb-8"
            >
              <ShieldCheck size={16} />
              NILD KOLKATA OFFICIAL DIGITAL PORTAL
            </motion.div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8">
              Empowering <span className="text-blue-700">Divyangjan</span> with Digital Dignity
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Experience a seamless, patient-centric healthcare journey designed specifically for locomotor disability rehabilitation and long-term care.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-5 justify-center lg:justify-start">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/login"
                className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-blue-700/25 flex items-center justify-center gap-3 group"
              >
                Access CDPMS Portal
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#features"
                className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 px-10 py-5 rounded-2xl font-bold transition-all shadow-sm text-center"
              >
                Explore Modules
              </motion.a>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="relative perspective-1000"
          >
            <div className="rounded-4xl overflow-hidden shadow-2xl border-12 border-white ring-1 ring-slate-100 transform hover:scale-[1.02] transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Hospital Infrastructure" 
                className="w-full h-87.5 md:h-137.5 object-cover"
              />
            </div>
            
            {/* Floating stats badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-4xl shadow-2xl border-white hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-700 flex items-center justify-center text-white shadow-lg">
                  <Activity size={28} />
                </div>
                <div>
                  <p className="text-slate-900 font-black text-2xl">24/7</p>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Critical System Support</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-white px-4 md:px-6 relative overflow-hidden border-b-4 border-blue-200">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 md:gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="inline-block p-2 bg-blue-50 rounded-xl">
              <Building2 className="text-blue-700" size={32} />
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">Institutional Excellence in <span className="text-blue-700">Locomotor Care</span></h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                The National Institute for Locomotor Disabilities (Divyangjan), Kolkata is a premier institution under the Department of Empowerment of Persons with Disabilities, Govt. of India.
              </p>
              <p className="text-base">
                Our new CDPMS (Comprehensive Digital Patient Management System) is an enterprise-grade infrastructure designed to digitize the complete rehabilitation journey. We've eliminated the friction of physical documentation to focus entirely on patient recovery and comfort.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Founded', val: '1978' },
                { label: 'Annual OPD', val: '80k+' },
              ].map((stat, i) => (
                <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                  <p className="text-blue-700 font-black text-3xl mb-1">{stat.val}</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex-1 w-full grid grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600" className="rounded-3xl shadow-lg h-64 w-full object-cover" alt="Rehab 1" />
              <div className="bg-blue-700 rounded-3xl h-32 flex items-center justify-center p-6 text-white text-center">
                <p className="font-bold text-sm">Patient-Centric Approach</p>
              </div>
            </div>
            <div className="pt-12 space-y-4">
              <div className="bg-slate-900 rounded-3xl h-32 flex items-center justify-center p-6 text-white text-center">
                <p className="font-bold text-sm">Advanced Tech Integration</p>
              </div>
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600" className="rounded-3xl shadow-lg h-64 w-full object-cover" alt="Rehab 2" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stakeholders Section */}
      <section className="py-20 md:py-32 bg-slate-50 px-4 md:px-6 border-b-4 border-blue-200">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">Our Stakeholder Ecosystem</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A unified platform connecting every entity involved in locomotor rehabilitation.</p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
          >
            <StakeholderCard 
              image="https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=500"
              name="MSJ&E"
              role="Govt of India Ministry"
              icon={<ShieldCheck />}
            />
            <StakeholderCard 
              image="https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&q=80&w=500"
              name="Institutional Hub"
              role="NILD Kolkata"
              icon={<Hospital />}
            />
            <StakeholderCard 
              image="https://images.unsplash.com/photo-1534705860507-65625874ef5c?auto=format&fit=crop&q=80&w=500"
              name="Divyangjan"
              role="Beneficiaries"
              icon={<Accessibility />}
            />
            <StakeholderCard 
              image="https://images.unsplash.com/photo-1524178232363-1fb28f74b671?auto=format&fit=crop&q=80&w=500"
              name="Academic Wing"
              role="Training & Research"
              icon={<GraduationCap />}
            />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 px-4 md:px-6 bg-white border-b-4 border-blue-200">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-center mb-20"
          >
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Modular System Infrastructure</h2>
            <p className="text-slate-500 max-w-3xl mx-auto text-lg">Every module is custom-engineered to meet the unique diagnostic and therapeutic requirements of rehabilitation specialists.</p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          >
            <FeatureCard 
              icon={<Users />}
              image="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
              title="UPID Registration"
              description="Biometrically secured Unique Patient Identity that serves as a single source of truth for all medical interventions."
            />
            <FeatureCard 
              icon={<Stethoscope />}
              image="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
              title="Smart Clinic (OPD)"
              description="Intelligent queue management system with priority tagging for patients with high-severity locomotor needs."
            />
            <FeatureCard 
              icon={<ClipboardList />}
              image="https://images.unsplash.com/photo-1579154235602-3c2c29953049?auto=format&fit=crop&q=80&w=800"
              title="Digital Diagnostics"
              description="Instant cloud-sync for lab and radiology results, accessible directly on the practitioner's tablet or terminal."
            />
            <FeatureCard 
              icon={<HeartPulse />}
              image="https://images.unsplash.com/photo-1590233639851-f42fd93b7b4a?auto=format&fit=crop&q=80&w=800"
              title="Therapy Management"
              description="Specialized progress tracking for Physiotherapy, OT, and Prosthetic fitting sessions with visual outcome trends."
            />
            <FeatureCard 
              icon={<Receipt />}
              image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800"
              title="Seamless Billing"
              description="Transparent financial handling with automatic government scheme eligibility checks and concession logic."
            />
            <FeatureCard 
              icon={<LayoutDashboard />}
              image="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
              title="Executive Insights"
              description="Granular real-time analytics for hospital administrators to monitor turnaround times and resource distribution."
            />
          </motion.div>
        </div>
      </section>

      {/* Patient Path Gallery - Added Visual Impact Section */}
      <section className="py-20 bg-slate-50 px-4 md:px-6 border-b-4 border-blue-200">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              className="bg-white p-1 rounded-[2.5rem] shadow-xl"
            >
              <img src="https://images.unsplash.com/photo-1586773860418-d3b97970c6d4?auto=format&fit=crop&q=80&w=800" className="w-full h-80 object-cover rounded-4xl" alt="Facility 1" />
            </motion.div>
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ delay: 0.1 }}
              className="bg-blue-700 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col justify-center"
            >
              <h3 className="text-3xl font-bold mb-6">Designed for Every Step</h3>
              <p className="text-blue-100 mb-8 text-lg">Our system handles over 500 patient registrations daily with zero latency, ensuring the facility operates at peak human efficiency.</p>
              <div className="flex items-center gap-3 font-bold">
                <CheckCircle2 className="text-blue-200" />
                <span>Zero Paper Policy</span>
              </div>
            </motion.div>
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 30 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-1 rounded-[2.5rem] shadow-xl translate-y-8 md:translate-y-12"
            >
              <img src="https://images.unsplash.com/photo-1581056399312-60301e52850e?auto=format&fit=crop&q=80&w=800" className="w-full h-80 object-cover rounded-4xl" alt="Facility 2" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Patient Journey */}
      <section id="journey" className="py-32 md:py-44 px-4 md:px-6 bg-white overflow-hidden border-b-4 border-blue-200">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-black text-center text-slate-900 mb-20"
          >
            Digital Workflow Path
          </motion.h2>
          <div className="relative grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-4">
            <div className="absolute top-12 left-0 right-0 h-0.5 bg-slate-100 hidden lg:block" />
            
            {[
              { step: "01", icon: <Users />, label: "Registration" },
              { step: "02", icon: <Stethoscope />, label: "Consultation" },
              { step: "03", icon: <ClipboardList />, label: "Diagnostics" },
              { step: "04", icon: <HeartPulse />, label: "Rehabilitation" },
              { step: "05", icon: <Receipt />, label: "Billing" },
              { step: "06", icon: <ArrowRight />, label: "Complete" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative z-10 flex flex-col items-center"
              >
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-slate-50 border-4 border-white shadow-xl flex items-center justify-center text-blue-700 mb-6 hover:bg-blue-700 hover:text-white transition-all cursor-default"
                >
                  {/* Fix: Cast icon as ReactElement<any> to allow setting 'size' property */}
                  {React.cloneElement(item.icon as React.ReactElement<any>, { size: 28 })}
                </motion.div>
                <div className="text-center">
                  <p className="text-blue-700 font-bold text-[10px] mb-2 tracking-[0.2em]">STEP {item.step}</p>
                  <p className="text-slate-900 font-bold text-base md:text-lg">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Divyangjan Focus (Enhanced) */}
      <section className="py-24 md:py-32 px-4 md:px-6 bg-blue-900 text-white relative overflow-hidden border-b-4 border-blue-700">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1590233639851-f42fd93b7b4a?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Background" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-blue-700/40 w-fit p-4 rounded-3xl mb-8 border border-blue-400/50 backdrop-blur-md">
              <Accessibility size={40} className="text-blue-200" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Human-Centric <br/><span className="text-blue-300">Accessibility</span> Standards</h2>
            <div className="space-y-8">
              {[
                { title: "Universal UX", desc: "System interfaces designed for low cognitive load and screen reader compatibility." },
                { title: "Physical Ease", desc: "Minimized in-person verification steps through secure digital biometric tokens." },
                { title: "Priority Dispatch", desc: "Smart algorithms prioritize patients based on mobility severity scores." }
              ].map((point, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0 group-hover:bg-blue-700 transition-colors">
                    <CheckCircle2 size={24} className="text-blue-200 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{point.title}</h4>
                    <p className="text-blue-100 leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <div className="grid grid-cols-2 gap-4 md:gap-8">
            <motion.div 
              whileInView={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="space-y-4"
            >
              <img src="https://images.unsplash.com/photo-1598188306155-21e4004e1fb8?auto=format&fit=crop&q=80&w=600" className="rounded-4xl shadow-2xl h-100 w-full object-cover border-4 border-blue-700/50" alt="Patient Care 1" />
            </motion.div>
            <motion.div 
              whileInView={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="pt-16 space-y-4"
            >
              <img src="https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=600" className="rounded-4xl shadow-2xl h-100 w-full object-cover border-4 border-blue-700/50" alt="Patient Care 2" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-20 px-4 md:px-6 border-t-4 border-blue-700">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/5 pb-20 mb-12">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center gap-4">
              <div className="bg-blue-700 p-3 rounded-2xl">
                <Hospital size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight">NILD KOLKATA</h2>
                <p className="text-xs text-blue-400 font-bold tracking-[0.3em] uppercase">Digital Excellence</p>
              </div>
            </div>
            <p className="text-slate-400 max-w-md text-lg leading-relaxed">
              National Institute for Locomotor Disabilities (Divyangjan), B.T. Road, Bon-Hooghly, Kolkata - 700090.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-8 text-sm uppercase tracking-widest text-slate-500">Institutional</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Patient Portal</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Digital India</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Official Website</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-8 text-sm uppercase tracking-widest text-slate-500">Support</h4>
            <ul className="space-y-4 text-slate-400 font-medium text-sm">
              <li>IT Help: 033-2556-9165</li>
              <li>Email: helpdesk@nild.nic.in</li>
              <li>Hours: Mon-Fri 9AM-5PM</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center text-slate-600 text-xs gap-6">
          <p>© 2024 NILD Kolkata CDPMS. Developed for Institutional Excellence.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;