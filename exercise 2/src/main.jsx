import { createRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { publicConfig } from './config.js';
import { createAuth } from './services/auth.js';
import { createApi } from './services/api.js';
import { createRealtime } from './services/realtime.js';
import './styles.css';
const root=createRoot(document.getElementById('root')),config=publicConfig();
if(config.missing.length)root.render(<main className="entry"><div className="login-card"><h1>Common Room</h1><p>Cần hoàn tất cấu hình dịch vụ để mở phòng trò chuyện.</p><p>Điền các biến còn thiếu trong <code>.env</code>, rồi khởi động lại Vite.</p><ul>{config.missing.map(key=><li key={key}><code>{key}</code></li>)}</ul></div></main>);
else{try{const auth=createAuth(config.firebase),api=createApi(auth.getToken),connect=createRealtime(config.pusher,api);root.render(<App services={{auth,api,connect}}/>);}catch{root.render(<main className="entry"><p role="alert">Cấu hình Firebase không hợp lệ. Kiểm tra lại cấu hình dự án trong .env.</p></main>);}}
