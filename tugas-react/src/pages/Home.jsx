// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/Mycompany.png'; // ✅ impor gambar

function Home() {
  return (
    <section className="bg-light text-dark py-5">
      <div className="container-fluid">
        <div className="row align-items-center">
          {/* TEKS */}
          <div className="col-md-6 px-5">
            <h1 className="display-4 fw-bold mb-3">
              Selamat Datang di <span className="text-primary">MyCompany</span>
            </h1>
            <p className="lead mb-4">
              Kami menghadirkan solusi kreatif untuk website modern dengan tampilan menarik dan responsif.
            </p>
            <Link to="/contact" className="btn btn-primary btn-lg shadow">
              Hubungi Kami
            </Link>
          </div>

          {/* GAMBAR */}
          <div className="col-md-6 p-0">
            <img
              src={heroImg} // gunakan variabel hasil import
              alt="hero"
              className="img-fluid w-100 rounded shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
