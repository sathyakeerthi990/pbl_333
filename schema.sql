-- Create table for projects matching the React schema
create table if not exists projects (
  id bigint primary key,
  title text not null,
  budget text not null,
  status text not null,
  milestone text not null,
  bids jsonb default '[]'::jsonb,
  due text default '—',
  tags jsonb default '[]'::jsonb,
  posted text default 'Just now',
  client text not null,
  worker text,
  "milestoneStatus" text,
  description text,
  "workSubmission" jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Disable Row Level Security (RLS) so anyone can read/write during demo testing
alter table projects disable row level security;

-- Seed initial default data so the database isn't empty at first
insert into projects (id, title, budget, status, milestone, bids, due, tags, posted, client, worker, "milestoneStatus", description, "workSubmission")
values 
(
  1, 
  'DeFi Dashboard UI', 
  '0.8 ETH', 
  'active', 
  'Design Review', 
  '[{"bidder": "0x3C44CdD3e2fE7fB6A278b1239847124963507012", "amount": "0.8 ETH", "deliveryDays": 10, "coverLetter": "Experienced React & Web3 designer. Check my portfolio.", "timestamp": "2h ago"}, {"bidder": "0x90F8bf576B78f56475C01A18d9600eA549921234", "amount": "0.75 ETH", "deliveryDays": 7, "coverLetter": "Can do this quickly in Tailwind & React.", "timestamp": "1h ago"}]'::jsonb,
  '3 days', 
  '["React", "Web3"]'::jsonb, 
  '2h ago', 
  '0x90F8bf576B78f56475C01A18d9600eA549921234', 
  '0x3C44CdD3e2fE7fB6A278b1239847124963507012', 
  'in-progress', 
  'Looking for a skilled frontend designer to build a modern dashboard for a DeFi yield aggregator. Clean visual aesthetic and solid understanding of dashboard layout is key.', 
  null
),
(
  2, 
  'Smart Contract Audit', 
  '1.2 ETH', 
  'pending', 
  'Awaiting Start', 
  '[{"bidder": "0x3C44CdD3e2fE7fB6A278b1239847124963507012", "amount": "1.2 ETH", "deliveryDays": 14, "coverLetter": "Experienced Solidity auditor. Will do a thorough audit of your token vesting contracts.", "timestamp": "5h ago"}]'::jsonb, 
  '—', 
  '["Solidity", "Security"]'::jsonb, 
  '5h ago', 
  '0x90F8bf576B78f56475C01A18d9600eA549921234', 
  null, 
  null, 
  'Need a security audit for a token vesting contract. Looking for reports detailing reentrancy risk, access control issues, and gas optimizations.', 
  null
),
(
  3, 
  'NFT Minting Site', 
  '0.5 ETH', 
  'completed', 
  'Final Delivery', 
  '[{"bidder": "0x3C44CdD3e2fE7fB6A278b1239847124963507012", "amount": "0.5 ETH", "deliveryDays": 5, "coverLetter": "Next.js + IPFS minting page. Experienced with ERC721A.", "timestamp": "1d ago"}]'::jsonb, 
  '—', 
  '["Next.js", "IPFS"]'::jsonb, 
  '1d ago', 
  '0x90F8bf576B78f56475C01A18d9600eA549921234', 
  '0x3C44CdD3e2fE7fB6A278b1239847124963507012', 
  'released', 
  'Require a simple responsive website to mint generative NFTs. Needs to connect with MetaMask, display total minted count, and support a whitelist phase.', 
  '{"githubUrl": "https://github.com/freelancer/nft-mint-site-demo", "notes": "Completed all requirements, deployed the mint page and integrated with IPFS storage. Verification contract deployed on Sepolia."}'::jsonb
)
on conflict (id) do nothing;
