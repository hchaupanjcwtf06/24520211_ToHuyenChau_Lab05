import { useId } from 'react';
import { stageLabels } from '../data/evidence.js';

function Landscape({ map }) {
  const gradientId = useId();
  const palettes = {
    Erangel: ['#6b8d8b', '#9db2a2', '#446452', '#263f36', '#c2b58e'],
    Miramar: ['#8e9a9e', '#c9b898', '#9a8060', '#665b42', '#dac39c'],
    Taego: ['#839e97', '#bdc5a6', '#718260', '#3f5a45', '#d1c2a2'],
  };
  const [sky, horizon, hill, ground, roof] = palettes[map];
  return (
    <svg className="landscape" viewBox="0 0 440 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><linearGradient id={gradientId} x2="0" y2="1"><stop stopColor={sky} /><stop offset="1" stopColor={horizon} /></linearGradient></defs>
      <path fill={`url(#${gradientId})`} d="M0 0h440v240H0z" />
      <circle cx="340" cy="56" r="25" fill="#f1dfb3" opacity=".5" />
      <path d="M0 152 66 80 125 126 201 66 288 139 351 99 440 150V240H0Z" fill={hill} opacity=".55" />
      <path d="m0 181 84-44 71 14 65-21 86 34 70-11 64 32v55H0Z" fill={hill} />
      <path d="m0 213 76-23 105 11 88-29 88 15 83-18v71H0Z" fill={ground} />
      {map !== 'Miramar' ? <g fill={ground}><path d="m44 172 12-50 13 50h-9v31h-8v-31ZM364 177l15-65 16 65h-11v26h-8v-26Z" /><path d="m102 180 10-43 12 43h-8v20h-7v-20Z" /></g> : <path d="m0 199 75-50 45 25-10 20 60 13-23 33H0Zm340 21 52-43 48 10v53H320Z" fill="#b49b72" />}
      <g transform={map === 'Taego' ? 'translate(25 0)' : undefined}>
        <path d="M253 170h59v42h-59z" fill={roof} />
        <path d="m247 171 36-24 36 24z" fill={ground} />
        <path d="M266 186h10v26h-10zm24-5h12v10h-12z" fill={ground} />
        <path d="M226 177h29v35h-29z" fill={horizon} /><path d="m222 178 19-14 19 14z" fill={ground} />
      </g>
      <g fill="none" stroke="#e8eadb" opacity=".5" strokeWidth="1"><path d="M206 120h10m8 0h10m-14-14v10m0 8v10" /><path d="M15 35v-12h12m386 0h12v12M15 204v12h12m386 0h12v-12" /></g>
      <path d="M0 227h440v13H0z" fill="#101915" opacity=".15" />
    </svg>
  );
}

export function EvidenceCard({ clip }) {
  const titleId = useId();
  return (
    <article className="evidence-card" aria-labelledby={titleId} data-evidence-id={clip._id}>
      <div className={`card-preview preview-${clip.map.toLowerCase()}`}>
        <Landscape map={clip.map} />
        <span className="asset-kind">{clip.view}</span>
        <span className="asset-map">{clip.map}</span>
        <span className="asset-duration">{clip.duration}</span>
      </div>
      <div className="card-content">
        <div className="card-caption"><span className="player-label"><span className={`player-avatar avatar-${clip.tag}`} aria-hidden="true">{clip.playerName.slice(0, 1)}</span>{clip.playerName}</span><span className="stage-badge">{stageLabels[clip.stage]}</span></div>
        <h3 id={titleId}>{clip.title}</h3>
        <p className="card-map">PUBG <span aria-hidden="true">/</span> {clip.map}</p>
        <details className="evidence-details">
          <summary>Thông tin hồ sơ <span aria-hidden="true">↗</span></summary>
          <p>{clip.note}</p>
          <dl><div><dt>Góc nhìn</dt><dd>{clip.view}</dd></div><div><dt>Độ dài</dt><dd>{clip.duration}</dd></div></dl>
        </details>
      </div>
    </article>
  );
}
