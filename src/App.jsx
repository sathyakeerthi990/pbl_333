import React, { useState, useCallback, useEffect } from 'react'


// ─────────────────────────────────────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────────────────────────────────────

const WalletIcon = ({ size = 20 }) => (
  <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 3H8a2 2 0 00-2 2v2h12V5a2 2 0 00-2-2z" />
    <circle cx="17" cy="14" r="1.5" fill="currentColor" />
  </svg>
)

const ShieldIcon = () => (
  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
)

const EthIcon = () => (
  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l7 10-7 4-7-4 7-10z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l7 10 7-10" />
  </svg>
)

const ChartIcon = () => (
  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth={2}>
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const ArrowRightIcon = ({ size = 18 }) => (
  <svg width={size} height={size} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const BuildingIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11m16-11v11M8 14v3m4-3v3m4-3v3" />
  </svg>
)

const HardHatIcon = () => (
  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.5 2 3 6 3 10v1h18v-1c0-4-3.5-8-9-8z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2 13h20v2a1 1 0 01-1 1H3a1 1 0 01-1-1v-2z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v9" />
  </svg>
)

const LogoutIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
)

const PlusIcon = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
)

const ClockIcon = () => (
  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <circle cx="12" cy="12" r="10" />
    <path strokeLinecap="round" d="M12 6v6l4 2" />
  </svg>
)

const MetaMaskIcon = () => (
  <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
    <rect width="40" height="40" rx="4" fill="#F6851B" />
    <path d="M32 8L22.5 15l1.8-4.3L32 8z" fill="#E2761B" stroke="#E2761B" strokeWidth=".5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8 8l9.4 7.1-1.7-4.4L8 8z" fill="#E4761B" stroke="#E4761B" strokeWidth=".5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M28.8 25.6l-2.5 3.9 5.4 1.5 1.5-5.3-4.4-.1zM6.9 25.7l1.5 5.3 5.4-1.5-2.5-3.9-4.4.1z" fill="#E4761B" stroke="#E4761B" strokeWidth=".5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.4 18.2l-1.5 2.2 5.3.2-.2-5.7-3.6 3.3zM26.6 18.2l-3.7-3.4-.2 5.8 5.3-.2-1.4-2.2z" fill="#E4761B" stroke="#E4761B" strokeWidth=".5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.8 29.5l3.2-1.5-2.7-2.1-.5 3.6zM23 28l3.2 1.5-.5-3.6-2.7 2.1z" fill="#E4761B" stroke="#E4761B" strokeWidth=".5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// SHARED COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

function Logo({ onClick }) {
  return (
    <button onClick={onClick} className="flex items-center gap-3 group">
      <div className="w-9 h-9 bg-navy flex items-center justify-center font-bold text-white text-lg select-none">
        B
      </div>
      <span className="font-bold text-xl tracking-tight text-gray-900 group-hover:text-navy transition-colors">
        BlockGig
      </span>
    </button>
  )
}

function GridBg() {
  return (
    <div
      className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage:
          'linear-gradient(#1a3a8f 1px, transparent 1px), linear-gradient(90deg, #1a3a8f 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    />
  )
}

// Short wallet address display
function shortAddr(addr) {
  return addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : ''
}

// ─────────────────────────────────────────────────────────────────────────────
// LANDING PAGE
// ─────────────────────────────────────────────────────────────────────────────

function LandingPage({ onGetStarted }) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Logo />
          <div className="hidden md:flex items-center gap-8">
            {['Browse Projects', 'How It Works', 'Features'].map((item) => (
              <a key={item} href="#" className="text-sm font-mono font-bold tracking-widest text-gray-700 hover:text-navy transition-colors uppercase">
                {item}
              </a>
            ))}
          </div>
          <button
            onClick={onGetStarted}
            className="flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-mono font-bold text-sm tracking-widest px-5 py-2.5 uppercase transition-colors"
          >
            <WalletIcon />
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative bg-white overflow-hidden flex-1">
        <GridBg />
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none">
          <div className="w-full h-full bg-navy" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-navy/30 px-4 py-1.5 mb-8">
              <span className="w-2 h-2 bg-navy rounded-full animate-pulse" />
              <span className="font-mono text-xs tracking-widest uppercase text-navy font-bold">
                Live on Ethereum Sepolia
              </span>
            </div>

            <h1 className="font-bold text-5xl md:text-7xl leading-[1.05] text-gray-900 mb-6">
              Freelance Work,{' '}
              <span className="text-navy">On-Chain.</span>
            </h1>

            <p className="font-mono text-base md:text-lg text-gray-500 leading-relaxed mb-10 max-w-xl">
              The decentralized marketplace where smart contracts replace middlemen.
              Post projects, hire talent, and get paid — trustlessly.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onGetStarted}
                className="flex items-center gap-3 bg-navy hover:bg-navy-dark text-white font-mono font-bold text-sm tracking-widest px-8 py-4 uppercase transition-colors"
              >
                Connect &amp; Start <ArrowRightIcon />
              </button>
              <a
                href="#"
                className="flex items-center gap-3 border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white font-mono font-bold text-sm tracking-widest px-8 py-4 uppercase transition-colors"
              >
                Browse Projects
              </a>
            </div>

            <div className="flex flex-wrap gap-10 mt-16 pt-10 border-t border-gray-200">
              {[
                { value: '1,240+', label: 'Projects Posted' },
                { value: '830+', label: 'Freelancers' },
                { value: '0%', label: 'Platform Fee' },
                { value: '$2.4M', label: 'Paid Out' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-bold text-3xl text-navy">{s.value}</div>
                  <div className="font-mono text-xs tracking-widest uppercase text-gray-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-bold text-4xl md:text-5xl text-gray-900 mb-4">Built on Ethereum Sepolia</h2>
            <p className="font-mono text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
              Every transaction recorded on-chain. Every contract self-executing. Every payment guaranteed.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: <ShieldIcon />, title: 'Smart Escrow', body: 'Funds locked in smart contract. Released only when milestones approved. No manual intervention required.' },
              { icon: <EthIcon />, title: 'Zero Platform Fees', body: 'Only gas fees for blockchain transactions. No hidden charges. No percentage cuts. Your money is yours.' },
              { icon: <ChartIcon />, title: 'Full Transparency', body: 'All transactions visible on blockchain. Dispute resolution on-chain. Immutable ratings and reviews.' },
            ].map((c) => (
              <div key={c.title} className="bg-white border border-gray-200 p-8 hover:border-navy/40 hover:shadow-lg transition-all">
                <div className="w-14 h-14 bg-navy flex items-center justify-center mb-6">{c.icon}</div>
                <h3 className="font-mono font-bold text-sm tracking-widest uppercase text-gray-900 mb-3">{c.title}</h3>
                <p className="font-mono text-sm text-gray-500 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-bold text-4xl md:text-5xl text-gray-900 mb-4">How BlockGig Works</h2>
            <p className="font-mono text-gray-500 text-base">Four simple steps to trustless freelancing.</p>
          </div>
          <div className="max-w-2xl mx-auto space-y-6">
            {[
              { n: '1', title: 'Client Posts Project', desc: 'Define scope, budget, and milestones. Transaction recorded on Sepolia testnet.' },
              { n: '2', title: 'Freelancer Accepts', desc: 'Browse open projects. Accept with one click. Smart contract binds both parties.' },
              { n: '3', title: 'Escrow Funded', desc: 'Client deposits full budget into smart contract. Funds locked until work completion.' },
              { n: '4', title: 'Work & Get Paid', desc: "Complete milestones. Client approves. Funds automatically released to freelancer's wallet." },
            ].map((s) => (
              <div key={s.n} className="flex items-start gap-6">
                <div className="flex-shrink-0 w-14 h-14 bg-navy flex items-center justify-center">
                  <span className="font-mono font-bold text-xl text-white">{s.n}</span>
                </div>
                <div className="pt-1">
                  <h4 className="font-mono font-bold text-sm tracking-widest uppercase text-gray-900 mb-1.5">{s.title}</h4>
                  <p className="font-mono text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-navy py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-bold text-5xl md:text-6xl text-white mb-6 leading-tight">Ready to Start?</h2>
          <p className="font-mono text-blue-200 text-base md:text-lg leading-relaxed mb-10">
            Connect your MetaMask wallet and join the decentralized freelance revolution.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {['No platform fees', 'Instant payments', 'Dispute resolution on-chain', 'Immutable reputation'].map((p) => (
              <div key={p} className="flex items-center gap-2 text-white font-mono text-sm">
                <div className="w-5 h-5 border border-white/40 flex items-center justify-center"><CheckIcon /></div>
                {p}
              </div>
            ))}
          </div>
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-3 border-2 border-white text-white hover:bg-white hover:text-navy font-mono font-bold text-sm tracking-widest uppercase px-10 py-4 transition-colors"
          >
            <WalletIcon />
            Connect Wallet Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-navy flex items-center justify-center font-bold text-white text-sm">B</div>
            <span className="font-bold text-white text-base">BlockGig</span>
          </div>
          <p className="font-mono text-xs tracking-wide text-center">
            Built on Ethereum Sepolia Testnet · Smart contracts audited · Open source
          </p>
          <div className="flex gap-6 font-mono text-xs tracking-widest uppercase">
            {['Docs', 'GitHub', 'Twitter'].map((l) => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ROLE SELECTION PAGE
// ─────────────────────────────────────────────────────────────────────────────

function RoleSelectPage({ onSelectRole, onBack }) {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <GridBg />
      {/* Top bar */}
      <div className="relative z-10 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo onClick={onBack} />
          <button
            onClick={onBack}
            className="font-mono text-xs tracking-widest uppercase text-gray-500 hover:text-navy transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-20">
        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-7 h-7 bg-navy flex items-center justify-center">
            <span className="font-mono font-bold text-xs text-white">1</span>
          </div>
          <div className="w-16 h-px bg-gray-300" />
          <div className="w-7 h-7 border border-gray-300 flex items-center justify-center">
            <span className="font-mono font-bold text-xs text-gray-400">2</span>
          </div>
          <div className="w-16 h-px bg-gray-300" />
          <div className="w-7 h-7 border border-gray-300 flex items-center justify-center">
            <span className="font-mono font-bold text-xs text-gray-400">3</span>
          </div>
        </div>

        <div className="text-center mb-14">
          <h1 className="font-bold text-4xl md:text-5xl text-gray-900 mb-4">Who are you?</h1>
          <p className="font-mono text-gray-500 text-base">
            Choose your role to access the right dashboard.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 w-full max-w-2xl">
          {/* Client card */}
          <button
            onClick={() => onSelectRole('client')}
            className="group border-2 border-gray-200 hover:border-navy bg-white p-10 text-left transition-all hover:shadow-xl"
          >
            <div className="w-16 h-16 bg-navy/10 group-hover:bg-navy flex items-center justify-center mb-6 transition-colors">
              <span className="text-navy group-hover:text-white transition-colors">
                <BuildingIcon />
              </span>
            </div>
            <div className="font-mono font-bold text-xs tracking-widest uppercase text-navy mb-2">Project Hoster</div>
            <h2 className="font-bold text-2xl text-gray-900 mb-3 group-hover:text-navy transition-colors">
              I'm a Client
            </h2>
            <p className="font-mono text-sm text-gray-500 leading-relaxed mb-6">
              Post projects, set milestones, lock funds in escrow, and hire the best on-chain talent.
            </p>
            <ul className="space-y-2">
              {['Post unlimited projects', 'Smart contract escrow', 'Approve milestones & release funds'].map((item) => (
                <li key={item} className="flex items-center gap-2 font-mono text-xs text-gray-500">
                  <div className="w-4 h-4 bg-navy/10 group-hover:bg-navy/20 flex items-center justify-center flex-shrink-0 transition-colors">
                    <CheckIcon />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-2 font-mono font-bold text-xs tracking-widest uppercase text-navy">
              Continue as Client <ArrowRightIcon size={14} />
            </div>
          </button>

          {/* Worker card */}
          <button
            onClick={() => onSelectRole('worker')}
            className="group border-2 border-gray-200 hover:border-navy bg-white p-10 text-left transition-all hover:shadow-xl"
          >
            <div className="w-16 h-16 bg-navy/10 group-hover:bg-navy flex items-center justify-center mb-6 transition-colors">
              <span className="text-navy group-hover:text-white transition-colors">
                <HardHatIcon />
              </span>
            </div>
            <div className="font-mono font-bold text-xs tracking-widest uppercase text-navy mb-2">Freelancer</div>
            <h2 className="font-bold text-2xl text-gray-900 mb-3 group-hover:text-navy transition-colors">
              I'm a Worker
            </h2>
            <p className="font-mono text-sm text-gray-500 leading-relaxed mb-6">
              Browse open projects, submit proposals, complete milestones and get paid directly to your wallet.
            </p>
            <ul className="space-y-2">
              {['Browse & bid on projects', 'Direct wallet payments', 'Build on-chain reputation'].map((item) => (
                <li key={item} className="flex items-center gap-2 font-mono text-xs text-gray-500">
                  <div className="w-4 h-4 bg-navy/10 group-hover:bg-navy/20 flex items-center justify-center flex-shrink-0 transition-colors">
                    <CheckIcon />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-center gap-2 font-mono font-bold text-xs tracking-widest uppercase text-navy">
              Continue as Worker <ArrowRightIcon size={14} />
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// LOGIN PAGE (shared, role-aware)
// ─────────────────────────────────────────────────────────────────────────────

function LoginPage({ role, onConnect, onBack }) {
  const [connecting, setConnecting] = useState(false)
  const [error, setError] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Development')

  const isClient = role === 'client'

  const handleConnect = useCallback(async () => {
    setError('')
    if (!window.ethereum) {
      setError('MetaMask not detected. Please install the MetaMask extension and try again.')
      return
    }
    setConnecting(true)
    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      if (accounts.length > 0) {
        onConnect(accounts[0], selectedCategory)
      } else {
        setError('No accounts found. Please unlock your MetaMask wallet.')
      }
    } catch (err) {
      if (err.code === 4001) {
        setError('Connection rejected. Please approve the MetaMask request.')
      } else {
        setError('Failed to connect. Please try again.')
      }
    } finally {
      setConnecting(false)
    }
  }, [onConnect, selectedCategory])

  const handleDemoConnect = useCallback(() => {
    const demoAddress = isClient
      ? '0x90F8bf576B78f56475C01A18d9600eA549921234'
      : '0x3C44CdD3e2fE7fB6A278b1239847124963507012'
    onConnect(demoAddress, selectedCategory)
  }, [isClient, onConnect, selectedCategory])

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <GridBg />

      {/* Top bar */}
      <div className="relative z-10 border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo onClick={() => onBack('landing')} />
          <button
            onClick={onBack}
            className="font-mono text-xs tracking-widest uppercase text-gray-500 hover:text-navy transition-colors"
          >
            ← Change Role
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-20">
        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-7 h-7 bg-navy/30 flex items-center justify-center">
            <CheckIcon />
          </div>
          <div className="w-16 h-px bg-navy" />
          <div className="w-7 h-7 bg-navy flex items-center justify-center">
            <span className="font-mono font-bold text-xs text-white">2</span>
          </div>
          <div className="w-16 h-px bg-gray-300" />
          <div className="w-7 h-7 border border-gray-300 flex items-center justify-center">
            <span className="font-mono font-bold text-xs text-gray-400">3</span>
          </div>
        </div>

        <div className="w-full max-w-md">
          {/* Role badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 border border-navy/30 px-4 py-1.5">
              <span className="w-2 h-2 bg-navy rounded-full" />
              <span className="font-mono text-xs tracking-widest uppercase text-navy font-bold">
                {isClient ? 'Project Hoster — Client Login' : 'Freelancer — Worker Login'}
              </span>
            </div>
          </div>

          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-navy mx-auto flex items-center justify-center mb-6">
              {isClient
                ? <span className="text-white"><BuildingIcon /></span>
                : <span className="text-white"><HardHatIcon /></span>
              }
            </div>
            <h1 className="font-bold text-3xl md:text-4xl text-gray-900 mb-3">
              {isClient ? 'Client Login' : 'Worker Login'}
            </h1>
            <p className="font-mono text-sm text-gray-500 leading-relaxed">
              {isClient
                ? 'Connect your wallet to post projects, manage escrow, and hire top talent.'
                : 'Connect your wallet to browse projects, submit work, and earn on-chain.'}
            </p>
          </div>

          {/* MetaMask connect box */}
          <div className="border border-gray-200 p-8 bg-white mb-4">
            <div className="mb-6 pb-6 border-b border-gray-100">
              <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-2 font-bold">
                {isClient ? 'Client / Hiring Category' : 'Your Specialty / Type'}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full border border-gray-200 px-4 py-3 font-mono text-sm bg-white focus:outline-none focus:border-navy transition-colors cursor-pointer font-bold text-navy"
              >
                <option value="Development">💻 Development (Dev)</option>
                <option value="Design">🎨 Design (UX/UI)</option>
                <option value="Security">🔒 Security (Auditing)</option>
                <option value="Content">✍️ Content &amp; Writing</option>
                <option value="Marketing">📈 Marketing</option>
              </select>
              <p className="font-mono text-[10px] text-gray-400 mt-1.5 leading-relaxed">
                {isClient
                  ? 'Your posted projects will be categorized under this type and visible only to dedicated freelancers of this category.'
                  : 'As a worker, you will only see and be assigned projects that match this category.'}
              </p>
            </div>
            <div className="flex items-center gap-4 mb-6">
              <MetaMaskIcon />
              <div>
                <div className="font-bold text-gray-900 text-sm">MetaMask</div>
                <div className="font-mono text-xs text-gray-400">Browser extension wallet</div>
              </div>
              <div className="ml-auto">
                <span className="font-mono text-xs bg-green-100 text-green-700 px-2 py-1 tracking-widest uppercase font-bold">
                  Recommended
                </span>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 p-3 mb-4">
                <p className="font-mono text-xs text-red-600">{error}</p>
              </div>
            )}

            <button
              onClick={handleConnect}
              disabled={connecting}
              className="w-full flex items-center justify-center gap-3 bg-navy hover:bg-navy-dark disabled:opacity-60 disabled:cursor-not-allowed text-white font-mono font-bold text-sm tracking-widest uppercase py-4 transition-colors"
            >
              {connecting ? (
                <>
                  <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
                  </svg>
                  Connecting...
                </>
              ) : (
                <>
                  <WalletIcon />
                  Connect MetaMask
                </>
              )}
            </button>

            <button
              onClick={handleDemoConnect}
              className="w-full flex items-center justify-center gap-3 border-2 border-navy hover:bg-navy/5 text-navy font-mono font-bold text-sm tracking-widest uppercase py-4 transition-colors mt-3"
            >
              <WalletIcon />
              Use Demo Wallet (No MetaMask)
            </button>
          </div>

          <p className="font-mono text-xs text-gray-400 text-center leading-relaxed">
            By connecting you agree to our Terms of Service.{' '}
            Ethereum Sepolia testnet only.
          </p>

          {/* Info strip */}
          <div className="mt-8 border-t border-gray-100 pt-6">
            <p className="font-mono text-xs tracking-widest uppercase text-gray-400 mb-4 text-center">
              {isClient ? 'As a Client you can' : 'As a Worker you can'}
            </p>
            <div className="grid grid-cols-1 gap-2">
              {(isClient
                ? ['Post projects with milestones', 'Lock funds in smart contract escrow', 'Approve work & auto-release payments', 'Dispute resolution on-chain']
                : ['Browse & bid on open projects', 'Submit deliverables for each milestone', 'Receive ETH directly to your wallet', 'Build immutable on-chain reputation']
              ).map((item) => (
                <div key={item} className="flex items-center gap-3 font-mono text-xs text-gray-600">
                  <div className="w-5 h-5 bg-navy/10 flex items-center justify-center flex-shrink-0">
                    <CheckIcon />
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// CLIENT DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────

const STATUS_STYLE = {
  active: 'bg-blue-50 text-blue-700 border border-blue-200',
  pending: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  completed: 'bg-green-50 text-green-700 border border-green-200',
}

function ClientDashboard({ address, projects, clientCategory, onPostProject, onAcceptBid, onApproveWork, onLogout }) {
  const [showPost, setShowPost] = useState(false)
  const [manageProject, setManageProject] = useState(null)

  // Form states for posting new project
  const [postTitle, setPostTitle] = useState('')
  const [postBudget, setPostBudget] = useState('')
  const [postDeadline, setPostDeadline] = useState('')
  const [postTags, setPostTags] = useState('')
  const [postDesc, setPostDesc] = useState('')
  const [postError, setPostError] = useState('')

  // Filter projects by current client wallet address
  const myProjects = projects.filter((p) => p.client === address)

  // Compute dynamic stats
  const totalProjects = myProjects.length
  const activeProjects = myProjects.filter((p) => p.status === 'active').length
  const escrowEth = myProjects
    .filter((p) => p.status === 'active')
    .reduce((sum, p) => sum + parseFloat(p.budget || 0), 0)
    .toFixed(1)
  const paidOutEth = myProjects
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + parseFloat(p.budget || 0), 0)
    .toFixed(1)

  const handlePostSubmit = (e) => {
    e.preventDefault()
    setPostError('')

    if (!postTitle.trim()) {
      setPostError('Project Title is required.')
      return
    }
    if (!postBudget || parseFloat(postBudget) <= 0) {
      setPostError('Please enter a valid budget.')
      return
    }

    const newProject = {
      id: Date.now(),
      title: postTitle.trim(),
      budget: postBudget.trim() + ' ETH',
      status: 'pending',
      milestone: 'Awaiting Start',
      bids: [],
      due: postDeadline.trim() || '—',
      category: clientCategory,
      tags: postTags
        ? postTags.split(',').map((t) => t.trim()).filter(Boolean)
        : ['Web3', 'Development'],
      posted: 'Just now',
      client: address,
      description: postDesc.trim(),
    }

    onPostProject(newProject)
    
    // Reset form fields
    setPostTitle('')
    setPostBudget('')
    setPostDeadline('')
    setPostTags('')
    setPostDesc('')
    setShowPost(false)
  }

  // Find updated selected project details if currently open in management
  const currentManagedProject = manageProject 
    ? projects.find(p => p.id === manageProject.id) 
    : null

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Logo />
          <div className="hidden md:flex items-center gap-2">
            <div className="font-mono text-xs tracking-widest uppercase text-navy font-bold border border-navy/30 px-3 py-1.5">
              Project Hoster · {clientCategory}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 font-mono text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              {shortAddr(address)}
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 border border-gray-200 hover:border-navy text-gray-600 hover:text-navy font-mono text-xs tracking-widest uppercase px-3 py-2 transition-colors"
            >
              <LogoutIcon />
              Disconnect
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10 w-full">
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <div className="font-mono text-xs tracking-widest uppercase text-gray-400 mb-1">Client Dashboard ({clientCategory})</div>
            <h1 className="font-bold text-3xl text-gray-900">My Projects</h1>
          </div>
          <button
            onClick={() => setShowPost(true)}
            className="flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-mono font-bold text-xs tracking-widest uppercase px-5 py-3 transition-colors"
          >
            <PlusIcon />
            Post New Project
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Total Projects', value: totalProjects },
            { label: 'Active', value: activeProjects },
            { label: 'ETH in Escrow', value: escrowEth },
            { label: 'Total Paid Out', value: `${paidOutEth} ETH` },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-gray-200 p-5">
              <div className="font-bold text-2xl text-navy mb-1">{s.value}</div>
              <div className="font-mono text-xs tracking-widest uppercase text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Projects table */}
        <div className="bg-white border border-gray-200">
          <div className="border-b border-gray-200 px-6 py-4">
            <h2 className="font-mono font-bold text-xs tracking-widest uppercase text-gray-600">Posted Projects</h2>
          </div>
          {myProjects.length === 0 ? (
            <div className="text-center py-16 px-6">
              <p className="font-mono text-sm text-gray-400 mb-4">You have not posted any projects yet.</p>
              <button
                onClick={() => setShowPost(true)}
                className="inline-flex items-center gap-2 border border-navy hover:bg-navy/5 text-navy font-mono font-bold text-xs tracking-widest uppercase px-4 py-2.5 transition-colors"
              >
                Post Your First Project
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {myProjects.map((p) => (
                <div key={p.id} className="px-6 py-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-navy flex items-center justify-center flex-shrink-0">
                      <span className="font-mono font-bold text-sm text-white">{myProjects.indexOf(p) + 1}</span>
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-sm mb-0.5">{p.title}</div>
                      <div className="font-mono text-xs text-gray-400 flex flex-wrap items-center gap-3">
                        <span className="bg-navy/5 text-navy px-1.5 py-0.5 border border-navy/15 text-[10px] font-bold uppercase tracking-wider">{p.category || 'Development'}</span>
                        <span>Milestone: {p.milestone}</span>
                        {p.due !== '—' && (
                          <span className="flex items-center gap-1 text-orange-500">
                            <ClockIcon /> Due in {p.due}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden md:block">
                      <div className="font-mono font-bold text-navy text-sm">{p.budget}</div>
                      <div className="font-mono text-xs text-gray-400">{(p.bids || []).length} bids</div>
                    </div>
                    <span className={`font-mono text-xs tracking-widest uppercase px-2.5 py-1 font-bold ${STATUS_STYLE[p.status]}`}>
                      {p.status}
                    </span>
                    <button
                      onClick={() => setManageProject(p)}
                      className="font-mono text-xs tracking-widest uppercase border border-gray-200 hover:border-navy text-gray-600 hover:text-navy px-3 py-1.5 transition-colors"
                    >
                      Manage
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Post project modal */}
      {showPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setShowPost(false)}>
          <form onSubmit={handlePostSubmit} className="bg-white w-full max-w-lg p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-gray-900">Post New Project</h3>
              <button type="button" onClick={() => setShowPost(false)} className="text-gray-400 hover:text-gray-900 font-mono text-xl leading-none">✕</button>
            </div>
            
            {postError && (
              <div className="bg-red-50 border border-red-200 p-3 mb-4">
                <p className="font-mono text-xs text-red-600">{postError}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Project Title</label>
                <input
                  type="text"
                  placeholder="e.g. DeFi Dashboard UI"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Budget (ETH)</label>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="e.g. 1.5"
                    value={postBudget}
                    onChange={(e) => setPostBudget(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Deadline</label>
                  <input
                    type="text"
                    placeholder="e.g. 10 days"
                    value={postDeadline}
                    onChange={(e) => setPostDeadline(e.target.value)}
                    className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Tags (comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g. React, Web3, Tailwind"
                  value={postTags}
                  onChange={(e) => setPostTags(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors"
                />
              </div>

              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Description</label>
                <textarea
                  rows={4}
                  placeholder="Describe your project, requirements, and deliverables..."
                  value={postDesc}
                  onChange={(e) => setPostDesc(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Project Category</label>
                <div className="w-full border border-gray-200 bg-gray-50 px-4 py-3 font-mono text-sm text-navy font-bold uppercase tracking-wider">
                  🎯 {clientCategory} (Locked to your profile category)
                </div>
                <p className="font-mono text-[10px] text-gray-400 mt-1">
                  This project will only be visible to freelancers specializing in <strong>{clientCategory}</strong>.
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowPost(false)}
                className="flex-1 border border-gray-200 hover:border-navy font-mono font-bold text-xs tracking-widest uppercase py-3 text-gray-600 hover:text-navy transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-navy hover:bg-navy-dark text-white font-mono font-bold text-xs tracking-widest uppercase py-3 transition-colors"
              >
                Deploy to Chain
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Manage Project Sliding Modal / Panel */}
      {currentManagedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/50 backdrop-blur-sm p-0 animate-fade-in" onClick={() => setManageProject(null)}>
          <div className="bg-white h-full w-full max-w-lg p-8 overflow-y-auto flex flex-col shadow-2xl animate-slide-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <span className="font-mono text-xs tracking-widest uppercase text-gray-400">Manage Project</span>
                <h3 className="font-bold text-xl text-gray-900 mt-1">{currentManagedProject.title}</h3>
              </div>
              <button onClick={() => setManageProject(null)} className="text-gray-400 hover:text-gray-900 font-mono text-xl leading-none">✕</button>
            </div>

            <div className="flex-1 space-y-6">
              {/* Project Meta Info */}
              <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 border border-gray-200">
                <div>
                  <div className="font-mono text-xs text-gray-400 uppercase">Budget</div>
                  <div className="font-mono font-bold text-navy text-sm mt-0.5">{currentManagedProject.budget}</div>
                </div>
                <div>
                  <div className="font-mono text-xs text-gray-400 uppercase">Status</div>
                  <div className="font-mono font-bold text-sm mt-0.5 uppercase tracking-widest">
                    <span className={`inline-block px-2 py-0.5 text-xs font-bold ${STATUS_STYLE[currentManagedProject.status]}`}>
                      {currentManagedProject.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <div>
                <h4 className="font-mono font-bold text-xs tracking-widest uppercase text-gray-600 mb-2">Description</h4>
                <p className="font-mono text-sm text-gray-500 leading-relaxed bg-gray-50/50 p-4 border border-gray-100">
                  {currentManagedProject.description || "No description provided for this project."}
                </p>
              </div>

              {/* Dynamic section based on status */}
              {currentManagedProject.status === 'pending' && (
                <div>
                  <h4 className="font-mono font-bold text-xs tracking-widest uppercase text-gray-600 mb-4 border-b border-gray-100 pb-2">
                    Bids Received ({(currentManagedProject.bids || []).length})
                  </h4>
                  {(!currentManagedProject.bids || currentManagedProject.bids.length === 0) ? (
                    <div className="text-center py-8 border-2 border-dashed border-gray-200">
                      <p className="font-mono text-sm text-gray-400">Awaiting bids from freelancers...</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentManagedProject.bids.map((bid, index) => (
                        <div key={index} className="border border-gray-200 p-4 bg-white hover:border-navy/40 transition-colors">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <div className="font-mono text-xs text-gray-500 font-bold">{shortAddr(bid.bidder)}</div>
                              <div className="font-mono text-[10px] text-gray-400">{bid.timestamp}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-mono font-bold text-navy text-sm">{bid.amount}</div>
                              <div className="font-mono text-[10px] text-gray-400">{bid.deliveryDays} days delivery</div>
                            </div>
                          </div>
                          {bid.coverLetter && (
                            <p className="font-mono text-xs text-gray-500 leading-relaxed bg-gray-50 p-2.5 mb-4 border border-gray-100 italic">
                              "{bid.coverLetter}"
                            </p>
                          )}
                          <button
                            onClick={() => {
                              onAcceptBid(currentManagedProject.id, bid);
                            }}
                            className="w-full bg-navy hover:bg-navy-dark text-white font-mono font-bold text-xs tracking-widest uppercase py-2.5 transition-colors"
                          >
                            Accept Bid &amp; Hire
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {currentManagedProject.status === 'active' && (
                <div className="space-y-4">
                  <h4 className="font-mono font-bold text-xs tracking-widest uppercase text-gray-600 border-b border-gray-100 pb-2">
                    Hired Freelancer
                  </h4>
                  <div className="border border-gray-200 p-4 bg-white">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <div className="font-mono text-xs text-gray-400 uppercase">Address</div>
                        <div className="font-mono text-sm text-gray-900 font-bold">{shortAddr(currentManagedProject.worker)}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-xs text-gray-400 uppercase">Timeline</div>
                        <div className="font-mono text-sm text-gray-900 font-bold">{currentManagedProject.due}</div>
                      </div>
                    </div>

                    {currentManagedProject.milestoneStatus === 'under-review' ? (
                      <div className="bg-blue-50 border border-blue-200 p-4 mt-4">
                        <div className="font-mono text-xs text-blue-800 font-bold uppercase tracking-wider mb-2">
                          ★ Work Submitted for Review
                        </div>
                        <div className="space-y-3 font-mono text-xs text-blue-700">
                          <div>
                            <strong className="text-blue-900">Submission URL: </strong>
                            <a href={currentManagedProject.workSubmission.githubUrl} target="_blank" rel="noopener noreferrer" className="underline break-all hover:text-navy">
                              {currentManagedProject.workSubmission.githubUrl}
                            </a>
                          </div>
                          <div>
                            <strong className="text-blue-900">Worker Notes: </strong>
                            <p className="italic bg-white/70 p-2 mt-1 border border-blue-100">
                              "{currentManagedProject.workSubmission.notes}"
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            onApproveWork(currentManagedProject.id);
                          }}
                          className="w-full bg-green-600 hover:bg-green-700 text-white font-mono font-bold text-xs tracking-widest uppercase py-3 mt-4 transition-colors"
                        >
                          Approve &amp; Release Funds
                        </button>
                      </div>
                    ) : (
                      <div className="bg-yellow-50 border border-yellow-100 p-4 mt-4 text-center">
                        <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full inline-block animate-pulse mr-2" />
                        <span className="font-mono text-xs text-yellow-800">
                          Awaiting worker submission for: <strong>{currentManagedProject.milestone}</strong>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {currentManagedProject.status === 'completed' && (
                <div className="space-y-4">
                  <h4 className="font-mono font-bold text-xs tracking-widest uppercase text-gray-600 border-b border-gray-100 pb-2">
                    Completion Log
                  </h4>
                  <div className="border border-green-200 bg-green-50/50 p-4">
                    <p className="font-mono text-xs text-green-800 leading-relaxed mb-4">
                      ✓ Funds (<strong>{currentManagedProject.budget}</strong>) successfully released to worker: <br />
                      <span className="font-bold">{currentManagedProject.worker}</span>
                    </p>
                    {currentManagedProject.workSubmission && (
                      <div className="border-t border-green-200/50 pt-3 mt-3 font-mono text-xs text-gray-600">
                        <div>
                          <strong>Deliverable Link:</strong>{' '}
                          <a href={currentManagedProject.workSubmission.githubUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-navy">
                            {currentManagedProject.workSubmission.githubUrl}
                          </a>
                        </div>
                        <div className="mt-1">
                          <strong>Submission Notes:</strong> "{currentManagedProject.workSubmission.notes}"
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-4 border-t border-gray-100">
              <button
                onClick={() => setManageProject(null)}
                className="w-full border border-gray-200 hover:border-navy text-gray-600 hover:text-navy font-mono font-bold text-xs tracking-widest uppercase py-3 transition-colors"
              >
                Close Panel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// WORKER DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────

function WorkerDashboard({ address, projects, workerCategory, onPlaceBid, onSubmitWork, onLogout }) {
  const [bidModal, setBidModal] = useState(null)
  const [submitWorkModal, setSubmitWorkModal] = useState(null)
  const [filterCategory, setFilterCategory] = useState(workerCategory || 'Development')

  // Form states for placing a bid
  const [bidAmount, setBidAmount] = useState('')
  const [bidDays, setBidDays] = useState('')
  const [bidCover, setBidCover] = useState('')
  const [bidError, setBidError] = useState('')

  // Form states for work submission
  const [submissionUrl, setSubmissionUrl] = useState('')
  const [submissionNotes, setSubmissionNotes] = useState('')
  const [submissionError, setSubmissionError] = useState('')

  // Filter projects relative to worker
  const activeJobs = projects.filter((p) => p.worker === address && p.status === 'active')
  const openProjects = projects.filter((p) => p.status === 'pending' && p.client !== address && (p.category || 'Development') === filterCategory)

  // Compute dynamic stats
  const activeJobsCount = activeJobs.length
  const bidsSentCount = projects.filter((p) => 
    p.status === 'pending' && (p.bids || []).some((b) => b.bidder === address)
  ).length
  const ethEarned = projects
    .filter((p) => p.worker === address && p.status === 'completed')
    .reduce((sum, p) => sum + parseFloat(p.budget || 0), 0)
    .toFixed(1)

  const handleBidSubmit = (e) => {
    e.preventDefault()
    setBidError('')

    if (!bidAmount || parseFloat(bidAmount) <= 0) {
      setBidError('Please enter a valid bid amount.')
      return
    }
    if (!bidDays || parseInt(bidDays) <= 0) {
      setBidError('Please specify delivery days.')
      return
    }

    onPlaceBid(bidModal.id, {
      bidder: address,
      amount: bidAmount + ' ETH',
      deliveryDays: parseInt(bidDays),
      coverLetter: bidCover.trim(),
      timestamp: 'Just now'
    })

    // Reset and close
    setBidAmount('')
    setBidDays('')
    setBidCover('')
    setBidModal(null)
  }

  const handleWorkSubmit = (e) => {
    e.preventDefault()
    setSubmissionError('')

    if (!submissionUrl.trim()) {
      setSubmissionError('Please provide a URL for deliverables.')
      return
    }

    onSubmitWork(submitWorkModal.id, submissionUrl.trim(), submissionNotes.trim())

    // Reset and close
    setSubmissionUrl('')
    setSubmissionNotes('')
    setSubmitWorkModal(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          <Logo />
          <div className="hidden md:flex items-center gap-2">
            <div className="font-mono text-xs tracking-widest uppercase text-navy font-bold border border-navy/30 px-3 py-1.5">
              Freelancer
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 font-mono text-xs text-gray-500">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              {shortAddr(address)}
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 border border-gray-200 hover:border-navy text-gray-600 hover:text-navy font-mono text-xs tracking-widest uppercase px-3 py-2 transition-colors"
            >
              <LogoutIcon />
              Disconnect
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10 w-full">
        {/* Header */}
        <div className="mb-10">
          <div className="font-mono text-xs tracking-widest uppercase text-gray-400 mb-1">Worker Dashboard</div>
          <h1 className="font-bold text-3xl text-gray-900">Find Work</h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { label: 'Active Jobs', value: activeJobsCount },
            { label: 'Bids Sent', value: bidsSentCount },
            { label: 'ETH Earned', value: ethEarned },
            { label: 'Reputation Score', value: '98%' },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-gray-200 p-5">
              <div className="font-bold text-2xl text-navy mb-1">{s.value}</div>
              <div className="font-mono text-xs tracking-widest uppercase text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Active jobs */}
        {activeJobs.length > 0 && (
          <div className="bg-white border border-gray-200 mb-8">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="font-mono font-bold text-xs tracking-widest uppercase text-gray-600">Active Jobs</h2>
            </div>
            {activeJobs.map((j) => (
              <div key={j.id} className="px-6 py-5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-navy flex items-center justify-center flex-shrink-0">
                    <span className="font-mono font-bold text-sm text-white">{activeJobs.indexOf(j) + 1}</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm mb-0.5">{j.title}</div>
                    <div className="font-mono text-xs text-gray-400">
                      Client: {shortAddr(j.client)} · Milestone: {j.milestone}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="font-mono font-bold text-navy text-sm">{j.budget}</div>
                  
                  {j.milestoneStatus === 'under-review' ? (
                    <span className="font-mono text-xs tracking-widest uppercase px-2.5 py-1 font-bold bg-yellow-50 text-yellow-700 border border-yellow-200">
                      Under Review
                    </span>
                  ) : (
                    <span className="font-mono text-xs tracking-widest uppercase px-2.5 py-1 font-bold bg-blue-50 text-blue-700 border border-blue-200">
                      In Progress
                    </span>
                  )}
                  
                  <button
                    disabled={j.milestoneStatus === 'under-review'}
                    onClick={() => {
                      setSubmissionUrl('')
                      setSubmissionNotes('')
                      setSubmissionError('')
                      setSubmitWorkModal(j)
                    }}
                    className={`font-mono text-xs tracking-widest uppercase border px-3 py-1.5 transition-colors ${
                      j.milestoneStatus === 'under-review'
                        ? 'border-gray-200 text-gray-400 bg-gray-50 cursor-not-allowed'
                        : 'border-gray-200 hover:border-navy text-gray-600 hover:text-navy'
                    }`}
                  >
                    Submit Work
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Open projects grid */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4 mb-6">
            <div>
              <h2 className="font-mono font-bold text-xs tracking-widest uppercase text-gray-600">Open Projects</h2>
              <p className="font-mono text-[10px] text-gray-400 mt-1">Showing category: <strong className="text-navy">{filterCategory}</strong> (Your specialty is <span className="underline">{workerCategory}</span>)</p>
            </div>
            <div className="flex flex-wrap gap-1 bg-gray-100 p-1 rounded">
              {['Development', 'Design', 'Security', 'Content', 'Marketing'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-3 py-1 text-xs font-mono transition-colors font-bold ${
                    filterCategory === cat
                      ? 'bg-navy text-white'
                      : 'text-gray-500 hover:text-navy hover:bg-gray-200'
                  }`}
                >
                  {cat === workerCategory ? `★ ${cat}` : cat}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-gray-400">{openProjects.length} projects found</span>
          </div>
        </div>
        
        {openProjects.length === 0 ? (
          <div className="bg-white border border-gray-200 p-12 text-center w-full">
            <p className="font-mono text-sm text-gray-400">No open projects in the "{filterCategory}" category currently available.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {openProjects.map((p) => {
              const hasBid = (p.bids || []).some((b) => b.bidder === address)
              return (
                <div key={p.id} className="bg-white border border-gray-200 p-6 hover:border-navy/40 hover:shadow-md transition-all group flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <span className="bg-navy/5 text-navy px-1.5 py-0.5 border border-navy/15 text-[10px] font-bold uppercase tracking-wider block mb-1.5 w-max">
                          {p.category || 'Development'}
                        </span>
                        <h3 className="font-bold text-base text-gray-900 group-hover:text-navy transition-colors">{p.title}</h3>
                      </div>
                      <span className="font-mono font-bold text-navy text-sm whitespace-nowrap ml-3">{p.budget}</span>
                    </div>
                    {p.description && (
                      <p className="font-mono text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                        {p.description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {(p.tags || []).map((t) => (
                        <span key={t} className="font-mono text-xs tracking-wide bg-navy/5 text-navy px-2.5 py-1 border border-navy/20">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                    <span className="font-mono text-xs text-gray-400">{p.posted} · {(p.bids || []).length} bids</span>
                    {hasBid ? (
                      <span className="font-mono text-xs bg-green-50 text-green-700 border border-green-200 px-3 py-1.5 uppercase font-bold">
                        ✓ Bid Placed
                      </span>
                    ) : (
                      <button
                        onClick={() => {
                          setBidAmount('')
                          setBidDays('')
                          setBidCover('')
                          setBidError('')
                          setBidModal(p)
                        }}
                        className="font-mono text-xs tracking-widest uppercase border border-navy text-navy hover:bg-navy hover:text-white px-3 py-1.5 transition-colors font-bold"
                      >
                        Place Bid
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Bid modal */}
      {bidModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setBidModal(null)}>
          <form onSubmit={handleBidSubmit} className="bg-white w-full max-w-md p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-gray-900">Place a Bid</h3>
              <button type="button" onClick={() => setBidModal(null)} className="text-gray-400 hover:text-gray-900 font-mono text-xl leading-none">✕</button>
            </div>
            
            <div className="bg-gray-50 border border-gray-200 p-4 mb-6">
              <div className="font-bold text-gray-900 text-sm">{bidModal.title}</div>
              <div className="font-mono text-xs text-gray-500 mt-1">Budget: {bidModal.budget}</div>
            </div>
            
            {bidError && (
              <div className="bg-red-50 border border-red-200 p-3 mb-4">
                <p className="font-mono text-xs text-red-600">{bidError}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Your Bid (ETH)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder={bidModal.budget.replace(' ETH', '')}
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Delivery Time (days)</label>
                <input
                  type="number"
                  placeholder="e.g. 14"
                  value={bidDays}
                  onChange={(e) => setBidDays(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Cover Letter</label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe your approach and relevant experience..."
                  value={bidCover}
                  onChange={(e) => setBidCover(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setBidModal(null)}
                className="flex-1 border border-gray-200 hover:border-navy font-mono font-bold text-xs tracking-widest uppercase py-3 text-gray-600 hover:text-navy transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-navy hover:bg-navy-dark text-white font-mono font-bold text-xs tracking-widest uppercase py-3 transition-colors"
              >
                Submit Bid
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Submit Work Modal */}
      {submitWorkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setSubmitWorkModal(null)}>
          <form onSubmit={handleWorkSubmit} className="bg-white w-full max-w-md p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-xl text-gray-900">Submit Deliverables</h3>
              <button type="button" onClick={() => setSubmitWorkModal(null)} className="text-gray-400 hover:text-gray-900 font-mono text-xl leading-none">✕</button>
            </div>
            
            <div className="bg-gray-50 border border-gray-200 p-4 mb-6">
              <div className="font-bold text-gray-900 text-sm">{submitWorkModal.title}</div>
              <div className="font-mono text-xs text-gray-500 mt-1">Client: {shortAddr(submitWorkModal.client)}</div>
              <div className="font-mono text-xs text-gray-500">Budget: {submitWorkModal.budget}</div>
            </div>
            
            {submissionError && (
              <div className="bg-red-50 border border-red-200 p-3 mb-4">
                <p className="font-mono text-xs text-red-600">{submissionError}</p>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Deliverable URL / GitHub Link</label>
                <input
                  type="text"
                  placeholder="e.g. https://github.com/myusername/project-repo"
                  value={submissionUrl}
                  onChange={(e) => setSubmissionUrl(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block font-mono text-xs tracking-widest uppercase text-gray-600 mb-1.5">Notes to Client</label>
                <textarea
                  rows={4}
                  placeholder="Describe what you completed, any test instructions, or comments..."
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  className="w-full border border-gray-200 px-4 py-3 font-mono text-sm focus:outline-none focus:border-navy transition-colors resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={() => setSubmitWorkModal(null)}
                className="flex-1 border border-gray-200 hover:border-navy font-mono font-bold text-xs tracking-widest uppercase py-3 text-gray-600 hover:text-navy transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-navy hover:bg-navy-dark text-white font-mono font-bold text-xs tracking-widest uppercase py-3 transition-colors"
              >
                Submit Work
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APP ROOT — STATE ROUTER
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULT_PROJECTS = [
  {
    id: 1,
    title: 'DeFi Dashboard UI',
    budget: '0.8 ETH',
    status: 'active',
    milestone: 'Design Review',
    bids: [
      { bidder: '0x3C44CdD3e2fE7fB6A278b1239847124963507012', amount: '0.8 ETH', deliveryDays: 10, coverLetter: 'Experienced React & Web3 designer. Check my portfolio.', timestamp: '2h ago' },
      { bidder: '0x90F8bf576B78f56475C01A18d9600eA549921234', amount: '0.75 ETH', deliveryDays: 7, coverLetter: 'Can do this quickly in Tailwind & React.', timestamp: '1h ago' }
    ],
    due: '3 days',
    tags: ['React', 'Web3'],
    category: 'Design',
    posted: '2h ago',
    client: '0x90F8bf576B78f56475C01A18d9600eA549921234',
    worker: '0x3C44CdD3e2fE7fB6A278b1239847124963507012',
    milestoneStatus: 'in-progress',
    description: 'Looking for a skilled frontend designer to build a modern dashboard for a DeFi yield aggregator. Clean visual aesthetic and solid understanding of dashboard layout is key.',
    workSubmission: null
  },
  {
    id: 2,
    title: 'Smart Contract Audit',
    budget: '1.2 ETH',
    status: 'pending',
    milestone: 'Awaiting Start',
    bids: [
      { bidder: '0x3C44CdD3e2fE7fB6A278b1239847124963507012', amount: '1.2 ETH', deliveryDays: 14, coverLetter: 'Experienced Solidity auditor. Will do a thorough audit of your token vesting contracts.', timestamp: '5h ago' }
    ],
    due: '—',
    tags: ['Solidity', 'Security'],
    category: 'Security',
    posted: '5h ago',
    client: '0x90F8bf576B78f56475C01A18d9600eA549921234',
    description: 'Need a security audit for a token vesting contract. Looking for reports detailing reentrancy risk, access control issues, and gas optimizations.'
  },
  {
    id: 3,
    title: 'NFT Minting Site',
    budget: '0.5 ETH',
    status: 'completed',
    milestone: 'Final Delivery',
    bids: [
      { bidder: '0x3C44CdD3e2fE7fB6A278b1239847124963507012', amount: '0.5 ETH', deliveryDays: 5, coverLetter: 'Next.js + IPFS minting page. Experienced with ERC721A.', timestamp: '1d ago' }
    ],
    due: '—',
    tags: ['Next.js', 'IPFS'],
    category: 'Development',
    posted: '1d ago',
    client: '0x90F8bf576B78f56475C01A18d9600eA549921234',
    worker: '0x3C44CdD3e2fE7fB6A278b1239847124963507012',
    milestoneStatus: 'released',
    description: 'Require a simple responsive website to mint generative NFTs. Needs to connect with MetaMask, display total minted count, and support a whitelist phase.',
    workSubmission: {
      githubUrl: 'https://github.com/freelancer/nft-mint-site-demo',
      notes: 'Completed all requirements, deployed the mint page and integrated with IPFS storage. Verification contract deployed on Sepolia.'
    }
  }
]

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export default function App() {
  // page: 'landing' | 'role-select' | 'login' | 'dashboard'
  const [page, setPage] = useState('landing')
  const [role, setRole] = useState(null)   // 'client' | 'worker'
  const [wallet, setWallet] = useState(null)
  const [workerCategory, setWorkerCategory] = useState('Development')
  const [clientCategory, setClientCategory] = useState('Development')
  const [projects, setProjects] = useState(DEFAULT_PROJECTS)
  const [synced, setSynced] = useState(false)
  const [serverOnline, setServerOnline] = useState(null) // null=unknown, true=online, false=offline

  // Fetch projects from API and poll every 4 seconds for cross-device sync
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await apiFetch('/projects')
        setProjects(data)
        setSynced(true)
        setServerOnline(true)
      } catch {
        // fallback: keep local state if server not reachable
        setServerOnline(false)
      }
    }

    fetchProjects()
    const interval = setInterval(fetchProjects, 4000)
    return () => clearInterval(interval)
  }, [])

  const handleSelectRole = (r) => { setRole(r); setPage('login') }
  const handleConnect = (address, category) => {
    setWallet(address)
    if (category) {
      if (role === 'client') {
        setClientCategory(category)
      } else {
        setWorkerCategory(category)
      }
    }
    setPage('dashboard')
  }
  const handleLogout = () => {
    setWallet(null)
    setRole(null)
    setWorkerCategory('Development')
    setClientCategory('Development')
    setPage('landing')
  }

  // Add new project
  const handlePostProject = useCallback(async (newProject) => {
    try {
      await apiFetch('/projects', { method: 'POST', body: JSON.stringify(newProject) })
      const data = await apiFetch('/projects')
      setProjects(data)
    } catch { setProjects((prev) => [newProject, ...prev]) }
  }, [])

  // Place bid
  const handlePlaceBid = useCallback(async (projectId, bid) => {
    try {
      const project = projects.find(p => p.id === projectId)
      const updatedBids = project?.bids ? [...project.bids, bid] : [bid]
      await apiFetch(`/projects/${projectId}`, { method: 'PUT', body: JSON.stringify({ bids: updatedBids }) })
      const data = await apiFetch('/projects')
      setProjects(data)
    } catch {
      setProjects((prev) => prev.map((p) => p.id === projectId ? { ...p, bids: [...(p.bids || []), bid] } : p))
    }
  }, [projects])

  // Accept bid & hire worker
  const handleAcceptBid = useCallback(async (projectId, bid) => {
    const update = {
      status: 'active', worker: bid.bidder, budget: bid.amount,
      due: `${bid.deliveryDays} days`, milestone: 'Milestone 1: Prototype Delivery',
      milestoneStatus: 'in-progress', workSubmission: null
    }
    try {
      await apiFetch(`/projects/${projectId}`, { method: 'PUT', body: JSON.stringify(update) })
      const data = await apiFetch('/projects')
      setProjects(data)
    } catch {
      setProjects((prev) => prev.map((p) => p.id === projectId ? { ...p, ...update } : p))
    }
  }, [])

  // Submit work
  const handleSubmitWork = useCallback(async (projectId, githubUrl, notes) => {
    const update = { milestone: 'Work Under Review', milestoneStatus: 'under-review', workSubmission: { githubUrl, notes } }
    try {
      await apiFetch(`/projects/${projectId}`, { method: 'PUT', body: JSON.stringify(update) })
      const data = await apiFetch('/projects')
      setProjects(data)
    } catch {
      setProjects((prev) => prev.map((p) => p.id === projectId ? { ...p, ...update } : p))
    }
  }, [])

  // Approve & release funds
  const handleApproveWork = useCallback(async (projectId) => {
    const update = { status: 'completed', milestone: 'Project Completed', milestoneStatus: 'released' }
    try {
      await apiFetch(`/projects/${projectId}`, { method: 'PUT', body: JSON.stringify(update) })
      const data = await apiFetch('/projects')
      setProjects(data)
    } catch {
      setProjects((prev) => prev.map((p) => p.id === projectId ? { ...p, ...update } : p))
    }
  }, [])

  const renderContent = () => {
    if (page === 'landing') return <LandingPage onGetStarted={() => setPage('role-select')} />
    if (page === 'role-select') return <RoleSelectPage onSelectRole={handleSelectRole} onBack={() => setPage('landing')} />
    if (page === 'login') return <LoginPage role={role} onConnect={handleConnect} onBack={() => setPage('role-select')} />
    if (page === 'dashboard') {
      return role === 'client' ? (
        <ClientDashboard address={wallet} projects={projects} clientCategory={clientCategory} onPostProject={handlePostProject} onAcceptBid={handleAcceptBid} onApproveWork={handleApproveWork} onLogout={handleLogout} />
      ) : (
        <WorkerDashboard address={wallet} projects={projects} workerCategory={workerCategory} onPlaceBid={handlePlaceBid} onSubmitWork={handleSubmitWork} onLogout={handleLogout} />
      )
    }
    return null
  }

  return (
    <>
      {serverOnline === false && (
        <div className="bg-red-50 border-b border-red-300 text-red-800 px-4 py-2 text-center text-xs font-mono font-bold relative z-[100] flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full inline-block" />
          ⚠ API server offline — run <code className="bg-red-100 px-1 mx-1 font-mono">npm run server</code> in your project folder, then refresh.
        </div>
      )}
      {synced && serverOnline === true && (
        <div className="bg-green-50 border-b border-green-200 text-green-800 px-4 py-1.5 text-center text-xs font-mono font-bold relative z-[100] flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse inline-block" />
          Live Sync Active — Posts sync across all devices in real time
        </div>
      )}
      {renderContent()}
    </>
  )
}

