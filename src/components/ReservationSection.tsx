'use client';

import React, { useState } from 'react';
import { dbService } from '@/lib/dbService';
import { Reservation } from '@/types';
import confetti from 'canvas-confetti';
import { Calendar, Users, Clock, Sparkles, CheckCircle2, MapPin, Coffee } from 'lucide-react';

export const ReservationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [seatingArea, setSeatingArea] = useState('Roastery Showcase Bar');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  const timeSlots = [
    '08:30 AM',
    '10:00 AM',
    '11:30 AM',
    '01:00 PM',
    '02:30 PM',
    '04:00 PM',
    '05:30 PM',
    '07:00 PM',
  ];

  const seatingOptions = [
    { name: 'Roastery Showcase Bar', desc: 'Watch small-batch cast-iron roasting live', icon: '🔥' },
    { name: 'Sunlit Greenhouse Patio', desc: 'Lush botanical garden setting with morning sun', icon: '🌿' },
    { name: 'Cozy Fireplace Lounge', desc: 'Leather armchairs & vintage vinyl records', icon: '🪵' },
    { name: 'Barista Cupping Table', desc: 'Dedicated pour-over flight tasting setup', icon: '☕' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) {
      alert('Please fill in all required reservation details.');
      return;
    }

    setIsSubmitting(true);
    try {
      const reservationCode = `RES-${Math.floor(1000 + Math.random() * 9000)}`;
      const res = await dbService.createReservation({
        reservation_code: reservationCode,
        name,
        email,
        phone,
        guests,
        reservation_date: date,
        reservation_time: timeSlot,
        seating_area: seatingArea,
        special_requests: specialRequests,
        status: 'confirmed',
      });

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#ffffff'],
      });

      setConfirmedReservation(res);
    } catch (err) {
      console.error('Reservation error:', err);
      alert('Could not complete reservation. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservations" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Left: Atmosphere & Experience Details */}
          <div>
            <div className="badge-amber" style={{ marginBottom: '14px' }}>
              <Calendar size={14} />
              <span>Tasting & Table Reservations</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '18px',
              }}
            >
              Immerse Yourself in the Aroma
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '28px' }}>
              Book an intimate table or a barista-guided origin cupping session. Whether you seek morning stillness or an afternoon tasting flight, we preserve your space with warmth.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'rgba(245, 158, 11, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-amber-light)',
                  }}
                >
                  <Sparkles size={18} />
                </div>
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700 }}>Complimentary Welcome Sip</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Every reserved table receives a welcome pour of our single-origin roast of the day.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'rgba(245, 158, 11, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-amber-light)',
                  }}
                >
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700 }}>Historic Cast-Iron Roastery</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    Located at 108 Artisan Alley in the Historic Arts & Crafts District.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Booking Form or Confirmation */}
          <div
            className="glass-panel"
            style={{
              padding: '32px',
              borderRadius: '24px',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-amber)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.7), var(--glow-amber)',
            }}
          >
            {confirmedReservation ? (
              /* Success Confirmation Card */
              <div style={{ textAlign: 'center', padding: '20px 10px', animation: 'fadeIn 0.3s ease-out' }}>
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'rgba(16, 185, 129, 0.2)',
                    color: '#34d399',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}
                >
                  <CheckCircle2 size={32} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)', marginBottom: '6px' }}>
                  Table Reserved!
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
                  We look forward to welcoming you, {confirmedReservation.name}.
                </p>

                <div
                  style={{
                    background: 'rgba(0,0,0,0.4)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '16px',
                    padding: '18px',
                    textAlign: 'left',
                    marginBottom: '24px',
                    fontSize: '0.88rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Reservation Code:</span>
                    <span style={{ fontWeight: 800, color: 'var(--accent-amber-light)' }}>{confirmedReservation.reservation_code}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Date & Time:</span>
                    <span style={{ color: '#fff' }}>{confirmedReservation.reservation_date} at {confirmedReservation.reservation_time}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Party Size:</span>
                    <span style={{ color: '#fff' }}>{confirmedReservation.guests} Guests</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Atmosphere:</span>
                    <span style={{ color: '#fff' }}>{confirmedReservation.seating_area}</span>
                  </div>
                </div>

                <button
                  onClick={() => setConfirmedReservation(null)}
                  className="btn-primary"
                  style={{ width: '100%', padding: '12px' }}
                >
                  Make Another Reservation
                </button>
              </div>
            ) : (
              /* Booking Form */
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)' }}>
                  Reserve a Table or Cupping
                </h3>

                {/* Name & Email */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 700 }}>
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Maya Lin"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 700 }}>
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 700 }}>
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="maya@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                  />
                </div>

                {/* Date & Guests */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 700 }}>
                      Date *
                    </label>
                    <input
                      required
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 700 }}>
                      Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      style={inputStyle}
                    >
                      {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 700 }}>
                    Preferred Time Slot
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                    {timeSlots.map((ts) => (
                      <button
                        type="button"
                        key={ts}
                        onClick={() => setTimeSlot(ts)}
                        style={{
                          padding: '8px 4px',
                          borderRadius: 'var(--radius-sm)',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          background: timeSlot === ts ? 'var(--accent-amber)' : 'rgba(255,255,255,0.04)',
                          color: timeSlot === ts ? '#0c0a09' : 'var(--text-secondary)',
                          border: `1px solid ${timeSlot === ts ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                          transition: 'var(--transition-fast)',
                        }}
                      >
                        {ts}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seating Area Preference */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 700 }}>
                    Seating Area
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    {seatingOptions.map((area) => (
                      <button
                        type="button"
                        key={area.name}
                        onClick={() => setSeatingArea(area.name)}
                        style={{
                          padding: '10px',
                          borderRadius: 'var(--radius-sm)',
                          textAlign: 'left',
                          background: seatingArea === area.name ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255,255,255,0.03)',
                          border: `1.5px solid ${seatingArea === area.name ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                          color: seatingArea === area.name ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                        }}
                      >
                        <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                          {area.icon} {area.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{ width: '100%', padding: '14px', marginTop: '10px', fontSize: '1rem' }}
                >
                  {isSubmitting ? 'Reserving...' : 'Confirm Table Reservation'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 'var(--radius-sm)',
  background: 'rgba(0, 0, 0, 0.4)',
  border: '1px solid var(--border-amber)',
  color: '#fff',
  fontSize: '0.88rem',
  outline: 'none',
};
