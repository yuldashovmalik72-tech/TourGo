"use client"
import React, { useEffect, useRef } from 'react'

export default  function SalesSwiper() {
    const canvasRef = useRef(null)

    useEffect(() => {
        // inject keyframe
        const style = document.createElement('style')
        style.textContent = `
      @keyframes charIn {
        from { opacity:0; transform:translateY(8px); }
        to   { opacity:1; transform:translateY(0); }
      }
      .sw-char { display:inline-block; opacity:0; }
    `
        document.head.appendChild(style)

        // ── TYPEWRITER ──────────────────────────────────────────
        function type(el, text, delay, speed = 55) {
            return new Promise(res => {
                setTimeout(() => {
                    el.innerHTML = ''
                        ;[...text].forEach((ch, i) => {
                            const s = document.createElement('span')
                            s.className = 'sw-char'
                            s.textContent = ch === ' ' ? '\u00A0' : ch
                            s.style.animation = `charIn 0.25s ease ${i * speed}ms forwards`
                            el.appendChild(s)
                        })
                    setTimeout(res, text.length * speed + 200)
                }, delay)
            })
        }

        ; (async () => {
            setTimeout(() => {
                const ey = document.getElementById('sw-ey')
                if (ey) ey.style.color = 'rgba(160,220,130,0.85)'
            }, 300)

            await type(document.getElementById('sw-t1'), 'Visit Now —', 700)
            await type(document.getElementById('sw-t2'), 'Save Money', 50)

            setTimeout(() => {
                const dv = document.getElementById('sw-dv')
                if (dv) dv.style.opacity = '1'
            }, 100)
            setTimeout(() => {
                const sb = document.getElementById('sw-sb')
                if (sb) sb.style.color = 'rgba(244,249,240,0.5)'
            }, 400)
            setTimeout(() => {
                const bt = document.getElementById('sw-bt')
                if (bt) bt.style.opacity = '1'
            }, 700)
            setTimeout(() => { document.getElementById('sw-s0').style.opacity = '1' }, 900)
            setTimeout(() => { document.getElementById('sw-s1').style.opacity = '1' }, 1100)
            setTimeout(() => { document.getElementById('sw-s2').style.opacity = '1' }, 1300)
        })()

        // ── PLANES ──────────────────────────────────────────────
        const cv = canvasRef.current
        if (!cv) return
        const ctx = cv.getContext('2d')

        const resize = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight }
        resize()
        window.addEventListener('resize', resize)

        function inSafe(x, y) {
            const w = cv.width, h = cv.height
            const rx = w * 0.36, ry = h * 0.30
            const dx = (x - w / 2) / rx
            const dy = (y - h / 2) / ry
            return dx * dx + dy * dy < 1
        }

        class Plane {
            constructor() { this.init() }

            init() {
                const w = cv.width, h = cv.height
                const side = Math.floor(Math.random() * 4)
                if (side === 0) { this.x = Math.random() * w; this.y = -15 }
                else if (side === 1) { this.x = w + 15; this.y = Math.random() * h }
                else if (side === 2) { this.x = Math.random() * w; this.y = h + 15 }
                else { this.x = -15; this.y = Math.random() * h }

                let tx, ty, tries = 0
                do {
                    const angle = Math.random() * Math.PI * 2
                    const r = 0.38 + Math.random() * 0.12
                    tx = w / 2 + Math.cos(angle) * w * r
                    ty = h / 2 + Math.sin(angle) * h * r
                    tries++
                } while (inSafe(tx, ty) && tries < 20)

                const a = Math.atan2(ty - this.y, tx - this.x)
                const sp = 0.5 + Math.random() * 0.5
                this.vx = Math.cos(a) * sp
                this.vy = Math.sin(a) * sp
                this.size = 5 + Math.random() * 4
                this.trail = []
                this.maxTrail = 80 + Math.random() * 80
                this.alpha = 0.5 + Math.random() * 0.4
            }

            update() {
                const nx = this.x + this.vx
                const ny = this.y + this.vy
                if (inSafe(nx, ny)) {
                    const w = cv.width, h = cv.height
                    const dx = this.x - w / 2
                    const dy = this.y - h / 2
                    const len = Math.sqrt(dx * dx + dy * dy) || 1
                    const sp = Math.sqrt(this.vx * this.vx + this.vy * this.vy)
                    this.vx = (dx / len) * sp
                    this.vy = (dy / len) * sp
                }
                this.trail.push({ x: this.x, y: this.y })
                if (this.trail.length > this.maxTrail) this.trail.shift()
                this.x += this.vx
                this.y += this.vy
                const w = cv.width, h = cv.height
                if (this.x < -40 || this.x > w + 40 || this.y < -40 || this.y > h + 40) this.init()
            }

            draw() {
                for (let i = 1; i < this.trail.length; i++) {
                    const t = i / this.trail.length
                    ctx.beginPath()
                    ctx.moveTo(this.trail[i - 1].x, this.trail[i - 1].y)
                    ctx.lineTo(this.trail[i].x, this.trail[i].y)
                    ctx.strokeStyle = `rgba(74,222,128,${t * 0.55 * this.alpha})`
                    ctx.lineWidth = 0.9
                    ctx.stroke()
                }
                const angle = Math.atan2(this.vy, this.vx)
                ctx.save()
                ctx.translate(this.x, this.y)
                ctx.rotate(angle)
                ctx.globalAlpha = this.alpha
                ctx.fillStyle = '#fff'
                ctx.beginPath()
                ctx.moveTo(this.size, 0)
                ctx.lineTo(-this.size * .65, this.size * .38)
                ctx.lineTo(-this.size * .28, 0)
                ctx.lineTo(-this.size * .65, -this.size * .38)
                ctx.closePath()
                ctx.fill()
                ctx.beginPath()
                ctx.moveTo(this.size * .1, 0)
                ctx.lineTo(-this.size * .35, this.size * .72)
                ctx.lineTo(-this.size * .6, this.size * .6)
                ctx.lineTo(-this.size * .1, 0)
                ctx.closePath()
                ctx.fill()
                ctx.beginPath()
                ctx.moveTo(this.size * .1, 0)
                ctx.lineTo(-this.size * .35, -this.size * .72)
                ctx.lineTo(-this.size * .6, -this.size * .6)
                ctx.lineTo(-this.size * .1, 0)
                ctx.closePath()
                ctx.fill()
                ctx.restore()
                ctx.globalAlpha = 1
            }
        }

        const planes = Array.from({ length: 10 }, () => new Plane())
        let raf
        const loop = () => {
            ctx.clearRect(0, 0, cv.width, cv.height)
            planes.forEach(p => { p.update(); p.draw() })
            raf = requestAnimationFrame(loop)
        }
        const timer = setTimeout(loop, 1800)

        return () => {
            clearTimeout(timer)
            cancelAnimationFrame(raf)
            window.removeEventListener('resize', resize)
            style.remove()
        }
    }, [])

    const statStyle = {
        textAlign: 'center',
        opacity: 0,
        transition: 'opacity 0.7s',
    }

    return (
        <section
            style={{
                position: 'relative',
                width: '100%',
                height: '100vh',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#071a0e',
                fontFamily: "'Jost', sans-serif",
            }}
        >
            {/* Background video */}
            <video
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.38 }}
                autoPlay muted loop playsInline
            >
                <source src="/videos/nature-travel.mp4" type="video/mp4" />
            </video>

            {/* Overlay */}
            <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to bottom, rgba(4,14,7,0.15) 0%, rgba(4,14,7,0.85) 100%)',
            }} />

            {/* Plane canvas */}
            <canvas
                ref={canvasRef}
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 2, pointerEvents: 'none' }}
            />

            {/* Center content */}
            <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', width: '100%', padding: '0 24px' }}>

                <p
                    id="sw-ey"
                    style={{
                        fontWeight: 300, fontSize: 10, letterSpacing: 6,
                        textTransform: 'uppercase', color: 'rgba(160,220,130,0)',
                        marginBottom: 20, transition: 'color 0.8s',
                    }}
                >
                    Exclusive Deals — Limited Time
                </p>

                <div style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontWeight: 300, lineHeight: 1.05, color: '#f4f9f0',
                    fontSize: 'clamp(3rem, 8vw, 5.5rem)',
                }}>
                    <div id="sw-t1" style={{ minHeight: '1.1em' }} />
                    <div style={{ minHeight: '1.1em' }}>
                        <em id="sw-t2" style={{ fontStyle: 'italic', color: '#7dcc85' }} />
                    </div>
                </div>

                <div
                    id="sw-dv"
                    style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        gap: 12, margin: '20px 0', opacity: 0, transition: 'opacity 0.7s',
                    }}
                >
                    <span style={{ display: 'block', width: 44, height: 0.5, background: 'rgba(125,204,133,0.4)' }} />
                    <span style={{ color: 'rgba(125,204,133,0.65)', fontSize: 12 }}>✦</span>
                    <span style={{ display: 'block', width: 44, height: 0.5, background: 'rgba(125,204,133,0.4)' }} />
                </div>

                <p
                    id="sw-sb"
                    style={{
                        fontWeight: 300, fontSize: 12, letterSpacing: 3,
                        textTransform: 'uppercase', color: 'rgba(244,249,240,0)',
                        marginBottom: 32, transition: 'color 0.8s',
                    }}
                >
                    The best prices, crafted just for you
                </p>

                <button
                    id="sw-bt"
                    style={{
                        fontFamily: "'Jost', sans-serif", fontSize: 10, letterSpacing: 4,
                        textTransform: 'uppercase', color: '#071a0e', background: '#7dcc85',
                        border: 'none', padding: '14px 52px', cursor: 'pointer',
                        borderRadius: 1, opacity: 0, transition: 'opacity 0.7s, background 0.2s',
                    }}
                    onMouseOver={e => e.currentTarget.style.background = '#a0e0a8'}
                    onMouseOut={e => e.currentTarget.style.background = '#7dcc85'}
                >
                    Start Your Journey →
                </button>
            </div>

            {/* Bottom stats */}
            <div style={{
                position: 'absolute', bottom: 28, left: 0, right: 0,
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                gap: 36, zIndex: 10,
            }}>
                {[
                    ['sw-s0', '50+', 'Destinations'],
                    ['sw-s1', '30%', 'Off'],
                    ['sw-s2', '5★', 'Service'],
                ].map(([id, num, lbl], i) => (
                    <React.Fragment key={id}>
                        {i > 0 && <div style={{ width: 0.5, height: 28, background: 'rgba(125,204,133,0.2)' }} />}
                        <div id={id} style={statStyle}>
                            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: '#a0e0a8' }}>{num}</div>
                            <div style={{ fontSize: 8, letterSpacing: 2.5, textTransform: 'uppercase', color: 'rgba(244,249,240,0.38)', marginTop: 3 }}>{lbl}</div>
                        </div>
                    </React.Fragment>
                ))}
            </div>
        </section>
    )
}