import { useState, useEffect } from "react";

const SHOWS = [
  { id:1, title:"Stranger Things", seasons:5, year:"2016-2025", genre:"Sci-Fi", color:"#E24B4A", hours:42,
    characters:[
      { name:"Eleven", status:"Alive", lastSeen:"S5E8 — Reunited with friends after closing the gate", relations:["Mike (romantic)","Hopper (adoptive father)","Will (close friend)"], img:"\u{1F467}" },
      { name:"Jim Hopper", status:"Alive", lastSeen:"S5E8 — Returned to Hawkins", relations:["Eleven (adoptive daughter)","Joyce (romantic)"], img:"\u{1F468}" },
      { name:"Dustin Henderson", status:"Alive", lastSeen:"S5E8 — With the group at graduation", relations:["Steve (best friend)","Suzie (girlfriend)"], img:"\u{1F9D1}" },
      { name:"Vecna / Henry", status:"Defeated", lastSeen:"S5E7 — Destroyed by combined powers", relations:["Eleven (nemesis)","Brenner (creator)"], img:"\u{1F479}" },
    ]},
  { id:2, title:"Wednesday", seasons:2, year:"2022-2025", genre:"Comedy-Horror", color:"#534AB7", hours:14,
    characters:[
      { name:"Wednesday Addams", status:"Active", lastSeen:"S2E8 — Leading Nevermore resistance", relations:["Enid (best friend)","Tyler (complicated)"], img:"\u{1F5A4}" },
      { name:"Enid Sinclair", status:"Active", lastSeen:"S2E8 — Wolf form fully controlled", relations:["Wednesday (best friend)","Ajax (ex)"], img:"\u{1F49B}" },
    ]},
  { id:3, title:"Squid Game", seasons:2, year:"2021-2025", genre:"Thriller", color:"#1D9E75", hours:16,
    characters:[
      { name:"Seong Gi-hun", status:"Alive", lastSeen:"S2E7 — Plotting revenge against Front Man", relations:["The Front Man (adversary)"], img:"\u{1F534}" },
      { name:"The Front Man", status:"Active", lastSeen:"S2E7 — Maintaining control of the games", relations:["Gi-hun (adversary)","The Host (employer)"], img:"\u{1F3AD}" },
    ]},
];

const YEARS = [
  { year:2020, mood:"Quarantine year", shows:12, hours:340, topGenre:"Thriller", emoji:"\u{1F3E0}", insight:"The year you couldn't leave home \u2014 thrillers dominated. You started dark, ended with comedy." },
  { year:2021, mood:"Discovery year", shows:18, hours:290, topGenre:"K-Drama", emoji:"\u{1F30F}", insight:"Squid Game opened the door to Korean dramas. First time subtitle viewing exceeded 60%." },
  { year:2022, mood:"Nostalgia year", shows:15, hours:310, topGenre:"Fantasy", emoji:"\u2728", insight:"Wednesday and Stranger Things pulled you back into fantasy. Childhood nostalgia was strong." },
  { year:2023, mood:"Romance year", shows:20, hours:380, topGenre:"Rom-Com", emoji:"\u{1F495}", insight:"Something shifted \u2014 romantic comedies took the #1 spot. Nobody Wants This became your favorite." },
  { year:2024, mood:"Documentary year", shows:22, hours:420, topGenre:"Documentary", emoji:"\u{1F3AC}", insight:"You returned to the real world. True crime and documentaries filled a year of seeking truth." },
  { year:2025, mood:"Farewell year", shows:25, hours:460, topGenre:"Drama", emoji:"\u{1F97A}", insight:"You said goodbye to Stranger Things, You, and many beloved shows. Your most emotional viewing year." },
];

const TWILIGHT_PICKS = [
  { title:"Dark", genre:"Sci-Fi / Thriller", match:94, reason:"For your thriller mood without clich\u00e9s", poster:"\u{1F300}", tagline:"Get lost in time" },
  { title:"The OA", genre:"Mystery Drama", match:91, reason:"For nights when you want to think quietly", poster:"\u{1F98B}", tagline:"Stop searching for answers, feel the question" },
  { title:"Maniac", genre:"Psych Comedy", match:88, reason:"When you want to escape reality but also laugh", poster:"\u{1F48A}", tagline:"Somewhere between dream and reality" },
  { title:"Behind Her Eyes", genre:"Psych Thriller", match:86, reason:"You want surprise but don't know it yet", poster:"\u{1F441}\uFE0F", tagline:"Nothing is what it seems" },
];

function CharCard({ c, color }) {
  const [open, setOpen] = useState(false);
  return (
    <div onClick={() => setOpen(!open)} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:12, padding:"12px 16px", cursor:"pointer", borderLeft:`3px solid ${color}`, transition:"all 0.3s" }}>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <span style={{ fontSize:24 }}>{c.img}</span>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:600, fontSize:14, color:"#f0ede6" }}>{c.name}</div>
          <div style={{ fontSize:11, color:c.status==="Defeated"?"#E24B4A":"#5DCAA5", marginTop:2 }}>{c.status}</div>
        </div>
        <span style={{ fontSize:12, color:"rgba(255,255,255,0.3)", transform:open?"rotate(180deg)":"rotate(0)", transition:"transform 0.2s" }}>{"\u25BC"}</span>
      </div>
      {open && (
        <div style={{ marginTop:12, paddingTop:10, borderTop:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginBottom:4 }}>Last seen:</div>
          <div style={{ fontSize:12, color:"#f0ede6", marginBottom:10, lineHeight:1.5 }}>{c.lastSeen}</div>
          <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)", marginBottom:4 }}>Relationships:</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:4 }}>
            {c.relations.map((r,i) => <span key={i} style={{ fontSize:11, background:"rgba(255,255,255,0.06)", padding:"3px 8px", borderRadius:6, color:"rgba(255,255,255,0.7)" }}>{r}</span>)}
          </div>
        </div>
      )}
    </div>
  );
}

function TwilightCard({ pick, active }) {
  if (!active) return null;
  return (
    <div style={{ display:"flex", flexDirection:"column", justifyContent:"flex-end", padding:24, minHeight:420, position:"relative" }}>
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 50% 30%, rgba(40,20,60,0.9), rgba(10,5,20,0.97))", zIndex:0, borderRadius:14 }}/>
      <div style={{ position:"relative", zIndex:1, textAlign:"center", marginBottom:40 }}>
        <div style={{ fontSize:64, marginBottom:12 }}>{pick.poster}</div>
        <div style={{ fontSize:11, color:"rgba(200,180,255,0.5)", letterSpacing:3, textTransform:"uppercase", marginBottom:6 }}>{pick.genre}</div>
        <div style={{ fontSize:26, fontWeight:700, color:"#e8e0f0", marginBottom:6 }}>{pick.title}</div>
        <div style={{ fontSize:13, color:"rgba(200,180,255,0.6)", fontStyle:"italic", marginBottom:16 }}>{pick.tagline}</div>
        <div style={{ fontSize:12, color:"rgba(255,255,255,0.4)", marginBottom:20 }}>{pick.reason}</div>
        <div style={{ display:"flex", gap:8, justifyContent:"center", marginBottom:12 }}>
          <span style={{ fontSize:11, background:"rgba(93,202,165,0.15)", padding:"4px 12px", borderRadius:20, color:"#5DCAA5" }}>{pick.match}% match</span>
        </div>
        <button style={{ background:"#E50914", border:"none", color:"#fff", padding:"12px 36px", borderRadius:8, fontSize:14, fontWeight:600, cursor:"pointer" }}>Watch</button>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("memory");
  const [show, setShow] = useState(0);
  const [yr, setYr] = useState(5);
  const [twIdx, setTwIdx] = useState(0);
  const [twilightActive, setTwilightActive] = useState(false);

  useEffect(() => {
    if (tab === "twilight" && !twilightActive) {
      const t = setTimeout(() => setTwilightActive(true), 2200);
      return () => clearTimeout(t);
    }
  }, [tab, twilightActive]);

  const s = SHOWS[show];
  const y = YEARS[yr];
  const genreColors = { "Thriller":"#E24B4A", "K-Drama":"#1D9E75", "Fantasy":"#534AB7", "Rom-Com":"#ED93B1", "Documentary":"#EF9F27", "Drama":"#378ADD" };
  const tabs = [["memory","\u{1F9E0} Character Memory"], ["nostalgia","\u{1F4D6} Viewing Autobiography"], ["twilight","\u{1F319} Twilight Mode"]];

  return (
    <div style={{ background:"#141414", color:"#f0ede6", fontFamily:"'Helvetica Neue',sans-serif", minHeight:"100vh" }}>
      <div style={{ background:"linear-gradient(180deg,#1a1a2e 0%,#141414 100%)", padding:"28px 24px 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4 }}>
          <span style={{ color:"#E50914", fontWeight:800, fontSize:18, letterSpacing:1 }}>N</span>
          <span style={{ fontSize:11, color:"rgba(255,255,255,0.3)", letterSpacing:3, textTransform:"uppercase" }}>Memory Engine v2</span>
        </div>
        <h1 style={{ fontSize:20, fontWeight:700, margin:"6px 0 2px" }}>Netflix Memory Engine</h1>
        <p style={{ fontSize:12, color:"rgba(255,255,255,0.4)", margin:0 }}>Character memory + viewing autobiography + twilight mode</p>
      </div>

      <div style={{ display:"flex", borderBottom:"1px solid rgba(255,255,255,0.08)" }}>
        {tabs.map(([k,l]) => (
          <button key={k} onClick={() => { setTab(k); if(k==="twilight") setTwilightActive(false); }}
            style={{ flex:1, background:"none", border:"none", color:tab===k?"#E50914":"rgba(255,255,255,0.4)",
              padding:"11px 0", fontSize:12, fontWeight:tab===k?700:400, cursor:"pointer",
              borderBottom:tab===k?"2px solid #E50914":"2px solid transparent" }}>{l}</button>
        ))}
      </div>

      <div style={{ padding:"20px 24px" }}>
        {tab === "memory" && (<>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.5)", marginBottom:12 }}>Select a show to recall characters</div>
          <div style={{ display:"flex", gap:8, marginBottom:16, overflowX:"auto" }}>
            {SHOWS.map((sh,i) => (
              <button key={sh.id} onClick={() => setShow(i)} style={{
                background:show===i?sh.color+"22":"rgba(255,255,255,0.04)",
                border:show===i?`1px solid ${sh.color}55`:"1px solid rgba(255,255,255,0.06)",
                borderRadius:10, padding:"8px 14px", color:"#f0ede6", cursor:"pointer", whiteSpace:"nowrap",
                fontSize:12, fontWeight:show===i?600:400 }}>{sh.title}</button>
            ))}
          </div>
          <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
            {[["Seasons",`${s.seasons}`],["Hours",`${s.hours}h`],["Genre",s.genre],["Years",s.year]].map(([l,v])=>(
              <div key={l} style={{ background:"rgba(255,255,255,0.04)", borderRadius:8, padding:"6px 12px", flex:"1 1 auto", minWidth:60 }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:1 }}>{l}</div>
                <div style={{ fontSize:14, fontWeight:600, marginTop:1 }}>{v}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize:13, fontWeight:600, marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ width:8, height:8, borderRadius:"50%", background:s.color }}></span>
            Characters <span style={{ fontSize:11, color:"rgba(255,255,255,0.3)", fontWeight:400 }}>— spoiler-free</span>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {s.characters.map((c,i) => <CharCard key={i} c={c} color={s.color}/>)}
          </div>
        </>)}

        {tab === "nostalgia" && (<>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.5)", marginBottom:12 }}>Select a year to explore your viewing story</div>
          <div style={{ display:"flex", gap:8, marginBottom:16, overflowX:"auto" }}>
            {YEARS.map((yy,i) => (
              <div key={yy.year} onClick={() => setYr(i)} style={{
                background:yr===i?"rgba(229,69,69,0.12)":"rgba(255,255,255,0.03)",
                border:yr===i?"1px solid rgba(229,69,69,0.4)":"1px solid rgba(255,255,255,0.06)",
                borderRadius:10, padding:10, cursor:"pointer", minWidth:68, textAlign:"center" }}>
                <div style={{ fontSize:20 }}>{yy.emoji}</div>
                <div style={{ fontSize:14, fontWeight:700, color:yr===i?"#E55":"#f0ede6", marginTop:2 }}>{yy.year}</div>
                <div style={{ fontSize:9, color:"rgba(255,255,255,0.4)", marginTop:1 }}>{yy.mood}</div>
              </div>
            ))}
          </div>
          <div style={{ background:"linear-gradient(135deg,rgba(229,69,69,0.1),rgba(83,74,183,0.1))", border:"1px solid rgba(255,255,255,0.08)", borderRadius:14, padding:18, marginBottom:14 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
              <span style={{ fontSize:28 }}>{y.emoji}</span>
              <div>
                <div style={{ fontSize:18, fontWeight:700 }}>{y.year}</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.5)" }}>{y.mood}</div>
              </div>
            </div>

            <div style={{ fontSize:13, color:"rgba(255,255,255,0.7)", lineHeight:1.7, marginBottom:14 }}>{y.insight}</div>
            <div style={{ display:"flex", gap:8 }}>
              {[["Shows",y.shows],["Hours",y.hours],["Top genre",y.topGenre]].map(([l,v])=>(
                <div key={l} style={{ background:"rgba(0,0,0,0.3)", borderRadius:8, padding:"6px 10px", flex:1, textAlign:"center" }}>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,0.3)", textTransform:"uppercase", letterSpacing:1 }}>{l}</div>
                  <div style={{ fontSize:14, fontWeight:700, marginTop:1 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:8 }}>Genre evolution</div>
          <div style={{ display:"flex", gap:4, height:100, alignItems:"flex-end" }}>
            {YEARS.map((yy,i) => (
              <div key={yy.year} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:3 }}>
                <div style={{ width:"100%", borderRadius:"4px 4px 0 0", height:`${(yy.hours/460)*80}px`,
                  background:genreColors[yy.topGenre]||"#888", opacity:yr===i?1:0.35, transition:"all 0.3s" }}/>
                <span style={{ fontSize:9, color:yr===i?"#f0ede6":"rgba(255,255,255,0.3)" }}>{yy.year}</span>
              </div>
            ))}
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:10 }}>
            {Object.entries(genreColors).map(([l,c])=>(
              <span key={l} style={{ fontSize:9, display:"flex", alignItems:"center", gap:3, color:"rgba(255,255,255,0.5)" }}>
                <span style={{ width:7, height:7, borderRadius:2, background:c }}></span>{l}
              </span>
            ))}
          </div>
        </>)}

        {tab === "twilight" && (<>
          {!twilightActive ? (
            <div style={{ textAlign:"center", padding:"60px 20px" }}>
              <div style={{ fontSize:32, marginBottom:16, animation:"pulse 2s ease-in-out infinite" }}>{"\u{1F319}"}</div>
              <div style={{ fontSize:15, fontWeight:600, color:"rgba(200,180,255,0.8)", marginBottom:8 }}>Detecting decision fatigue...</div>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.3)", lineHeight:1.6, maxWidth:280, margin:"0 auto" }}>
                In the real app, Netflix detects 60 seconds of indecision and transitions to this mode.
              </div>
              <style>{"@keyframes pulse{0%,100%{opacity:0.4;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}"}</style>
            </div>
          ) : (
            <div style={{ position:"relative", minHeight:420, borderRadius:14, overflow:"hidden" }}>
              {TWILIGHT_PICKS.map((p,i) => <TwilightCard key={i} pick={p} active={twIdx===i} />)}
              <div style={{ display:"flex", justifyContent:"center", gap:8, marginTop:12 }}>
                {TWILIGHT_PICKS.map((_,i) => (
                  <div key={i} onClick={() => setTwIdx(i)}
                    style={{ width:twIdx===i?20:8, height:8, borderRadius:4, cursor:"pointer", transition:"all 0.3s",
                      background:twIdx===i?"#E50914":"rgba(255,255,255,0.2)" }}/>
                ))}
              </div>
              <div style={{ textAlign:"center", marginTop:8 }}>
                <span style={{ fontSize:11, color:"rgba(255,255,255,0.25)" }}>{"\u2190"} navigate with dots {"\u2192"}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"center", gap:6, marginTop:12 }}>
                {["\u{1F60C} Relax","\u{1F630} Thrill","\u{1F602} Laugh","\u{1F914} Think"].map((m,i) => (
                  <button key={i} style={{
                    background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.1)",
                    borderRadius:20, padding:"4px 10px", color:"rgba(255,255,255,0.6)", fontSize:10, cursor:"pointer" }}>{m}</button>
                ))}
              </div>
            </div>
          )}
        </>)}
      </div>

      <div style={{ padding:"12px 24px 28px", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ fontSize:9, color:"rgba(255,255,255,0.15)", textAlign:"center", letterSpacing:2, textTransform:"uppercase" }}>
          Netflix Memory Engine — Prototype v2.0
        </div>
      </div>
    </div>
  );
}
