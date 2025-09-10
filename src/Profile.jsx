import React from 'react';
import './Profile.css'; // styling khusus komponen ini

const Profile = ({ name, age, university, image }) => {
  return (
    <div className="wrapper">
      <div className="container">
        <img src={image} alt={`Foto ${name}`} className="profile-img" />
        <h2 className="name">{name}</h2>
        <p className="info">{age} tahun</p>
        <p className="info">{university}</p>
      </div>
    </div>

    
  );
};

export default Profile;
