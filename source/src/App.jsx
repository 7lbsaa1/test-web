import React, { useEffect, useRef, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import gsap from 'gsap'
import 'swiper/css'
import 'swiper/css/pagination'

const PLAYERS = [
  {
    id: 1,
    name: 'ليونيل ميسي',
    nick: 'البرغوث',
    team: 'الأرجنتين · برشلونة',
    chips: ['رقم 10', '8 كرات ذهبية', 'كأس العالم 2022'],
    img: 'p1-messi.webp',
    grad: 'from-sky-400/40 via-transparent to-blue-950/80',
    glow: '#38bdf8',
    floats: ['⚽', '🏆', '⭐', '🥅', '🔟'],
  },
  {
    id: 2,
    name: 'كريستيانو رونالدو',
    nick: 'الدون',
    team: 'البرتغال · النصر',
    chips: ['رقم 7', '5 كرات ذهبية', 'يورو 2016'],
    img: 'p2-ronaldo.webp',
    grad: 'from-rose-500/40 via-transparent to-red-950/80',
    glow: '#fb7185',
    floats: ['⚽', '🏆', '💪', '🥅', '🔥'],
  },
  {
    id: 3,
    name: 'محمد صلاح',
    nick: 'الفرعون',
    team: 'مصر · ليفربول',
    chips: ['رقم 11', 'دوري الأبطال 2019', 'فخر العرب'],
    img: 'p3-salah.webp',
    grad: 'from-red-500/40 via-transparent to-amber-950/80',
    glow: '#fbbf24',
    floats: ['⚽', '👑', '⭐', '🎯', '🔥'],
  },
  {
    id: 4,
    name: 'بيليه',
    nick: 'الملك',
    team: 'البرازيل · سانتوس',
    chips: ['رقم 10', '3 كؤوس عالم', 'أسطورة القرن'],
    img: 'p4-pele.webp',
    grad: 'from-yellow-400/40 via-transparent to-green-950/80',
    glow: '#facc15',
    floats: ['⚽', '🏆', '👑', '🥅', '⭐'],
  },
  {
    id: 5,
    name: 'دييجو مارادونا',
    nick: 'الفتى الذهبي',
    team: 'الأرجنتين · نابولي',
    chips: ['رقم 10', 'كأس العالم 1986', 'هدف القرن'],
    img: 'p5-maradona.webp',
    grad: 'from-cyan-400/40 via-transparent to-blue-950/80',
    glow: '#22d3ee',
    floats: ['⚽', '🏆', '✨', '🎯', '🔟'],
  },
  {
    id: 6,
    name: 'رونالدينيو',
    nick: 'الساحر',
    team: 'البرازيل · برشلونة',
    chips: ['رقم 10', 'كرة ذهبية 2005', 'دوري الأبطال 2006'],
    img: 'p6-ronaldinho.webp',
    grad: 'from-fuchsia-500/40 via-transparent to-indigo-950/80',
    glow: '#e879f9',
    floats: ['⚽', '😄', '⭐', '🎩', '🥅'],
  },
]

const AR_NUMS = ['١', '٢', '٣', '٤', '٥', '٦']

function Floaters({ items, seed }) {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      ref.current.querySelectorAll('.float-el').forEach((el, i) => {
        gsap.to(el, {
          y: gsap.utils.random(-34, 34),
          x: gsap.utils.random(-24, 24),
          rotation: gsap.utils.random(-25, 25),
          duration: gsap.utils.random(2.4, 4.2),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.25,
        })
      })
      ref.current.querySelectorAll('.bokeh').forEach((el, i) => {
        gsap.to(el, {
          y: gsap.utils.random(-60, 60),
          x: gsap.utils.random(-40, 40),
          scale: gsap.utils.random(0.85, 1.25),
          duration: gsap.utils.random(6, 10),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 1.3,
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [seed])

  const spots = [
    { top: '12%', right: '8%' },
    { top: '22%', left: '6%' },
    { top: '45%', right: '4%' },
    { top: '58%', left: '8%' },
    { top: '8%', left: '38%' },
  ]
  const bokehSpots = [
    { top: '15%', left: '12%', size: 130 },
    { top: '55%', right: '6%', size: 100 },
    { bottom: '18%', left: '18%', size: 80 },
  ]
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {bokehSpots.map((b, i) => (
        <span
          key={`b${i}`}
          className="bokeh"
          style={{
            ...b,
            width: b.size,
            height: b.size,
            position: 'absolute',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.16)',
            filter: 'blur(28px)',
            mixBlendMode: 'screen',
            pointerEvents: 'none',
          }}
        />
      ))}
      {items.map((it, i) => (
        <span
          key={i}
          className="float-el"
          style={{ ...spots[i % spots.length], fontSize: `${26 + ((i * 13) % 20)}px`, opacity: 0.92 }}
        >
          {it}
        </span>
      ))}
    </div>
  )
}

function World({ player, active }) {
  const contentRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.anim-in',
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' },
      )
      gsap.fromTo(
        '.anim-img',
        { scale: 1.14, opacity: 0.4 },
        { scale: 1, opacity: 1, duration: 1.6, ease: 'power2.out' },
      )
    }, contentRef)
    return () => ctx.revert()
  }, [active])

  return (
    <div ref={contentRef} className="relative h-full w-full overflow-hidden">
      <img
        src={player.img}
        alt={player.name}
        className="anim-img kenburns absolute inset-0 h-full w-full object-cover"
        draggable="false"
        data-swiper-parallax="22%"
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${player.grad}`} />
      <div
        className="absolute inset-0"
        style={{ background: `radial-gradient(ellipse at 50% 30%, ${player.glow}26, transparent 60%)` }}
      />
      <Floaters items={player.floats} seed={player.id} />

      {/* cinematic vignette + grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.42) 100%)' }}
      />
      <div className="grain absolute inset-0 pointer-events-none" />

      <div
        className="absolute inset-x-0 bottom-0 pb-24 px-6 text-white"
        data-swiper-parallax="38%"
      >
        <p className="anim-in text-lg font-bold opacity-90" style={{ color: player.glow }}>
          {player.nick}
        </p>
        <h2 className="anim-in world-name text-5xl font-black leading-tight mt-1">{player.name}</h2>
        <p className="anim-in text-base font-bold opacity-85 mt-1">{player.team}</p>
        <div className="anim-in flex flex-wrap gap-2 mt-4">
          {player.chips.map((c) => (
            <span key={c} className="stat-chip rounded-full px-3 py-1 text-xs font-bold text-white">
              {c}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [active, setActive] = useState(0)
  const [showHint, setShowHint] = useState(true)

  return (
    <div className="relative h-full w-full font-cairo text-white">
      {/* header */}
      <div className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-5 pt-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">⚽</span>
          <h1 className="text-xl font-black world-name">نجوم الكورة</h1>
        </div>
        <span className="stat-chip rounded-full px-3 py-1 text-sm font-bold">
          {AR_NUMS[active]} / ٦
        </span>
      </div>

      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        parallax={true}
        speed={750}
        grabCursor={true}
        onSlideChange={(s) => {
          setActive(s.activeIndex)
          setShowHint(false)
        }}
        className="h-full"
      >
        {PLAYERS.map((p, i) => (
          <SwiperSlide key={p.id}>
            <World player={p} active={i === active} />
          </SwiperSlide>
        ))}
      </Swiper>

      {showHint && (
        <div className="swipe-hint absolute bottom-12 inset-x-0 z-20 flex justify-center">
          <span className="stat-chip rounded-full px-4 py-2 text-sm font-bold">
            اسحب يمين وشمال 👆
          </span>
        </div>
      )}
    </div>
  )
}
