import { useMemo,useState } from 'react';
import { searchEvidence } from '../agent/search.js';

export function EvidencePanel({toolStatus}) {
  const [player,setPlayer]=useState(''),[map,setMap]=useState('');
  const result=useMemo(()=>searchEvidence({player,map}),[player,map]);
  return <details className="evidence-panel">
    <summary>Kho tư liệu <span>Tra cứu theo tuyển thủ & bản đồ</span></summary>
    <div className="evidence-content">
      <div className="evidence-heading"><h2>Góc nhìn có cơ sở.</h2><span role="status">{toolStatus.phase==='ready'?'Công cụ tìm kiếm đã sẵn sàng':'Tra cứu trực tiếp luôn sẵn sàng'}</span></div>
      <div className="evidence-filters"><label>Tuyển thủ<input value={player} maxLength={80} placeholder="Himass hoặc TanVuu" onChange={event=>setPlayer(event.target.value)}/></label><label>Bản đồ<select value={map} onChange={event=>setMap(event.target.value)}><option value="">Tất cả bản đồ</option>{['Erangel','Miramar','Taego'].map(name=><option key={name}>{name}</option>)}</select></label></div>
      <p className="evidence-count" aria-live="polite">{result.total} tư liệu phù hợp</p>
      <ul className="evidence-results">{result.clips.map(clip=><li key={clip._id}><span className="evidence-player">{clip.playerName} / {clip.map}</span><h3>{clip.title}</h3><p>{clip.note}</p><span>{clip.view} · {clip.duration}</span></li>)}</ul>
      {!result.total&&<p>Chưa có tư liệu phù hợp. Thử tên tuyển thủ khác.</p>}
    </div>
  </details>;
}
