import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function ExamPage(){
  const { examId } = useParams();

  useEffect(()=>{
    // On load, read nonce from server / could be embedded via query, PoC:
    // In real: extension will fetch nonce/attest before allowing exam
    axios.post('http://localhost:4000/api/exam/attest', { examId, attestation: 'DEMO_PLEASE_REPLACE' })
      .catch(()=>console.warn('attestation failed (PoC)'));
  },[examId]);

  return (
    <div style={{height:'100vh',width:"100vw", display:'flex', alignItems:'center', justifyContent:'center'}}>
      <div>
        <h1>Exam Page (PoC)</h1>
        <p>Exam ID: {examId}</p>
        <p>Content goes here. This page will be injected/controlled by extension in PoC.</p>
      </div>
    </div>
  );
}
