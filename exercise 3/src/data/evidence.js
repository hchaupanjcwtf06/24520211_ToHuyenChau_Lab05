/** User-approved catalog from Exercise 0; illustrative metrics reused from Exercise 1. No real footage, telemetry or event-history claim. */
const records = [
  { _id: 'evidence-hm-01', tag: 'himass', stage: 'qualifiers', map: 'Erangel', title: 'Chuyển góc tiếp cận', duration: '02:18', view: 'Handcam POV', note: 'Theo dõi cách chuyển góc nhìn và điều chỉnh vị trí ở khu nhà phía đông.' },
  { _id: 'evidence-tv-01', tag: 'tanvuu', stage: 'qualifiers', map: 'Miramar', title: 'Giữ góc đường chân trời', duration: '01:42', view: 'POV thi đấu', note: 'Góc nhìn từ sườn đồi, tập trung vào nhịp quan sát và kiểm soát khoảng trống.' },
  { _id: 'evidence-hm-02', tag: 'himass', stage: 'semifinals', map: 'Taego', title: 'Quan sát trước giao tranh', duration: '03:06', view: 'Handcam POV', note: 'Chuỗi quan sát trước tình huống tiếp cận khu vực có vật cản.' },
  { _id: 'evidence-tv-02', tag: 'tanvuu', stage: 'semifinals', map: 'Erangel', title: 'Phối hợp ở rìa vòng bo', duration: '02:54', view: 'Handcam POV', note: 'Theo dõi các bước đổi vị trí và phối hợp góc nhìn ở rìa khu vực an toàn.' },
  { _id: 'evidence-hm-03', tag: 'himass', stage: 'finals', map: 'Miramar', title: 'Kiểm soát tầm nhìn xa', duration: '01:56', view: 'POV thi đấu', note: 'Một góc quan sát địa hình mở và các điểm che chắn từ xa.' },
  { _id: 'evidence-tv-03', tag: 'tanvuu', stage: 'finals', map: 'Taego', title: 'Chuyển vị trí trong khu nhà', duration: '02:31', view: 'Handcam POV', note: 'Quan sát nhịp chuyển hướng giữa các cửa sổ trong khu vực nhà thấp tầng.' },
  { _id: 'evidence-hm-04', tag: 'himass', stage: 'qualifiers', map: 'Taego', title: 'Theo dõi mục tiêu di chuyển', duration: '01:38', view: 'POV thi đấu', note: 'Góc nhìn bao quát đường di chuyển qua khu vực đồng trống.' },
  { _id: 'evidence-tv-04', tag: 'tanvuu', stage: 'qualifiers', map: 'Erangel', title: 'Đọc địa hình trước khi tiến', duration: '03:12', view: 'Handcam POV', note: 'Chuỗi kiểm tra địa hình và vật cản trước khi thay đổi vị trí.' },
  { _id: 'evidence-hm-05', tag: 'himass', stage: 'semifinals', map: 'Miramar', title: 'Giữ nhịp quan sát sườn đồi', duration: '02:09', view: 'Handcam POV', note: 'Theo dõi việc đổi hướng quan sát giữa các lớp địa hình trên sườn đồi.' },
  { _id: 'evidence-tv-05', tag: 'tanvuu', stage: 'semifinals', map: 'Taego', title: 'Đối chiếu góc nhìn trong nhà', duration: '01:47', view: 'POV thi đấu', note: 'Các góc nhìn liên tiếp trong không gian hẹp, tập trung vào vùng cửa ra vào.' },
  { _id: 'evidence-hm-06', tag: 'himass', stage: 'finals', map: 'Erangel', title: 'Quan sát từ tuyến sau', duration: '02:45', view: 'Handcam POV', note: 'Góc nhìn từ vị trí phía sau đội hình trong tình huống di chuyển theo nhóm.' },
  { _id: 'evidence-tv-06', tag: 'tanvuu', stage: 'finals', map: 'Miramar', title: 'Kiểm tra đường tiếp cận', duration: '02:03', view: 'POV thi đấu', note: 'Theo dõi thao tác quan sát các đường tiếp cận trên địa hình khô.' },
];

export const evidenceClips = Object.freeze(records.map(record => Object.freeze({
  ...record,
  fps: 60,
  verticalRecoilDeg: {Erangel: 1.4, Miramar: 2.1, Taego: 1.8}[record.map],
  syncOffsetMs: 0,
  playerName: record.tag === 'himass' ? 'Himass' : 'TanVuu',
})));

export const stageLabels = Object.freeze({
  all: 'Tất cả vòng đấu',
  qualifiers: 'Vòng loại',
  semifinals: 'Bán kết',
  finals: 'Chung kết',
});

export const playerLabels = Object.freeze({ all: 'Tất cả tuyển thủ', himass: 'Himass', tanvuu: 'TanVuu' });
