// src/App.jsx
import React from 'react';
import Profile from "./Profile";
import KartuSiswa from "./KartuSiswa";
import Navbar from './Navbar';


function App() {
  return (
    <div style={{ padding: '40px' }}>
     
    

      <Navbar />
      {/* konten dikasih padding biar gak ketiban navbar */}
      <main style={{ paddingTop: "70px" }}>
        <h1>Welcome to My Landing Page</h1>
      </main>
     

      <h2>Profile</h2>
      <Profile 
        name="Jerome Polin"
        age={27}
        university="Mahasiswa Waseda University"
        image="https://i.pinimg.com/736x/a2/97/61/a29761d5b6c34a655526ceb7ac48abe3.jpg"/>
      <h2 style={{ marginTop: '40px' }}>Daftar Siswa</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <KartuSiswa nama="Qaysar Aqeel Nugraha" jurusan="SIJA" />
        <KartuSiswa nama="Muhammad Fadhil Alghifari" jurusan="SIJA" />
        <KartuSiswa nama="Maulana Alghifari" jurusan="SIJA" />
      </div>

      <footer className="footer">
        <p>© 2025 Profil Sederhana. Dibuat dengan React.</p>
      </footer>
    </div>
    
  );
}

export default App;
