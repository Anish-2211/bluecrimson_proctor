import React, {useState} from 'react';
import axios from 'axios';

export default function StartPage(){
  const [studentId,setStudentId]=useState('');
  const start = async () => {
    const res = await axios.post('http://localhost:4000/api/exam/start',{ studentId });
    window.location.href = res.data.examUrl;
  };
  return (
    <div style={{height:'100vh',width:"100vw", display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center'}}>
      <h2>Start Exam (PoC)</h2>
     <div style={{display:"flex", gap:"10px"}}>

      <input value={studentId} onChange={e=>setStudentId(e.target.value)} placeholder="student id"/>
      <button onClick={start}>Start</button>
     </div>
    </div>
  );
}
