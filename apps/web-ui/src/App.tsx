import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ExamPage from './exam/ExamPage';
import StartPage from './StartPage';

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartPage/>} />
        <Route path="/exam/:examId" element={<ExamPage/>} />
      </Routes>
    </BrowserRouter>
  );
}
