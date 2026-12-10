import React, { useState, useEffect, useRef } from 'react';
import {
  ShoppingBag, Menu, X, Truck, Phone, Mail,
  ArrowRight, CheckCircle, Trash2, Lock, Plus, Gift
} from 'lucide-react';
import { supabase } from './supabase';
import AdminDashboard from './AdminDashboard';

// ============================================================================
// [NAVIDAD - 1] FRASES ROTATIVAS DEL BANNER SUPERIOR
// ============================================================================

const CHRISTMAS_BANNER_MESSAGES = [
  'Tu Joyería Online de Confianza',
  'Envíos a Todo El País',
  'Tus Regalos Para Navidad Encontralos Acá',
  'Plata 925, Plata con Oro y Oro 18k • Especial Navidad',
];

// ============================================================================
// [NAVIDAD - 2] NIEVE Y DECORACIONES NAVIDEÑAS CON MOVIMIENTO
// ============================================================================

function ChristmasMotionOverlay({ snowCount = 24 }) {
  const snowflakes = React.useMemo(
    () =>
      Array.from({ length: snowCount }, (_, idx) => ({
        id: idx,
        left: `${(idx * 29 + 11) % 100}%`,
        size: `${(idx % 4) + 2}px`,
        duration: `${9 + (idx % 7) * 1.3}s`,
        delay: `${-(idx % 9)}s`,
        opacity: 0.25 + (idx % 4) * 0.13,
      })),
    [snowCount]
  );

  const ornaments = [
    { id: 'orn-1', symbol: '\u2728', left: '9%', duration: '13s', delay: '-2s', size: '13px' },
    { id: 'orn-2', symbol: '\u2728', left: '24%', duration: '15s', delay: '-6s', size: '12px' },
    { id: 'orn-3', symbol: '\u2728', left: '52%', duration: '12s', delay: '-4s', size: '14px' },
    { id: 'orn-4', symbol: '\u2728', left: '74%', duration: '16s', delay: '-8s', size: '12px' },
    { id: 'orn-5', symbol: '\u2728', left: '89%', duration: '14s', delay: '-5s', size: '13px' },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      <style>{`
        @keyframes oreChristmasSnow {
          0% {
            transform: translate3d(0, -8vh, 0) rotate(0deg);
          }
          50% {
            transform: translate3d(15px, 50vh, 0) rotate(180deg);
          }
          100% {
            transform: translate3d(-12px, 108vh, 0) rotate(360deg);
          }
        }

        @keyframes oreChristmasOrnament {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(-7deg);
          }
          50% {
            transform: translate3d(-16px, 50vh, 0) rotate(9deg);
          }
          100% {
            transform: translate3d(12px, 110vh, 0) rotate(-6deg);
          }
        }
      `}</style>

      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animation: `oreChristmasSnow ${flake.duration} linear ${flake.delay} infinite`,
          }}
          className="absolute top-0 rounded-full bg-amber-100 shadow-[0_0_7px_rgba(253,230,138,0.45)]"
        />
      ))}

      {ornaments.map((item) => (
        <span
          key={item.id}
          style={{
            left: item.left,
            fontSize: item.size,
            animation: `oreChristmasOrnament ${item.duration} ease-in-out ${item.delay} infinite`,
          }}
          className="absolute top-0 text-amber-300/65 drop-shadow-[0_0_6px_rgba(245,158,11,0.35)]"
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}

// ============================================================================
// [NAVIDAD - 3] COMPONENTE BANNER SUPERIOR ROTATIVO
// ============================================================================

function ChristmasRotatingBanner({ messages = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!messages.length) return undefined;

    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % messages.length);
        setVisible(true);
      }, 240);
    }, 3500);

    return () => clearInterval(timer);
  }, [messages]);

  if (!messages.length) return null;

  return (
    <div className="bg-ore-gold text-ore-dark text-xs font-semibold py-1.5 px-4 text-center tracking-wider flex items-center justify-center gap-2">
      <span
        className={`transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {'\u2728'} {messages[activeIndex]} {'\u2728'}
      </span>
    </div>
  );
}

// ============================================================================
// [NAVIDAD - 4] GUIRNALDA FRONDOSA CON LUCES, ESFERAS, CASCABELES Y TRINEO
// INTERACTIVO COLGANDO BAJO EL HEADER
// ============================================================================

function ChristmasHeaderGarland({ onGoShop }) {
  const [sleighModalOpen, setSleighModalOpen] = useState(false);
  const [sleighHovered, setSleighHovered] = useState(false);

  const garlandSegments = Array.from({ length: 24 }, (_, i) => i);

  const bulbs = [
    { left: '5%', top: 7, delay: '0s', dur: '1.7s' },
    { left: '12%', top: 11, delay: '0.4s', dur: '2.1s' },
    { left: '19%', top: 6, delay: '0.9s', dur: '1.5s' },
    { left: '26%', top: 11, delay: '0.2s', dur: '2.3s' },
    { left: '33%', top: 7, delay: '1.1s', dur: '1.8s' },
    { left: '40%', top: 11, delay: '0.6s', dur: '2.0s' },
    { left: '47%', top: 6, delay: '1.3s', dur: '1.6s' },
    { left: '54%', top: 11, delay: '0.3s', dur: '2.2s' },
    { left: '61%', top: 7, delay: '0.8s', dur: '1.7s' },
    { left: '68%', top: 11, delay: '1.2s', dur: '2.1s' },
    { left: '75%', top: 6, delay: '0.5s', dur: '1.6s' },
    { left: '82%', top: 11, delay: '1.0s', dur: '1.9s' },
    { left: '89%', top: 7, delay: '0.1s', dur: '2.3s' },
    { left: '95%', top: 10, delay: '0.7s', dur: '1.8s' },
  ];

  const hangingItems = [
    { left: '8%', kind: 'ball', color: '#D4AF37', cord: 10, delay: '0s' },
    { left: '16%', kind: 'bell', color: '#FDE68A', cord: 9, delay: '0.5s' },
    { left: '25%', kind: 'ball', color: '#C53030', cord: 12, delay: '1.0s' },
    { left: '35%', kind: 'ball', color: '#2F855A', cord: 9, delay: '0.3s' },
    { left: '45%', kind: 'bell', color: '#F6E05E', cord: 11, delay: '0.8s' },
    { left: '56%', kind: 'ball', color: '#D4AF37', cord: 10, delay: '1.3s' },
    { left: '66%', kind: 'ball', color: '#C53030', cord: 12, delay: '0.2s' },
    { left: '76%', kind: 'bell', color: '#FDE68A', cord: 9, delay: '0.9s' },
    { left: '85%', kind: 'ball', color: '#2F855A', cord: 11, delay: '0.6s' },
    { left: '93%', kind: 'ball', color: '#D4AF37', cord: 10, delay: '1.2s' },
  ];

  return (
    <>
      <div
        aria-hidden="false"
        className="pointer-events-none absolute top-full left-0 right-0 h-16 overflow-x-clip z-30 select-none"
      >
        <style>{`
          @keyframes orePineBulbTwinkle {
            0%, 100% {
              opacity: 0.4;
              transform: translateX(-50%) scale(0.88);
            }
            50% {
              opacity: 1;
              transform: translateX(-50%) scale(1.18);
            }
          }

          @keyframes oreOrnamentSwing {
            0%, 100% {
              transform: translateX(-50%) rotate(-5deg);
            }
            50% {
              transform: translateX(-50%) rotate(5deg);
            }
          }

          @keyframes oreSleighGlideRightToLeft {
            0% {
              right: -165px;
            }
            100% {
              right: calc(100% + 165px);
            }
          }

          @keyframes oreSleighBob {
            0%, 100% {
              transform: translateY(0px) rotate(1.5deg);
            }
            50% {
              transform: translateY(-2.5px) rotate(-1.5deg);
            }
          }

          @keyframes oreGiftTailSwing {
            0%, 100% {
              transform: rotate(-7deg);
            }
            50% {
              transform: rotate(7deg);
            }
          }
        `}</style>

        <div className="relative w-full h-4 flex items-center justify-between overflow-hidden">
          {garlandSegments.map((idx) => (
            <svg
              key={idx}
              viewBox="0 0 64 24"
              className="h-4 flex-1 shrink-0 -mx-1"
              preserveAspectRatio="none"
            >
              <path
                d="M2,12 L16,4 L12,12 L24,3 L20,12 L34,2 L29,12 L44,4 L39,12 L54,5 L49,12 L63,11"
                fill="none"
                stroke="#1B4332"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M1,13 L15,21 L12,13 L25,22 L21,13 L35,22 L30,13 L45,21 L40,13 L55,20 L50,13 L63,13"
                fill="none"
                stroke="#2D6A4F"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M6,12 L20,7 L18,12 L32,6 L29,12 L46,7 L42,12 L58,8"
                fill="none"
                stroke="#40916C"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ))}
        </div>

        {bulbs.map((bulb, i) => (
          <span
            key={`bulb-${i}`}
            style={{
              left: bulb.left,
              top: `${bulb.top}px`,
              animation: `orePineBulbTwinkle ${bulb.dur} ease-in-out ${bulb.delay} infinite`,
            }}
            className="absolute w-2 h-2 rounded-full bg-[#FEF08A] shadow-[0_0_9px_rgba(254,240,138,0.95),0_0_4px_rgba(212,175,55,0.85)]"
          />
        ))}

        {hangingItems.map((item, i) => (
          <span
            key={`hang-${i}`}
            style={{
              left: item.left,
              top: '8px',
              animation: `oreOrnamentSwing 2.8s ease-in-out ${item.delay} infinite`,
            }}
            className="absolute flex flex-col items-center origin-top"
          >
            <span
              style={{ height: `${item.cord}px` }}
              className="w-[1px] bg-amber-200/50"
            />
            {item.kind === 'ball' ? (
              <span
                style={{
                  backgroundColor: item.color,
                  boxShadow: `0 0 8px ${item.color}88`,
                }}
                className="w-2.5 h-2.5 rounded-full border border-white/25 relative"
              >
                <span className="w-1 h-1 rounded-full bg-white/70 absolute top-0.5 left-0.5" />
              </span>
            ) : (
              <span className="flex flex-col items-center">
                <span
                  style={{
                    backgroundColor: item.color,
                    boxShadow: '0 0 7px rgba(253, 230, 138, 0.75)',
                  }}
                  className="w-2.5 h-2.5 rounded-full border border-amber-900/40 flex items-center justify-center"
                >
                  <span className="w-1 h-[1.5px] bg-amber-950/60 rounded-full" />
                </span>
              </span>
            )}
          </span>
        ))}

        <div
          style={{
            top: '17px',
            animation: 'oreSleighGlideRightToLeft 26s linear infinite',
            animationPlayState: sleighHovered || sleighModalOpen ? 'paused' : 'running',
          }}
          className="absolute right-0 pointer-events-auto cursor-pointer group flex flex-col items-center"
          onMouseEnter={() => setSleighHovered(true)}
          onMouseLeave={() => setSleighHovered(false)}
          onClick={() => setSleighModalOpen(true)}
          title="Tocá el regalo del trineo • ORE Joyería"
        >
          {sleighHovered && !sleighModalOpen && (
            <div className="mb-1 px-2.5 py-0.5 rounded-full bg-ore-card/95 border border-ore-gold/70 text-[11px] font-semibold tracking-wider text-ore-gold whitespace-nowrap shadow-lg text-center">
              {'\u2728'} Tocá el regalo para ver tu sorpresa {'\u2728'}
            </div>
          )}

          <div
            style={{ animation: 'oreSleighBob 2.2s ease-in-out infinite' }}
            className="relative inline-block"
          >
            <svg
              viewBox="0 0 156 36"
              className={`h-9 sm:h-10 w-auto -scale-x-100 drop-shadow-[0_2px_9px_rgba(212,175,55,0.45)] transition-transform duration-200 ${
                sleighHovered ? 'scale-105 -scale-x-105' : ''
              }`}
            >
              <line
                x1="44"
                y1="19"
                x2="112"
                y2="16"
                stroke="#FDE68A"
                strokeWidth="0.95"
                strokeDasharray="2 1.5"
              />

              <g transform="translate(114, 11)">
                <path d="M18,7 L24,5 L26,8" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
                <path d="M21,6 L22,2 M23,5 L25,3" stroke="#FDE68A" strokeWidth="1" />
                <ellipse cx="14" cy="11" rx="6" ry="3.4" fill="#A47148" />
                <circle cx="19.5" cy="9.5" r="2.5" fill="#A47148" />
                <circle cx="21.8" cy="9.5" r="1.1" fill="#E53E3E" />
                <line x1="10" y1="14" x2="9" y2="19" stroke="#8B5A2B" strokeWidth="1.3" />
                <line x1="17" y1="14" x2="18" y2="19" stroke="#8B5A2B" strokeWidth="1.3" />
              </g>

              <g transform="translate(82, 12)">
                <path d="M17,7 L22,5 L24,8" fill="none" stroke="#D4AF37" strokeWidth="1.2" />
                <path d="M19,6 L20,2 M21,5 L23,3" stroke="#FDE68A" strokeWidth="1" />
                <ellipse cx="13" cy="11" rx="5.8" ry="3.3" fill="#8D5B4C" />
                <circle cx="18.2" cy="9.5" r="2.4" fill="#8D5B4C" />
                <circle cx="20.4" cy="9.5" r="0.9" fill="#FDE68A" />
                <line x1="9.5" y1="14" x2="8.5" y2="19" stroke="#6F4537" strokeWidth="1.3" />
                <line x1="16" y1="14" x2="17" y2="19" stroke="#6F4537" strokeWidth="1.3" />
              </g>

              <g transform="translate(5, 11)">
                <path
                  d="M2,21 L38,21 Q43,21 44,16"
                  fill="none"
                  stroke="#FDE68A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <line x1="10" y1="17" x2="10" y2="21" stroke="#D4AF37" strokeWidth="1.3" />
                <line x1="32" y1="17" x2="32" y2="21" stroke="#D4AF37" strokeWidth="1.3" />
                <path
                  d="M5,10 L37,10 Q36,17 28,17 L11,17 Q6,17 5,10 Z"
                  fill="#B91C1C"
                  stroke="#FDE68A"
                  strokeWidth="1"
                />
                <rect x="25" y="4.5" width="7.5" height="5.5" rx="0.9" fill="#D4AF37" />
                <line x1="28.75" y1="4.5" x2="28.75" y2="10" stroke="#FEF08A" strokeWidth="1" />

                <g transform="translate(16.5, 10) scale(1.22) translate(-16.5, -10)">
                  <circle cx="16" cy="5.5" r="3.2" fill="#FBD38D" />
                  <path d="M12.8,6.6 Q16,10.8 19.2,6.6 Z" fill="#FFFFFF" />
                  <path d="M12.2,4.2 L16.5,0.2 L20.8,4.2 Z" fill="#DC2626" />
                  <circle cx="21.3" cy="4.2" r="1.5" fill="#FFFFFF" />
                </g>
              </g>
            </svg>

            <div
              style={{ animation: 'oreGiftTailSwing 2.3s ease-in-out infinite' }}
              className="absolute top-[29px] right-[1px] flex flex-col items-center origin-top"
            >
              <span className="w-[1px] h-2 bg-amber-200/90" />
              <svg
                viewBox="0 0 28 30"
                className="w-6 h-6 drop-shadow-[0_0_8px_rgba(212,175,55,0.85)] group-hover:scale-110 transition-transform"
              >
                <path
                  d="M14,7 C11,2 7,3 8,6.5 C9,8.5 12,8 14,7 Z M14,7 C17,2 21,3 20,6.5 C19,8.5 16,8 14,7 Z"
                  fill="#FDE68A"
                  stroke="#B78E38"
                  strokeWidth="0.9"
                />
                <circle cx="14" cy="7.2" r="1.7" fill="#E8CC7E" stroke="#9E7524" strokeWidth="0.8" />
                <rect x="4" y="8.5" width="20" height="4" rx="1" fill="#DC2626" stroke="#FDE68A" strokeWidth="0.9" />
                <rect x="5.5" y="12.5" width="17" height="15" rx="1.2" fill="#B91C1C" stroke="#FDE68A" strokeWidth="0.9" />
                <rect x="12.5" y="8.5" width="3" height="19" fill="#E8CC7E" />
                <rect x="5.5" y="18.5" width="17" height="2.4" fill="#E8CC7E" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {sleighModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setSleighModalOpen(false)}
        >
          <div
            className="w-full max-w-md my-auto bg-ore-card border border-ore-gold/60 rounded-2xl p-6 sm:p-7 shadow-2xl text-center space-y-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-14 h-14 rounded-full bg-ore-gold/15 border border-ore-gold/50 flex items-center justify-center mx-auto text-ore-gold shadow-lg">
              <Gift size={26} />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.22em] text-ore-gold font-semibold">
                {'\u2728'} Felices Fiestas • ORE Joyería {'\u2728'}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-ore-cream leading-snug">
                Felices Fiestas te desea ORE Joyería
              </h3>
            </div>

            <div className="bg-ore-dark/90 border border-ore-gold/35 rounded-xl p-5 space-y-2">
              <p className="text-sm sm:text-base text-ore-cream leading-relaxed">
                Tenemos un regalo para vos: con tu primera compra te llevás unos{' '}
                </p>
                <p>
                <strong className="text-ore-gold font-bold">
                Aros de Plata 925 DE REGALO!!
                </strong>
              </p>
              <p className="text-xs text-ore-muted">
                CODIGO: 
                </p>
                <p>
                <strong className="text-ore-gold font-bold">
                #MIPRIMERACOMPRA
                </strong>
                </p>
                <p className="text-xs text-ore-muted">
                Lo envias al compartir el comprobante de tu compra.
              </p>
              </div>

            <div className="flex flex-col items-center gap-3 pt-1">
              {onGoShop && (
                <button
                  type="button"
                  onClick={() => {
                    setSleighModalOpen(false);
                    onGoShop();
                  }}
                  className={`w-full py-3.5 px-6 ${BTN_GOLD_PRIMARY}`}
                >
                  Ir a la tienda
                </button>
              )}
              <button
                type="button"
                onClick={() => setSleighModalOpen(false)}
                className="text-xs text-neutral-400 hover:text-neutral-200 transition py-1 cursor-pointer bg-transparent border-0"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ============================================================================
// IMAGEN PREDETERMINADA DEL LOGO ORE EN SUPABASE
// ============================================================================

const ORE_LOGO_IMAGE_URL =
  'https://gxjpsfchccljmnpdyegn.supabase.co/storage/v1/object/public/product-images/OreLogo.jpg';

function OreDefaultLogoImage({
  label = 'ORE Joyería',
  className = 'w-full h-full object-cover object-center'
}) {
  return (
    <img
      src={ORE_LOGO_IMAGE_URL}
      alt={label}
      loading="lazy"
      className={className}
    />
  );
}

const HERO_PC_IMAGE =
  'https://gxjpsfchccljmnpdyegn.supabase.co/storage/v1/object/public/product-images/fondoPC.jpg';
const HERO_CEL_IMAGE =
  'https://gxjpsfchccljmnpdyegn.supabase.co/storage/v1/object/public/product-images/fondoCEL.jpg';
const MP_ISOTIPO_URL =
  'https://gxjpsfchccljmnpdyegn.supabase.co/storage/v1/object/public/product-images/mp-isotipo.svg';

const BTN_GOLD_PRIMARY =
  'font-serif bg-[linear-gradient(90deg,#B78E38_0%,#D6B25E_24%,#E8CC7E_50%,#D6B25E_76%,#B78E38_100%)] hover:brightness-105 text-[#141414] font-bold tracking-[0.16em] uppercase text-xs transition shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_24px_rgba(0,0,0,0.45)] cursor-pointer';

const BTN_GOLD_OUTLINE =
  'font-serif bg-black/45 hover:bg-black/65 text-[#E3C474] border border-[#D4B05A]/80 hover:border-[#E8CC7E] font-semibold tracking-[0.16em] uppercase text-xs transition cursor-pointer';

const VIEW_TO_HASH = {
  home: '#/',
  shop: '#/tienda',
  gold: '#/compramos-oro',
  about: '#/nosotros',
  contact: '#/contacto',
  admin: '#/admin'
};

const slugifyProduct = (product) => {
  const rawName = String(product?.title || product?.name || 'pieza').toLowerCase();
  const cleanSlug = rawName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${product.id}-${cleanSlug || 'pieza'}`;
};

const buildProductHash = (product) => `#/producto/${slugifyProduct(product)}`;

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [shopMode, setShopMode] = useState('step');
  const [collectionCategory, setCollectionCategory] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const [addedToast, setAddedToast] = useState(null);
  const toastTimeoutRef = useRef(null);
  const pendingProductSlugRef = useRef(null);
  const cartItemsEndRef = useRef(null);

  const [adminPin, setAdminPin] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem('ore_admin_auth') === 'true';
  });

  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [sizeModalOpen, setSizeModalOpen] = useState(false);
  const [postalError, setPostalError] = useState('');
  const [mpLoading, setMpLoading] = useState(false);

  const [postalCode, setPostalCode] = useState('');
  const [deliveryType, setDeliveryType] = useState('domicilio');

  const [mpStepOpen, setMpStepOpen] = useState(false);
  const [customerData, setCustomerData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    locality: ''
  });
  const [thankYouOrder, setThankYouOrder] = useState(null);

  const PROVINCIAS_LOCALIDADES_AR = {
    'Buenos Aires': [
      'La Plata', 'Mar del Plata', 'Bahía Blanca', 'Tandil', 'San Nicolás',
      'Pergamino', 'Olavarría', 'Junín', 'Zárate', 'Campana', 'Luján',
      'Quilmes', 'Lanús', 'Avellaneda', 'Lomas de Zamora', 'Morón',
      'San Isidro', 'Vicente López', 'Tigre', 'Pilar', 'San Martín',
      'Merlo', 'Moreno', 'La Matanza / San Justo'
    ],
    'CABA': [
      'Palermo', 'Belgrano', 'Recoleta', 'Caballito', 'Almagro',
      'Villa Urquiza', 'Flores', 'Villa Devoto', 'Microcentro / San Nicolás',
      'Puerto Madero', 'Barracas', 'Núñez', 'Colegiales', 'Chacarita', 'Boedo'
    ],
    'Catamarca': [
      'San Fernando del Valle de Catamarca', 'Valle Viejo', 'Fray Mamerto Esquiú',
      'Belén', 'Andalgalá', 'Tinogasta', 'Santa María'
    ],
    'Chaco': [
      'Resistencia', 'Presidencia Roque Sáenz Peña', 'Villa Ángela',
      'Charata', 'General José de San Martín', 'Barranqueras'
    ],
    'Chubut': [
      'Comodoro Rivadavia', 'Trelew', 'Puerto Madryn',
      'Esquel', 'Rawson', 'Sarmiento'
    ],
    'Córdoba': [
      'Córdoba Capital', 'Villa Carlos Paz', 'Río Cuarto', 'Villa María',
      'San Francisco', 'Alta Gracia', 'Jesús María', 'Bell Ville',
      'Río Tercero', 'Cosquín', 'La Falda'
    ],
    'Corrientes': [
      'Corrientes Capital', 'Goya', 'Paso de los Libres',
      'Curuzú Cuatiá', 'Mercedes', 'Bella Vista', 'Esquina'
    ],
    'Entre Ríos': [
      'Paraná', 'Concordia', 'Gualeguaychú', 'Concepción del Uruguay',
      'Villaguay', 'Chajarí', 'Victoria', 'La Paz', 'Colón'
    ],
    'Formosa': [
      'Formosa Capital', 'Clorinda', 'Pirané', 'El Colorado', 'Las Lomitas'
    ],
    'Jujuy': [
      'San Salvador de Jujuy', 'Palpalá', 'San Pedro de Jujuy',
      'Libertador General San Martín', 'Perico', 'Humahuaca', 'Tilcara'
    ],
    'La Pampa': [
      'Santa Rosa', 'General Pico', 'General Acha', 'Eduardo Castex', 'Toay'
    ],
    'La Rioja': [
      'La Rioja Capital', 'Chilecito', 'Aimogasta', 'Chamical', 'Chepes'
    ],
    'Mendoza': [
      'Ciudad de Mendoza', 'Godoy Cruz', 'Guaymallén', 'Las Heras',
      'Maipú', 'Luján de Cuyo', 'San Martín', 'Rivadavia', 'Junín',
      'Tunuyán', 'Tupungato', 'San Carlos', 'San Rafael', 'General Alvear',
      'Malargüe', 'Lavalle'
    ],
    'Misiones': [
      'Posadas', 'Oberá', 'Eldorado', 'Puerto Iguazú',
      'Apóstoles', 'Leandro N. Alem', 'Montecarlo'
    ],
    'Neuquén': [
      'Neuquén Capital', 'San Martín de los Andes', 'Villa La Angostura',
      'Cutral Có', 'Plaza Huincul', 'Zapala', 'Centenario', 'Plottier'
    ],
    'Río Negro': [
      'San Carlos de Bariloche', 'General Roca', 'Cipolletti', 'Viedma',
      'Villa Regina', 'Choele Choel', 'El Bolsón', 'San Antonio Oeste'
    ],
    'Salta': [
      'Salta Capital', 'San Ramón de la Nueva Orán', 'Tartagal',
      'General Güemes', 'Cafayate', 'Metán', 'Rosario de la Frontera'
    ],
    'San Juan': [
      'San Juan Capital', 'Rivadavia', 'Santa Lucía', 'Rawson',
      'Chimbas', 'Pocito', 'Caucete', 'Jáchal'
    ],
    'San Luis': [
      'San Luis Capital', 'Villa Mercedes', 'Merlo',
      'Juana Koslay', 'La Punta', 'Concarán'
    ],
    'Santa Cruz': [
      'Río Gallegos', 'Caleta Olivia', 'El Calafate',
      'Pico Truncado', 'Puerto Deseado', 'Las Heras'
    ],
    'Santa Fe': [
      'Rosario', 'Santa Fe Capital', 'Rafaela', 'Venado Tuerto',
      'Reconquista', 'Villa Gobernador Gálvez', 'San Lorenzo',
      'Santo Tomé', 'Esperanza', 'Casilda'
    ],
    'Santiago del Estero': [
      'Santiago del Estero Capital', 'La Banda',
      'Termas de Río Hondo', 'Añatuya', 'Frías'
    ],
    'Tierra del Fuego': [
      'Ushuaia', 'Río Grande', 'Tolhuin'
    ],
    'Tucumán': [
      'San Miguel de Tucumán', 'Yerba Buena', 'Tafí Viejo',
      'Banda del Río Salí', 'Concepción', 'Aguilares', 'Monteros'
    ]
  };

  const calcularEnvioAndreani = (cp, tipoEntrega, subtotalCarrito) => {
    const cpClean = (cp || '').replace(/\D/g, '');
    const cpNum = Number(cpClean);

    if (cpClean.length < 4 || !cpNum) {
      return {
        costo: 0,
        zona: 'Ingresá tu Código Postal para calcular el envío',
        calculado: false,
        esMendoza: false
      };
    }

    // ZONA 1: Radio Urbano Cercano marcado en el mapa (Capital, Godoy Cruz, Guaymallén, Las Heras centro, Luzuriaga/Maipú centro)
    const CPS_ZONA_1_MENDOZA = [
      5500, // Ciudad de Mendoza (Capital)
      5501, // Godoy Cruz
      5503, // Carrodilla / Palmares
      5504, // Godoy Cruz / Villa Hipódromo
      5511, // General Gutiérrez / Maipú norte
      5515, // Maipú centro / Luzuriaga
      5519, // San José / Dorrego / Pedro Molina (Guaymallén)
      5521, // Villa Nueva / Guaymallén
      5523, // Bermejo / El Sauce (Guaymallén)
      5525, // Buena Nueva (Guaymallén)
      5539  // Las Heras centro / Cristo Redentor
    ];

    if (CPS_ZONA_1_MENDOZA.includes(cpNum)) {
      const esGratisMendoza = subtotalCarrito >= 50000;
      const costoEnvio = tipoEntrega === 'domicilio' ? (esGratisMendoza ? 0 : 7000) : 0;

      return {
        costo: costoEnvio,
        zona: tipoEntrega === 'sucursal'
          ? `Gran Mendoza - Zona 1 (CP ${cpClean}) - Retiro en ORE (Gratis)`
          : esGratisMendoza
            ? `Gran Mendoza - Zona 1 (CP ${cpClean}) - ¡Envío Local GRATIS (Superaste $50.000)!`
            : `Gran Mendoza - Zona 1 (CP ${cpClean}) - Envío a Domicilio ($7.000)`,
        calculado: true,
        esMendoza: true
      };
    }

    // ZONA 2A: Cercanos al perímetro marcado ($8.000 a domicilio / Retiro en ORE Gratis)
    const CPS_ZONA_2_CERCANA = [
      5505, // Chacras de Coria
      5507, // Luján de Cuyo
      5513, // Coquimbito / Russell (Maipú)
      5527, // Rodeo de la Cruz / Kilómetro 8 (Guaymallén)
      5541  // El Plumerillo / El Algarrobal (Las Heras)
    ];

    if (CPS_ZONA_2_CERCANA.includes(cpNum)) {
      const costoEnvio = tipoEntrega === 'domicilio' ? 8000 : 0;

      return {
        costo: costoEnvio,
        zona: tipoEntrega === 'sucursal'
          ? `Mendoza - Zona (CP ${cpClean}) - Retiro en ORE (Gratis)`
          : `Mendoza - Zona Cercana (CP ${cpClean}) - Envío a Domicilio ($8.000)`,
        calculado: true,
        esMendoza: true
      };
    }

    // ZONA 2B: Resto de Mendoza más alejado ($10.000 a domicilio / Retiro en ORE Gratis)
    if (cpNum >= 5500 && cpNum <= 5699) {
      const costoEnvio = tipoEntrega === 'domicilio' ? 10000 : 0;

      return {
        costo: costoEnvio,
        zona: tipoEntrega === 'sucursal'
          ? `Mendoza (CP ${cpClean}) - Retiro en ORE (Gratis)`
          : `Mendoza - Zona Alejada (CP ${cpClean}) - Envío a Domicilio ($10.000)`,
        calculado: true,
        esMendoza: true
      };
    }

    // CABA y GBA
    if ((cpNum >= 1000 && cpNum <= 1440) || (cpNum >= 1600 && cpNum <= 1999)) {
      return {
        costo: tipoEntrega === 'domicilio' ? 13900 : 11500,
        zona: `CABA / Buenos Aires (CP ${cpClean}) - Andreani ${tipoEntrega === 'domicilio' ? 'Domicilio' : 'Sucursal'}`,
        calculado: true,
        esMendoza: false
      };
    }

    // Centro / Litoral / Córdoba / Santa Fe / Entre Ríos
    if ((cpNum >= 2000 && cpNum <= 3999) || (cpNum >= 5000 && cpNum <= 5880)) {
      return {
        costo: tipoEntrega === 'domicilio' ? 15200 : 12500,
        zona: `Centro / Litoral (CP ${cpClean}) - Andreani ${tipoEntrega === 'domicilio' ? 'Domicilio' : 'Sucursal'}`,
        calculado: true,
        esMendoza: false
      };
    }

    // Patagonia
    if (cpNum >= 8300 && cpNum <= 9490) {
      return {
        costo: tipoEntrega === 'domicilio' ? 16000 : 13800,
        zona: `Patagonia (CP ${cpClean}) - Andreani ${tipoEntrega === 'domicilio' ? 'Domicilio' : 'Sucursal'}`,
        calculado: true,
        esMendoza: false
      };
    }

    // Resto del país
    return {
      costo: tipoEntrega === 'domicilio' ? 14500 : 12000,
      zona: `Resto del País (CP ${cpClean}) - Andreani ${tipoEntrega === 'domicilio' ? 'Domicilio' : 'Sucursal'}`,
      calculado: true,
      esMendoza: false
    };
  };
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('ore_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ore_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const triggerAddedToast = (productName) => {
    setAddedToast({
      productName: productName || 'Producto'
    });
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setAddedToast(null);
    }, 3200);
  };

  const [categories, setCategories] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [products, setProducts] = useState([]);

  const sortByPriceAsc = (list) =>
    [...list].sort((a, b) => Number(a?.price ?? 0) - Number(b?.price ?? 0));

  const findProductBySlug = (slugOrId, productList) => {
    if (!slugOrId) return null;
    const cleaned = decodeURIComponent(String(slugOrId)).replace(/^\/+|\/+$/g, '');
    const idPrefixMatch = cleaned.match(/^(\d+)(?:-|$)/);
    const parsedId = idPrefixMatch ? Number(idPrefixMatch[1]) : Number(cleaned);

    return (
      productList.find((p) => Number(p.id) === parsedId) ||
      productList.find((p) => slugifyProduct(p) === cleaned) ||
      null
    );
  };

  const syncStateWithUrl = (productList = products) => {
    const rawHash = window.location.hash || '';
    const pathname = window.location.pathname || '/';

    if (pathname === '/admin' || rawHash === '#admin' || rawHash === '#/admin') {
      pendingProductSlugRef.current = null;
      setCurrentView('admin');
      return;
    }

    const normalizedHash = rawHash.startsWith('#/')
      ? rawHash.slice(1)
      : rawHash.startsWith('#')
        ? `/${rawHash.slice(1)}`
        : '/';

    const productMatch = normalizedHash.match(/^\/producto\/(.+)$/);
    if (productMatch) {
      const slug = productMatch[1];
      const matched = findProductBySlug(slug, productList);
      if (matched) {
        pendingProductSlugRef.current = null;
        setSelectedProduct(matched);
        setCurrentView('product-detail');
      } else {
        pendingProductSlugRef.current = slug;
        setCurrentView('product-detail');
      }
      return;
    }

    pendingProductSlugRef.current = null;

    if (normalizedHash === '/tienda' || normalizedHash === '/shop') {
      setCurrentView('shop');
      return;
    }
    if (normalizedHash === '/compramos-oro' || normalizedHash === '/gold') {
      setCurrentView('gold');
      return;
    }
    if (normalizedHash === '/nosotros' || normalizedHash === '/about') {
      setCurrentView('about');
      return;
    }
    if (normalizedHash === '/contacto' || normalizedHash === '/contact') {
      setCurrentView('contact');
      return;
    }

    setCurrentView('home');
  };

  const pushHashRoute = (nextHash, replace = false) => {
    if (window.location.hash === nextHash) return;
    if (replace) {
      window.history.replaceState(null, '', nextHash);
    } else {
      window.history.pushState(null, '', nextHash);
    }
  };

  useEffect(() => {
    fetchCategoriesAndMaterials();
    fetchProductsFromSupabase();
  }, []);

  const fetchCategoriesAndMaterials = async () => {
    const { data: catData } = await supabase.from('categories').select('*').order('name');
    if (catData) setCategories(catData);

    const { data: matData } = await supabase.from('materials').select('*').order('name');
    if (matData) setMaterials(matData);
  };

  useEffect(() => {
    if (!window.location.hash && window.location.pathname === '/') {
      window.history.replaceState(null, '', '#/');
    }
    syncStateWithUrl(products);

    const handleRouteChange = () => {
      syncStateWithUrl(products);
    };

    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);

    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, [products]);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const hashQuery = window.location.hash.includes('?')
      ? window.location.hash.split('?')[1]
      : '';
    const hashParams = new URLSearchParams(hashQuery);

    const mpStatus = searchParams.get('mp') || hashParams.get('mp');
    const orderParam = searchParams.get('order') || hashParams.get('order');

    if (mpStatus === 'success') {
      const resolvedCode = orderParam || (() => {
        try {
          return JSON.parse(localStorage.getItem('ore_last_order') || '{}')?.order_code;
        } catch {
          return null;
        }
      })();

      if (resolvedCode) {
        supabase.functions
          .invoke('quick-responder', {
            body: { action: 'confirm_order', orderCode: resolvedCode }
          })
          .catch(() => {});
      }

      try {
        const savedOrderRaw = localStorage.getItem('ore_last_order');
        const savedOrder = savedOrderRaw ? JSON.parse(savedOrderRaw) : null;

        if (savedOrder && (!orderParam || savedOrder.order_code === orderParam)) {
          setThankYouOrder(savedOrder);
          setCart([]);
          localStorage.removeItem('ore_cart');
        } else if (orderParam) {
          supabase
            .from('orders')
            .select('*')
            .eq('order_code', orderParam)
            .single()
            .then(({ data }) => {
              if (data) {
                setThankYouOrder(data);
                setCart([]);
                localStorage.removeItem('ore_cart');
              }
            });
        }
      } catch (e) {
        console.error('Error recuperando orden:', e);
      }

      window.history.replaceState(null, '', `${window.location.pathname}#/`);
    }
  }, []);

  const availableProducts = sortByPriceAsc(
    products.filter((p) => Number(p.stock ?? 0) > 0)
  );

  const fetchProductsFromSupabase = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*, categories(name), materials(name)')
      .order('id', { ascending: false });

    if (!error && data) {
      const formatted = data.map((p) => {
        const hasCustomImage = Boolean(p.image_url && String(p.image_url).trim() !== '');
        const resolvedImage = hasCustomImage ? p.image_url : ORE_LOGO_IMAGE_URL;
        return {
          ...p,
          name: p.title,
          description: p.description || '',
          image_url: resolvedImage,
          image: resolvedImage,
          hasCustomImage,
          category: p.categories?.name || 'Joyas',
          material: p.materials?.name || 'General'
        };
      });
      const sorted = sortByPriceAsc(formatted);
      setProducts(sorted);

      if (pendingProductSlugRef.current) {
        const matched = findProductBySlug(pendingProductSlugRef.current, sorted);
        if (matched) {
          pendingProductSlugRef.current = null;
          setSelectedProduct(matched);
          setCurrentView('product-detail');
        }
      }
    }
  };

  const [filterCategory, setFilterCategory] = useState('Todos');
  const [filterMaterial, setFilterMaterial] = useState('Todos');

  const isEarringOrAbbridorItem = (item) => {
    const cat = (item?.category || item?.categories?.name || '')
      .toLowerCase()
      .trim();
    return (
      cat === 'aros' ||
      cat === 'aro' ||
      cat === 'abridores' ||
      cat === 'abridor' ||
      cat.includes('aro') ||
      cat.includes('abridor')
    );
  };

  const getClosureValue = (item) => item?.closure_type || item?.closure || '';

  const matchesCategory = (product, catName, catId) =>
    (product.category && product.category.toLowerCase().trim() === catName.toLowerCase().trim()) ||
    (catId && product.category_id === catId);

  const matchesMaterial = (product, matName, matId) =>
    (product.material && product.material.toLowerCase().trim() === matName.toLowerCase().trim()) ||
    (matId && product.material_id === matId);

  const visibleCategories = categories.filter((cat) =>
    availableProducts.some((p) => matchesCategory(p, cat.name, cat.id))
  );

  const getVisibleMaterialsForCategory = (catName) => {
    const selectedCatId = categories.find((c) => c.name === catName)?.id;
    return materials.filter((mat) =>
      availableProducts.some(
        (p) => matchesCategory(p, catName, selectedCatId) && matchesMaterial(p, mat.name, mat.id)
      )
    );
  };

  const getCoverImage = (list, fallback = ORE_LOGO_IMAGE_URL) => {
    const lastValidProduct = list
      .slice()
      .reverse()
      .find((p) => (p.image && p.image.trim() !== '') || p.image_url);
    return lastValidProduct ? (lastValidProduct.image || lastValidProduct.image_url) : fallback;
  };

  const renderProductImage = (
    product,
    imgClass = 'w-full h-full object-cover object-center group-hover:scale-105 transition duration-500'
  ) => {
    const src = product?.image || product?.image_url;
    const isFallbackLogo = !src || src === ORE_LOGO_IMAGE_URL || product?.hasCustomImage === false;
    if (isFallbackLogo) {
      return <OreDefaultLogoImage label={product?.title || product?.name || 'ORE Joyería'} />;
    }
    return (
      <img
        src={src}
        alt={product.title || product.name}
        loading="lazy"
        className={imgClass}
      />
    );
  };

  const renderProtectedPurchaseNotice = () => (
    <div className="pt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-ore-cream/90">
      <span className="font-serif uppercase tracking-[0.14em] text-ore-gold font-bold">
        Compra protegida:
      </span>
      <span className="text-ore-cream/85 font-medium">Pago encriptado</span>
      <span className="text-ore-gold/80" aria-hidden="true">•</span>
      <span className="text-ore-cream/85 font-medium">Envío asegurado</span>
    </div>
  );

  const openStepCatalog = () => {
    setFilterCategory('Todos');
    setFilterMaterial('Todos');
    setCollectionCategory('Todos');
    setShopMode('step');
    setCurrentView('shop');
    pushHashRoute(VIEW_TO_HASH.shop);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFullCollection = () => {
    setFilterCategory('Todos');
    setFilterMaterial('Todos');
    setCollectionCategory('Todos');
    setShopMode('collection');
    setCurrentView('shop');
    pushHashRoute(VIEW_TO_HASH.shop);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetail = (product) => {
    if (!product) return;
    setSelectedProduct(product);
    setCurrentView('product-detail');
    pushHashRoute(buildProductHash(product));
    setCartOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const [goldForm, setGoldForm] = useState({
    name: '', phone: '', email: '', pieceType: 'Anillo', karat: '18k', weight: '', description: '', acceptedTerms: false
  });
  const [goldSuccess, setGoldSuccess] = useState(false);
  const [goldSubmitting, setGoldSubmitting] = useState(false);
  const [goldAdvisorWhatsappUrl, setGoldAdvisorWhatsappUrl] = useState('');

  const handleGoldSubmit = async (e) => {
    e.preventDefault();
    setGoldSubmitting(true);

    const payload = {
      name: goldForm.name.trim(),
      phone: goldForm.phone.trim(),
      email: goldForm.email?.trim() || null,
      piece_type: goldForm.pieceType,
      karat: goldForm.karat,
      weight: goldForm.weight?.trim() || null,
      description: goldForm.description?.trim() || null,
      status: 'Pendiente'
    };

    try {
      const { error } = await supabase.from('gold_quotes').insert([payload]);
      if (error) throw error;

      const adminPhone = '5492613737159';
      const lines = [
        'Hola ORE Joyería! Acabo de enviar una solicitud de tasación de oro:',
        '',
        `*Nombre:* ${payload.name}`,
        `*Teléfono:* ${payload.phone}`,
        payload.email ? `*Email:* ${payload.email}` : null,
        `*Pieza:* ${payload.piece_type}`,
        `*Kilates:* ${payload.karat}`,
        payload.weight ? `*Peso aprox.:* ${payload.weight} g` : null,
        payload.description ? `*Observaciones:* ${payload.description}` : null
      ].filter(Boolean);

      const waUrl = `https://wa.me/${adminPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
      setGoldAdvisorWhatsappUrl(waUrl);

      setGoldSuccess(true);
      setGoldForm({
        name: '',
        phone: '',
        email: '',
        pieceType: 'Anillo',
        karat: '18k',
        weight: '',
        description: '',
        acceptedTerms: false
      });
    } catch (err) {
      console.error('Error al guardar solicitud de tasación:', err);
      alert('No se pudo registrar la solicitud. Por favor, intentá nuevamente.');
    } finally {
      setGoldSubmitting(false);
    }
  };

  const addToCart = (product, selectedSize, options = { openCart: false, showToast: true }) => {
    if (!product || Number(product.stock ?? 0) <= 0) return;

    const maxStock = Number(product.stock ?? 1);
    const variantKey = isEarringOrAbbridorItem(product)
      ? (getClosureValue(product) || 'cierre-estandar')
      : (selectedSize || 'unico');
    const itemKey = `${product.id}-${variantKey}`;
    const existing = cart.find((item) => item.cartKey === itemKey);

    let nextCart;
    if (existing) {
      const nextQty = Math.min(existing.qty + 1, maxStock);
      nextCart = cart.map((item) => (item.cartKey === itemKey ? { ...item, qty: nextQty } : item));
    } else {
      nextCart = [...cart, { ...product, selectedSize: selectedSize || 'Estándar', qty: 1, cartKey: itemKey }];
    }

    setCart(nextCart);

    requestAnimationFrame(() => {
      cartItemsEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    if (options.openCart) {
      setCartOpen(true);
    } else if (options.showToast !== false) {
      triggerAddedToast(product.name || product.title);
    }
  };

  const updateQty = (cartKey, delta) => {
    setCart(
      cart
        .map((item) => {
          if (item.cartKey === cartKey) {
            const maxStock = Number(item.stock ?? 99);
            const newQty = item.qty + delta;
            if (newQty <= 0) return null;
            return newQty > maxStock ? item : { ...item, qty: newQty };
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart(cart.filter((item) => item.cartKey !== cartKey));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const transferDiscountAmount = Math.round(cartTotal * 0.15);
  const cartTotalWithTransfer = Math.max(cartTotal - transferDiscountAmount, 0);

  const suggestedProducts = sortByPriceAsc(
    availableProducts.filter((p) => !cart.some((item) => item.id === p.id))
  ).slice(0, 2);

  const getSizeGuideType = (product) => {
    if (!product || isEarringOrAbbridorItem(product)) return null;
    const cat = (product.category || product.categories?.name || '').toLowerCase();

    if (cat.includes('anillo') || cat.includes('alianza') || cat.includes('cintillo') || cat.includes('solitario')) {
      return 'ring';
    }
    if (cat.includes('cadena') || cat.includes('collar') || cat.includes('gargantilla')) {
      return 'chain';
    }
    if (cat.includes('pulsera') || cat.includes('esclava')) {
      return 'bracelet';
    }
    return null;
  };

  const isProductNew = (product) => {
    if (!product.created_at) return false;
    const createdDate = new Date(product.created_at);
    const currentDate = new Date();
    const diffTime = Math.abs(currentDate - createdDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 14;
  };

  const validarSoloTexto = (valor) => valor.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
  const validarSoloNumerosPeso = (valor) => valor.replace(/[^0-9.,]/g, '');
  const validarSoloTelefono = (valor) => valor.replace(/[^0-9+\s-]/g, '');

  const renderLastUnitBadge = (product, large = false) => {
    if (Number(product?.stock ?? 0) !== 1) return null;

    return (
      <span
        className={`absolute ${large ? 'top-4 right-4 px-3 py-1' : 'top-3 right-3 px-2.5 py-0.5'} z-10 bg-ore-gold text-ore-dark ${large ? 'text-xs' : 'text-[10px]'} font-bold uppercase tracking-[0.2em] rounded shadow-md select-none`}
      >
        Última unidad
      </span>
    );
  };

  const MercadoPagoLogo = ({ className = 'h-5 w-auto shrink-0 object-contain' }) => (
    <img
      src={MP_ISOTIPO_URL}
      alt="Mercado Pago"
      loading="lazy"
      className={className}
    />
  );

  const WhatsAppLogo = ({ className = 'w-4 h-4 shrink-0' }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );

  const navigateToView = (viewId) => {
    if (viewId === 'shop') {
      openStepCatalog();
      return;
    }
    setCurrentView(viewId);
    pushHashRoute(VIEW_TO_HASH[viewId] || '#/');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isMpFormComplete = (envioInfo) => {
    const hasBasic =
      customerData.name.trim().length >= 2 &&
      customerData.phone.replace(/\D/g, '').length >= 7 &&
      Boolean(customerData.province) &&
      Boolean(customerData.locality);

    if (!hasBasic) return false;

    if (envioInfo?.esMendoza || deliveryType === 'domicilio') {
      return customerData.address.trim().length >= 4;
    }

    return true;
  };

  const handleMercadoPagoDirectPay = async (cpClean, hasValidPostalCode, costoEnvioActual, envioInfo) => {
    if (!hasValidPostalCode) {
      setPostalError('Indicá tu código postal (mínimo 4 dígitos) para calcular el envío y continuar.');
      return;
    }

    if (!mpStepOpen) {
      setPostalError('');
      setMpStepOpen(true);
      return;
    }

    const nombreLimpio = String(customerData.name || '').trim();
    const telefonoLimpio = String(customerData.phone || '').replace(/\D/g, '');
    const provinciaElegida = String(customerData.province || '').trim();
    const localidadElegida = String(customerData.locality || customerData.city || '').trim();
    const direccionLimpia = String(customerData.address || '').trim();
    const requiereDireccion = Boolean(envioInfo.esMendoza || deliveryType === 'domicilio');

    if (!nombreLimpio || telefonoLimpio.length < 7) {
      setPostalError('Completá tu nombre y un teléfono/WhatsApp válido para registrar el envío.');
      return;
    }

    if (!provinciaElegida || !localidadElegida) {
      setPostalError('Seleccioná tu provincia y localidad para registrar el envío.');
      return;
    }

    if (requiereDireccion && direccionLimpia.length < 4) {
      setPostalError('Completá tu dirección exacta para registrar el envío.');
      return;
    }

    setPostalError('');
    setMpLoading(true);

    const orderCode = `ORE-${Date.now().toString().slice(-6)}`;
    const totalConEnvio = cartTotal + Number(costoEnvioActual || 0);
    const destinoTexto = requiereDireccion
      ? `${direccionLimpia}, ${localidadElegida}, ${provinciaElegida}${
          deliveryType === 'sucursal' && envioInfo.esMendoza ? ' (Retiro en ORE - Mendoza)' : ''
        }`
      : `Sucursal Andreani - ${localidadElegida}, ${provinciaElegida}`;

      const orderRecord = {
        order_code: orderCode,
        customer_name: nombreLimpio,
        customer_phone: telefonoLimpio,
        customer_address: destinoTexto,
        customer_city: `${localidadElegida}, ${provinciaElegida}`,
        postal_code: cpClean,
        delivery_type: deliveryType,
        shipping_label: envioInfo.zona,
        shipping_cost: Number(costoEnvioActual || 0),
        items: cart.map((item) => ({
          id: item.id,
          name: item.name || item.title,
          category: item.category,
          material: item.material,
          measure: item.measure || item.size || '',
          closure: getClosureValue(item),
          qty: item.qty,
          price: item.price
        })),
        subtotal: cartTotal,
        total: totalConEnvio,
        payment_method: 'Mercado Pago',
        payment_status: 'pending'
      };

    try {
      await supabase.from('orders').insert([orderRecord]);
      localStorage.setItem('ore_last_order', JSON.stringify(orderRecord));

      const { data, error } = await supabase.functions.invoke('quick-responder', {
        body: {
          orderCode,
          customer: {
            ...customerData,
            name: nombreLimpio,
            phone: telefonoLimpio,
            province: provinciaElegida,
            locality: localidadElegida,
            city: localidadElegida,
            address: destinoTexto
          },
          items: cart,
          shippingCost: costoEnvioActual,
          shippingLabel: envioInfo.zona,
          postalCode: cpClean,
          deliveryType,
          originUrl: window.location.origin
        }
      });

      if (error || !data?.init_point) {
        throw new Error(error?.message || 'No se pudo generar el link de pago de Mercado Pago.');
      }

      window.location.href = data.init_point;
    } catch (err) {
      console.error('Error Mercado Pago:', err);
      setPostalError('No se pudo abrir Mercado Pago. Intentá nuevamente o aboná por transferencia.');
    } finally {
      setMpLoading(false);
    }
  };
  const hasFreeShippingBar = cartCount > 0 && !cartOpen && !checkoutModalOpen && !sizeModalOpen;
  const showFloatingWhatsapp = !cartOpen && !checkoutModalOpen && !sizeModalOpen && !hasFreeShippingBar && !addedToast;

  const freeShippingGoal = 50000;
  const shippingPct = Math.min(Math.round((cartTotal / freeShippingGoal) * 100), 100);
  const shippingWidthPct = Math.min((cartTotal / freeShippingGoal) * 100, 100);
  const shippingRemaining = Math.max(freeShippingGoal - cartTotal, 0);

  return (
      <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-ore-dark text-ore-cream flex flex-col font-sans selection:bg-ore-gold selection:text-ore-dark">
      {/* [NAVIDAD - 2 ACTIVACION] NIEVE Y DECORACIONES EN MOVIMIENTO */}
      <ChristmasMotionOverlay snowCount={24} />

      {/* [NAVIDAD - 3 ACTIVACION] BANNER SUPERIOR NAVIDEÑO ROTATIVO */}
      <ChristmasRotatingBanner messages={CHRISTMAS_BANNER_MESSAGES} />

      <header className="sticky top-0 z-40 bg-ore-dark/95 backdrop-blur border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden text-ore-cream hover:text-ore-gold p-2 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div onClick={() => navigateToView('home')} className="cursor-pointer flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-ore-gold flex items-center justify-center p-0.5 shadow-lg">
              <div className="w-full h-full rounded-full border border-ore-gold/50 flex flex-col items-center justify-center bg-ore-card">
                <span className="font-serif text-ore-gold font-bold text-xs tracking-tighter">ORE</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-widest text-ore-cream font-semibold">ORE</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-ore-gold">Joyería</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-9">
            {[
              { id: 'shop', label: 'Tienda' },
              { id: 'gold', label: 'Compramos Oro' },
              { id: 'about', label: 'Nosotros' },
              { id: 'contact', label: 'Contacto' }
            ].map((item) => {
              const isActive = currentView === item.id || (item.id === 'shop' && currentView === 'product-detail');
              return (
                <button
                  key={item.id}
                  onClick={() => navigateToView(item.id)}
                  className={`relative py-2 text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-300 cursor-pointer group ${
                    isActive
                      ? 'text-ore-gold'
                      : 'text-ore-cream/85 hover:text-ore-gold-light'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-ore-gold to-transparent transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'
                    }`}
                  />
                </button>
              );
            })}

            {isAdminAuthenticated && (
              <button
                onClick={() => navigateToView('admin')}
                className="bg-ore-gold/20 text-ore-gold border border-ore-gold/40 px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-widest hover:bg-ore-gold/30 transition cursor-pointer"
              >
                Panel Admin
              </button>
            )}
          </nav>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com/ore.joyeria"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de ORE Joyería"
              className="relative py-2 text-xs uppercase tracking-[0.2em] font-semibold text-ore-cream/85 hover:text-ore-gold transition-colors duration-300 cursor-pointer group flex items-center gap-2"
            >
              <svg
                className="w-[18px] h-[18px] transition-transform duration-300 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span className="hidden lg:inline">Instagram</span>
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-transparent via-ore-gold to-transparent transition-all duration-300 group-hover:w-full opacity-80" />
            </a>

            <button
              onClick={() => setCartOpen(true)}
              className="relative py-2 text-xs uppercase tracking-[0.2em] font-semibold text-ore-cream/85 hover:text-ore-gold transition-colors duration-300 cursor-pointer group flex items-center gap-2"
              aria-label="Ver carrito"
            >
              <div className="relative">
                <ShoppingBag size={20} className="transition-transform duration-300 group-hover:scale-110" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-ore-gold text-ore-dark text-[11px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden lg:inline">Carrito</span>
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-transparent via-ore-gold to-transparent transition-all duration-300 group-hover:w-full opacity-80" />
            </button>
          </div>
        </div>

        {/* [NAVIDAD - 4 ACTIVACION] GUIRNALDA FRONDOSA, ESFERAS, CASCABELES, TRINEO Y REGALO */}
        <ChristmasHeaderGarland onGoShop={openStepCatalog} />

        {/* MENÚ MÓVIL DESPLEGABLE */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-ore-card/98 backdrop-blur-md border-t border-white/10 px-6 py-4 space-y-1 shadow-2xl">
            {[
              { id: 'shop', label: 'Tienda' },
              { id: 'gold', label: 'Compramos Oro' },
              { id: 'about', label: 'Nosotros' },
              { id: 'contact', label: 'Contacto' }
            ].map((item) => {
              const isActive = currentView === item.id || (item.id === 'shop' && currentView === 'product-detail');
              return (
                <button
                  key={item.id}
                  onClick={() => navigateToView(item.id)}
                  className={`block w-full text-left py-2.5 text-xs uppercase tracking-[0.2em] border-b border-white/5 last:border-b-0 transition-colors cursor-pointer ${
                    isActive ? 'text-ore-gold font-bold' : 'text-ore-cream font-semibold hover:text-ore-gold'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {isAdminAuthenticated && (
              <button
                onClick={() => navigateToView('admin')}
                className="block w-full text-left py-2.5 text-xs uppercase tracking-[0.2em] text-ore-gold font-bold cursor-pointer"
              >
                Panel Admin
              </button>
            )}
          </div>
        )}
      </header>

      {/* AVISO TEMPORAL DE PRODUCTO AGREGADO */}
      {addedToast && !cartOpen && (
        <div className="fixed top-24 right-4 sm:right-6 z-50 bg-ore-card/95 backdrop-blur-md border border-ore-gold/60 text-ore-cream px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2.5 text-xs">
          <CheckCircle size={15} className="text-emerald-400 shrink-0" />
          <span className="truncate max-w-[220px]">
            Agregado: <strong className="text-ore-gold">{addedToast.productName}</strong>
          </span>
        </div>
      )}

      {/* BARRA DE ENVÍO GRATIS PERSISTENTE */}
      {hasFreeShippingBar && (
        <div className="fixed bottom-4 right-4 z-40 w-[calc(100%-2rem)] max-w-xs bg-ore-dark/75 backdrop-blur-md border border-ore-gold/45 text-ore-cream px-3.5 py-2.5 rounded-xl shadow-lg space-y-1.5 text-left pointer-events-auto">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.16em] text-ore-gold font-bold">
              Envío Gran Mendoza
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="text-[10px] uppercase tracking-wider text-ore-cream/85 hover:text-ore-gold underline cursor-pointer"
              >
                Carrito ({cartCount})
              </button>
              <span className="text-[10px] font-mono text-ore-gold font-bold">
                {shippingPct}%
              </span>
            </div>
          </div>

          <p className="text-xs text-ore-cream/95 leading-snug">
            {cartTotal >= freeShippingGoal ? (
              <span className="text-emerald-300 font-semibold">¡Envío gratis desbloqueado en Gran Mendoza!</span>
            ) : (
              <>
                Te faltan{' '}
                <strong className="text-ore-gold font-bold">
                  ${shippingRemaining.toLocaleString('es-AR')}
                </strong>{' '}
                para envío gratis
              </>
            )}
          </p>

          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-ore-gold h-full transition-all duration-500 ease-out"
              style={{ width: `${shippingWidthPct}%` }}
            />
          </div>
        </div>
      )}

      <main className="flex-grow">
        {currentView === 'home' && (
          <div>
            <section className="relative min-h-[540px] sm:min-h-[620px] md:h-[82svh] flex items-end md:items-center justify-center md:justify-start text-center md:text-left px-4 sm:px-10 lg:px-20 pt-24 pb-10 md:py-16 overflow-hidden">
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img
                  src={HERO_CEL_IMAGE}
                  alt="Joyería ORE"
                  className="w-full h-full object-cover object-top md:hidden opacity-95 select-none"
                />
                <img
                  src={HERO_PC_IMAGE}
                  alt="Joyería ORE"
                  className="hidden md:block w-full h-full object-cover object-right opacity-95 select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent md:bg-gradient-to-r md:from-black/85 md:via-black/55 md:to-black/15"></div>
              </div>

              <div className="relative z-10 w-full max-w-xl space-y-5 md:space-y-6 mt-24 md:mt-0">
                <span className="text-ore-gold uppercase tracking-[0.28em] text-xs font-semibold block">
                  Tu Joyería Online de Confianza
                </span>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide leading-tight">
                  Joyas que acompañan tu historia
                </h1>
                <p className="text-ore-cream/85 text-sm sm:text-base max-w-xl font-light leading-relaxed">
                  Diseños exclusivos en Plata, Plata con Oro y Oro 18k creados para perdurar en el tiempo.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3.5 max-w-md mx-auto md:mx-0">
                  <button
                    onClick={openStepCatalog}
                    className={`w-full sm:w-auto sm:flex-1 ${BTN_GOLD_PRIMARY} px-6 py-3.5 rounded-none whitespace-nowrap`}
                  >
                    Ver Catalogo
                  </button>
                  <button
                    onClick={() => navigateToView('gold')}
                    className={`w-full sm:w-auto sm:flex-1 ${BTN_GOLD_OUTLINE} px-6 py-3.5 rounded-none whitespace-nowrap`}
                  >
                    Vender mi oro
                  </button>
                </div>
              </div>
            </section>

            <section className="py-16 bg-ore-card/50 border-t border-b border-white/5">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-end mb-10">
                  <div>
                    <span className="text-ore-gold text-xs uppercase tracking-[0.2em] font-semibold">Nuestra Selección</span>
                    <h2 className="font-serif text-3xl mt-1">Piezas Recientes</h2>
                  </div>
                  <button onClick={openFullCollection} className="text-xs font-semibold uppercase tracking-widest text-ore-gold hover:underline flex items-center gap-1 cursor-pointer">
                    Explorar Colección <ArrowRight size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {availableProducts.slice(0, 4).map((product) => (
                    <div
                      key={product.id}
                      className="group cursor-pointer bg-ore-card rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition border border-white/5 flex flex-col"
                      onClick={() => openProductDetail(product)}
                    >
                      <div className="relative h-72 overflow-hidden bg-ore-dark flex items-center justify-center">
                        {renderProductImage(product)}

                        {renderLastUnitBadge(product)}
                        {Number(product.stock) !== 1 && isProductNew(product) && (
                          <span className="absolute top-3 right-3 z-10 bg-ore-gold text-ore-dark text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded shadow-md">
                            Nuevo
                          </span>
                        )}

                        <span className="absolute top-3 left-3 bg-ore-dark/80 backdrop-blur text-ore-gold text-[11px] uppercase tracking-wider px-2.5 py-1 rounded">
                          {product.material}
                        </span>
                      </div>

                      <div className="p-5 flex flex-col flex-grow justify-between">
                        <div>
                          <p className="text-xs text-ore-muted uppercase tracking-wider">{product.category}</p>
                          <h3 className="font-serif text-lg font-medium mt-1 text-ore-cream group-hover:text-ore-gold transition">{product.name}</h3>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-ore-gold font-semibold text-lg">${Number(product.price || 0).toLocaleString('es-AR')}</span>
                          <span className="text-xs uppercase tracking-widest text-ore-cream/60">Ver detalle</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {currentView === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
            {shopMode === 'collection' ? (() => {
              const filteredCollection = sortByPriceAsc(
                availableProducts.filter((p) => {
                  if (collectionCategory === 'Todos') return true;
                  const catId = categories.find((c) => c.name === collectionCategory)?.id;
                  return matchesCategory(p, collectionCategory, catId);
                })
              );

              return (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-ore-card p-5 rounded-lg border border-ore-gold/30">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-ore-gold font-semibold">
                        Colección Completa {'\u2728'}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl text-ore-cream mt-0.5">
                        {collectionCategory === 'Todos' ? 'Toda la Colección' : collectionCategory}
                      </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <select
                        aria-label="Filtrar por categoría"
                        value={collectionCategory}
                        onChange={(e) => setCollectionCategory(e.target.value)}
                        className="bg-ore-dark border border-ore-gold/40 rounded px-3.5 py-2.5 text-xs uppercase tracking-wider text-ore-cream focus:outline-none focus:border-ore-gold cursor-pointer"
                      >
                        <option value="Todos">Todas las categorías</option>
                        {visibleCategories.map((cat) => (
                          <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={openStepCatalog}
                        className={`${BTN_GOLD_OUTLINE} px-4 py-3 rounded-none`}
                      >
                        Ver por Categoría y Material
                      </button>
                    </div>
                  </div>

                  {filteredCollection.length === 0 ? (
                    <div className="bg-ore-card border border-white/10 rounded-lg p-10 text-center space-y-3">
                      <p className="text-sm text-ore-muted">No hay piezas disponibles en esta categoría por el momento.</p>
                      <button
                        type="button"
                        onClick={() => setCollectionCategory('Todos')}
                        className="text-xs uppercase tracking-wider text-ore-gold hover:underline cursor-pointer"
                      >
                        Mostrar todas las categorías
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {filteredCollection.map((p) => (
                        <div
                          key={p.id}
                          onClick={() => openProductDetail(p)}
                          className="bg-ore-card border border-white/5 rounded-lg overflow-hidden shadow-lg hover:border-ore-gold transition group cursor-pointer flex flex-col justify-between"
                        >
                          <div className="h-64 overflow-hidden relative bg-ore-dark flex items-center justify-center">
                            {renderLastUnitBadge(p)}
                            {Number(p.stock) !== 1 && isProductNew(p) && (
                              <span className="absolute top-3 right-3 z-10 bg-ore-gold text-ore-dark text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded shadow-md">
                                Nuevo
                              </span>
                            )}

                            {renderProductImage(p)}
                          </div>

                          <div className="p-5 space-y-2">
                            <p className="text-[11px] text-ore-muted uppercase tracking-wider">
                              {p.category} {p.material ? `• ${p.material}` : ''}
                            </p>
                            <h4 className="font-serif text-lg text-ore-cream group-hover:text-ore-gold transition">
                              {p.title || p.name}
                            </h4>
                            <div className="flex justify-between items-center pt-2">
                              <span className="text-ore-gold font-bold text-lg">
                                ${Number(p.price || 0).toLocaleString('es-AR')}
                              </span>
                              <span className="text-xs uppercase tracking-widest text-ore-muted underline">
                                Ver detalle
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })() : (
              <>
                {filterCategory !== 'Todos' && filterMaterial !== 'Todos' ? (() => {
                  const selectedCatId = categories.find((c) => c.name === filterCategory)?.id;
                  const selectedMatId = materials.find((m) => m.name === filterMaterial)?.id;
                  const filteredProducts = sortByPriceAsc(
                    availableProducts.filter(
                      (p) => matchesCategory(p, filterCategory, selectedCatId) && matchesMaterial(p, filterMaterial, selectedMatId)
                    )
                  );

                  return (
                    <div className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 bg-ore-card p-4 rounded-lg border border-ore-gold/30">
                        <div>
                          <span className="text-[11px] uppercase tracking-widest text-ore-muted">Filtro aplicado:</span>
                          <h3 className="font-serif text-2xl text-ore-gold">
                            {filterCategory} <span className="text-ore-cream text-lg">en</span> {filterMaterial}
                          </h3>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2.5">
                          <button
                            onClick={() => setFilterMaterial('Todos')}
                            className={`${BTN_GOLD_OUTLINE} px-4 py-2.5 rounded-none`}
                          >
                            Cambiar Material
                          </button>
                          <button
                            onClick={() => { setFilterCategory('Todos'); setFilterMaterial('Todos'); }}
                            className={`${BTN_GOLD_PRIMARY} px-4 py-2.5 rounded-none`}
                          >
                            Ver todas las Categorías
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {filteredProducts.map((p) => (
                          <div
                            key={p.id}
                            onClick={() => openProductDetail(p)}
                            className="bg-ore-card border border-white/5 rounded-lg overflow-hidden shadow-lg hover:border-ore-gold transition group cursor-pointer"
                          >
                            <div className="h-64 overflow-hidden relative bg-ore-dark flex items-center justify-center">
                              {renderLastUnitBadge(p)}
                              {Number(p.stock) !== 1 && isProductNew(p) && (
                                <span className="absolute top-3 right-3 z-10 bg-ore-gold text-ore-dark text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded shadow-md">
                                  Nuevo
                                </span>
                              )}

                              {renderProductImage(p)}
                            </div>

                            <div className="p-5 space-y-2">
                              <h4 className="font-serif text-lg text-ore-cream group-hover:text-ore-gold transition">{p.title || p.name}</h4>
                              <div className="flex justify-between items-center pt-2">
                                <span className="text-ore-gold font-bold text-lg">${Number(p.price || 0).toLocaleString('es-AR')}</span>
                                <span className="text-xs uppercase tracking-widest text-ore-muted underline">Ver detalle</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })() : filterCategory !== 'Todos' ? (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 bg-ore-card p-4 rounded-lg border border-white/10">
                      <div>
                        <span className="text-[11px] uppercase tracking-widest text-ore-gold font-semibold">Paso 2 de 2</span>
                        <h2 className="font-serif text-2xl text-ore-cream">Selecciona un Material para <span className="text-ore-gold">{filterCategory}</span></h2>
                      </div>
                      <button
                        onClick={() => setFilterCategory('Todos')}
                        className={`${BTN_GOLD_OUTLINE} px-4 py-2.5 rounded-none`}
                      >
                        Volver a Categorías
                      </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {getVisibleMaterialsForCategory(filterCategory).map((mat) => {
                        const selectedCatId = categories.find((c) => c.name === filterCategory)?.id;
                        const catMatProducts = availableProducts.filter(
                          (p) => matchesCategory(p, filterCategory, selectedCatId) && matchesMaterial(p, mat.name, mat.id)
                        );
                        const matCoverImg = getCoverImage(catMatProducts);

                        return (
                          <div
                            key={mat.id}
                            onClick={() => setFilterMaterial(mat.name)}
                            className="group relative h-48 rounded-lg overflow-hidden cursor-pointer border border-white/10 hover:border-ore-gold transition-all shadow-xl bg-ore-dark flex items-center justify-center"
                          >
                            <img
                              src={matCoverImg}
                              alt={mat.name}
                              loading="lazy"
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500 opacity-85 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ore-dark via-ore-dark/40 to-transparent flex items-end p-4">
                              <h3 className="font-serif text-lg text-ore-cream group-hover:text-ore-gold transition font-bold">{mat.name}</h3>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="border-b border-white/10 pb-4 text-center">
                      <span className="text-[11px] uppercase tracking-widest text-ore-gold font-semibold">Paso 1 de 2</span>
                      <h2 className="font-serif text-3xl text-ore-cream mt-1">Selecciona una Categoría</h2>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {visibleCategories.map((cat) => {
                        const catProducts = availableProducts.filter((p) => matchesCategory(p, cat.name, cat.id));
                        const coverImg = getCoverImage(catProducts);

                        return (
                          <div
                            key={cat.id}
                            onClick={() => setFilterCategory(cat.name)}
                            className="group relative h-56 rounded-lg overflow-hidden cursor-pointer border border-white/10 hover:border-ore-gold transition-all shadow-xl bg-ore-dark flex items-center justify-center"
                          >
                            <img
                              src={coverImg}
                              alt={cat.name}
                              loading="lazy"
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500 opacity-85 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ore-dark via-ore-dark/40 to-transparent flex items-end p-4">
                              <h3 className="font-serif text-xl text-ore-cream group-hover:text-ore-gold transition font-bold">{cat.name}</h3>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {currentView === 'product-detail' && selectedProduct && (() => {
          const isEarringOrAbridor = isEarringOrAbbridorItem(selectedProduct);
          const closureValue = getClosureValue(selectedProduct);
          const productDescription = selectedProduct.description || '';

          return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <button onClick={openStepCatalog} className="text-xs font-semibold uppercase tracking-widest text-ore-gold mb-8 flex items-center gap-2 hover:underline cursor-pointer">
                Volver al catálogo
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <div className="rounded-lg overflow-hidden border border-white/10 bg-ore-dark shadow-xl flex items-center justify-center relative h-[500px]">
                  {renderLastUnitBadge(selectedProduct, true)}
                  {renderProductImage(selectedProduct, 'w-full h-[500px] object-cover object-center')}
                </div>

                <div className="space-y-6">
                  <div>
                    <span className="text-xs text-ore-gold uppercase tracking-widest font-semibold">
                      {selectedProduct.category || 'Joyería Fina'} {selectedProduct.material ? `• ${selectedProduct.material}` : ''}
                    </span>

                    <h1 className="font-serif text-3xl sm:text-4xl text-ore-cream mt-1">
                      {selectedProduct.name}
                    </h1>

                    <div className="mt-3 space-y-2">
                      <div className="flex items-baseline gap-3">
                        <span className="text-2xl sm:text-3xl font-semibold text-ore-gold">
                          ${Number(selectedProduct.price).toLocaleString('es-AR')}
                        </span>
                        <span className="text-xs text-ore-muted uppercase tracking-wider">
                          (Valor Real)
                        </span>
                      </div>

                      <div className="inline-block bg-ore-gold/10 border border-ore-gold/30 px-3 py-1 rounded text-xs text-ore-gold font-medium">
                        {'\u2728'} 15% de descuento abonando por transferencia o efectivo: <strong className="font-bold">${Math.round(selectedProduct.price * 0.85).toLocaleString('es-AR')}</strong>
                      </div>
                    </div>

                    <div className="mt-3">
                      {(() => {
                        const stockActual = Number(selectedProduct.stock ?? 0);

                        if (stockActual <= 0) {
                          return (
                            <p className="text-xs text-red-400 flex items-center gap-1.5 font-medium">
                              Sin stock disponible por el momento.
                            </p>
                          );
                        }

                        if (stockActual === 1) {
                            return (
                              <p className="text-xs text-ore-gold flex items-center gap-1.5 font-medium">
                                <span>{'\u2728'}</span> Pieza única disponible — Lista para entrega inmediata.
                              </p>
                          );
                        }

                        if (stockActual <= 3) {
                          return (
                              <p className="text-xs text-amber-400 flex items-center gap-1.5 font-medium">
                                <span>{'\u2728'}</span> Disponibilidad limitada: Quedan solo {stockActual} unidades.
                              </p>
                          );
                        }

                        return (
                          <p className="text-xs text-ore-muted">
                            Stock disponible para envío asegurado a todo el país.
                          </p>
                        );
                      })()}
                    </div>

                    {productDescription && (
                      <p className="text-ore-muted mt-3 leading-relaxed text-sm">
                        {productDescription}
                      </p>
                    )}

                    <div className="mt-6 border border-white/10 rounded overflow-hidden text-xs">
                      <div className="bg-ore-card p-3 text-ore-gold font-serif font-semibold border-b border-white/10 tracking-wider uppercase">
                        Especificaciones de la Pieza
                      </div>
                      <div className="divide-y divide-white/5 bg-ore-dark">
                        <div className="flex justify-between p-3">
                          <span className="text-ore-muted">Código de Pieza:</span>
                          <span className="text-ore-gold font-mono font-semibold">
                            ORE-{String(selectedProduct.id).padStart(4, '0')}
                          </span>
                        </div>
                        <div className="flex justify-between p-3">
                          <span className="text-ore-muted">Material:</span>
                          <span className="text-ore-cream font-medium">
                            {selectedProduct.material || 'Oro / Plata'}
                          </span>
                        </div>
                        {isEarringOrAbridor ? (
                          <div className="flex justify-between items-center p-3">
                            <span className="text-ore-muted">Tipo de Cierre:</span>
                            <span className="text-ore-cream font-medium">
                              {closureValue || 'Consultar disponibilidad'}
                            </span>
                          </div>
                        ) : (
                          <div className="flex justify-between items-center p-3">
                            <span className="text-ore-muted">Medida / Talle:</span>
                            <div className="flex items-center gap-3">
                              <span className="text-ore-cream font-medium">
                                {selectedProduct.measure || selectedProduct.size || 'Consultar disponibilidad'}
                              </span>
                              {getSizeGuideType(selectedProduct) && (
                                <button
                                  onClick={() => setSizeModalOpen(true)}
                                  className="text-xs text-ore-gold hover:underline uppercase tracking-wider font-semibold cursor-pointer"
                                >
                                  {getSizeGuideType(selectedProduct) === 'chain' ? 'Guía de largos' : '¿No conocés tu talle?'}
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-4 my-3 border-y border-white/10 bg-ore-card/40 rounded-lg px-2 sm:px-3">
                    <div className="flex flex-col items-center text-center space-y-1 px-1">
                      <div className="w-8 h-8 rounded-full bg-ore-gold/10 border border-ore-gold/30 flex items-center justify-center text-ore-gold">
                        <span className="text-xs font-bold">15d</span>
                      </div>
                      <span className="text-xs font-semibold text-ore-cream uppercase tracking-wider leading-snug">
                        Ajuste sin Cargo
                      </span>
                      <span className="text-xs text-ore-muted leading-snug">
                        1 modificación por pieza (15 días)
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center space-y-1 px-1 border-x border-white/10">
                      <div className="w-8 h-8 rounded-full bg-ore-gold/10 border border-ore-gold/30 flex items-center justify-center text-ore-gold">
                        <svg className="w-[15px] h-[15px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                          <polyline points="20 12 20 22 4 22 4 12" />
                          <rect width="20" height="5" x="2" y="7" />
                          <line x1="12" x2="12" y1="22" y2="7" />
                          <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                          <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                        </svg>
                      </div>
                      <span className="text-xs font-semibold text-ore-cream uppercase tracking-wider leading-snug">
                        Estuche ORE
                      </span>
                      <span className="text-xs text-ore-muted leading-snug">
                        Presentación de lujo
                      </span>
                    </div>

                    <div className="flex flex-col items-center text-center space-y-1 px-1">
                      <div className="w-8 h-8 rounded-full bg-ore-gold/10 border border-ore-gold/30 flex items-center justify-center text-ore-gold">
                        <Truck size={15} />
                      </div>
                      <span className="text-xs font-semibold text-ore-cream uppercase tracking-wider leading-snug">
                        Envío Asegurado
                      </span>
                      <span className="text-xs text-ore-muted leading-snug">
                        A todo el país
                      </span>
                    </div>
                  </div>

                  {/* Máximo 2 botones en detalle de producto */}
                  <div className="flex flex-col gap-3 pt-2">
                    <button
                      disabled={Number(selectedProduct.stock ?? 0) <= 0}
                      onClick={() => {
                        addToCart(selectedProduct, undefined, { openCart: false, showToast: false });
                        setPostalError('');
                        setMpStepOpen(false);
                        setCheckoutModalOpen(true);
                      }}
                      className={`w-full py-3.5 px-6 rounded-none flex items-center justify-center gap-2.5 ${
                        Number(selectedProduct.stock ?? 0) > 0
                          ? BTN_GOLD_PRIMARY
                          : 'bg-white/10 text-ore-muted border border-white/10 uppercase text-xs tracking-widest font-semibold rounded-sm cursor-not-allowed'
                      }`}
                    >
                      <span>
                        {Number(selectedProduct.stock ?? 0) > 0 ? 'Pagar ahora' : 'Sin stock disponible'}
                      </span>
                      {Number(selectedProduct.stock ?? 0) > 0 && <MercadoPagoLogo />}
                    </button>

                    {Number(selectedProduct.stock ?? 0) > 0 && (
                      <button
                        onClick={() => {
                          addToCart(selectedProduct, undefined, { openCart: false, showToast: true });
                        }}
                        className={`w-full py-3.5 px-6 rounded-none flex items-center justify-center gap-2.5 ${BTN_GOLD_OUTLINE}`}
                      >
                        <span>Agregar al carrito</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-20 border-t border-white/10 pt-14 w-full">
                <h3 className="font-serif text-3xl text-ore-cream mb-8 text-center">
                  También te puede interesar
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                  {sortByPriceAsc(
                    availableProducts
                      .filter((p) => p.id !== selectedProduct.id && p.material_id === selectedProduct.material_id)
                  )
                    .slice(0, 4)
                    .map((relatedProduct) => (
                      <div
                        key={relatedProduct.id}
                        onClick={() => openProductDetail(relatedProduct)}
                        className="bg-ore-card border border-white/5 rounded-lg overflow-hidden group cursor-pointer hover:border-ore-gold/50 transition shadow-xl flex flex-col justify-between"
                      >
                        <div className="aspect-square w-full overflow-hidden bg-ore-dark relative flex items-center justify-center">
                          {renderLastUnitBadge(relatedProduct)}
                          {Number(relatedProduct.stock) !== 1 && isProductNew(relatedProduct) && (
                            <span className="absolute top-3 right-3 z-10 bg-ore-gold text-ore-dark text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-0.5 rounded shadow-md">
                              Nuevo
                            </span>
                          )}

                          {renderProductImage(relatedProduct)}
                        </div>

                        <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-xs text-ore-gold uppercase tracking-widest block">
                              {relatedProduct.material || 'Joyería Fina'}
                            </span>
                            <h4 className="font-serif text-base text-ore-cream mt-1 line-clamp-1">
                              {relatedProduct.title || relatedProduct.name}
                            </h4>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-white/5">
                            <span className="text-base font-semibold text-ore-gold">
                              ${Number(relatedProduct.price).toLocaleString('es-AR')}
                            </span>
                            <span className="text-xs uppercase tracking-wider text-ore-muted group-hover:text-ore-cream transition">
                              Ver pieza &rarr;
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          );
        })()}

        {currentView === 'gold' && (
          <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="text-center space-y-4 mb-10">
              <span className="text-ore-gold text-xs uppercase tracking-[0.25em] font-semibold">Tasacion y Adquisicion Profesional</span>
              <h1 className="font-serif text-4xl sm:text-5xl text-ore-cream">Compramos Oro</h1>
              <p className="text-ore-cream/80 max-w-xl mx-auto text-sm leading-relaxed font-light">
                Brindamos un servicio confidencial, transparente y con cotizacion competitiva basada en los estandares internacionales del mercado. Complete el formulario con los detalles de su pieza para iniciar una evaluacion preliminar.
              </p>
            </div>

            {goldSuccess ? (
              <div className="bg-ore-card p-10 rounded-lg border border-ore-gold/30 text-center space-y-6 shadow-2xl">
                <CheckCircle size={48} className="text-ore-gold mx-auto" />
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl text-ore-cream">Solicitud de Tasacion Registrada</h3>
                  <p className="text-ore-muted text-sm max-w-md mx-auto leading-relaxed">
                    Hemos recibido los datos de su pieza correctamente. Un especialista de <strong className="text-ore-gold">ORE Joyeria</strong> se comunicara con usted a la brevedad via WhatsApp o llamada para coordinar la evaluacion presencial y segura.
                  </p>
                </div>

                <div className="flex flex-col items-center gap-3 pt-2">
                  <a
                    href={goldAdvisorWhatsappUrl || 'https://wa.me/5492613737159'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full max-w-sm py-3.5 px-6 rounded-none inline-flex items-center justify-center ${BTN_GOLD_PRIMARY}`}
                  >
                    Iniciar atención personalizada
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setGoldSuccess(false);
                      navigateToView('home');
                    }}
                    className="text-xs text-ore-muted hover:text-ore-cream uppercase tracking-wider pt-1 cursor-pointer"
                  >
                    Volver al inicio
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGoldSubmit} className="bg-ore-card p-8 sm:p-10 rounded-lg border border-white/5 space-y-6 shadow-2xl">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="font-serif text-xl text-ore-cream">Detalles de la Pieza a Tasar</h3>
                  <p className="text-xs text-ore-muted mt-1">Cuantos mas detalles nos proporcione, mas precisa sera nuestra orientacion inicial.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ore-muted mb-2">Tipo de Pieza *</label>
                    <select
                      value={goldForm.pieceType}
                      onChange={(e) => setGoldForm({ ...goldForm, pieceType: e.target.value })}
                      className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                    >
                      <option value="Anillo">Anillo / Solitario</option>
                      <option value="Alianzas">Alianzas (Par)</option>
                      <option value="Cadena">Cadena o Gargantilla</option>
                      <option value="Pulsera">Pulsera / Esclava</option>
                      <option value="Dije / Medalla">Dije / Medalla</option>
                      <option value="Moneda / Lingote">Moneda / Lingote</option>
                      <option value="Oro roto o desparejo">Oro roto / Joyas desparejas</option>
                      <option value="Otro">Otro tipo de pieza</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ore-muted mb-2">Kilates Estimado *</label>
                    <select
                      value={goldForm.karat}
                      onChange={(e) => setGoldForm({ ...goldForm, karat: e.target.value })}
                      className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                    >
                      <option value="18k">Oro 18k (Ley 750 - Estandar Joyeria)</option>
                      <option value="14k">Oro 14k (Ley 585)</option>
                      <option value="24k">Oro 24k (Oro puro / Lingotes)</option>
                      <option value="No lo se">No estoy seguro / Desconozco</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ore-muted mb-2">Peso Aproximado (en gramos)</label>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="Ej: 12.5 (solo numeros, punto o coma)"
                      value={goldForm.weight}
                      onChange={(e) => setGoldForm({ ...goldForm, weight: validarSoloNumerosPeso(e.target.value) })}
                      className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ore-muted mb-2">Estado / Observaciones</label>
                    <input
                      type="text"
                      placeholder="Ej: Buen estado, sello visible..."
                      value={goldForm.description}
                      onChange={(e) => setGoldForm({ ...goldForm, description: validarSoloTexto(e.target.value) })}
                      className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                    />
                  </div>
                </div>

                <div className="border-b border-white/10 pt-4 pb-2">
                  <h3 className="font-serif text-xl text-ore-cream">Informacion de Contacto</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ore-muted mb-2">Nombre y Apellido *</label>
                    <input
                      type="text"
                      required
                      placeholder="Su nombre completo"
                      value={goldForm.name}
                      onChange={(e) => setGoldForm({ ...goldForm, name: validarSoloTexto(e.target.value) })}
                      className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-ore-muted mb-2">Telefono / WhatsApp *</label>
                    <input
                      type="text"
                      required
                      inputMode="tel"
                      placeholder="Ej: 2613737159"
                      value={goldForm.phone}
                      onChange={(e) => setGoldForm({ ...goldForm, phone: validarSoloTelefono(e.target.value) })}
                      className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-ore-muted mb-2">Correo Electronico (Opcional)</label>
                  <input
                    type="email"
                    placeholder="correo@ejemplo.com"
                    value={goldForm.email || ''}
                    onChange={(e) => setGoldForm({ ...goldForm, email: e.target.value })}
                    className="w-full bg-ore-dark border border-white/10 rounded p-3 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                  />
                </div>

                <div className="bg-ore-dark/60 border border-white/10 rounded-lg p-4">
                  <label className="flex items-start gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={goldForm.acceptedTerms}
                      onChange={(e) => setGoldForm({ ...goldForm, acceptedTerms: e.target.checked })}
                      className="mt-1 w-4 h-4 accent-[#D4AF37] rounded border-white/20 bg-ore-dark cursor-pointer shrink-0"
                    />
                    <span className="text-xs text-ore-cream/90 leading-relaxed">
                      Autorizo expresamente a <strong className="text-ore-gold">ORE Joyeria</strong> a utilizar los datos personales y de contacto proporcionados en este formulario con el unico fin de evaluar mi consulta y comunicarme para coordinar la tasacion. *
                    </span>
                  </label>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={!goldForm.acceptedTerms || goldSubmitting}
                    className={`w-full py-3.5 px-6 rounded-none ${
                      goldForm.acceptedTerms && !goldSubmitting
                        ? BTN_GOLD_PRIMARY
                        : 'bg-white/10 text-ore-muted uppercase text-xs tracking-widest font-semibold rounded-sm cursor-not-allowed'
                    }`}
                  >
                    {goldSubmitting ? 'Enviando...' : 'Solicitar Tasacion Profesional'}
                  </button>

                  <p className="text-xs text-ore-muted text-center mt-3">
                    Sus datos y consultas son absolutamente confidenciales y tratados bajo rigurosas normas de seguridad.
                  </p>
                </div>
              </form>
            )}
          </div>
        )}

        {currentView === 'about' && (
          <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
            <h1 className="font-serif text-4xl">Nosotros</h1>
            <p className="text-ore-cream/80 text-base leading-relaxed">
              En <strong className="text-ore-gold font-serif">ORE Joyería</strong> seleccionamos cuidadosamente cada pieza...
            </p>
            <p className="text-ore-cream/80 text-base leading-relaxed">
              Con más de 30 años de experiencia, ofrecemos joyas en Plata 925, Plata con Oro y Oro 18k, acompañándote con atención personalizada...
            </p>
            <p className="pt-2">
              <strong className="text-ore-gold font-serif text-lg">ORE Joyería - Elegancia en cada Detalle</strong>
            </p>
          </div>
        )}

        {currentView === 'contact' && (
          <div className="max-w-4xl mx-auto px-4 py-12 space-y-8">
            <div className="space-y-2">
              <span className="text-ore-gold text-xs uppercase tracking-[0.25em] font-semibold">Atención Personalizada</span>
              <h1 className="font-serif text-4xl text-ore-cream">Contacto y Asesoramiento</h1>
              <p className="text-ore-muted text-sm">Comunícate con nosotros por cualquiera de nuestros canales oficiales.</p>
            </div>

            <div className="bg-ore-card p-8 rounded-lg border border-white/5 space-y-6 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-ore-dark border border-ore-gold/30 flex items-center justify-center text-ore-gold shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-ore-muted">Correo Electrónico</span>
                  <a href="mailto:orejoyeria23@gmail.com" className="text-sm sm:text-base text-ore-gold hover:underline font-medium">
                    orejoyeria23@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className="w-10 h-10 rounded-full bg-ore-dark border border-ore-gold/30 flex items-center justify-center text-ore-gold shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-ore-muted">Teléfono / WhatsApp</span>
                  <a href="https://wa.me/5492613737159" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base text-ore-gold hover:underline font-medium">
                    +54 9 261 373-7159
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className="w-10 h-10 rounded-full bg-ore-dark border border-ore-gold/30 flex items-center justify-center text-ore-gold shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-ore-muted">Instagram Oficial</span>
                  <a href="https://instagram.com/ore.joyeria" target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base text-ore-gold hover:underline font-medium">
                    @ore.joyeria
                  </a>
                </div>
              </div>

              <div className="border-t border-white/5 pt-6">
                <a
                  href="https://wa.me/5492613737159"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full sm:w-auto py-3.5 px-6 rounded-none inline-flex items-center justify-center gap-2 ${BTN_GOLD_PRIMARY}`}
                >
                  <WhatsAppLogo />
                  <span>Escribir por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {currentView === 'admin' && (
          <div className="max-w-6xl mx-auto px-4 py-12">
            {!isAdminAuthenticated ? (
              <div className="max-w-md mx-auto bg-ore-card p-8 rounded-lg border border-white/10 shadow-2xl space-y-6">
                <div className="text-center space-y-2">
                  <Lock className="w-8 h-8 text-ore-gold mx-auto" />
                  <h2 className="font-serif text-2xl text-ore-cream">Acceso Administrador</h2>
                  <p className="text-xs text-ore-muted">Ingresá la clave de acceso para gestionar el catálogo.</p>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (adminPin === 'Francesca#230426') {
                      setIsAdminAuthenticated(true);
                      sessionStorage.setItem('ore_admin_auth', 'true');
                    } else {
                      alert('Clave incorrecta.');
                    }
                  }}
                  className="space-y-4"
                >
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={adminPin}
                      onChange={(e) => setAdminPin(e.target.value)}
                      placeholder="Clave de acceso"
                      className="w-full bg-ore-dark border border-white/10 rounded p-3 pr-16 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold uppercase tracking-wider text-ore-gold hover:underline cursor-pointer"
                    >
                      {showPassword ? 'Ocultar' : 'Ver'}
                    </button>
                  </div>

                  <button type="submit" className={`w-full py-3.5 rounded-none ${BTN_GOLD_PRIMARY}`}>
                    Ingresar al Panel
                  </button>
                </form>
              </div>
            ) : (
              <AdminDashboard
                categories={categories}
                materials={materials}
                fetchCategoriesAndMaterials={fetchCategoriesAndMaterials}
                fetchProductsFromSupabase={fetchProductsFromSupabase}
                products={products}
                onLogout={() => {
                  setIsAdminAuthenticated(false);
                  sessionStorage.removeItem('ore_admin_auth');
                  setAdminPin('');
                  navigateToView('home');
                }}
              />
            )}
          </div>
        )}
      </main>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      {showFloatingWhatsapp && (
        <a
          href="https://wa.me/5492613737159"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Consultar por WhatsApp"
          className="fixed bottom-5 right-5 z-30 w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <WhatsAppLogo className="w-6 h-6" />
        </a>
      )}

      {/* FOOTER */}
      <footer className="bg-ore-card border-t border-white/10 pt-14 pb-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-white/5 text-sm">
          <div className="space-y-3">
            <span className="font-serif text-2xl tracking-widest text-ore-cream font-semibold block">ORE JOYERÍA</span>
            <p className="text-xs text-ore-muted leading-relaxed">
              Joyas en Plata 925, Plata con Oro y Oro 18k. Elegancia, calidad y confianza en cada pieza.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-ore-gold font-semibold">Navegación</h4>
            <ul className="space-y-1.5 text-xs text-ore-muted">
              <li><button onClick={() => navigateToView('home')} className="hover:text-ore-gold transition cursor-pointer">Inicio</button></li>
              <li><button onClick={() => navigateToView('shop')} className="hover:text-ore-gold transition cursor-pointer">Tienda</button></li>
              <li><button onClick={() => navigateToView('gold')} className="hover:text-ore-gold transition cursor-pointer">Compramos Oro</button></li>
              <li><button onClick={() => navigateToView('about')} className="hover:text-ore-gold transition cursor-pointer">Nosotros</button></li>
              <li><button onClick={() => navigateToView('contact')} className="hover:text-ore-gold transition cursor-pointer">Contacto</button></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-ore-gold font-semibold">Canales</h4>
            <ul className="space-y-1.5 text-xs text-ore-muted">
              <li>
                <a href="https://wa.me/5492613737159" target="_blank" rel="noopener noreferrer" className="hover:text-ore-gold transition">
                  WhatsApp: +54 9 261 373-7159
                </a>
              </li>
              <li>
                <a href="mailto:orejoyeria23@gmail.com" className="hover:text-ore-gold transition">
                  orejoyeria23@gmail.com
                </a>
              </li>
              <li>
                <a href="https://instagram.com/ore.joyeria" target="_blank" rel="noopener noreferrer" className="hover:text-ore-gold transition">
                  Instagram: @ore.joyeria
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-ore-muted gap-2">
          <span>© {new Date().getFullYear()} ORE Joyería. Todos los derechos reservados.</span>
          <span>Mendoza, Argentina</span>
        </div>
      </footer>

      {/* CARRITO DESLIZABLE */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-ore-card h-full border-l border-white/10 flex flex-col justify-between p-6 shadow-2xl overflow-y-auto">
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="font-serif text-2xl text-ore-cream">Tu Carrito ({cartCount})</h3>
                <button
                  onClick={() => setCartOpen(false)}
                  aria-label="Cerrar carrito"
                  className="text-ore-muted hover:text-ore-gold p-1 transition cursor-pointer"
                >
                  <X size={22} />
                </button>
              </div>

              {cart.length === 0 ? (
                <div className="py-12 text-center space-y-4">
                  <ShoppingBag size={40} className="text-ore-muted mx-auto opacity-60" />
                  <p className="text-sm text-ore-muted">Tu carrito está vacío por el momento.</p>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      openStepCatalog();
                    }}
                    className={`${BTN_GOLD_PRIMARY} px-6 py-3 rounded-none`}
                  >
                    Explorar Joyas
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="max-h-56 overflow-y-auto space-y-3 pr-1 bg-ore-dark/50 p-2.5 rounded-lg border border-white/10">
                    {cart.map((item) => {
                      const isEarringOrAbridor = isEarringOrAbbridorItem(item);
                      const closureVal = getClosureValue(item);

                      return (
                        <div key={item.cartKey} className="flex gap-3.5 bg-ore-dark p-3 rounded-lg border border-white/5">
                          <div className="w-14 h-14 rounded border border-white/10 shrink-0 overflow-hidden bg-ore-card flex items-center justify-center">
                            {renderProductImage(item, 'w-full h-full object-cover')}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-serif text-sm text-ore-cream truncate">{item.name || item.title}</h4>
                              <button
                                onClick={() => removeFromCart(item.cartKey)}
                                aria-label="Eliminar producto"
                                className="text-red-400 hover:text-red-300 shrink-0 cursor-pointer"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>

                            <p className="text-xs text-ore-muted mt-0.5">
                              {isEarringOrAbridor
                                ? (closureVal ? `Cierre: ${closureVal}` : item.category || 'Aros / Abridores')
                                : (item.measure || item.size ? `Medida: ${item.measure || item.size}` : '')}
                            </p>

                            <div className="flex items-center justify-between mt-2.5">
                              <div className="flex items-center gap-2 border border-white/15 rounded px-2 py-0.5 text-xs">
                                <button
                                  onClick={() => updateQty(item.cartKey, -1)}
                                  className="text-ore-muted hover:text-ore-gold px-1 cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="font-mono">{item.qty}</span>
                                <button
                                  onClick={() => updateQty(item.cartKey, 1)}
                                  className="text-ore-muted hover:text-ore-gold px-1 cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                              <span className="text-sm font-semibold text-ore-gold">
                                ${Number(item.price * item.qty).toLocaleString('es-AR')}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    <div ref={cartItemsEndRef} />
                  </div>

                  {suggestedProducts.length > 0 && (
                    <div className="pt-3 border-t border-white/10 space-y-2.5">
                      <span className="text-xs uppercase tracking-wider text-ore-gold font-semibold block">
                        También te puede interesar
                      </span>
                      {suggestedProducts.map((sug) => (
                        <div
                          key={sug.id}
                          className="flex items-center justify-between gap-3 bg-ore-dark/70 p-2.5 rounded border border-white/5"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-10 h-10 rounded shrink-0 overflow-hidden bg-ore-card flex items-center justify-center">
                              {renderProductImage(sug, 'w-full h-full object-cover')}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-serif text-ore-cream truncate">{sug.name || sug.title}</p>
                              <p className="text-xs text-ore-gold font-semibold">
                                ${Number(sug.price || 0).toLocaleString('es-AR')}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => addToCart(sug, undefined, { openCart: false, showToast: true })}
                            className="bg-ore-gold/15 hover:bg-ore-gold text-ore-gold hover:text-ore-dark border border-ore-gold/40 p-1.5 rounded transition shrink-0 cursor-pointer"
                            title="Agregar al carrito"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-white/10 pt-4 mt-5 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-lg font-bold text-ore-gold">${cartTotal.toLocaleString('es-AR')}</span>
                </div>
                <div className="flex justify-between items-center text-xs text-ore-gold bg-ore-gold/10 px-3 py-2 rounded border border-ore-gold/25">
                  <span>Transferencia / Efectivo (-15%)</span>
                  <strong className="font-bold text-sm">${cartTotalWithTransfer.toLocaleString('es-AR')}</strong>
                </div>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    setPostalError('');
                    setMpStepOpen(false);
                    setCheckoutModalOpen(true);
                  }}
                  className={`w-full py-3.5 px-5 rounded-none flex items-center justify-center gap-2 ${BTN_GOLD_PRIMARY}`}
                >
                  <span>Iniciar compra</span>
                </button>

                {renderProtectedPurchaseNotice()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL DE GUÍA DE TALLES Y LARGOS */}
      {sizeModalOpen && selectedProduct && (() => {
        const catText = `${selectedProduct.category || ''} ${selectedProduct.name || ''}`.toLowerCase();
        const isEarringOrAbridorModal =
          isEarringOrAbbridorItem(selectedProduct) ||
          catText.includes('aro') ||
          catText.includes('abridor');

        if (isEarringOrAbridorModal) {
          const closureLabel = getClosureValue(selectedProduct) || 'Consultar disponibilidad';
          return (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
              onClick={() => setSizeModalOpen(false)}
            >
              <div
                className="w-full max-w-md my-auto bg-ore-card border border-ore-gold/50 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-5 relative text-sm"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => setSizeModalOpen(false)}
                  aria-label="Cerrar"
                  className="absolute top-4 right-4 text-ore-muted hover:text-ore-gold p-1 transition cursor-pointer"
                >
                  <X size={20} />
                </button>

                <div className="space-y-1">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-ore-gold font-semibold">
                    {selectedProduct.category || 'Aros / Abridores'}
                  </span>
                  <h3 className="font-serif text-2xl text-ore-cream">Tipo de Cierre</h3>
                </div>

                <div className="bg-ore-dark/90 border border-ore-gold/30 rounded-xl p-4 flex items-center justify-between gap-3">
                  <span className="text-xs uppercase tracking-wider text-ore-muted">Sistema de sujeción</span>
                  <strong className="font-serif text-base text-ore-gold">{closureLabel}</strong>
                </div>

                <button
                  type="button"
                  onClick={() => setSizeModalOpen(false)}
                  className={`w-full py-3 rounded-none ${BTN_GOLD_PRIMARY}`}
                >
                  Entendido
                </button>
              </div>
            </div>
          );
        }

        const isRingModal =
          catText.includes('anillo') ||
          catText.includes('alianza') ||
          catText.includes('solitario');

        const isBraceletModal =
          catText.includes('pulsera') ||
          catText.includes('esclava') ||
          catText.includes('brazalete');

        const isChainModal =
          catText.includes('cadena') ||
          catText.includes('gargantilla') ||
          catText.includes('collar');

        const guideTitle = isRingModal
          ? 'Guía de Talle para Anillos'
          : isBraceletModal
            ? 'Guía de Largos para Pulseras'
            : isChainModal
              ? 'Guía de Largos de Alta Joyería'
              : 'Guía de Medidas y Talles';

        const guideSubtitle = isRingModal
          ? 'Precisión en cada milímetro'
          : isBraceletModal
            ? 'Caída equilibrada y confort diario'
            : isChainModal
              ? 'Proporción y caída en el escote'
              : 'Asesoramiento ORE Joyería';

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={() => setSizeModalOpen(false)}
          >
            <div
              className="w-full max-w-lg my-auto bg-ore-card border border-ore-gold/50 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 relative text-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                aria-label="Cerrar guía de talles"
                className="absolute top-4 right-4 text-ore-muted hover:text-ore-gold p-1 transition cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="space-y-1 pr-6">
                <span className="text-[11px] uppercase tracking-[0.22em] text-ore-gold font-semibold">
                  {guideSubtitle}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ore-cream">{guideTitle}</h3>
              </div>

              {isChainModal && (
                <div className="space-y-3 text-xs sm:text-sm">
                  <p className="text-ore-cream/85 leading-relaxed">
                    En alta joyería, el largo de una cadena define cómo dialoga con el cuello, la clavícula y el corte de la prenda. Elegí el largo según la caída deseada:
                  </p>
                  <div className="bg-ore-dark/90 border border-white/10 rounded-xl p-4 space-y-3">
                    <div className="border-b border-white/5 pb-2.5">
                      <div className="flex justify-between text-ore-gold font-semibold">
                        <span>40 – 45 cm (Choker / Gargantilla)</span>
                        <span className="font-mono text-xs">Clásico</span>
                      </div>
                      <p className="text-ore-muted text-xs mt-1 leading-relaxed">
                        Se posa cerca de la base del cuello o sobre la clavícula. Ideal para cuellos abiertos, camisas desabotonadas o dijes delicados de presencia sutil.
                      </p>
                    </div>
                    <div className="border-b border-white/5 pb-2.5">
                      <div className="flex justify-between text-ore-gold font-semibold">
                        <span>50 – 55 cm (Largo Estándar)</span>
                        <span className="font-mono text-xs">Versátil</span>
                      </div>
                      <p className="text-ore-muted text-xs mt-1 leading-relaxed">
                        El largo más equilibrado y pedido en joyería fina: cae justo por debajo de la clavícula. Realza tanto piezas solas como colgantes medianos.
                      </p>
                    </div>
                    <div>
                      <div className="flex justify-between text-ore-gold font-semibold">
                        <span>60 cm o más (Largo / Matiné)</span>
                        <span className="font-mono text-xs">Editorial</span>
                      </div>
                      <p className="text-ore-muted text-xs mt-1 leading-relaxed">
                        Desciende hacia el centro del pecho. Aporta fluidez y distinción sobre prendas cerradas, tejidos finos o en superposición con cadenas más cortas.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {isRingModal && (
                <div className="space-y-3 text-xs sm:text-sm">
                  <p className="text-ore-cream/85 leading-relaxed">
                    Para conocer tu talle con exactitud, medí el <strong className="text-ore-gold font-semibold">diámetro interno</strong> (de borde a borde interior, sin contar el metal) de un anillo que ya te resulte cómodo en ese mismo dedo:
                  </p>
                  <div className="bg-ore-dark/90 border border-white/10 rounded-xl p-4 space-y-2.5 text-xs">
                    <p className="text-ore-gold font-semibold uppercase tracking-wider">Cómo tomar la medida en 3 pasos</p>
                    <p className="text-ore-cream/90 leading-relaxed">
                      <strong className="text-ore-gold">1.</strong> Apoyá el anillo sobre una regla o calibre milimetrado y medí únicamente el espacio vacío interior en milímetros (mm).
                    </p>
                    <p className="text-ore-cream/90 leading-relaxed">
                      <strong className="text-ore-gold">2.</strong> Evitá medir con hilo o cinta métrica blanda, ya que la tensión puede alterar el resultado.
                    </p>
                    <p className="text-ore-cream/90 leading-relaxed">
                      <strong className="text-ore-gold">3.</strong> Si dudás entre dos medidas o el anillo es ancho, elegí el talle superior para mayor comodidad.
                    </p>
                  </div>
                </div>
              )}

              {isBraceletModal && (
                <div className="space-y-3 text-xs sm:text-sm">
                  <p className="text-ore-cream/85 leading-relaxed">
                    El largo ideal de una pulsera depende del contorno de tu muñeca y de qué tan holgada quieras que caiga la pieza:
                  </p>
                  <div className="bg-ore-dark/90 border border-white/10 rounded-xl p-4 space-y-3">
                    <div className="border-b border-white/5 pb-2.5">
                      <div className="flex justify-between text-ore-gold font-semibold">
                        <span>16 – 17.5 cm (Ajuste ceñido / Muñeca fina)</span>
                      </div>
                      <p className="text-ore-muted text-xs mt-1 leading-relaxed">
                        Acompaña la muñeca sin desplazarse en exceso. Recomendado para eslabones finos, modelos delicados o uso cotidiano discreto.
                      </p>
                    </div>
                    <div className="border-b border-white/5 pb-2.5">
                      <div className="flex justify-between text-ore-gold font-semibold">
                        <span>18 – 19.5 cm (Caída clásica / Estándar)</span>
                      </div>
                      <p className="text-ore-muted text-xs mt-1 leading-relaxed">
                        Deja una holgura cómoda de 1 a 1.5 cm sobre el contorno de la muñeca, permitiendo movimiento natural sin apretar.
                      </p>
                    </div>
                    <div>
                      <div className="flex justify-between text-ore-gold font-semibold">
                        <span>20 – 22 cm (Holgada / Muñeca amplia)</span>
                      </div>
                      <p className="text-ore-muted text-xs mt-1 leading-relaxed">
                        Ideal para muñecas más anchas o para quienes prefieren una caída suelta y con mayor presencia.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {!isChainModal && !isRingModal && !isBraceletModal && (
                <p className="text-ore-cream/85 leading-relaxed text-xs sm:text-sm">
                  Si tenés dudas sobre la medida exacta de esta pieza, podés consultarnos con tu medida en milímetros o centímetros y te asesoramos sin cargo.
                </p>
              )}

              <p className="text-[11px] text-ore-muted leading-relaxed">
                ¿Seguís con dudas? Escribinos con la medida en mm o cm y nuestro equipo te asesora antes de confirmar.
              </p>

              <button
                type="button"
                onClick={() => setSizeModalOpen(false)}
                className={`w-full py-3 rounded-none ${BTN_GOLD_PRIMARY}`}
              >
                Entendido
              </button>
            </div>
          </div>
        );
      })()}
      {/* MODAL DE CHECKOUT Y ENVÍO */}
      {checkoutModalOpen && (() => {
        const cpClean = (postalCode || '').replace(/\D/g, '');
        const hasValidPostalCode = cpClean.length >= 4;
        const envioInfo = calcularEnvioAndreani(postalCode, deliveryType, cartTotal);
        const costoEnvioActual = envioInfo.calculado ? envioInfo.costo : 0;
        const valorFinalConEnvio = cartTotal + costoEnvioActual;
        const descuentoAhorro = Math.round(cartTotal * 0.15);
        const valorFinalConDescuentoYEnvio = Math.max(cartTotal - descuentoAhorro, 0) + costoEnvioActual;
        const formReady = hasValidPostalCode && isMpFormComplete(envioInfo);

        const handleTransferWhatsApp = (e) => {
          e.preventDefault();
          if (!hasValidPostalCode) {
            setPostalError('Indicá tu código postal (mínimo 4 dígitos) para calcular el envío y continuar.');
            return;
          }
          setPostalError('');

          const itemsText = cart.map((item) => {
            const isEarringOrAbridor = isEarringOrAbbridorItem(item);
            const detail = !isEarringOrAbridor && (item.measure || item.size)
              ? ` | Medida: ${item.measure || item.size}`
              : '';
            return `• ${item.qty}x ${item.name || item.title} (Código ORE-${String(item.id).padStart(4, '0')})${detail} - $${Number(item.price * item.qty).toLocaleString('es-AR')}`;
          });

          const message = [
            'Hola ORE Joyería! Quiero realizar el siguiente pedido abonando por *Transferencia / Efectivo (15% OFF)*:',
            '',
            ...itemsText,
            '',
            `*Envío (${envioInfo.zona}):* $${Number(costoEnvioActual).toLocaleString('es-AR')}`,
            `*Descuento:* -$${descuentoAhorro.toLocaleString('es-AR')}`,
            `*Valor Final:* $${valorFinalConDescuentoYEnvio.toLocaleString('es-AR')}`
          ].join('\n');

          window.open(`https://wa.me/5492613737159?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
        };

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={() => setCheckoutModalOpen(false)}
          >
            <div
              className="w-full max-w-lg my-auto bg-ore-card border border-ore-gold/40 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-4 relative text-xs sm:text-sm"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setCheckoutModalOpen(false)}
                aria-label="Cerrar checkout"
                className="absolute top-4 right-4 text-ore-muted hover:text-ore-gold p-1 transition cursor-pointer"
              >
                <X size={20} />
              </button>

              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-ore-gold font-semibold">Finalizar Compra</span>
                <h3 className="font-serif text-2xl text-ore-cream mt-0.5">Resumen y Envío</h3>
              </div>

              <div className="space-y-2 max-h-36 overflow-y-auto bg-ore-dark p-3.5 rounded-lg border border-white/10 text-xs">
                {cart.map((item) => {
                  const isEarringOrAbridor = isEarringOrAbbridorItem(item);
                  const closureVal = getClosureValue(item);
                  return (
                    <div key={item.cartKey} className="flex justify-between gap-2 text-ore-cream">
                      <span>
                        {item.qty}x {item.name || item.title} (ORE-{String(item.id).padStart(4, '0')})
                        {isEarringOrAbridor
                          ? (closureVal ? ` • Cierre: ${closureVal}` : '')
                          : ((item.measure || item.size) ? ` • Medida: ${item.measure || item.size}` : '')}
                      </span>
                      <span className="text-ore-gold font-semibold shrink-0">
                        ${Number(item.price * item.qty).toLocaleString('es-AR')}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Código Postal *</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={8}
                    placeholder="Ej: 5500"
                    value={postalCode}
                    onChange={(e) => {
                      setPostalCode(e.target.value.replace(/\D/g, ''));
                      if (postalError) setPostalError('');
                    }}
                    className={`w-full bg-ore-dark border rounded p-2.5 text-sm text-ore-cream focus:outline-none ${
                      postalError ? 'border-red-400 focus:border-red-400' : 'border-white/15 focus:border-ore-gold'
                    }`}
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-ore-muted mb-1">Modalidad de Entrega</label>
                  <select
                    value={deliveryType}
                    onChange={(e) => setDeliveryType(e.target.value)}
                    className="w-full bg-ore-dark border border-white/15 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold cursor-pointer"
                  >
                    <option value="domicilio">Envío a Domicilio</option>
                    <option value="sucursal">
                      {envioInfo.esMendoza ? 'Retiro en ORE (Gratis)' : 'Sucursal Andreani'}
                    </option>
                  </select>
                </div>
              </div>

              {mpStepOpen && (
                <div className="bg-ore-dark/90 border border-ore-gold/45 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-ore-gold font-bold">
                      Datos de envío y contacto
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMpStepOpen(false);
                        setPostalError('');
                      }}
                      className="text-[11px] text-ore-muted hover:text-ore-cream underline cursor-pointer"
                    >
                      Volver
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-ore-muted mb-1">Nombre y Apellido *</label>
                      <input
                        type="text"
                        placeholder="Ej: María Pérez"
                        value={customerData.name}
                        onChange={(e) => {
                          const soloLetras = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s']/g, '');
                          setCustomerData({ ...customerData, name: soloLetras });
                        }}
                        className="w-full bg-ore-card border border-white/15 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-ore-muted mb-1">Teléfono / WhatsApp *</label>
                      <input
                        type="tel"
                        inputMode="numeric"
                        placeholder="Ej: 2613737159"
                        value={customerData.phone}
                        onChange={(e) => {
                          const soloNumeros = e.target.value.replace(/\D/g, '');
                          setCustomerData({ ...customerData, phone: soloNumeros });
                        }}
                        className="w-full bg-ore-card border border-white/15 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-ore-muted mb-1">Provincia *</label>
                      <select
                        value={customerData.province}
                        onChange={(e) =>
                          setCustomerData({
                            ...customerData,
                            province: e.target.value,
                            locality: '',
                            city: ''
                          })
                        }
                        className="w-full bg-ore-card border border-white/15 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold cursor-pointer"
                      >
                        <option value="">Seleccioná una provincia</option>
                        {Object.keys(PROVINCIAS_LOCALIDADES_AR).map((prov) => (
                          <option key={prov} value={prov}>
                            {prov}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-ore-muted mb-1">
                        {deliveryType === 'sucursal' && !envioInfo.esMendoza ? 'Localidad (Sucursal) *' : 'Localidad *'}
                      </label>
                      <select
                        disabled={!customerData.province}
                        value={customerData.locality}
                        onChange={(e) =>
                          setCustomerData({
                            ...customerData,
                            locality: e.target.value,
                            city: e.target.value
                          })
                        }
                        className={`w-full bg-ore-card border border-white/15 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold ${
                          !customerData.province ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                        }`}
                      >
                        <option value="">
                          {customerData.province ? 'Seleccioná una localidad' : 'Primero elegí provincia'}
                        </option>
                        {(PROVINCIAS_LOCALIDADES_AR[customerData.province] || []).map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {(envioInfo.esMendoza || deliveryType === 'domicilio') && (
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-ore-muted mb-1">Dirección exacta *</label>
                      <input
                        type="text"
                        placeholder="Calle, número, piso/depto"
                        value={customerData.address}
                        onChange={(e) => setCustomerData({ ...customerData, address: e.target.value })}
                        className="w-full bg-ore-card border border-white/15 rounded p-2.5 text-sm text-ore-cream focus:outline-none focus:border-ore-gold"
                      />
                    </div>
                  )}
            
                </div>
              )}

              {postalError && (
              
                <p className="text-xs text-red-400 font-medium bg-red-950/40 border border-red-400/40 rounded px-3 py-2">
                  {postalError}
                </p>
              )}

              <div className="bg-ore-dark/80 p-4 rounded-lg border border-white/10 space-y-2 text-xs sm:text-sm">
                <p className="text-xs text-ore-muted">{envioInfo.zona}</p>
                <div className="flex justify-between text-ore-cream pt-1">
                  <span>Valor real:</span>
                  <strong>${cartTotal.toLocaleString('es-AR')}</strong>
                </div>
                <div className="flex justify-between text-ore-cream">
                  <span>Envío:</span>
                  <strong>{hasValidPostalCode ? `$${Number(costoEnvioActual).toLocaleString('es-AR')}` : 'A calcular con CP'}</strong>
                </div>
                <div className="flex justify-between text-ore-gold text-sm sm:text-base font-bold border-t border-white/10 pt-2">
                  <span>Valor final (Tarjeta / MP):</span>
                  <span>{hasValidPostalCode ? `$${valorFinalConEnvio.toLocaleString('es-AR')}` : 'Ingresá tu CP'}</span>
                </div>
                <div className="flex justify-between text-emerald-300 text-xs sm:text-sm font-semibold">
                  <span>Valor Por Transferencia (-${descuentoAhorro.toLocaleString('es-AR')}):</span>
                  <span>{hasValidPostalCode ? `$${valorFinalConDescuentoYEnvio.toLocaleString('es-AR')}` : 'Ingresá tu CP'}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-1">
                {!mpStepOpen ? (
                  <button
                    type="button"
                    disabled={!hasValidPostalCode}
                    onClick={() => {
                      if (!hasValidPostalCode) {
                        setPostalError('Indicá tu código postal (mínimo 4 dígitos) para calcular el envío y continuar.');
                        return;
                      }
                      setPostalError('');
                      setMpStepOpen(true);
                    }}
                    aria-disabled={!hasValidPostalCode}
                    className={`w-full py-3.5 px-5 rounded-none flex items-center justify-center gap-2.5 ${
                      hasValidPostalCode
                        ? BTN_GOLD_PRIMARY
                        : 'bg-white/10 text-ore-muted border border-white/15 font-serif uppercase text-xs tracking-[0.18em] font-semibold cursor-not-allowed'
                    }`}
                  >
                    <span>Finalizar compra</span>
                  </button>
                ) : (
                  formReady && (
                    <button
                      type="button"
                      disabled={mpLoading}
                      onClick={() => handleMercadoPagoDirectPay(cpClean, hasValidPostalCode, costoEnvioActual, envioInfo)}
                      aria-disabled={mpLoading}
                      className={`w-full py-3.5 px-5 rounded-none flex items-center justify-center gap-2.5 ${
                        !mpLoading
                          ? BTN_GOLD_PRIMARY
                          : 'bg-white/10 text-ore-muted border border-white/15 font-serif uppercase text-xs tracking-[0.18em] font-semibold cursor-not-allowed'
                      }`}
                    >
                      <span>{mpLoading ? 'Redirigiendo...' : 'Pagar'}</span>
                      <MercadoPagoLogo />
                    </button>
                  )
                )}

                {!mpStepOpen && (
                  <button
                    type="button"
                    onClick={handleTransferWhatsApp}
                    aria-disabled={!hasValidPostalCode}
                    className={`w-full py-3.5 px-5 rounded-none flex items-center justify-center gap-2.5 ${
                      hasValidPostalCode
                        ? BTN_GOLD_OUTLINE
                        : 'bg-black/25 text-ore-muted border border-white/15 font-serif uppercase text-xs tracking-[0.18em] font-semibold cursor-not-allowed'
                    }`}
                  >
                    <span>Transferencia</span>
                    <WhatsAppLogo className="w-4 h-4 text-emerald-400" />
                  </button>
                )}
              </div>

              {renderProtectedPurchaseNotice()}
            </div>
          </div>
        );
      })()}

      {/* MODAL DE AGRADECIMIENTO AL VOLVER DE MERCADO PAGO */}
      {thankYouOrder && (() => {
        const itemsLines = (thankYouOrder.items || []).map((item) => {
          const detail = item.closure
            ? ` | Cierre: ${item.closure}`
            : item.measure
              ? ` | Medida: ${item.measure}`
              : '';
          return `• ${item.qty}x ${item.name} (ORE-${String(item.id).padStart(4, '0')})${detail} - $${Number(item.price * item.qty).toLocaleString('es-AR')}`;
        });

        const waVoucherMessage = [
          `¡Hola ORE Joyería! Ya realicé mi pago por Mercado Pago. Adjunto comprobante y detalle de mi pedido *${thankYouOrder.order_code}*:`,
          '',
          `*Cliente:* ${thankYouOrder.customer_name} (${thankYouOrder.customer_phone})`,
          `*Modalidad:* ${thankYouOrder.shipping_label}`,
          `*Destino:* ${thankYouOrder.customer_address} (CP ${thankYouOrder.postal_code})`,
          '',
          '*Productos comprados:*',
          ...itemsLines,
          '',
          `*Envío:* $${Number(thankYouOrder.shipping_cost || 0).toLocaleString('es-AR')}`,
          `*Valor Final:* $${Number(thankYouOrder.total || 0).toLocaleString('es-AR')}`
        ].join('\n');

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center min-h-screen bg-black/85 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={() => setThankYouOrder(null)}
          >
            <div
              className="w-full max-w-lg my-auto bg-ore-card border border-ore-gold/60 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 relative text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <CheckCircle size={48} className="text-emerald-400 mx-auto" />

              <div className="space-y-1.5">
                <span className="text-xs uppercase tracking-[0.22em] text-ore-gold font-semibold">
                  Pedido {thankYouOrder.order_code}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-ore-cream">
                  ¡Gracias por tu compra, {thankYouOrder.customer_name}!
                </h3>
                <p className="text-xs sm:text-sm text-ore-muted leading-relaxed">
                  Tu pago fue procesado. Tocá debajo para enviarnos tu comprobante por WhatsApp con el detalle listo.
                </p>
              </div>

              <div className="bg-ore-dark/90 border border-white/10 rounded-xl p-4 text-left space-y-2 text-xs">
                {(thankYouOrder.items || []).map((item, idx) => (
                  <div key={idx} className="flex justify-between gap-2 text-ore-cream">
                    <span>{item.qty}x {item.name} (ORE-{String(item.id).padStart(4, '0')})</span>
                    <span className="text-ore-gold font-semibold">${Number(item.price * item.qty).toLocaleString('es-AR')}</span>
                  </div>
                ))}
                <div className="border-t border-white/10 pt-2 flex justify-between text-ore-muted">
                  <span>{thankYouOrder.shipping_label}</span>
                  <span>${Number(thankYouOrder.shipping_cost || 0).toLocaleString('es-AR')}</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between text-ore-gold font-bold text-sm">
                  <span>Valor Final:</span>
                  <span>${Number(thankYouOrder.total || 0).toLocaleString('es-AR')}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={`https://wa.me/5492613737159?text=${encodeURIComponent(waVoucherMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 px-6 rounded-none inline-flex items-center justify-center gap-2.5 ${BTN_GOLD_PRIMARY}`}
                >
                  <WhatsAppLogo />
                  <span>Enviar comprobante</span>
                </a>

                <button
                  type="button"
                  onClick={() => setThankYouOrder(null)}
                  className="text-xs text-ore-muted hover:text-ore-cream uppercase tracking-wider py-1 cursor-pointer"
                >
                  Volver a la tienda
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}