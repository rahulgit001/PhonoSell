/* Shared PhonoSell component runtime */
const $ = (selector) => document.querySelector(selector);
const money = (number) => '₹' + number.toLocaleString('en-IN');
const toast = (message) => {
  const element = $('#toast');
  if (!element) return;
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => element.classList.remove('show'), 2200);
};

/* ---------- Sell quote data ---------- */
const DATA={
  Smartphone:{icon:'📱',models:{
    'iPhone 17 Pro Max':{base:72000,st:[256,512,1024]},
    'iPhone 17 Pro':{base:68000,st:[256,512,1024]},
    'iPhone 17':{base:52000,st:[128,256,512]},
    'iPhone 16 Pro Max':{base:58000,st:[256,512,1024]},
    'iPhone 16 Pro':{base:52000,st:[128,256,512,1024]},
    'iPhone 16':{base:42000,st:[128,256,512]},
    'iPhone 15 Pro Max':{base:48000,st:[256,512,1024]},
    'iPhone 15 Pro':{base:42000,st:[128,256,512,1024]},
    'iPhone 15':{base:35000,st:[128,256,512]},
    'iPhone 14 Pro Max':{base:39000,st:[128,256,512,1024]},
    'iPhone 14 Pro':{base:34000,st:[128,256,512,1024]},
    'iPhone 14':{base:28000,st:[128,256,512]},
    'iPhone 13 Pro Max':{base:30000,st:[128,256,512,1024]},
    'iPhone 13 Pro':{base:28000,st:[128,256,512,1024]},
    'iPhone 13':{base:32000,st:[128,256,512]},
    'iPhone 13 mini':{base:22000,st:[128,256,512]},
    'iPhone 12 Pro Max':{base:24000,st:[128,256,512]},
    'iPhone 12 Pro':{base:22000,st:[128,256,512]},
    'iPhone 12':{base:24000,st:[64,128,256]},
    'iPhone 12 mini':{base:18000,st:[64,128,256]},
    'iPhone 11 Pro Max':{base:18000,st:[64,256,512]},
    'iPhone 11 Pro':{base:16000,st:[64,256,512]},
    'iPhone 11':{base:15000,st:[64,128,256]},
    'Samsung Galaxy S24 Ultra':{base:52000,st:[256,512,1024]},
    'Samsung Galaxy S24':{base:38000,st:[128,256,512]},
    'Samsung Galaxy S23 Ultra':{base:42000,st:[256,512,1024]},
    'Samsung Galaxy S23':{base:30000,st:[128,256,512]},
    'Samsung Galaxy S21':{base:19000,st:[128,256]},
    'OnePlus 12':{base:36000,st:[256,512,1024]},
    'OnePlus 11':{base:28000,st:[128,256,512]},
    'OnePlus 9':{base:15000,st:[128,256]},
    'Redmi Note 13 Pro':{base:14000,st:[128,256,512]},
    'Redmi Note 12':{base:7500,st:[64,128]},
    'Google Pixel 9 Pro':{base:50000,st:[128,256,512,1024]},
    'Google Pixel 8':{base:30000,st:[128,256,512]}
  }},
  Laptop:{icon:'💻',models:{'MacBook Air M1':{base:42000,st:[256,512]},'Dell Inspiron 15':{base:18000,st:[256,512]},'HP Pavilion 14':{base:20000,st:[512]}}},
  Tablet:{icon:'📲',models:{'iPad 9th Gen':{base:19000,st:[64,256]},'Galaxy Tab S7':{base:22000,st:[128,256]}}},
  Watch:{icon:'⌚',models:{'Apple Watch SE':{base:11000,st:[32]},'Galaxy Watch 4':{base:7000,st:[16]}}},
  Console:{icon:'🎮',models:{'PlayStation 5':{base:34000,st:[825]},'Xbox Series S':{base:18000,st:[512]}}},
  Camera:{icon:'📷',models:{'Canon EOS 200D':{base:26000,st:[0]},'Sony ZV-1':{base:38000,st:[0]}}},
  Headphone:{icon:'🎧',models:{'AirPods Pro':{base:9000,st:[0]},'Sony WH-1000XM4':{base:13000,st:[0]}}},
  Mac:{icon:'🖥️',models:{'iMac 24" M1':{base:60000,st:[256,512]},'Mac mini M1':{base:28000,st:[256,512]}}}
};
window.Phonosell = {
  $, money, toast,
  DATA,
  state: { cat: 'Smartphone', extra: 0 }
};
