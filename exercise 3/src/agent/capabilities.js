export function detectWebMcp({document:doc=globalThis.document,navigator:nav=globalThis.navigator,secure=globalThis.isSecureContext}={}) {
  if(secure===false)return {supported:false,mode:'unavailable',reason:'WebMCP cần HTTPS hoặc localhost.'};
  if(typeof doc?.modelContext?.registerTool==='function')return {supported:true,mode:'current',context:doc.modelContext,reason:null};
  if(typeof nav?.modelContext?.registerTool==='function'&&typeof nav.modelContext.unregisterTool==='function')return {supported:true,mode:'legacy',context:nav.modelContext,reason:null};
  return {supported:false,mode:'unavailable',reason:'Trình duyệt chưa hỗ trợ WebMCP. Bạn vẫn có thể tìm tư liệu và trò chuyện trực tiếp.'};
}
