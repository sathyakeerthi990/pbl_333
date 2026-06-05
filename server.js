const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3001
const DB_FILE = path.join(__dirname, 'db.json')

app.use(cors())
app.use(express.json())

// Default data
const DEFAULT_DATA = {
  projects: [
    {
      id: 1,
      title: 'DeFi Dashboard UI',
      budget: '0.8 ETH',
      status: 'active',
      milestone: 'Design Review',
      bids: [
        { bidder: '0x3C44CdD3e2fE7fB6A278b1239847124963507012', amount: '0.8 ETH', deliveryDays: 10, coverLetter: 'Experienced React & Web3 designer.', timestamp: '2h ago' }
      ],
      due: '3 days',
      tags: ['React', 'Web3'],
      category: 'Design',
      posted: '2h ago',
      client: '0x90F8bf576B78f56475C01A18d9600eA549921234',
      worker: '0x3C44CdD3e2fE7fB6A278b1239847124963507012',
      milestoneStatus: 'in-progress',
      description: 'DeFi yield aggregator dashboard.',
      workSubmission: null
    },
    {
      id: 2,
      title: 'Smart Contract Audit',
      budget: '1.2 ETH',
      status: 'pending',
      milestone: 'Awaiting Start',
      bids: [],
      due: '—',
      tags: ['Solidity', 'Security'],
      category: 'Security',
      posted: '5h ago',
      client: '0x90F8bf576B78f56475C01A18d9600eA549921234',
      worker: null,
      milestoneStatus: null,
      description: 'Security audit for token vesting contract.',
      workSubmission: null
    },
    {
      id: 3,
      title: 'NFT Minting Site',
      budget: '0.5 ETH',
      status: 'completed',
      milestone: 'Final Delivery',
      bids: [],
      due: '—',
      tags: ['Next.js', 'IPFS'],
      category: 'Development',
      posted: '1d ago',
      client: '0x90F8bf576B78f56475C01A18d9600eA549921234',
      worker: '0x3C44CdD3e2fE7fB6A278b1239847124963507012',
      milestoneStatus: 'released',
      description: 'Generative NFT minting website.',
      workSubmission: { githubUrl: 'https://github.com/freelancer/nft-mint-site-demo', notes: 'Completed all requirements.' }
    }
  ]
}

// Load DB from file or initialize
function loadDB() {
  if (fs.existsSync(DB_FILE)) {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'))
  }
  saveDB(DEFAULT_DATA)
  return DEFAULT_DATA
}

function saveDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

// GET all projects
app.get('/projects', (req, res) => {
  const db = loadDB()
  res.json(db.projects)
})

// POST new project
app.post('/projects', (req, res) => {
  const db = loadDB()
  const project = req.body
  db.projects.unshift(project)
  saveDB(db)
  res.json(project)
})

// PUT update project
app.put('/projects/:id', (req, res) => {
  const db = loadDB()
  const id = parseInt(req.params.id)
  const idx = db.projects.findIndex(p => p.id === id)
  if (idx === -1) return res.status(404).json({ error: 'Not found' })
  db.projects[idx] = { ...db.projects[idx], ...req.body }
  saveDB(db)
  res.json(db.projects[idx])
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`BlockGig API server running at http://localhost:${PORT}`)
  console.log(`To access from other devices, find your IP with 'ipconfig' and use http://YOUR_IP:${PORT}`)
})
