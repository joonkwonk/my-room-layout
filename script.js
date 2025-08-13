const room = document.getElementById('room');
const furnitures = document.querySelectorAll('.furniture');
let currentItem = null, offsetX = 0, offsetY = 0;

// 드래그 시작
furnitures.forEach(item => {
  item.addEventListener('mousedown', e => {
    currentItem = item;
    offsetX = e.offsetX;
    offsetY = e.offsetY;
  });
});

// 드래그 중
document.addEventListener('mousemove', e => {
  if (currentItem) {
    const x = e.pageX - room.offsetLeft - offsetX;
    const y = e.pageY - room.offsetTop - offsetY;
    currentItem.style.left = `${Math.max(0, Math.min(room.clientWidth - currentItem.clientWidth, x))}px`;
    currentItem.style.top = `${Math.max(0, Math.min(room.clientHeight - currentItem.clientHeight, y))}px`;
  }
});

// 드래그 끝
document.addEventListener('mouseup', () => {
  currentItem = null;
});

// 저장
document.getElementById('saveBtn').addEventListener('click', () => {
  const positions = [];
  furnitures.forEach(item => {
    positions.push({
      name: item.dataset.name,
      left: item.style.left,
      top: item.style.top
    });
  });
  localStorage.setItem('roomLayout', JSON.stringify(positions));
  alert('✅ 배치가 저장되었습니다!');
});

// 불러오기
document.getElementById('loadBtn').addEventListener('click', () => {
  const saved = localStorage.getItem('roomLayout');
  if (saved) {
    const positions = JSON.parse(saved);
    positions.forEach(pos => {
      const item = [...furnitures].find(f => f.dataset.name === pos.name);
      if (item) {
        item.style.left = pos.left;
        item.style.top = pos.top;
      }
    });
    alert('📂 저장된 배치를 불러왔습니다!');
  } else {
    alert('⚠️ 저장된 배치가 없습니다.');
  }
});

// 초기화
document.getElementById('resetBtn').addEventListener('click', () => {
  furnitures.forEach(item => {
    item.style.left = '30px';
    item.style.top = '30px';
  });
  localStorage.removeItem('roomLayout');
});
