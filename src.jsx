import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowDown, MoveUpRight } from 'lucide-react';
import AeroShards from './components/AeroShards.jsx';
import ConcaveCarousel from './components/ConcaveCarousel.jsx';
import './style.css';

const topCards = [1, 2, 3, 4, 5, 6, 7];
const bottomCards = [9, 10, 11];
const projectTitles = ['移动端体验设计', '智能产品视觉', 'AI 创意视觉', '品牌视觉探索', '数字产品设计', '界面与交互', '创意设计实践', '视听体验设计', '未来数字体验', '品牌视觉系统'];
const images = [...topCards, ...bottomCards].slice(0, 4);
const timeline = [
  { date: '2019.3 — 2022.2', role: 'UI/UX 设计师', company: '数字产品与体验设计', text: '参与产品从需求梳理、交互设计到视觉交付的完整流程，持续优化产品体验与设计规范。' },
  { date: '2022.3 — 至今', role: '视觉 / 品牌设计师', company: '品牌与创意设计实践', text: '聚焦品牌视觉、数字体验与 AI 创意探索，将策略思考转化为清晰、统一且具有辨识度的设计表达。' },
];
function App(){
 const [activeNav, setActiveNav] = useState(() => window.location.hash.slice(1) || 'top');
 useEffect(() => { const sync = () => setActiveNav(window.location.hash.slice(1) || 'top'); window.addEventListener('hashchange', sync); return () => window.removeEventListener('hashchange', sync); }, []);
 return <><header className="nav"><a className="brand" href="#top" onClick={() => setActiveNav('top')}><img src="/portfolio/liyuru-logo.png" alt="刘玉茹头像 Logo"/><span>LIYURU</span></a><nav><a className={`nav-link nav-about${activeNav === 'top' ? ' is-active' : ''}`} href="#top" onClick={() => setActiveNav('top')}>关于我</a><a className={`nav-link nav-experience${activeNav === 'experience' ? ' is-active' : ''}`} href="#experience" onClick={() => setActiveNav('experience')}>工作经历</a><a className={`nav-link nav-work${activeNav === 'work' ? ' is-active' : ''}`} href="#work" onClick={() => setActiveNav('work')}>个人作品</a><a className={`nav-link nav-strength${activeNav === 'strength' ? ' is-active' : ''}`} href="#strength" onClick={() => setActiveNav('strength')}>个人优势</a><a className={`nav-link nav-contact${activeNav === 'contact' ? ' is-active' : ''}`} href="#contact" onClick={() => setActiveNav('contact')}>联系我</a></nav><a className="nav-cta" href="#work">查看作品 <ArrowUpRight/></a></header>
 <main id="top"><section className="hero"><div className="hero-shards"><AeroShards shardColor="#896ABD" accentColor="#A855F7" placement="full" material="glass" markers="plus" count={500} depthOfField={0.75} vignette={0.3} mouseInteraction pulseOnClick holdToGather shardSize={0.55} spread={0.34} twist={0.84} billow={0.43} speed={0.47} scale={0.63}/></div><div className="hero-shade"/><div className="hero-copy"><div className="script">Design Portfolio</div><p className="hero-name">我是刘玉茹</p><h1>PORTFOLIO</h1><h2>UI/UX设计师</h2><p className="hero-desc">以界面承载逻辑，用细节平衡美学与落地的设计</p><div className="hero-actions"><a className="primary" href="#work">探索作品 <ArrowUpRight/></a><a className="secondary" href="#contact">联系我</a></div></div><img className="hero-person" src="/portfolio/avatar.png" alt="刘玉茹个人形象"/><ConcaveCarousel items={topCards.map((n) => ({ src: `/portfolio/${n}.png`, alt: `作品 ${n}` }))} startIndex={3} /></section>

 <section id="experience" className="experience section"><div className="kicker">01 / WORK EXPERIENCE</div><h2><em>WORK</em> EXPERIENCE</h2><div className="bio-row"><div className="bio-photo"><img src="/portfolio/avatar.png" alt="个人形象"/><small>2019.3 — 2022.2</small></div><div className="bio-text"><p className="hello">您好，<br/>我是刘玉茹。</p><div className="tags"><span>7年UI设计经验</span><span>本科</span></div><p>专注于 UI/UX、视觉与品牌设计，擅长将复杂需求转化为清晰易用的数字体验。熟悉从前期调研、产品梳理、交互方案到视觉落地的完整设计流程，并持续探索 AI 工具在创意工作中的应用。</p></div></div><div className="timeline">{timeline.map((item,i)=><article key={item.date}><div className="time">{item.date}</div><span className="node"/><div className="timeline-card"><b>{item.role}</b><strong>{item.company}</strong><p>{item.text}</p></div></article>)}</div></section>
 <section id="work" className="works section"><div className="kicker">02 / SELECTED WORKS</div><h2>SELECTED <em>WORKS</em></h2><div className="work-grid">{images.map((n,i)=><article className={`work-card card-${i+1}`} key={n}><img src={`/portfolio/${n}.png`} alt={`作品 ${n}`}/><div className="work-overlay"><span>PROJECT / {String(i+1).padStart(2,'0')}</span><h3>{projectTitles[i]}</h3><MoveUpRight size={18}/></div></article>)}</div></section>
 <section id="strength" className="strength section"><div className="kicker">03 / MY STRENGTHS</div><h2><em>CORE</em> STRENGTHS</h2><div className="strength-board">{['用户体验','用户研究','用户转化','用户洞察','用户增长','视觉表达'].map((x,i)=><span className={`skill skill-${i+1}`} key={x}>{x}</span>)}</div></section>
 <section id="contact" className="end"><div className="end-watermark">LIUYURU DESIGN</div><div className="end-content"><div><p>Let’s create<br/>something great.</p><span>如果您也期待好设计，欢迎联系我</span><a href="mailto:645803195@qq.com" className="mail">645803195@qq.com <ArrowUpRight/></a></div><div className="footer-info"><div><b>个人信息</b><span>姓名　刘玉茹</span><span>学历　本科</span><span>专业　视觉设计</span></div><div><b>工作经历</b><span>设计经验　7年</span><span>创意经验　5年</span><span>服务领域　品牌 / UI / AI</span></div><div><b>联系方式</b><span>手机　+86 182 2075</span><span>微信　lyy3229</span><span>邮箱　645803195@qq.com</span></div></div></div><footer><span>© 2025 LIU YURU</span><span>设计让想象抵达真实世界。</span><a href="#top">Back to top ↑</a></footer></section></main></>
}
createRoot(document.getElementById('root')).render(<App/>);
