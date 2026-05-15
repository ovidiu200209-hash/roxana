import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Navigation,
  Scan,
  Trophy,
  User,
  Map,
  Route,
  Leaf,
  Recycle,
  Clock,
  X,
  Camera,
  Award,
  ChevronRight,
  Search,
  Zap,
  Target,
  Gift,
  Plus,
  Check,
  ArrowLeft,
  Star,
  Sparkles,
} from 'lucide-react';

export default function RecycleApp() {
  const [screen, setScreen] = useState('home');
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [routeActive, setRouteActive] = useState(false);
  const [scanMode, setScanMode] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [points, setPoints] = useState(247);
  const [showReward, setShowReward] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  // Load fonts via JS injection (nu prin CSS @import care strica Vite)
  useEffect(() => {
    if (document.getElementById('recycle-fonts')) {
      setFontsLoaded(true);
      return;
    }
    const link = document.createElement('link');
    link.id = 'recycle-fonts';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap';
    link.onload = () => setFontsLoaded(true);
    document.head.appendChild(link);

    // Animatii CSS injectate
    const style = document.createElement('style');
    style.id = 'recycle-anims';
    style.textContent = `
      @keyframes recFadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
      @keyframes recScanLine { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
      @keyframes recPop { 0% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.1); } 100% { transform: scale(1); opacity: 1; } }
      .rec-fade { animation: recFadeUp 0.5s ease-out backwards; }
      .rec-pop { animation: recPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
      .rec-scroll-hide::-webkit-scrollbar { display: none; }
      .rec-scroll-hide { scrollbar-width: none; }
    `;
    if (!document.getElementById('recycle-anims'))
      document.head.appendChild(style);
  }, []);

  const fontDisplay = "'Fraunces', Georgia, serif";
  const fontSans = "'Plus Jakarta Sans', -apple-system, system-ui, sans-serif";

  const collectionPoints = [
    {
      id: 1,
      name: 'Parcul Carol I',
      type: 'PET',
      distance: '320 m',
      x: 35,
      y: 45,
      hours: '24/7',
      reward: 5,
      color: '#2d7a3e',
      address: 'Aleea Parcului 1',
      verified: true,
    },
    {
      id: 2,
      name: 'Kaufland Unirii',
      type: 'Mix',
      distance: '680 m',
      x: 62,
      y: 30,
      hours: '07–22',
      reward: 12,
      color: '#b88410',
      address: 'Bd. Unirii 33',
      verified: true,
    },
    {
      id: 3,
      name: 'Centrul S3',
      type: 'HDPE',
      distance: '1,2 km',
      x: 78,
      y: 62,
      hours: '08–20',
      reward: 8,
      color: '#1e5fa8',
      address: 'Str. Industriei 14',
      verified: true,
    },
    {
      id: 4,
      name: 'Piața Obor',
      type: 'PET',
      distance: '1,5 km',
      x: 22,
      y: 70,
      hours: '06–18',
      reward: 6,
      color: '#2d7a3e',
      address: 'Bd. Ferdinand 27',
      verified: false,
    },
    {
      id: 5,
      name: 'Mega Pantelimon',
      type: 'Mix',
      distance: '2,1 km',
      x: 88,
      y: 22,
      hours: '07–23',
      reward: 10,
      color: '#b88410',
      address: 'Șos. Pantelimon 250',
      verified: true,
    },
    {
      id: 6,
      name: 'Școala 88',
      type: 'Polistiren',
      distance: '900 m',
      x: 48,
      y: 78,
      hours: '08–16',
      reward: 15,
      color: '#b04a2f',
      address: 'Str. Învățătorilor 5',
      verified: true,
    },
  ];

  const filteredPoints =
    filterType === 'all'
      ? collectionPoints
      : collectionPoints.filter((p) => p.type === filterType);

  const recentActivity = [
    {
      date: 'Azi, 14:32',
      point: 'Parcul Carol I',
      items: '3 sticle PET',
      pts: 15,
    },
    {
      date: 'Ieri, 18:05',
      point: 'Kaufland Unirii',
      items: 'sac mixt',
      pts: 22,
    },
    { date: '12 Mai', point: 'Centrul S3', items: '2 bidoane HDPE', pts: 16 },
  ];

  const achievements = [
    { icon: Leaf, label: 'Prima sticlă', done: true, color: '#2d7a3e' },
    { icon: Zap, label: '10 zile la rând', done: true, color: '#b88410' },
    { icon: Target, label: '100 obiecte', done: true, color: '#1e5fa8' },
    { icon: Award, label: 'Top 10 cartier', done: false, color: '#b04a2f' },
  ];

  const rewards = [
    { name: 'Cafea Origo', cost: 80, partner: 'Origo Coffee', icon: '☕' },
    { name: '−20% bio', cost: 150, partner: 'BioCoop', icon: '🥬' },
    { name: 'Bilet STB', cost: 200, partner: 'STB', icon: '🚇' },
    { name: 'Plantă pentru tine', cost: 350, partner: 'Greendo', icon: '🪴' },
  ];

  const handleScan = () => {
    setScanMode(true);
    setScanResult(null);
    setTimeout(() => {
      setScanResult({
        code: 1,
        name: 'PET (Polietilen tereftalat)',
        recyclable: true,
        info: 'Sticle de băuturi, recipiente alimentare. Reciclabil în 99% din centre.',
        nearest: 'Parcul Carol I — 320 m',
      });
    }, 1800);
  };

  const claimReward = (cost) => {
    if (points >= cost) {
      setPoints(points - cost);
      setShowReward(true);
      setTimeout(() => setShowReward(false), 2200);
    }
  };

  return (
    <div
      style={{
        fontFamily: fontSans,
        minHeight: '100vh',
        width: '100%',
        background: '#e8e0cf',
      }}
    >
      <div
        style={{
          maxWidth: '440px',
          margin: '0 auto',
          minHeight: '100vh',
          background: '#f5f1e8',
          position: 'relative',
          paddingBottom: '90px',
        }}
      >
        {/* HOME */}
        {screen === 'home' && (
          <div className="rec-fade">
            <div
              style={{
                position: 'relative',
                padding: '48px 24px 24px',
                background: 'linear-gradient(180deg, #2d7a3e 0%, #1e5a2b 100%)',
              }}
            >
              <svg
                viewBox="0 0 440 60"
                style={{
                  position: 'absolute',
                  bottom: -1,
                  left: 0,
                  width: '100%',
                }}
              >
                <path
                  d="M0,30 Q110,55 220,30 T440,30 L440,60 L0,60 Z"
                  fill="#f5f1e8"
                />
              </svg>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  position: 'relative',
                  zIndex: 10,
                }}
              >
                <div>
                  <p
                    style={{
                      color: '#c8e6c9',
                      fontSize: '13px',
                      letterSpacing: '0.5px',
                      margin: 0,
                    }}
                  >
                    Bună dimineața
                  </p>
                  <h1
                    style={{
                      fontFamily: fontDisplay,
                      color: 'white',
                      fontSize: '28px',
                      fontWeight: 500,
                      lineHeight: 1.1,
                      marginTop: '2px',
                      margin: 0,
                    }}
                  >
                    Roxana{' '}
                    <span style={{ fontStyle: 'italic', fontWeight: 400 }}>
                      O.
                    </span>
                  </h1>
                </div>
                <button
                  onClick={() => setScreen('profile')}
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.15)',
                    color: 'white',
                    fontWeight: 600,
                    fontSize: '14px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    cursor: 'pointer',
                  }}
                >
                  RO
                </button>
              </div>
            </div>

            <div
              style={{
                padding: '0 20px',
                marginTop: '-8px',
                position: 'relative',
                zIndex: 10,
              }}
            >
              <div
                style={{
                  borderRadius: '24px',
                  padding: '20px',
                  background: 'white',
                  border: '1px solid rgba(45,122,62,0.12)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    right: '-24px',
                    top: '-24px',
                    opacity: 0.05,
                  }}
                >
                  <Recycle size={140} color="#2d7a3e" strokeWidth={1.5} />
                </div>
                <p
                  style={{
                    fontSize: '11px',
                    color: '#6b7560',
                    textTransform: 'uppercase',
                    letterSpacing: '1.2px',
                    fontWeight: 600,
                    margin: 0,
                  }}
                >
                  Impactul tău · Mai
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '8px',
                    marginTop: '8px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: fontDisplay,
                      fontSize: '44px',
                      fontWeight: 500,
                      color: '#1e3a24',
                      lineHeight: 1,
                    }}
                  >
                    12,4
                  </span>
                  <span
                    style={{
                      fontSize: '15px',
                      color: '#2d7a3e',
                      fontWeight: 500,
                    }}
                  >
                    kg plastic
                  </span>
                </div>
                <p
                  style={{
                    fontSize: '13px',
                    color: '#6b7560',
                    marginTop: '6px',
                    margin: '6px 0 0',
                  }}
                >
                  ≈ 31 sticle PET salvate
                </p>
                <div style={{ marginTop: '16px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '11px',
                        color: '#6b7560',
                        fontWeight: 500,
                      }}
                    >
                      Obiectiv: 20 kg
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        color: '#2d7a3e',
                        fontWeight: 600,
                      }}
                    >
                      62%
                    </span>
                  </div>
                  <div
                    style={{
                      height: '8px',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      background: '#e8e0cf',
                    }}
                  >
                    <div
                      style={{
                        width: '62%',
                        height: '100%',
                        background: 'linear-gradient(90deg, #2d7a3e, #4a9a5e)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '20px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
              }}
            >
              <button
                onClick={() => setScreen('map')}
                style={{
                  borderRadius: '16px',
                  padding: '16px',
                  textAlign: 'left',
                  background: '#2d7a3e',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Map size={22} strokeWidth={1.8} />
                <div style={{ marginTop: '8px' }}>
                  <p style={{ fontSize: '15px', fontWeight: 600, margin: 0 }}>
                    Hartă
                  </p>
                  <p style={{ fontSize: '11px', opacity: 0.8, margin: 0 }}>
                    6 puncte aproape
                  </p>
                </div>
              </button>
              <button
                onClick={handleScan}
                style={{
                  borderRadius: '16px',
                  padding: '16px',
                  textAlign: 'left',
                  background: 'white',
                  border: '1px solid rgba(45,122,62,0.15)',
                  color: '#1e3a24',
                  cursor: 'pointer',
                }}
              >
                <Scan size={22} strokeWidth={1.8} color="#2d7a3e" />
                <div style={{ marginTop: '8px' }}>
                  <p style={{ fontSize: '15px', fontWeight: 600, margin: 0 }}>
                    Scanează
                  </p>
                  <p style={{ fontSize: '11px', color: '#6b7560', margin: 0 }}>
                    Cod plastic
                  </p>
                </div>
              </button>
            </div>

            <div style={{ padding: '0 20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <h2
                  style={{
                    fontFamily: fontDisplay,
                    fontSize: '20px',
                    fontWeight: 500,
                    color: '#1e3a24',
                    margin: 0,
                  }}
                >
                  Activitate recentă
                </h2>
                <button
                  style={{
                    fontSize: '12px',
                    color: '#2d7a3e',
                    fontWeight: 600,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Toate
                </button>
              </div>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                {recentActivity.map((act, i) => (
                  <div
                    key={i}
                    style={{
                      borderRadius: '16px',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      background: 'white',
                      border: '1px solid rgba(45,122,62,0.08)',
                    }}
                  >
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        background: '#eaf5ec',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Check size={18} color="#2d7a3e" strokeWidth={2.5} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: '#1e3a24',
                          margin: 0,
                        }}
                      >
                        {act.point}
                      </p>
                      <p
                        style={{
                          fontSize: '12px',
                          color: '#6b7560',
                          margin: 0,
                        }}
                      >
                        {act.items} · {act.date}
                      </p>
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#2d7a3e',
                      }}
                    >
                      +{act.pts}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: '24px 20px 0' }}>
              <button
                onClick={() => setScreen('rewards')}
                style={{
                  width: '100%',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  background:
                    'linear-gradient(135deg, #b88410 0%, #d4a532 100%)',
                  color: 'white',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Gift size={22} strokeWidth={1.8} />
                </div>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <p
                    style={{
                      fontSize: '11px',
                      opacity: 0.9,
                      letterSpacing: '0.5px',
                      margin: 0,
                    }}
                  >
                    AI {points} PUNCTE
                  </p>
                  <p style={{ fontSize: '15px', fontWeight: 600, margin: 0 }}>
                    Vezi recompensele
                  </p>
                </div>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        {/* MAP */}
        {screen === 'map' && (
          <div className="rec-fade">
            <div
              style={{
                padding: '48px 20px 12px',
                position: 'sticky',
                top: 0,
                zIndex: 20,
                background: '#f5f1e8',
              }}
            >
              <div
                style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
              >
                <button
                  onClick={() => setScreen('home')}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: 'white',
                    border: '1px solid rgba(45,122,62,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    cursor: 'pointer',
                  }}
                >
                  <ArrowLeft size={18} color="#1e3a24" />
                </button>
                <div
                  style={{
                    flex: 1,
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0 16px',
                    height: '40px',
                    background: 'white',
                    border: '1px solid rgba(45,122,62,0.12)',
                  }}
                >
                  <Search size={16} color="#6b7560" />
                  <input
                    placeholder="Caută punct..."
                    style={{
                      flex: 1,
                      fontSize: '13px',
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      color: '#1e3a24',
                    }}
                  />
                </div>
              </div>
              <div
                className="rec-scroll-hide"
                style={{
                  display: 'flex',
                  gap: '8px',
                  overflowX: 'auto',
                  marginTop: '12px',
                }}
              >
                {['all', 'PET', 'HDPE', 'Mix', 'Polistiren'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilterType(t)}
                    style={{
                      borderRadius: '16px',
                      padding: '0 12px',
                      flexShrink: 0,
                      height: '32px',
                      fontSize: '12px',
                      fontWeight: 600,
                      background: filterType === t ? '#2d7a3e' : 'white',
                      color: filterType === t ? 'white' : '#1e3a24',
                      border: '1px solid rgba(45,122,62,0.12)',
                      cursor: 'pointer',
                    }}
                  >
                    {t === 'all' ? 'Toate' : t}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                margin: '0 20px',
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
                height: '420px',
                background: '#e8e0cf',
                border: '1px solid rgba(45,122,62,0.12)',
              }}
            >
              <svg
                viewBox="0 0 400 420"
                style={{ width: '100%', height: '100%' }}
              >
                <rect width="400" height="420" fill="#e8e0cf" />
                <path
                  d="M 0 100 Q 80 80 160 120 T 320 110 T 400 95 L 400 145 Q 320 165 200 150 T 0 165 Z"
                  fill="#c8e0c0"
                  opacity="0.6"
                />
                <ellipse
                  cx="80"
                  cy="280"
                  rx="70"
                  ry="40"
                  fill="#c8e0c0"
                  opacity="0.5"
                />
                <ellipse
                  cx="320"
                  cy="350"
                  rx="60"
                  ry="35"
                  fill="#c8e0c0"
                  opacity="0.5"
                />
                <path
                  d="M 0 220 Q 100 200 200 230 T 400 215"
                  stroke="#a8c8d8"
                  strokeWidth="14"
                  fill="none"
                  opacity="0.7"
                />
                <path
                  d="M 0 200 L 400 200"
                  stroke="#d4cab2"
                  strokeWidth="2"
                  opacity="0.8"
                />
                <path
                  d="M 200 0 L 200 420"
                  stroke="#d4cab2"
                  strokeWidth="2"
                  opacity="0.8"
                />
                <path
                  d="M 0 320 Q 200 310 400 330"
                  stroke="#d4cab2"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                <path
                  d="M 100 0 L 120 420"
                  stroke="#d4cab2"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                <path
                  d="M 300 0 L 280 420"
                  stroke="#d4cab2"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                {[
                  [40, 50, 30, 25],
                  [180, 30, 40, 30],
                  [300, 60, 35, 28],
                  [50, 250, 35, 30],
                  [160, 270, 45, 32],
                  [340, 240, 30, 35],
                  [80, 380, 40, 25],
                  [220, 370, 35, 30],
                  [320, 390, 38, 22],
                ].map(([x, y, w, h], i) => (
                  <rect
                    key={i}
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    fill="#b8a888"
                    opacity="0.5"
                    rx="2"
                  />
                ))}
                {routeActive && (
                  <path
                    d="M 200 300 Q 250 250 280 180 T 350 100"
                    stroke="#2d7a3e"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="8 4"
                    strokeLinecap="round"
                  />
                )}
                <g transform="translate(200, 300)">
                  <circle r="20" fill="#2d7a3e" opacity="0.15" />
                  <circle r="12" fill="#2d7a3e" opacity="0.3" />
                  <circle r="7" fill="#2d7a3e" stroke="white" strokeWidth="3" />
                </g>
                {filteredPoints.map((p) => (
                  <g
                    key={p.id}
                    transform={`translate(${p.x * 4}, ${p.y * 4.2})`}
                    onClick={() => setSelectedPoint(p)}
                    style={{ cursor: 'pointer' }}
                  >
                    <path
                      d="M 0 -20 C -10 -20 -16 -14 -16 -6 C -16 4 0 18 0 18 C 0 18 16 4 16 -6 C 16 -14 10 -20 0 -20 Z"
                      fill={p.color}
                      stroke="white"
                      strokeWidth="2.5"
                    />
                    <circle cx="0" cy="-7" r="6" fill="white" />
                    <text
                      x="0"
                      y="-4"
                      textAnchor="middle"
                      fontSize="8"
                      fontWeight="700"
                      fill={p.color}
                    >
                      {p.type === 'PET'
                        ? 'P'
                        : p.type === 'HDPE'
                        ? 'H'
                        : p.type === 'Mix'
                        ? 'M'
                        : 'S'}
                    </text>
                  </g>
                ))}
              </svg>
              <div
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '12px',
                  borderRadius: '20px',
                  padding: '6px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(255,255,255,0.95)',
                }}
              >
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#2d7a3e',
                  }}
                ></div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: '#1e3a24',
                  }}
                >
                  Sector 4, București
                </span>
              </div>
              {routeActive && (
                <div
                  className="rec-pop"
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    borderRadius: '20px',
                    padding: '6px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#2d7a3e',
                    color: 'white',
                  }}
                >
                  <Navigation size={11} />
                  <span style={{ fontSize: '11px', fontWeight: 600 }}>
                    3 opriri · 1,2 km
                  </span>
                </div>
              )}
            </div>

            <div style={{ padding: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <h2
                  style={{
                    fontFamily: fontDisplay,
                    fontSize: '18px',
                    fontWeight: 500,
                    color: '#1e3a24',
                    margin: 0,
                  }}
                >
                  {filteredPoints.length} puncte aproape
                </h2>
                <button
                  onClick={() => setRouteActive(!routeActive)}
                  style={{
                    borderRadius: '20px',
                    padding: '6px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    background: routeActive ? '#2d7a3e' : 'white',
                    color: routeActive ? 'white' : '#2d7a3e',
                    border: '1px solid #2d7a3e',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <Route size={13} />
                  {routeActive ? 'Activă' : 'Rută optimă'}
                </button>
              </div>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                {filteredPoints.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPoint(p)}
                    style={{
                      width: '100%',
                      borderRadius: '16px',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'left',
                      background: 'white',
                      border: '1px solid rgba(45,122,62,0.08)',
                      cursor: 'pointer',
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        background: `${p.color}15`,
                      }}
                    >
                      <MapPin size={18} color={p.color} strokeWidth={2} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <p
                          style={{
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#1e3a24',
                            margin: 0,
                          }}
                        >
                          {p.name}
                        </p>
                        {p.verified && (
                          <div
                            style={{
                              width: '14px',
                              height: '14px',
                              borderRadius: '50%',
                              background: '#2d7a3e',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Check size={9} color="white" strokeWidth={3} />
                          </div>
                        )}
                      </div>
                      <p
                        style={{
                          fontSize: '12px',
                          color: '#6b7560',
                          margin: 0,
                        }}
                      >
                        {p.type} · {p.distance} · {p.hours}
                      </p>
                    </div>
                    <div
                      style={{
                        borderRadius: '12px',
                        padding: '4px 10px',
                        background: `${p.color}15`,
                        color: p.color,
                        fontSize: '11px',
                        fontWeight: 700,
                      }}
                    >
                      +{p.reward}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PROFILE */}
        {screen === 'profile' && (
          <div className="rec-fade">
            <div
              style={{
                padding: '48px 20px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <button
                onClick={() => setScreen('home')}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'white',
                  border: '1px solid rgba(45,122,62,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ArrowLeft size={18} color="#1e3a24" />
              </button>
              <h1
                style={{
                  fontFamily: fontDisplay,
                  fontSize: '22px',
                  fontWeight: 500,
                  color: '#1e3a24',
                  margin: 0,
                }}
              >
                Profilul tău
              </h1>
            </div>

            <div style={{ padding: '0 20px' }}>
              <div
                style={{
                  borderRadius: '24px',
                  padding: '20px',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  background:
                    'linear-gradient(160deg, #1e3a24 0%, #2d7a3e 100%)',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    right: '-32px',
                    bottom: '-32px',
                    opacity: 0.1,
                  }}
                >
                  <Leaf size={160} color="white" strokeWidth={1} />
                </div>
                <div
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    margin: '0 auto 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.15)',
                    border: '2px solid rgba(255,255,255,0.3)',
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '24px',
                  }}
                >
                  RO
                </div>
                <h2
                  style={{
                    fontFamily: fontDisplay,
                    fontSize: '22px',
                    fontWeight: 500,
                    color: 'white',
                    margin: 0,
                  }}
                >
                  Roxana Olteanu
                </h2>
                <p
                  style={{
                    fontSize: '12px',
                    color: '#c8e6c9',
                    marginTop: '2px',
                    margin: '2px 0 0',
                  }}
                >
                  Membru din martie 2025
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 12px',
                    marginTop: '12px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.15)',
                  }}
                >
                  <Sparkles size={12} color="#ffd54f" />
                  <span
                    style={{
                      fontSize: '11px',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  >
                    Nivel 4 · Eco Warrior
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '16px 20px 0',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '12px',
              }}
            >
              {[
                {
                  val: '47,2',
                  unit: 'kg',
                  label: 'Total reciclat',
                  color: '#2d7a3e',
                },
                {
                  val: '118',
                  unit: 'sticle',
                  label: 'PET salvate',
                  color: '#1e5fa8',
                },
                {
                  val: '23',
                  unit: 'zile',
                  label: 'Streak activ',
                  color: '#b88410',
                },
                {
                  val: '8',
                  unit: 'kg CO₂',
                  label: 'Emisii evitate',
                  color: '#b04a2f',
                },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: '16px',
                    padding: '12px',
                    background: 'white',
                    border: '1px solid rgba(45,122,62,0.08)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '4px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: fontDisplay,
                        fontSize: '26px',
                        fontWeight: 500,
                        color: s.color,
                        lineHeight: 1,
                      }}
                    >
                      {s.val}
                    </span>
                    <span
                      style={{
                        fontSize: '11px',
                        color: '#6b7560',
                        fontWeight: 500,
                      }}
                    >
                      {s.unit}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: '11px',
                      color: '#6b7560',
                      marginTop: '4px',
                      margin: '4px 0 0',
                    }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <div style={{ padding: '20px' }}>
              <h2
                style={{
                  fontFamily: fontDisplay,
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#1e3a24',
                  marginBottom: '12px',
                  margin: '0 0 12px',
                }}
              >
                Realizări
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: '8px',
                }}
              >
                {achievements.map((a, i) => {
                  const Icon = a.icon;
                  return (
                    <div key={i} style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          width: '54px',
                          height: '54px',
                          borderRadius: '16px',
                          margin: '0 auto 4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: a.done ? a.color : 'white',
                          opacity: a.done ? 1 : 0.4,
                          border: a.done ? 'none' : `1px dashed ${a.color}`,
                        }}
                      >
                        <Icon
                          size={22}
                          color={a.done ? 'white' : a.color}
                          strokeWidth={1.8}
                        />
                      </div>
                      <p
                        style={{
                          fontSize: '10px',
                          color: '#6b7560',
                          fontWeight: 600,
                          lineHeight: 1.2,
                          margin: 0,
                        }}
                      >
                        {a.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ padding: '0 20px' }}>
              <div
                style={{
                  borderRadius: '16px',
                  padding: '16px',
                  background: 'white',
                  border: '1px solid rgba(45,122,62,0.08)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontFamily: fontDisplay,
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#1e3a24',
                        margin: 0,
                      }}
                    >
                      Top Sector 4
                    </h3>
                    <p
                      style={{ fontSize: '11px', color: '#6b7560', margin: 0 }}
                    >
                      Săptămâna asta
                    </p>
                  </div>
                  <Trophy size={20} color="#b88410" />
                </div>
                {[
                  { rank: 1, name: 'Maria I.', kg: '18,2', me: false },
                  { rank: 2, name: 'Dan V.', kg: '15,7', me: false },
                  { rank: 3, name: 'Tu', kg: '12,4', me: true },
                  { rank: 4, name: 'Elena M.', kg: '11,1', me: false },
                ].map((u, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '8px 0',
                      borderTop:
                        i > 0 ? '1px solid rgba(45,122,62,0.06)' : 'none',
                    }}
                  >
                    <div
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        background: u.rank <= 3 ? '#b88410' : '#e8e0cf',
                        color: u.rank <= 3 ? 'white' : '#6b7560',
                        fontSize: '11px',
                        fontWeight: 700,
                      }}
                    >
                      {u.rank}
                    </div>
                    <span
                      style={{
                        flex: 1,
                        fontSize: '13px',
                        fontWeight: u.me ? 700 : 500,
                        color: u.me ? '#2d7a3e' : '#1e3a24',
                      }}
                    >
                      {u.name} {u.me && '(tu)'}
                    </span>
                    <span
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#1e3a24',
                      }}
                    >
                      {u.kg} kg
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* REWARDS */}
        {screen === 'rewards' && (
          <div className="rec-fade">
            <div
              style={{
                padding: '48px 20px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <button
                onClick={() => setScreen('home')}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'white',
                  border: '1px solid rgba(45,122,62,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <ArrowLeft size={18} color="#1e3a24" />
              </button>
              <h1
                style={{
                  fontFamily: fontDisplay,
                  fontSize: '22px',
                  fontWeight: 500,
                  color: '#1e3a24',
                  margin: 0,
                }}
              >
                Recompense
              </h1>
            </div>

            <div style={{ padding: '0 20px' }}>
              <div
                style={{
                  borderRadius: '24px',
                  padding: '20px',
                  textAlign: 'center',
                  background:
                    'linear-gradient(135deg, #b88410 0%, #d4a532 100%)',
                  color: 'white',
                }}
              >
                <p
                  style={{
                    fontSize: '11px',
                    letterSpacing: '1.5px',
                    opacity: 0.9,
                    margin: 0,
                  }}
                >
                  BALANȚA TA
                </p>
                <div
                  style={{
                    fontFamily: fontDisplay,
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'center',
                    gap: '8px',
                    marginTop: '4px',
                  }}
                >
                  <span
                    style={{ fontSize: '52px', fontWeight: 500, lineHeight: 1 }}
                  >
                    {points}
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: 400 }}>
                    puncte
                  </span>
                </div>
                <p
                  style={{
                    fontSize: '12px',
                    opacity: 0.85,
                    marginTop: '6px',
                    margin: '6px 0 0',
                  }}
                >
                  ≈ schimbabile cu reduceri locale
                </p>
              </div>
            </div>

            <div style={{ padding: '20px' }}>
              <h2
                style={{
                  fontFamily: fontDisplay,
                  fontSize: '18px',
                  fontWeight: 500,
                  color: '#1e3a24',
                  marginBottom: '12px',
                  margin: '0 0 12px',
                }}
              >
                Parteneri locali
              </h2>
              <div
                style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                {rewards.map((r, i) => {
                  const canAfford = points >= r.cost;
                  return (
                    <div
                      key={i}
                      style={{
                        borderRadius: '16px',
                        padding: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: 'white',
                        border: '1px solid rgba(45,122,62,0.08)',
                        opacity: canAfford ? 1 : 0.55,
                      }}
                    >
                      <div
                        style={{
                          width: '52px',
                          height: '52px',
                          borderRadius: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          background: '#f5f1e8',
                          fontSize: '26px',
                        }}
                      >
                        {r.icon}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p
                          style={{
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#1e3a24',
                            margin: 0,
                          }}
                        >
                          {r.name}
                        </p>
                        <p
                          style={{
                            fontSize: '12px',
                            color: '#6b7560',
                            margin: 0,
                          }}
                        >
                          {r.partner}
                        </p>
                      </div>
                      <button
                        onClick={() => canAfford && claimReward(r.cost)}
                        disabled={!canAfford}
                        style={{
                          borderRadius: '20px',
                          padding: '6px 12px',
                          background: canAfford ? '#2d7a3e' : '#e8e0cf',
                          color: canAfford ? 'white' : '#6b7560',
                          fontSize: '12px',
                          fontWeight: 700,
                          border: 'none',
                          cursor: canAfford ? 'pointer' : 'not-allowed',
                        }}
                      >
                        {r.cost} pct
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Modal punct */}
        {selectedPoint && (
          <div
            onClick={() => setSelectedPoint(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'center',
              background: 'rgba(0,0,0,0.4)',
            }}
          >
            <div
              className="rec-pop"
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '440px',
                borderRadius: '24px 24px 0 0',
                padding: '20px',
                background: 'white',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginBottom: '12px',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '4px',
                    borderRadius: '2px',
                    background: '#e8e0cf',
                  }}
                ></div>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '12px',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      marginBottom: '8px',
                      borderRadius: '12px',
                      background: `${selectedPoint.color}15`,
                      color: selectedPoint.color,
                    }}
                  >
                    <div
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: selectedPoint.color,
                      }}
                    ></div>
                    <span style={{ fontSize: '10px', fontWeight: 700 }}>
                      {selectedPoint.type}
                    </span>
                  </div>
                  <h2
                    style={{
                      fontFamily: fontDisplay,
                      fontSize: '24px',
                      fontWeight: 500,
                      color: '#1e3a24',
                      lineHeight: 1.1,
                      margin: 0,
                    }}
                  >
                    {selectedPoint.name}
                  </h2>
                  <p
                    style={{
                      fontSize: '13px',
                      color: '#6b7560',
                      marginTop: '4px',
                      margin: '4px 0 0',
                    }}
                  >
                    {selectedPoint.address}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedPoint(null)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#f5f1e8',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={16} color="#1e3a24" />
                </button>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '8px',
                  margin: '16px 0',
                }}
              >
                <div
                  style={{
                    borderRadius: '12px',
                    padding: '12px',
                    textAlign: 'center',
                    background: '#f5f1e8',
                  }}
                >
                  <Clock
                    size={16}
                    color="#2d7a3e"
                    style={{ margin: '0 auto 4px', display: 'block' }}
                  />
                  <p
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#1e3a24',
                      margin: 0,
                    }}
                  >
                    {selectedPoint.hours}
                  </p>
                  <p style={{ fontSize: '10px', color: '#6b7560', margin: 0 }}>
                    Program
                  </p>
                </div>
                <div
                  style={{
                    borderRadius: '12px',
                    padding: '12px',
                    textAlign: 'center',
                    background: '#f5f1e8',
                  }}
                >
                  <Navigation
                    size={16}
                    color="#2d7a3e"
                    style={{ margin: '0 auto 4px', display: 'block' }}
                  />
                  <p
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#1e3a24',
                      margin: 0,
                    }}
                  >
                    {selectedPoint.distance}
                  </p>
                  <p style={{ fontSize: '10px', color: '#6b7560', margin: 0 }}>
                    Distanță
                  </p>
                </div>
                <div
                  style={{
                    borderRadius: '12px',
                    padding: '12px',
                    textAlign: 'center',
                    background: '#f5f1e8',
                  }}
                >
                  <Star
                    size={16}
                    color="#b88410"
                    style={{ margin: '0 auto 4px', display: 'block' }}
                  />
                  <p
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: '#1e3a24',
                      margin: 0,
                    }}
                  >
                    +{selectedPoint.reward}
                  </p>
                  <p style={{ fontSize: '10px', color: '#6b7560', margin: 0 }}>
                    Pe vizită
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedPoint(null);
                  setRouteActive(true);
                  setScreen('map');
                }}
                style={{
                  width: '100%',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: '#2d7a3e',
                  color: 'white',
                  fontSize: '15px',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <Navigation size={18} />
                Pornește navigarea
              </button>
            </div>
          </div>
        )}

        {/* Scanner */}
        {scanMode && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 50,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(30,58,36,0.95)',
            }}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '440px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '48px 20px 20px',
                }}
              >
                <h2
                  style={{
                    fontFamily: fontDisplay,
                    fontSize: '20px',
                    fontWeight: 500,
                    color: 'white',
                    margin: 0,
                  }}
                >
                  Scanează codul
                </h2>
                <button
                  onClick={() => {
                    setScanMode(false);
                    setScanResult(null);
                  }}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.15)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={18} color="white" />
                </button>
              </div>
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 32px',
                }}
              >
                {!scanResult ? (
                  <div style={{ width: '100%' }}>
                    <div
                      style={{
                        aspectRatio: '1',
                        position: 'relative',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        margin: '0 auto',
                        maxWidth: '280px',
                        background: 'rgba(0,0,0,0.3)',
                        border: '2px solid rgba(255,255,255,0.3)',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, transparent 0%, rgba(45,122,62,0.4) 50%, transparent 100%)',
                          animation: 'recScanLine 2s linear infinite',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          width: '30px',
                          height: '30px',
                          borderTop: '3px solid #4a9a5e',
                          borderLeft: '3px solid #4a9a5e',
                          borderTopLeftRadius: '12px',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          right: '12px',
                          width: '30px',
                          height: '30px',
                          borderTop: '3px solid #4a9a5e',
                          borderRight: '3px solid #4a9a5e',
                          borderTopRightRadius: '12px',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '12px',
                          left: '12px',
                          width: '30px',
                          height: '30px',
                          borderBottom: '3px solid #4a9a5e',
                          borderLeft: '3px solid #4a9a5e',
                          borderBottomLeftRadius: '12px',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          bottom: '12px',
                          right: '12px',
                          width: '30px',
                          height: '30px',
                          borderBottom: '3px solid #4a9a5e',
                          borderRight: '3px solid #4a9a5e',
                          borderBottomRightRadius: '12px',
                        }}
                      />
                      <Camera
                        size={48}
                        color="rgba(255,255,255,0.3)"
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '50%',
                          transform: 'translate(-50%, -50%)',
                        }}
                      />
                    </div>
                    <p
                      style={{
                        textAlign: 'center',
                        marginTop: '24px',
                        color: 'white',
                        fontSize: '14px',
                        opacity: 0.8,
                      }}
                    >
                      Centrează codul de reciclare
                    </p>
                  </div>
                ) : (
                  <div
                    className="rec-pop"
                    style={{
                      borderRadius: '24px',
                      padding: '20px',
                      width: '100%',
                      background: 'white',
                    }}
                  >
                    <div
                      style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '50%',
                        margin: '0 auto 12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: '#eaf5ec',
                      }}
                    >
                      <Check size={32} color="#2d7a3e" strokeWidth={2.5} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <p
                        style={{
                          fontSize: '11px',
                          color: '#6b7560',
                          letterSpacing: '1px',
                          margin: 0,
                        }}
                      >
                        COD {scanResult.code}
                      </p>
                      <h3
                        style={{
                          fontFamily: fontDisplay,
                          fontSize: '22px',
                          fontWeight: 500,
                          color: '#1e3a24',
                          marginTop: '4px',
                          margin: '4px 0 0',
                        }}
                      >
                        {scanResult.name}
                      </h3>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '4px 12px',
                          marginTop: '8px',
                          borderRadius: '12px',
                          background: '#eaf5ec',
                        }}
                      >
                        <Check size={11} color="#2d7a3e" strokeWidth={3} />
                        <span
                          style={{
                            fontSize: '11px',
                            color: '#2d7a3e',
                            fontWeight: 700,
                          }}
                        >
                          Reciclabil
                        </span>
                      </div>
                    </div>
                    <p
                      style={{
                        fontSize: '13px',
                        color: '#6b7560',
                        marginTop: '12px',
                        textAlign: 'center',
                        lineHeight: 1.5,
                      }}
                    >
                      {scanResult.info}
                    </p>
                    <div
                      style={{
                        borderRadius: '16px',
                        padding: '12px',
                        marginTop: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        background: '#f5f1e8',
                      }}
                    >
                      <MapPin size={20} color="#2d7a3e" />
                      <div style={{ flex: 1 }}>
                        <p
                          style={{
                            fontSize: '11px',
                            color: '#6b7560',
                            margin: 0,
                          }}
                        >
                          Cel mai apropiat
                        </p>
                        <p
                          style={{
                            fontSize: '13px',
                            fontWeight: 600,
                            color: '#1e3a24',
                            margin: 0,
                          }}
                        >
                          {scanResult.nearest}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setScanMode(false);
                        setScanResult(null);
                        setScreen('map');
                      }}
                      style={{
                        width: '100%',
                        borderRadius: '16px',
                        padding: '12px',
                        marginTop: '16px',
                        background: '#2d7a3e',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: 600,
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Du-mă acolo
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Toast */}
        {showReward && (
          <div
            className="rec-pop"
            style={{
              position: 'fixed',
              top: '48px',
              left: 0,
              right: 0,
              zIndex: 50,
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                borderRadius: '20px',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#2d7a3e',
                color: 'white',
              }}
            >
              <Check size={16} strokeWidth={3} />
              <span style={{ fontSize: '13px', fontWeight: 600 }}>
                Recompensă revendicată!
              </span>
            </div>
          </div>
        )}

        {/* Bottom nav */}
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 40,
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '440px',
              padding: '0 20px 20px',
              pointerEvents: 'auto',
            }}
          >
            <div
              style={{
                borderRadius: '32px',
                display: 'flex',
                justifyContent: 'space-around',
                alignItems: 'center',
                padding: '8px',
                background: 'white',
                border: '1px solid rgba(45,122,62,0.12)',
                boxShadow: '0 8px 32px rgba(30,58,36,0.08)',
              }}
            >
              {[
                { id: 'home', icon: Map, label: 'Acasă' },
                { id: 'map', icon: MapPin, label: 'Hartă' },
                { id: 'scan', icon: Scan, label: 'Scan' },
                { id: 'rewards', icon: Gift, label: 'Premii' },
                { id: 'profile', icon: User, label: 'Eu' },
              ].map((item) => {
                const Icon = item.icon;
                const active =
                  screen === item.id || (item.id === 'scan' && scanMode);
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      if (item.id === 'scan') handleScan();
                      else setScreen(item.id);
                    }}
                    style={{
                      borderRadius: '24px',
                      padding: '8px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '2px',
                      background: active ? '#2d7a3e' : 'transparent',
                      color: active ? 'white' : '#6b7560',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span style={{ fontSize: '9px', fontWeight: 600 }}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
