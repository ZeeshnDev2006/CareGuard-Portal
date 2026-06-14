import { useState } from 'react';
import './index.css';

export default function App() {
  const [view, setView] = useState('center');
  const [msgQueue, setMsgQueue] = useState([]);
  const [history, setHistory] = useState([]);
  const [cache, setCache] = useState([]); // Array of {claim, freq}
  const [faults, setFaults] = useState(0);

  // OS Concept: Banker's Deadlock Avoidance
  const TOTAL_BUDGET = 500000;
  const centerMaxLimits = { 'General Med': 150000, 'Care Plus': 100000 };

  const [allClaims, setAllClaims] = useState([]);

  // OS Concept: Message Queue Producer
  const sendToQueue = (e) => {
    e.preventDefault();
    const amount = Number(e.target.amount.value);
    const center = e.target.center.value;
    const policyValid = e.target.policy.value;
    const doc = e.target.doc.files[0];

    // CCP Feature: Upload simulation
    if (!doc) return alert('Document upload is required.');

    // CCP Feature: Policy Eligibility Rules
    if (policyValid === 'Expired') {
      setHistory(h => [`[Rejected] Policy Expired for ${center}.`, ...h]);
      return alert('Validation Failed: Patient policy is expired.');
    }

    if (msgQueue.length >= 4) return alert('OS Warning: Message Queue Blocked (Max 4).');
    
    // Safety check
    if (amount > centerMaxLimits[center] || amount > TOTAL_BUDGET) {
      setHistory(h => [`[Deadlock Avoided] Claim rejected for ${center}. Exceeds Safety Sequence.`, ...h]);
      return alert('Banker Algo: Allocation leads to Unsafe State!');
    }

    // CCP Feature: Fraud AI Score
    let fraudProb = Math.floor(Math.random() * 20);
    if (amount > 5000) fraudProb += 40;
    if (doc.size > 5000000) fraudProb += 20; // Suspiciously large file

    const payload = { 
      id: `CG-${Math.floor(Math.random() * 9000) + 1000}`, 
      center, 
      amount, 
      priority: fraudProb > 50 ? 1 : 2, // High fraud = high priority review
      burst: Math.floor(Math.random() * 10) + 1,
      fraudProb,
      docName: doc.name
    };
    
    setMsgQueue([...msgQueue, payload]);
    setAllClaims(prev => [...prev, { ...payload, status: 'Processing' }]);
    setHistory(h => [`[Queue Enqueue] Payload ${payload.id} added.`, ...h]);
    alert(`Payload Enqueued: ${payload.id}`);
  };

  // OS Concept: Message Queue Consumer
  const processMsg = (id, status) => {
    setMsgQueue(msgQueue.filter(m => m.id !== id));
    setAllClaims(allClaims.map(c => c.id === id ? { ...c, status } : c));
    setHistory(h => [`[Queue Dequeue] Payload ${id} processed as ${status}.`, ...h]);
  };

  // OS Concept: CPU Scheduling
  const [sched, setSched] = useState('FCFS');
  const readyQueue = [...msgQueue].sort((a, b) => {
    if (sched === 'LJF') return b.burst - a.burst;
    if (sched === 'Priority') return a.priority - b.priority; 
    return 0;
  });

  // OS Concept: LFU Memory Cache
  const openFile = (claim) => {
    let existing = cache.find(c => c.claim.id === claim.id);
    if (existing) {
      setCache(cache.map(c => c.claim.id === claim.id ? { ...c, freq: c.freq + 1 } : c));
      alert(`Memory Hit! \nDoc: ${claim.docName}`);
      setHistory(h => [`[Memory] Cache Hit on ${claim.id}`, ...h]);
    } else {
      setFaults(f => f + 1);
      alert(`Memory Fault! Loading into LFU.\nDoc: ${claim.docName}`);
      let newCache = [...cache];
      if (newCache.length >= 3) {
        newCache.sort((a, b) => a.freq - b.freq);
        newCache.shift(); // Evict LFU
      }
      setCache([...newCache, { claim, freq: 1 }]);
      setHistory(h => [`[Memory] Page Fault on ${claim.id}`, ...h]);
    }
  };

  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState(null);

  return (
    <div className="container">
      <nav className="navbar">
        <h1>CareGuard Portal</h1>
        <div className="btn-group">
          <button className={view === 'client' ? 'active' : ''} onClick={() => setView('client')}>Client Tracker</button>
          <button className={view === 'center' ? 'active' : ''} onClick={() => setView('center')}>Medical Center</button>
          <button className={view === 'reviewer' ? 'active' : ''} onClick={() => setView('reviewer')}>Reviewer</button>
        </div>
      </nav>

      <main className="content">
        {view === 'client' && (
          <div className="panel">
            <h2>Client Policyholder Dashboard</h2>
            <div className="form">
              <input type="text" placeholder="Enter Claim ID" onChange={e => setSearch(e.target.value)} />
              <button className="primary-btn" onClick={() => setSearchResult(allClaims.find(c => c.id === search) || 'None')}>Search</button>
            </div>
            {searchResult && searchResult !== 'None' && (
              <div style={{marginTop: '15px', padding: '15px', background: '#e9ecef', borderRadius: '4px'}}>
                <p><strong>Claim ID:</strong> {searchResult.id}</p>
                <p><strong>Status:</strong> {searchResult.status}</p>
                <p><strong>Center:</strong> {searchResult.center}</p>
              </div>
            )}
          </div>
        )}

        {view === 'center' && (
          <div className="panel">
            <h2>Enqueue New Claim (Producer)</h2>
            <form onSubmit={sendToQueue} className="form">
              <label>Medical Center</label>
              <select name="center"><option>General Med</option><option>Care Plus</option></select>
              <label>Policy Status</label>
              <select name="policy"><option>Active</option><option>Expired</option></select>
              <label>Claim Amount ($)</label>
              <input name="amount" type="number" required />
              <label>Supporting Doc</label>
              <input name="doc" type="file" required />
              <button type="submit" className="primary-btn">Enqueue Payload</button>
            </form>
            <div className="os-viva-card">
              <strong>OS Concept: Producer & Banker's Algorithm</strong><br/>
              <strong>Why & How:</strong> The Medical Center is a <em>Producer</em> pushing payloads to a Message Queue. The <em>Banker's Algorithm</em> instantly blocks submissions that exceed the Center's allocation quota, avoiding <strong>Deadlock</strong> states in the total budget.
            </div>
          </div>
        )}

        {view === 'reviewer' && (
          <div className="panel">
            <h2>Processing Queue (Consumer)</h2>
            <div className="os-viva-card" style={{marginTop:0, marginBottom: '15px'}}>
              <strong>OS Concept: Consumer & CPU Scheduling</strong><br/>
              <strong>Why & How:</strong> The Reviewer is the <em>Consumer</em>. Scheduling algorithms like <em>LJF (Longest Job First)</em> or <em>Priority</em> reorder the queue dynamically. Priority mode puts high-fraud-probability claims at the top for immediate auditing.
            </div>
            <div className="controls">
              <label>Scheduling Algo: </label>
              <select value={sched} onChange={(e) => setSched(e.target.value)}>
                <option value="FCFS">FCFS</option>
                <option value="Priority">Priority (1=High)</option>
                <option value="LJF">Longest Job First (LJF)</option>
              </select>
              <span className="stats">LFU Page Faults: {faults}</span>
            </div>
            <table className="table">
              <thead><tr><th>Payload ID</th><th>Fraud Prob.</th><th>Burst</th><th>Action</th></tr></thead>
              <tbody>
                {readyQueue.map(m => (
                  <tr key={m.id}>
                    <td><a href="#" onClick={(e) => { e.preventDefault(); openFile(m); }}>{m.id}</a></td>
                    <td><strong style={{color: m.fraudProb > 50 ? 'red' : 'green'}}>{m.fraudProb}%</strong></td>
                    <td>{m.burst} ms</td>
                    <td>
                      <button className="action-btn ok" onClick={() => processMsg(m.id, 'Approved')}>Approve</button>
                      <button className="action-btn err" onClick={() => processMsg(m.id, 'Denied')}>Deny</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="cache-bar">LFU RAM: {cache.map(c => `${c.claim.id}(${c.freq})`).join(' | ') || 'Empty'}</div>
            <div className="os-viva-card">
              <strong>OS Concept: Page Replacement (LFU)</strong><br/>
              <strong>Why & How:</strong> Viewing a payload queries the Cache. A miss causes a <strong>Page Fault</strong>. If RAM is full, the <em>Least Frequently Used (LFU)</em> algorithm evicts the payload that has been accessed the fewest times, keeping popular files in fast memory.
            </div>
          </div>
        )}

        <div className="panel logs">
          <h3>System History</h3>
          {history.map((h, i) => <div key={i} className="log-line">{h}</div>)}
        </div>
      </main>
    </div>
  );
}
