import React, { useState } from 'react';
import axios from 'axios';

function Dashboard({ user }) {
  const [projects, setProjects] = useState([
    { id: 1, name: "Global_Expansion_Plan.pdf", status: "Completed", score: "98.2%", date: "2026-04-01" },
    { id: 2, name: "Technical_Specs_v2.docx", status: "In Progress", score: "---", date: "2026-04-08" }
  ]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");

  // وظيفة تسجيل الخروج
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to log out of the AI System?")) {
      window.location.href = '/'; 
    }
  };

  const runAIEngine = async () => {
    const fileInput = document.getElementById('file-upload');
    const file = fileInput.files[0];
    
    if (!file) {
      alert("Please select a document first!");
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    setProgress(10);
    setStatusText("Uploading to Secure Node...");

    try {
      // 1. الرفع الحقيقي للسيرفر
      const response = await axios.post('http://localhost:8000/api/v1/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setProgress(percent > 10 ? percent : 10);
        }
      });

      // 2. محاكاة خطوات الذكاء الاصطناعي للإبهار
      const aiSteps = [
        { p: 85, t: "AI Semantic Scanning..." },
        { p: 95, t: "Refining Linguistic Accuracy..." },
        { p: 100, t: "Analysis Complete!" }
      ];

      for (let i = 0; i < aiSteps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setProgress(aiSteps[i].p);
        setStatusText(aiSteps[i].t);
      }

      // 3. إضافة الملف الجديد للجدول
      const newEntry = {
        id: Date.now(),
        name: response.data.filename,
        status: "Completed",
        score: (Math.random() * 5 + 94).toFixed(1) + "%",
        date: new Date().toISOString().split('T')[0]
      };
      
      setProjects([newEntry, ...projects]);
      setUploading(false);
      setProgress(0);
      fileInput.value = ""; 

    } catch (error) {
      console.error(error);
      alert("Upload Failed! Make sure the server is running.");
      setUploading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0b1437', color: '#ffffff', fontFamily: "'Inter', sans-serif", padding: '30px' }}>
      
      {/* Premium Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px', borderBottom: '1px solid #1b254b', paddingBottom: '20px' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '26px', letterSpacing: '2px', fontWeight: '800', background: 'linear-gradient(to right, #4318FF, #05CD99)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            LINGUIST-TECH <span style={{fontSize:'12px', color:'#707EAE', WebkitTextFillColor:'#707EAE'}}>ENTERPRISE AI</span>
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '25px' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 'bold', fontSize: '16px' }}>{user?.name || 'Administrator'}</div>
            <div style={{ fontSize: '12px', color: '#05CD99' }}>● System Online</div>
          </div>
          {/* زر تسجيل الخروج الجديد */}
          <button onClick={handleLogout} style={logoutBtn}>Sign Out</button>
        </div>
      </nav>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '35px' }}>
        
        {/* Main Content Area */}
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px', marginBottom: '35px' }}>
            <StatBox title="Linguistic Precision" value="99.98%" trend="+0.02%" />
            <StatBox title="Tokens Processed" value="4.8M" trend="+18% weekly" />
            <StatBox title="AI Node Clusters" value="Active" trend="12/12 Stable" />
          </div>

          <div style={contentCard}>
            <h3 style={{ marginTop: 0, marginBottom: '25px', fontSize: '20px' }}>Linguistic Assets Repository</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: '#707EAE', fontSize: '13px', borderBottom: '2px solid #1b254b' }}>
                  <th style={{ padding: '15px' }}>DOCUMENT NAME</th>
                  <th style={{ padding: '15px' }}>STATUS</th>
                  <th style={{ padding: '15px' }}>AI SCORE</th>
                  <th style={{ padding: '15px' }}>TIMESTAMP</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #1b254b', transition: '0.3s' }}>
                    <td style={{ padding: '18px', fontWeight: '500' }}>{p.name}</td>
                    <td style={{ padding: '18px' }}>
                      <span style={{ backgroundColor: p.status === 'Completed' ? 'rgba(5, 205, 153, 0.1)' : 'rgba(255, 181, 71, 0.1)', color: p.status === 'Completed' ? '#05cd99' : '#ffb547', padding: '6px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }}>
                        {p.status}
                      </span>
                    </td>
                    <td style={{ padding: '18px', color: '#4318FF', fontWeight: 'bold' }}>{p.score}</td>
                    <td style={{ padding: '18px', color: '#707EAE', fontSize: '14px' }}>{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Control Sidebar */}
        <div style={contentCard}>
          <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>AI Control Center</h3>
          <div style={aiConsole}>
            {!uploading ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '40px', marginBottom: '15px' }}>📄</div>
                <input 
                  type="file" 
                  id="file-upload" 
                  style={{ width: '100%', fontSize: '12px', marginBottom: '20px', color: '#707EAE' }} 
                />
                <h4 style={{ margin: '0 0 10px 0' }}>Ready for Analysis</h4>
                <p style={{ color: '#707EAE', fontSize: '13px', marginBottom: '25px' }}>Deploy AI models for real-time linguistic processing.</p>
                <button onClick={runAIEngine} style={primeBtn}>RUN ENGINE</button>
              </div>
            ) : (
              <div style={{ width: '100%' }}>
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#05CD99', marginBottom: '15px', textAlign: 'center' }}>{statusText}</p>
                <div style={pBarContainer}>
                  <div style={{ ...pBarFill, width: `${progress}%` }}></div>
                </div>
                <div style={{ textAlign: 'center', marginTop: '15px', fontSize: '20px', fontWeight: 'bold' }}>{progress}%</div>
              </div>
            )}
          </div>
          
          <div style={{ marginTop: '40px' }}>
            <p style={{ fontSize: '13px', color: '#707EAE', fontWeight: 'bold', marginBottom: '15px' }}>SYSTEM LOGS (DEBUG):</p>
            <div style={logText}>&gt; Initializing encryption...</div>
            <div style={logText}>&gt; Connecting to Cloud Nodes...</div>
            <div style={logText}>&gt; AI Model v4.2 loaded.</div>
          </div>
        </div>

      </div>
    </div>
  );
}

const StatBox = ({ title, value, trend }) => (
  <div style={{ background: '#111c44', padding: '25px', borderRadius: '24px', boxShadow: '0px 20px 40px rgba(0,0,0,0.2)' }}>
    <p style={{ color: '#707EAE', fontSize: '14px', margin: '0 0 8px 0' }}>{title}</p>
    <h2 style={{ margin: '0 0 8px 0', fontSize: '30px', fontWeight: 'bold' }}>{value}</h2>
    <p style={{ color: '#05cd99', fontSize: '12px', margin: 0, fontWeight: 'bold' }}>{trend}</p>
  </div>
);

const contentCard = { background: '#111c44', padding: '35px', borderRadius: '24px', border: '1px solid #1b254b' };
const aiConsole = { border: '1px dashed #4318FF', borderRadius: '20px', padding: '30px 20px', backgroundColor: 'rgba(67, 24, 255, 0.05)' };
const primeBtn = { background: '#4318FF', color: 'white', border: 'none', padding: '14px 40px', borderRadius: '14px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s', boxShadow: '0px 10px 20px rgba(67, 24, 255, 0.3)' };
const pBarContainer = { width: '100%', height: '10px', backgroundColor: '#0b1437', borderRadius: '20px', overflow: 'hidden' };
const pBarFill = { height: '100%', backgroundColor: '#4318FF', transition: 'width 0.5s ease-in-out', boxShadow: '0 0 15px #4318FF' };

// تنسيق زر تسجيل الخروج بشكل احترافي
const logoutBtn = { 
  backgroundColor: 'transparent', 
  color: '#EE5D50', 
  border: '1px solid #EE5D50', 
  padding: '8px 18px', 
  borderRadius: '10px', 
  fontWeight: 'bold', 
  cursor: 'pointer',
  transition: '0.3s'
};

const logText = { fontSize: '12px', color: '#05cd99', fontFamily: 'monospace', marginBottom: '8px', opacity: '0.8' };

export default Dashboard;