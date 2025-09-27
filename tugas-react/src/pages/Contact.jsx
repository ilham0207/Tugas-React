// src/pages/Contact.jsx
import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ nama: '', email: '', pesan: '' });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Pesan masuk:', form);
    alert('Pesan berhasil dikirim (demo, belum ke backend)');
    setForm({ nama: '', email: '', pesan: '' });
  };

  return (
    <section className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-5 text-primary">Contact Us</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form onSubmit={handleSubmit} className="shadow-lg p-4 rounded bg-white">
              <div className="mb-3">
                <label className="form-label fw-semibold">Nama</label>
                <input
                  type="text"
                  name="nama"
                  className="form-control"
                  value={form.nama}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold">Pesan</label>
                <textarea
                  name="pesan"
                  className="form-control"
                  rows="4"
                  value={form.pesan}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100 py-2">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
