export const rooms = Object.freeze([
  Object.freeze({id:'appeal',name:'Community Appeal Hub',description:'Trao đổi và đối chiếu tư liệu Himass & TanVuu',icon:'01'}),
  Object.freeze({id:'tactical',name:'Hẹn Hò Nhưng Không Yêu',description:'Không gian trao đổi chiến thuật của Khiêm & Hương Giang',icon:'02'}),
]);
export const validRoom = id => rooms.some(room => room.id === id);
export const channelName = id => `private-room-${id}`;
