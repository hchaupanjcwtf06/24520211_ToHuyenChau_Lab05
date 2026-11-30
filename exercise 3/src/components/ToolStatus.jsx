import { Sparkles } from 'lucide-react';
export function ToolStatus({status}) {
 const text=status.phase==='ready'?'Trợ lý có thể tra cứu tư liệu':status.phase==='starting'?'Đang chuẩn bị công cụ':status.phase==='unsupported'?'Tra cứu trực tiếp · WebMCP chưa khả dụng':'Công cụ trợ lý tạm thời chưa sẵn sàng';
 return <div className={`tool-status ${status.phase==='ready'?'ready':''}`}><Sparkles size={14} aria-hidden="true" className="inline-block mr-1 align-middle"/><span role="status">{text}</span>{status.reason&&<p>{status.reason}</p>}</div>;
}
