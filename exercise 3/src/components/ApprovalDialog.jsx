import { useEffect,useRef,useSyncExternalStore } from 'react';
import { rooms } from '../../shared/rooms.js';
import { ShieldCheck,Send,X } from 'lucide-react';
import styles from './ApprovalDialog.module.css';

export function ApprovalDialog({controller}) {
 const pending=useSyncExternalStore(controller.subscribe,controller.getSnapshot),dialog=useRef(null),cancel=useRef(null);
 useEffect(()=>{
  if(!pending)return;const previous=document.activeElement,element=dialog.current;
  if(typeof element.showModal==='function')element.showModal();else element.setAttribute('open','');
  cancel.current?.focus();
  return ()=>{element.close?.();previous?.focus?.();};
 },[pending]);
 if(!pending)return null;
 const decide=(event,approved)=>{if(event.nativeEvent.isTrusted!==true)return;controller.decide(pending.id,approved);};
 function trapTab(event){if(event.key!=='Tab')return;const controls=[...dialog.current.querySelectorAll('button,[tabindex="0"]')];const first=controls[0],last=controls.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}}
 return <dialog ref={dialog} className={styles.dialog} aria-labelledby="approval-title" aria-describedby="approval-description" onKeyDown={trapTab} onCancel={event=>{event.preventDefault();controller.decide(pending.id,false);}}>
  <div className={styles.icon}><ShieldCheck size={24} aria-hidden="true"/></div><div className={styles.eyebrow}>BẠN QUYẾT ĐỊNH</div><h2 id="approval-title">Duyệt tin nhắn của trợ lý</h2><p id="approval-description">Chỉ gửi khi bạn đồng ý với phòng nhận và toàn bộ nội dung bên dưới.</p>
  <dl><dt>Phòng nhận</dt><dd>{rooms.find(room=>room.id===pending.roomId)?.name}</dd></dl><div className={styles.message} tabIndex={0}>{pending.message}</div><p>Tin sẽ được gửi bằng tài khoản Google đang đăng nhập của bạn.</p>
  <div className={styles.actions}><button ref={cancel} onClick={event=>decide(event,false)}><X size={16} aria-hidden="true"/>Từ chối</button><button className={styles.approve} onClick={event=>decide(event,true)}><Send size={16} aria-hidden="true"/>Đồng ý và gửi</button></div>
 </dialog>;
}
