
"use client";

import { useState } from "react";
import { Activity, BadgeDollarSign, ClipboardList, FileText, HeartPulse, Hospital, Landmark, ShieldCheck } from "lucide-react";

const modules = {
 dashboard:{title:"Clinic Command Center", icon:Activity, desc:"Practice-wide workload, tasks, and AI agent status."},
 intake:{title:"Patient Intake", icon:ClipboardList, desc:"Symptoms, history, urgency flags, and visit summary."},
 soap:{title:"Doctor Notes", icon:FileText, desc:"SOAP draft screen for provider review and sign-off."},
 priorauth:{title:"Prior Auth", icon:ShieldCheck, desc:"Medical necessity, payer checklist, and missing documents."},
 coding:{title:"Medical Coding", icon:Hospital, desc:"ICD/CPT review areas and documentation gaps."},
 insurance:{title:"Insurance", icon:Landmark, desc:"Eligibility, copay, deductible, referral, and authorization workflow."},
 payment:{title:"Payment", icon:BadgeDollarSign, desc:"Copay, balance, estimates, and payment-plan communication."},
 history:{title:"Past Health History", icon:HeartPulse, desc:"PMH, surgery, meds, allergies, family and social history."},
 caregap:{title:"Care Gaps", icon:Activity, desc:"Labs, referrals, refills, wellness visits, and screenings."}
};

const sampleData: Record<string, any> = {
 intake:{patient:"Maria Lopez", age:"54", visit:"Respiratory symptoms", status:"Nurse review", fields:[["Chief concern","Cough, mild fever, fatigue"],["Duration","5 days"],["Medical history","Asthma, hypertension"],["Medication","Lisinopril"],["Allergy","Penicillin"],["Risk flag","Asthma + fever"]], tasks:["Verify vitals and oxygen saturation","Confirm allergy reaction","Route to nurse before provider visit"]},
 soap:{patient:"James Carter", age:"61", visit:"Diabetes follow-up", status:"Provider review", fields:[["Visit type","Established patient"],["A1C","8.2 → 7.3"],["Exam","Foot exam normal"],["Medication","Adherence improved"],["Plan need","Repeat A1C + follow-up"],["Signature","Pending provider"]], tasks:["Add vitals","Confirm medication changes","Provider signs final note"]},
 priorauth:{patient:"Nina Patel", age:"48", visit:"GLP-1 request", status:"Docs missing", fields:[["Payer","UnitedHealthcare sample"],["Diagnosis","Type 2 diabetes"],["BMI","33"],["Prior therapy","Metformin intolerance"],["Missing","Current A1C date"],["Authorization","Required"]], tasks:["Attach chart note","Add failed therapy detail","Send to provider for approval"]},
 coding:{patient:"Robert King", age:"67", visit:"Chronic care visit", status:"Coder review", fields:[["Possible ICD area","Diabetes, HTN, obesity"],["E/M basis","MDM or time"],["Labs","Ordered/reviewed"],["Medication","Adjusted"],["Gap","Final diagnosis wording"],["Final code","Not assigned by AI"]], tasks:["Provider confirms diagnoses","Coder reviews CPT/E/M","Check documentation gaps"]},
 insurance:{patient:"Maria Lopez", age:"54", visit:"Eligibility check", status:"Verify payer", fields:[["Payer","Aetna PPO sample"],["Copay","$40 sample"],["Deductible","Not met sample"],["Referral","Check for specialist"],["Prior auth","Check for GLP-1"],["Reference #","Pending"]], tasks:["Run eligibility check","Capture reference number","Notify patient of estimate"]},
 payment:{patient:"David Smith", age:"59", visit:"Balance review", status:"Collect copay", fields:[["Today copay","$40 sample"],["Old balance","$230 sample"],["Payment plan","Eligible"],["Claim status","Pending payer"],["Estimate","Not final"],["Receipt","Not generated"]], tasks:["Collect copay","Offer payment plan","Send balance reminder"]},
 history:{patient:"Maria Lopez", age:"54", visit:"History update", status:"Verify history", fields:[["PMH","Diabetes, hypertension, asthma"],["Surgery","Appendectomy"],["Allergy","Penicillin"],["Family history","Father CAD"],["Social history","Needs update"],["Medication list","Needs verification"]], tasks:["Verify allergy reaction","Update social history","Confirm current medications"]},
 caregap:{patient:"Angela Brown", age:"52", visit:"Panel review", status:"Open tasks", fields:[["A1C","Due in 3 months"],["Wellness visit","Overdue"],["Mammogram","Due"],["Referral","Nephrology pending"],["Refill","Review required"],["Priority","Medium/high"]], tasks:["Call patient for wellness visit","Check referral status","Route refill to provider"]}
};

type ModuleKey = keyof typeof modules;

export default function Page(){
 const [active,setActive]=useState<ModuleKey>("dashboard");
 const [output,setOutput]=useState("Click “Run AI Agent” inside any module screen to generate workflow output.");
 const [loading,setLoading]=useState(false);
 async function runAgent(key:ModuleKey){
   setLoading(true);
   const res=await fetch("/api/demo",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:key})});
   const data=await res.json();
   setOutput(data.output);
   setLoading(false);
 }
 const m=modules[active];
 const d=sampleData[active as string];
 const Icon=m.icon;

 return <div className="app">
   <aside className="side">
    <div className="brand">ClinicAgent<span>AI</span></div>
    <p>Ready-to-sell module screen demo for small doctor groups under 10 providers.</p>
    {(Object.keys(modules) as ModuleKey[]).map(k=><button key={k} className={active===k?"navbtn active":"navbtn"} onClick={()=>{setActive(k);setOutput("Click “Run AI Agent” inside any module screen to generate workflow output.")}}>{modules[k].title}</button>)}
   </aside>

   <main className="main">
    <div className="top">
     <div>
      <div className="badge">Sellable MVP • Synthetic data only • Human approval workflow</div>
      <h1>{m.title}</h1>
      <p className="lead">{m.desc}</p>
     </div>
     <button className="btn" onClick={()=> active==="dashboard" ? setActive("intake") : runAgent(active)} disabled={loading}>
       {active==="dashboard" ? "Open Patient Intake" : loading ? "Running..." : "Run AI Agent"}
     </button>
    </div>

    {active==="dashboard" ? <Dashboard setActive={setActive}/> : <ModuleScreen active={active} Icon={Icon} data={d} output={output} runAgent={runAgent} loading={loading}/>}

    <div className="notice">
      Safety/compliance: demo uses synthetic data. This is workflow support only, not diagnosis, prescription, real insurance verification, payment processing, or final medical coding.
    </div>
   </main>
  </div>
}

function Dashboard({setActive}:{setActive:(k:ModuleKey)=>void}){
 return <>
  <div className="grid">
   <div className="metric"><small>Open AI tasks</small><strong>27</strong></div>
   <div className="metric"><small>Prior auth queue</small><strong>8</strong></div>
   <div className="metric"><small>Care gaps</small><strong>14</strong></div>
   <div className="metric"><small>Provider review</small><strong>6</strong></div>
  </div>
  <div className="cards">
   {(Object.keys(modules).filter(k=>k!=="dashboard") as ModuleKey[]).map(k=>{
    const Icon=modules[k].icon;
    return <div className="card" key={k} onClick={()=>setActive(k)}>
     <Icon/><h3>{modules[k].title}</h3><p>{modules[k].desc}</p>
    </div>
   })}
  </div>
 </>
}

function ModuleScreen({active,Icon,data,output,runAgent,loading}:any){
 return <div className="screen">
  <div className="screenbar">
   <div><strong>{data.patient}</strong> <span style={{color:"#667d8f"}}>Age {data.age} • {data.visit}</span></div>
   <div className="pill">{data.status}</div>
  </div>
  <div className="workgrid">
   <div className="panel">
    <Icon/>
    <h2>Sample module data</h2>
    <div className="rows">
     {data.fields.map((r:any,i:number)=><div className="row" key={i}><span>{r[0]}</span><strong>{r[1]}</strong></div>)}
    </div>
    <h3>Staff / provider tasks</h3>
    <ul className="tasks">{data.tasks.map((t:string)=><li key={t}>{t}</li>)}</ul>
    <button className="btn" onClick={()=>runAgent(active)} disabled={loading}>{loading?"Running AI...":"Run AI Agent"}</button>{" "}
    <button className="btn2">Mark for Review</button>
   </div>
   <div className="panel">
    <h2>AI-generated output</h2>
    <div className="output">{output}</div>
   </div>
  </div>
 </div>
}
