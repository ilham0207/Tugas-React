// src/pages/Team.jsx
import React, { useState } from 'react';
import profil1 from '../assets/profil1.jfif';
import profil2 from '../assets/profil2.jfif';
import profil3 from '../assets/profil3.jfif';

function Team() {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: 'Arifin',
      role: 'Frontend Developer',
      bio: 'Arifin membuat antarmuka yang menarik dan responsif.',
      img: profil1,
    },
    {
      id: 2,
      name: 'Budi',
      role: 'Backend Developer',
      bio: 'Budi mengatur API dan database untuk sistem aplikasi.',
      img: profil2,
    },
    {
      id: 3,
      name: 'Citra',
      role: 'UI/UX Designer',
      bio: 'Citra merancang desain yang ramah pengguna dan elegan.',
      img: profil3,
    },
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container">
        <h2 className="text-center fw-bold mb-5 text-primary">Meet Our Team</h2>
        <div className="row g-4">
          {teamMembers.map((member) => (
            <div className="col-md-4" key={member.id}>
              <div className="card shadow-lg border-0 h-100 team-card">
                <img
                  src={member.img}
                  className="card-img-top img-fluid team-photo"
                  alt={member.name}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{member.name}</h5>
                  <p className="card-text text-muted">{member.role}</p>
                  <button
                    className="btn btn-outline-primary btn-sm"
                    data-bs-toggle="modal"
                    data-bs-target="#profileModal"
                    onClick={() => setSelectedMember(member)}
                  >
                    Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <div
        className="modal fade"
        id="profileModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            {selectedMember && (
              <>
                <div className="modal-header">
                  <h5 className="modal-title">{selectedMember.name}</h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                  ></button>
                </div>
                <div className="modal-body text-center">
                  <img
                    src={selectedMember.img}
                    alt={selectedMember.name}
                    className="img-fluid rounded mb-3"
                    style={{ maxHeight: '200px', objectFit: 'cover' }}
                  />
                  <h6 className="fw-bold">{selectedMember.role}</h6>
                  <p>{selectedMember.bio}</p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .team-card:hover {
          transform: translateY(-5px);
          transition: 0.3s;
        }
        /* Kurangi ukuran foto di card */
        .team-photo {
          max-height: 200px;
          object-fit: contain;
        }
      `}</style>
    </section>
  );
}

export default Team;
