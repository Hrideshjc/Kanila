import { useEffect, useState } from "react";
import { FiPhone, FiChevronRight } from "react-icons/fi";
import IMG_BG from "../assets/h1-bg01 (1).jpg";
import IMG_LOGO from "../assets/creative.png";
import IMG_BANNER1 from "../assets/banner1.jpg";
import IMG_BANNER2 from "../assets/banner2.jpg";
import IMG_HEART from "../assets/h1-heart.png";
import IMG_PLANE from "../assets/planleft2.png";
import IMG_AIRPLANE from "../assets/airplane.png";


function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let frame = null;
    const fn = () => {
      const nextY = window.scrollY;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setY(nextY);
        frame = null;
      });
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => {
      window.removeEventListener("scroll", fn);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);
  return y;
}

function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}

/*  NavBar  */
function NavBar({ scrolled, width }) {
  const navLinks = [
    { label: "Home",        target: "home", active: true,  caret: true },
    { label: "Pages",       target: "home", active: false, caret: true },
    { label: "Destinations",target: "tours", active: false, caret: true },
    { label: "Tours",       target: "tours", active: false, caret: true },
    { label: "Blog",        target: "testimonials", active: false, caret: true },
    { label: "Contact Us",  target: "contact", active: false, caret: false },
  ];
  const isPhone = width < 760;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled ? "rgba(8,22,14,0.78)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
      transition: "background 0.35s ease, backdrop-filter 0.35s ease",
    }}>
      {/* Row */}
      <div style={{
        maxWidth: 1320, margin: "0 auto",
        padding: isPhone ? "0 16px" : "0 48px", height: isPhone ? 60 : 84,
        display: "flex", alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:16, cursor:"pointer" }}>
          <img src={IMG_LOGO} alt="Kanila logo" style={{ height:isPhone ? 80 : 152, width:"auto", display:"block" }} />
        </div>

        {/* Links */}
        <div style={{ display:isPhone ? "none" : "flex", alignItems:"center", gap: isPhone ? 18 : 32 }}>
          {navLinks.map(({ label, target, active, caret }) => (
            <a key={label} href={`#${target}`} style={{
              color: active ? "#F6C21F" : "#fff",
              fontFamily:"'Jost', sans-serif",
              fontSize:14, fontWeight:500,
              textDecoration:"none",
              display:"flex", alignItems:"center", gap:3,
              opacity:0.95, transition:"opacity 0.2s",
            }}
              onMouseEnter={e=>e.currentTarget.style.opacity="0.65"}
              onMouseLeave={e=>e.currentTarget.style.opacity="0.95"}
            >
              {label}{caret && <span style={{fontSize:9,opacity:0.55}}>▾</span>}
            </a>
          ))}
        </div>

        {isPhone && (
          <button
            onClick={() => setIsOpen((open) => !open)}
            style={{
              display:"inline-flex",
              flexDirection:"column",
              justifyContent:"space-between",
              width:32,
              height:26,
              border:"none",
              background:"transparent",
              cursor:"pointer",
              padding:0,
              marginRight:8,
            }}
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
          >
            {[0,1,2].map((index) => (
              <span
                key={index}
                style={{
                  display:"block",
                  width:"100%",
                  height:2,
                  background: "#fff",
                  opacity: 0.9,
                  borderRadius:2,
                  borderStyle: "dashed",
                  borderWidth: "1px",
                  borderColor: "#fff",
                }}
              />
            ))}
          </button>
        )}

        {/* CTA */}
        <button style={{
          display:"flex", alignItems:"center", gap:8,
          padding: isPhone ? "6px 14px" : "10px 24px", borderRadius:999,
          border:"none", cursor:"pointer",
          background:"#F6C21F", color:"#1a1001",
          fontFamily:"'Jost', sans-serif",
          fontWeight:700, fontSize: isPhone ? 12 : 14,
          boxShadow:"0 4px 18px rgba(246,194,31,0.38)",
          transition:"transform 0.2s, box-shadow 0.2s",
        }}
          onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.06)";e.currentTarget.style.boxShadow="0 6px 28px rgba(246,194,31,0.55)";}}
          onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 4px 18px rgba(246,194,31,0.38)";}}
        >
          <span style={{
            width: isPhone ? 24 : 28, height: isPhone ? 24 : 28, borderRadius:"50%",
            background:"#0877BA",color:"#fff",
            display:"flex",alignItems:"center",justifyContent:"center",
            flexShrink:0,
          }}><FiPhone size={isPhone ? 13 : 16} /></span>
          <span style={{ display: isPhone ? "none" : "inline" }}>Get In Touch</span>
        </button>
      </div>

      {isPhone && isOpen && (
        <div style={{
          position:"absolute",
          top: isPhone ? 60 : 84,
          left: 0,
          right: 0,
          background: "rgba(4,18,10,0.96)",
          backdropFilter: "blur(18px)",
          padding: "12px 16px 16px",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          zIndex: 190,
        }}>
          {navLinks.map(({ label, target, active, caret }) => (
            <a
              key={label}
              href={`#${target}`}
              onClick={() => setIsOpen(false)}
              style={{
                color: active ? "#F6C21F" : "#fff",
                fontFamily:"'Jost', sans-serif",
                fontSize:16,
                fontWeight:500,
                textDecoration:"none",
                display:"flex",
                alignItems:"center",
                gap:6,
                padding: "10px 12px",
                borderRadius: 10,
                background: "rgba(255,255,255,0.05)",
              }}
            >
              {label}{caret && <span style={{fontSize:10,opacity:0.7}}>▾</span>}
            </a>
          ))}
        </div>
      )}

      {/* Divider */}
      <div style={{
        height:1,
        background:"linear-gradient(to right,transparent,rgba(255,255,255,0.22),transparent)",
      }}/>
    </nav>
  );
}

/*  Main export  */
export default function KanilaHero() {
  const scrollY = useScrollY();
  const width = useWindowWidth();
  const isPhone = width < 760;
  const isTablet = width < 1080;
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  
  const p = Math.min(scrollY / 350, 1);

  /* LEFT cards */
  const topX = -p * 58;   
  const botX =  p * 58;   

  /* paper plane zoom */
  const planeScale = 1 + p * 0.5;

  /* small flying plane above porthole */
  const sPX = -p * 55;
  const sPY =  p * 18;

  return (
    <div id="home" style={{ background:"#0a1410", minHeight:"100vh" }}>
      <NavBar scrolled={scrollY > 8} width={width} />

      {/* HERO */}
      <section style={{
        position:"relative",
        width:"100%",
        minHeight:"100vh",
        overflow:"hidden",
        
        backgroundImage: `url("${IMG_BG}")`,
        backgroundPosition: "center center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}>

        
        <div style={{
          position:"absolute", inset:0, pointerEvents:"none",
          background:`
            radial-gradient(ellipse 50% 65% at 8% 0%,  rgba(4,18,10,0.80) 0%, transparent 70%),
            radial-gradient(ellipse 30% 40% at 0%  50%, rgba(4,18,10,0.50) 0%, transparent 60%)
          `,
        }}/>

        {/*  3-COLUMN GRID  */}
        <div className={`hero-grid ${isMounted ? "hero-grid-mounted" : ""}`} style={{
          position:"relative", zIndex:10,
          maxWidth:1440, margin:"0 auto",
          padding: isPhone ? "0 14px" : "0 36px",
          paddingTop: isPhone ? 30 : 50,          
          minHeight:"100vh",
          display:"grid",
          gridTemplateColumns: isPhone
            ? "1fr"
            : isTablet
              ? "1fr 1fr"
              : "minmax(300px,1fr) minmax(420px,1.45fr) minmax(380px,0.95fr)",
          alignItems:"center",
          gap: isPhone ? 20 : 0,
        }}>

          {/*  LEFT  */}
          <div className="hero-col hero-col-left" style={{ position:"relative", height: isPhone ? 340 : 500 }}>

            
            <div style={{
              position:"absolute",
              top: isPhone ? 8 : 20, left:0,
              width: isPhone ? 180 : 320,
              transform:`scale(${planeScale})`,
              transformOrigin:"top left",
              transition:"transform 0.04s linear",
              zIndex:1,
              willChange:"transform",
            }}>
              <img src={IMG_PLANE} alt=""
                style={{
                  width:"100%",
                  mixBlendMode:"screen",   
                  display:"block",
                }}/>
            </div>

            {/* TOP card slides LEFT */}
            <div style={{
              position:"absolute",
              top: isPhone ? 20 : 42, left: isPhone ? 40 : 110,
              width: isPhone ? 130 : 176, height: isPhone ? 155 : 216,
              borderRadius:18,
              overflow:"hidden",
              border:"4px solid #fff",
              boxShadow:"0 14px 48px rgba(0,0,0,0.55)",
              transform:`translateX(${topX}px) rotate(-7deg)`,
              transition:"transform 0.04s linear",
              zIndex:3,
              willChange:"transform",
            }}>
              <img src={IMG_BANNER1} alt="traveler"
                style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top center"}}/>
            </div>

            {/* BOTTOM card slides RIGHT */}
            <div style={{
              position:"absolute",
              bottom: isPhone ? 28 : 52, left: isPhone ? 0 : 10,
              width: isPhone ? 145 : 200, height: isPhone ? 138 : 188,
              borderRadius:18,
              overflow:"hidden",
              border:"4px solid #fff",
              boxShadow:"0 14px 48px rgba(0,0,0,0.55)",
              transform:`translateX(${botX}px) rotate(5deg)`,
              transition:"transform 0.04s linear",
              zIndex:2,
              willChange:"transform",
            }}>
              <img src={IMG_BANNER2} alt="suitcase"
                style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
          </div>

          {/*  MIDDLE text  */}
          <div className="hero-col hero-col-center" style={{
            display:"flex", flexDirection:"column",
            gap: isPhone ? 8 : 14,
            paddingLeft:0,
            alignItems: isPhone ? "center" : "flex-start",
            textAlign: isPhone ? "center" : "left",
          }}>
            <p style={{
              fontFamily:"'Jost', sans-serif",
              color:"#F6C21F",
              fontSize: isPhone ? 22 : 32, margin:0,
              letterSpacing:0.5,
            }}>
              It's Time To
            </p>

            <div style={{ lineHeight:0.88, margin:"4px 0" }}>
              <h1 style={{
                fontFamily:"'Jost', sans-serif",
                fontWeight:900, color:"#fff",
                fontSize:"clamp(56px,10vw,120px)",
                margin:0, letterSpacing:-1.2,
                textShadow:"3px 6px 32px rgba(0,0,0,0.42)",
              }}>TRAVEL</h1>
              <h1 style={{
                fontFamily:"'Jost', sans-serif",
                fontWeight:900, color:"#fff",
                fontSize:"clamp(56px,10vw,120px)",
                margin:0, letterSpacing:-1.2,
                textShadow:"3px 6px 32px rgba(0,0,0,0.42)",
              }}>EXPLORE</h1>
            </div>

            <p style={{
              color:"#fff", margin:"6px 0 0",
              fontFamily:"'Jost', sans-serif",
              fontWeight:600, fontSize: isPhone ? 12 : 16,
              letterSpacing:"0.28em", opacity:0.92,
            }}>
              THE WORLD WITH US!
            </p>

            <button
              style={{
                marginTop: isPhone ? 16 : 26,
                display:"inline-flex", alignItems:"center", gap:12,
                padding: isPhone ? "11px 20px" : "16px 40px", borderRadius:999,
                border:"none", cursor:"pointer",
                background:"#F6C21F", color:"#1a1001",
                fontFamily:"'Jost', sans-serif",
                fontWeight:700, fontSize: isPhone ? 13 : 16,
                alignSelf: isPhone ? "center" : "flex-start",
                boxShadow:"0 8px 30px rgba(246,194,31,0.42)",
                transition:"transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="scale(1.06)";e.currentTarget.style.boxShadow="0 8px 34px rgba(246,194,31,0.58)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow="0 6px 26px rgba(246,194,31,0.42)";}}
            >
              <span style={{opacity:0.7, fontSize: isPhone ? 12 : 14, display:"inline-flex", alignItems:"center", gap:6}}>
                Explore
                <FiChevronRight size={isPhone ? 16 : 18} />
              </span>
            </button>
          </div>

          {/*  RIGHT  */}
          <div className="hero-col hero-col-right" style={{ position:"relative", height: isPhone ? 400 : 760 }}>

            
            <div style={{
              position:"absolute",
              top: isPhone ? 42 : 70, left: isPhone ? 0 : 20,
              transform:`translate(${sPX}px,${sPY}px)`,
              transition:"transform 0.04s linear",
              zIndex:1, pointerEvents:"none",
              width: isPhone ? 140 : 240,
              willChange:"transform",
            }}>
              <img
                src={IMG_PLANE}
                alt="small plane"
                style={{
                  width:"100%",
                  height:"auto",
                  display:"block",
                  mixBlendMode:"screen",
                }}
              />
            </div>

            
            <div style={{
              position:"absolute",
              top:"50%", left:"50%",
              transform:"translate(-50%,-50%)",
              zIndex:2,               
              width: isPhone ? 260 : isTablet ? 520 : 620,
              height: isPhone ? 330 : isTablet ? 560 : 720,
            }}>
              <img
                src={IMG_AIRPLANE}
                alt="airplane porthole"
                style={{
                  width:"100%", height:"100%",
                  objectFit:"contain",
                  mixBlendMode:"screen",   
                  display:"block",
                  filter:"brightness(1.05) contrast(1.02)",
                }}
              />
            </div>

            
            <div style={{
              position:"absolute",
              top:"50%", left:"50%",
              transform:`translate(-50%,-50%) scale(${1 + p * 0.48})`,
              transformOrigin:"center center",
              transition:"transform 0.04s linear",
              zIndex:3,               /* ON TOP of the airplane */
              width: isPhone ? 210 : 370, height: isPhone ? 210 : 370,
              pointerEvents:"none",
              willChange:"transform",
            }}>
              <img
                src={IMG_HEART}
                alt="hearts"
                style={{
                  width:"100%", height:"100%",
                  objectFit:"contain",
                  mixBlendMode:"screen",   
                  display:"block",
                  filter:"brightness(1.15) saturate(1.2)",
                }}
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}