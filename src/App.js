
import React from 'react';

export default function App(){
  return (
    <div style={{minHeight:'100vh',background:'#f1f5f9'}}>
      <header style={{background:'#fff',boxShadow:'0 1px 3px rgba(0,0,0,0.06)'}}>
        <div style={{maxWidth:900,margin:'0 auto',padding:'20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{display:'flex',gap:12,alignItems:'center'}}>
            <img src="/hero.jpg" alt="hero" style={{width:64,height:64,objectFit:'cover',borderRadius:8}}/>
            <div>
              <div style={{fontWeight:700}}>S Venkatasubramanian</div>
              <div style={{fontSize:13,color:'#475569'}}>AIML Engineer • Python • Power BI</div>
            </div>
          </div>
          <nav style={{display:'flex',gap:12}}>
            <a href="#projects" style={{textDecoration:'none',color:'#334155'}}>Projects</a>
            <a href="#skills" style={{textDecoration:'none',color:'#334155'}}>Skills</a>
            <a href="#education" style={{textDecoration:'none',color:'#334155'}}>Education</a>
            <a href="#contact" style={{textDecoration:'none',color:'#334155'}}>Contact</a>
            <a href="/portfolio.pdf" download style={{background:'#4f46e5',color:'#fff',padding:'8px 12px',borderRadius:8,textDecoration:'none'}}>Download PDF</a>
          </nav>
        </div>
      </header>

      <main style={{maxWidth:900,margin:'28px auto',padding:'0 18px'}}>
        <section style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:24,alignItems:'start'}}>
          <div>
            <p style={{color:'#7c3aed',fontSize:12,letterSpacing:1}}>Welcome</p>
            <h1 style={{fontSize:34,margin:'8px 0'}}>Hi, I’m <span style={{color:'#ec4899'}}>S Venkatasubramanian</span></h1>
            <p style={{color:'#475569',lineHeight:1.6}}>I build AI & ML solutions focused on practical impact — real-time detection systems, computer vision for marine research, and data visualisations using Power BI. Recent B.E. (AIML) graduate seeking opportunities to contribute and learn.</p>

            <div style={{marginTop:16,display:'flex',gap:8}}>
              <a href="mailto:venkatasubramanian.2843@gmail.com" style={{padding:'8px 12px',borderRadius:6,border:'1px solid #e2e8f0',textDecoration:'none'}}>Email</a>
              <a href="/resume.pdf" download style={{padding:'8px 12px',borderRadius:6,border:'1px solid #e2e8f0',textDecoration:'none'}}>Resume</a>
            </div>

            <div id="skills" style={{marginTop:22}}>
              <h3 style={{fontSize:20}}>Skills</h3>
              <ul>
                <li>Python</li>
                <li>Deep Learning, Neural Networks</li>
                <li>Computer Vision (YOLOv7, OpenCV)</li>
                <li>Power BI, TensorFlow, PyTorch, Git</li>
              </ul>
            </div>

            <div id="projects" style={{marginTop:18}}>
              <h3 style={{fontSize:20}}>Projects</h3>
              <div style={{background:'#fff',padding:14,borderRadius:10,boxShadow:'0 6px 18px rgba(15,23,42,0.06)'}}>
                <h4>Movement Detection Using YOLOv7</h4>
                <p>Developed a real-time movement detection system using YOLOv7 object detection. Implemented frame-by-frame analysis for detecting and tracking moving objects. Optimised model and pre/post-processing for reliable results in surveillance scenarios.</p>
              </div>
              <div style={{background:'#fff',padding:14,borderRadius:10,boxShadow:'0 6px 18px rgba(15,23,42,0.06)',marginTop:12}}>
                <h4>Marine Animal Detection</h4>
                <p>Built a detection system to identify marine species using advanced deep learning architectures, focusing on improving accuracy in low-light and murky underwater conditions.</p>
              </div>
            </div>
          </div>

          <aside>
            <div style={{background:'#fff',padding:14,borderRadius:10,boxShadow:'0 6px 18px rgba(15,23,42,0.06)'}}>
              <img src="/hero.jpg" alt="hero" style={{width:'100%',borderRadius:8}} />
              <p style={{marginTop:8}}>B.E. — Artificial Intelligence & Machine Learning (2020-2024)</p>
              <p style={{color:'#64748b'}}>New Horizon College of Engineering • CGPA: 6.96</p>
            </div>
          </aside>
        </section>

        <section id="education" style={{marginTop:26}}>
          <h3 style={{fontSize:20}}>Education</h3>
          <div style={{background:'#fff',padding:14,borderRadius:10,boxShadow:'0 6px 18px rgba(15,23,42,0.06)'}}>
            <p>New Horizon College of Engineering, Bangalore</p>
            <p>Bachelor of Engineering (B.E) — Artificial Intelligence and Machine Learning (2020–2024)</p>
            <p>Bellandur Main Rd, Near Marathahalli, Bangalore • CGPA: 6.96</p>
          </div>
        </section>

        <section id="contact" style={{marginTop:26,marginBottom:60}}>
          <h3 style={{fontSize:20}}>Contact</h3>
          <div style={{background:'#fff',padding:14,borderRadius:10,boxShadow:'0 6px 18px rgba(15,23,42,0.06)'}}>
            <p>Email: <a href="mailto:venkatasubramanian.2843@gmail.com">venkatasubramanian.2843@gmail.com</a></p>
            <p>Phone: +91 7358765333</p>
            <p style={{marginTop:8}}><a href="/portfolio.pdf" download style={{background:'#4f46e5',color:'#fff',padding:'8px 12px',borderRadius:6,textDecoration:'none'}}>Download Portfolio (PDF)</a></p>
          </div>
        </section>
      </main>
    </div>
  );
}
