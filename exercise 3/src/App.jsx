import { useState } from 'react';
import { useSession } from './hooks/useSession.js';
import { ChatProvider } from './state/ChatProvider.jsx';
import { Workspace } from './components/Workspace.jsx';
export function App({services}){
 const session=useSession(services.auth);const [error,setError]=useState(null),[pending,setPending]=useState(false);
 async function login(){setPending(true);setError(null);try{await services.auth.signIn();}catch(reason){setError(reason.code==='auth/unauthorized-domain'?'Tên miền chưa được cho phép trong Firebase Authentication.':reason.code==='auth/operation-not-allowed'?'Cần bật Google trong Firebase Authentication.':'Không thể đăng nhập Google. Kiểm tra cửa sổ bật lên và thử lại.');}finally{setPending(false);}}
 if(session.loading)return <main className="entry"><p role="status">Đang kiểm tra phiên đăng nhập…</p></main>;
 if(!session.user)return <main className="entry"><div className="login-card"><span className="brand-mark" aria-hidden="true">c.</span><p className="eyebrow">COMMON ROOM / LAB 05</p><h1>Gặp nhau ở một<br/>góc nhìn mới.</h1><p>Hai không gian. Những cuộc trò chuyện mở.<br/>Đăng nhập để cùng kết nối với cộng đồng.</p><button className="google-login" onClick={login} disabled={pending}>{pending?'Đang mở Google…':'Đăng nhập bằng Google'} <span aria-hidden="true">↗</span></button>{(error||session.error)&&<p role="alert" className="error">{error||session.error}</p>}<small>Mỗi tin nhắn đều bắt đầu từ sự tôn trọng.</small></div></main>;
 return <ChatProvider key={session.user.uid} services={services}><Workspace user={session.user} auth={services.auth}/></ChatProvider>;
}
