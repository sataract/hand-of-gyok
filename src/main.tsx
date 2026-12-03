import React, {useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Ball,Icon,Markings} from './graphics'
import keeper from '../images/gyok.png'
import './style.css'

const phrases=['Better than Buffon!','Neuer who?','Gurpreet cannot even!','Nothing unnatural about that.','Prime Casillas!','Hand of Gyök.','Naturally world-class.','FIFA, explain this.','Alisson could never.']
const ranks=['Sunday League Keeper','Gurpreet Singh Sandhu','Premier League Shot Stopper','Prime Buffon','Manuel Neuer','Viktor Gyökeres: The Natural One']
const thresholds=[0,10,25,45,70,100]
const idleLine='VAR is checking… absolutely nothing.'
const pick=(list:string[])=>list[Math.floor(Math.random()*list.length)]
const multiplier=(streak:number)=>Math.min(4,1+Math.floor(streak/5))
function initial(){return {phase:'ready' as 'ready'|'live'|'ended',score:0,hits:0,miss:0,streak:0,time:60,end:0,expires:0,id:0,visible:false,x:50,y:50,line:idleLine,impact:null as null|{id:number,x:number,y:number,text:string,at:number}}}
function readBest(){try{return Math.max(0,Number(localStorage.getItem('natural-hand-best'))||0)}catch{return 0}}
const sounds=Object.fromEntries(['hit','miss','whistle'].map(name=>{const a=new Audio('/audio/'+name+'.wav');a.preload='auto';a.load();return [name,a]}))
function App(){
 const game=useRef(initial()),[view,setView]=useState(game.current),[best,setBest]=useState(readBest),[muted,setMuted]=useState(true),mute=useRef(true),[shared,setShared]=useState('')
 const flush=()=>setView({...game.current})
 function noise(key:string){if(!mute.current){const a=sounds[key];a.currentTime=0;void a.play().catch(()=>{})}}
 function spawn(now:number){const g=game.current;g.id++;g.visible=true;g.x=15+Math.random()*70;g.y=22+Math.random()*56;g.expires=now+600+Math.max(0,g.end-now)/60}
 function miss(){const g=game.current;g.streak=0;g.miss++;g.line=pick(['VAR says: fresh air.','That one found row Z.','No contact. Play on.']);noise('miss')}
 function tick(){const g=game.current;if(g.phase!=='live')return
  const now=Date.now();g.time=Math.max(0,Math.ceil((g.end-now)/1000))
  if(!g.time){g.phase='ended';g.visible=false;g.impact=null;g.line='Full time. VAR has declined to comment.';const next=Math.max(readBest(),best,g.score);setBest(next);try{localStorage.setItem('natural-hand-best',String(next))}catch{}noise('whistle')}
  else if(now>=g.expires){if(g.visible)miss();spawn(now)}
  if(g.impact && now-g.impact.at>750)g.impact=null
  flush()
 }
 useEffect(()=>{if(view.phase!=='live')return;const timer=window.setInterval(tick,40);document.body.classList.add('playing');document.addEventListener('visibilitychange',tick);return ()=>{clearInterval(timer);document.body.classList.remove('playing');document.removeEventListener('visibilitychange',tick)}},[view.phase])
 function start(){const now=Date.now();game.current={...initial(),phase:'live',end:now+60000,line:'Kick-off! Keep an eye on those hands.'};setShared('');spawn(now);noise('whistle');flush()}
 function shoot(id?:number){const g=game.current,now=Date.now();if(g.phase!=='live'||!g.visible)return;if(now>=g.end||now>=g.expires){tick();return}
  if(id===undefined){miss();flush();return}if(id!==g.id)return
  g.visible=false;g.expires=now+400;g.hits++;g.streak++;g.score+=multiplier(g.streak);g.impact={id,x:g.x,y:g.y,text:pick(phrases),at:now}
  g.line=g.streak>=15?'FIFA has requested his gloves for science.':g.streak>=10?'Neuer is deleting his highlights.':g.streak>=5?'VAR has officially given up.':pick(['Both hands in their natural habitat.','Textbook. According to his lawyer.','Check complete. Somehow.'])
  noise('hit');flush()
 }
 async function share() {
  const {hits, score} = game.current
  const url = location.origin + location.pathname
  const result = [
   `I counted ${hits} perfectly natural hand position${hits === 1 ? '' : 's'} in 60 seconds.`,
   `${score} points · ${ranks[rank]}. Neuer could never. ⚽🧤`,
   url
  ].join('\n')
  try {
   await navigator.clipboard.writeText(result)
   setShared('Score copied! Ready to paste.')
  } catch {
   setShared(result)
  }
 }
 const v=view,rank=thresholds.filter(n=>n<=v.score).length-1
 return <main><header><div className="brand"><Ball/></div><button className="sound" aria-pressed={!muted} onClick={()=>{mute.current=!mute.current;setMuted(mute.current);if(!mute.current)noise('hit')}}><Icon name={muted?'mute':'sound'}/> Sound {muted?'off':'on'}</button></header>
 <section className="intro"><h1>Natural <em>Hand Positions</em></h1><p>Head the ball to Gyökeres’ natural hand positions.</p></section>
 <section className="stats" aria-label="Match scoreboard">{[['clock','Time left','0:'+String(v.time).padStart(2,'0'),'red'],['hand','Natural Hand Positions',v.hits,'green'],['miss','Unnatural Positions',v.miss,'red'],['bolt','Combo','×'+multiplier(v.streak),'yellow']].map(([icon,label,value,color])=><div className="stat" key={label}><span className={'stat-icon '+color}><Icon name={String(icon)}/></span><div><small>{label}</small><strong>{icon==='clock'&&v.time===60?'1:00':value}</strong></div></div>)}</section>
 <section className="stadium"><div className={'pitch '+v.phase} onClick={()=>shoot()}><Markings/>
 {v.phase==='ready'&&<><div className="brief"><div className="marker">PRE-MATCH</div><h2>Natural<br/>Hands Up</h2><p>VAR needs the ball to hit Gyokeres' hands in their natural position</p><button className="kick" onClick={e=>{e.stopPropagation();start()}}><Icon name="play"/>Kick Off</button></div><div className="poster"><div className="bubble">Perfectly natural!</div><span className="rays">Ⅲ</span><img src={keeper} alt="Gyökeres holding both hands down"/><div className="posterball"><Ball/></div></div></>}
 {v.phase==='live'&&<>{(v.visible||v.impact)&&<button className={'target '+(v.visible?'':'struck')} key={v.id} style={{left:v.x+'%',top:v.y+'%'}} aria-label="Hit Gyökeres" onClick={e=>{e.stopPropagation();shoot(v.id)}}><img src={keeper} draggable="false" alt=""/></button>}{v.impact&&<div key={'impact-'+v.impact.id} className="impact" style={{left:v.impact.x+'%',top:v.impact.y+'%'}}><i/><span><Ball/></span><b>{v.impact.text}</b></div>}</>}
 {v.phase==='ended'&&<div className="result"><div><div className="marker">FULL TIME</div><h2>{v.score} points</h2><p>{v.hits} natural hand positions · Best {best}</p><button className="kick" onClick={e=>{e.stopPropagation();start()}}><Icon name="play"/>Play Again</button><button className="share" onClick={share}>Share Score</button>{shared&&<p className="copied" style={{whiteSpace:"pre-line"}} role="status">{shared}</p>}</div><ol className="ladder" reversed>{ranks.map((r,i)=><li key={r} className={rank===i?'landed':''}><span>{i+1}</span>{r}{rank===i&&<b>YOU</b>}</li>).reverse()}</ol></div>}
 </div><div className="commentary"><b><Icon name="mic"/> VAR ROOM</b><span key={v.line}>{v.line}</span></div></section><footer><span><Icon name="cup"/> Personal best <b>{best}</b></span><i/><span>60-second challenge</span></footer></main>
}
createRoot(document.getElementById('root')!).render(<App/>)
