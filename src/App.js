// src/App.js
import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import './App.css'; 

// ==========================================
// 1. COMPONENT: MUSIC (Giao diện hiển thị)
// ==========================================
// Nhận các props từ Component cha truyền xuống
function MusicTab({ 
  songs, currentSong, currentSongIndex, isPlaying, setIsPlaying, 
  currentTime, setCurrentTime, duration, audioRef, setCurrentSongIndex 
}) {
  
  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const handleNext = () => setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  const handlePrev = () => setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="tab-content fade-in">
      <div className="music-player-card">
        <div className="player-main">
          <img 
            key={currentSong.cover}
            src={currentSong.cover} 
            alt="Cover" 
            className="player-cover" 
            onError={(e) => { e.target.src = "https://via.placeholder.com/280"; }} 
          />
          <h3 className="player-title">{currentSong.title}</h3>
          <p className="player-artist">{currentSong.artist}</p>

          <div className="player-controls">
            <div className="time-info">
              <span>{formatTime(currentTime)}</span>
              <input 
                type="range" 
                min="0" max={duration || 0} 
                value={currentTime} 
                onChange={(e) => {
                  if (audioRef.current) {
                    audioRef.current.currentTime = e.target.value;
                    setCurrentTime(e.target.value); // Ép thanh trượt chạy ngay lập tức khi kéo
                  }
                }}
                className="timeline-slider"
              />
              <span>{formatTime(duration)}</span>
            </div>
            
            <div className="btn-group">
              <button onClick={handlePrev}>⏮</button>
              <button className="main-play-btn" onClick={togglePlay}>
                {isPlaying ? '⏸' : '▶'}
              </button>
              <button onClick={handleNext}>⏭</button>
            </div>
          </div>
        </div>

        <div className="playlist-container">
          {songs.map((song, index) => (
            <div 
              key={index} 
              className={`playlist-item ${currentSongIndex === index ? 'active' : ''}`}
              onClick={() => { setCurrentSongIndex(index); setIsPlaying(true); }}
            >
              <img src={song.cover} alt="small-cover" onError={(e) => { e.target.src = "https://via.placeholder.com/55"; }} />
              <div className="song-info">
                <p className="song-name">{song.title}</p>
                <p className="song-artist">{song.artist}</p>
              </div>
              {currentSongIndex === index && isPlaying && (
                <div className="playing-wave"><span></span><span></span><span></span></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. COMPONENT: LETTER (Bản Tình Cảm)
// ==========================================
function LetterTab() {
  const [text, setText] = useState('');
  
  // Đoạn văn ngôn tình siêu ngọt ngào
  const fullText = "Gửi người con gái anh yêu. Hôm nay là một ngày thật đặc biệt, ngày thế giới đón chào một thiên thần nhỏ bé nhưng lại là cả thế giới đối với anh. Cảm ơn em vì đã bước vào cuộc đời anh, luôn thấu hiểu và sưởi ấm trái tim anh bằng nụ cười rạng rỡ ấy. Anh mong tuổi mới sẽ mang đến cho em thật nhiều bình an, rực rỡ và hạnh phúc. Dù tương lai có ra sao, hãy luôn nhớ rằng phía sau em vẫn luôn có vòng tay anh che chở. Chúc mừng sinh nhật công chúa của anh! ❤️";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) clearInterval(timer);
    }, 60); // Tốc độ gõ chữ: 60ms (hơi chậm lại một chút để đọc cảm xúc hơn)
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="tab-content fade-in">
      <h2>Gửi người thương 💌</h2>
      <div className="letter-paper">
        <p className="typewriter-text">{text}</p>
        <div className="letter-signature">
          Yêu em vô vàn. 
          <img src={process.env.PUBLIC_URL + "/heart-signature.png"} alt="Signature" onError={(e) => e.target.style.display = 'none'} />
        </div>
      </div>
    </div>
  );
}
// ==========================================
// 3. COMPONENT: IMAGE 
// ==========================================
function ImageTab() {
  const images = [
    process.env.PUBLIC_URL + "/anh1.jpg",
    process.env.PUBLIC_URL + "/anh2.jpg",
    process.env.PUBLIC_URL + "/anh3.jpg",
    process.env.PUBLIC_URL + "/anh4.jpg",
    process.env.PUBLIC_URL + "/anh5.jpg",
    process.env.PUBLIC_URL + "/anh6.jpg",
    process.env.PUBLIC_URL + "/anh7.jpg",
    process.env.PUBLIC_URL + "/anh8.jpg",
    process.env.PUBLIC_URL + "/anh9.jpg",
    process.env.PUBLIC_URL + "/anh10.jpg",
    process.env.PUBLIC_URL + "/anh11.jpg",
    process.env.PUBLIC_URL + "/anh12.jpg",
    process.env.PUBLIC_URL + "/anh13.jpg",
    process.env.PUBLIC_URL + "/anh14.jpg",
  ];

  return (
    <div className="tab-content fade-in">
      <h2>KHOẢNH KHẮC ĐÁNG NHỚ 📸</h2>
      <div className="image-gallery-wrapper">
        <div className="gallery-header">HAPPY BIRTHDAY MY LOVE</div>
        
        <div className="scrolling-row-container row-top">
          <div className="scrolling-row">
            {images.concat(images).map((src, index) => (
              <img key={`top-${index}`} src={src} alt={`Anh ${index + 1}`} className="gallery-img" />
            ))}
          </div>
          <div className="scroll-text text-top">HAPPY BIRTHDAY MY LOVE</div>
        </div>

        <div className="scrolling-row-container row-bottom">
          <div className="scrolling-row">
            {images.concat(images).map((src, index) => (
              <img key={`bottom-${index}`} src={src} alt={`Anh ${index + 1}`} className="gallery-img" />
            ))}
          </div>
          <div className="scroll-text text-bottom">HAPPY BIRTHDAY MY LOVE</div>
        </div>
        
        <div className="gallery-footer">HAPPY BIRTHDAY MY LOVE</div>
      </div>
    </div>
  );
}

// ==========================================
// 4. COMPONENT: GIFT (Quà tặng bí mật)
// ==========================================
function GiftTab() {
  const [showVideo, setShowVideo] = useState(false);

  const triggerConfetti = () => {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff6b6b', '#4ecdc4', '#f8b500', '#61dafb']
    });

    setShowVideo(true);
  };

  return (
    <div className="tab-content fade-in text-center gift-tab-background">
      <h2>Tadaaaa! 🎁</h2>
      <p>Một món quà tinh thần đặc biệt nhất.</p>

      <button className="gift-button" onClick={triggerConfetti}>
        Mở Quà Ngay!
      </button>

      {showVideo && (
        <div className="video-modal">
          <button
            className="close-btn"
            onClick={() => setShowVideo(false)}
          >
            ✖
          </button>

          <video width="800" controls autoPlay>
            <source src="/videos/gift.mp4" type="video/mp4" />
            Trình duyệt không hỗ trợ video.
          </video>
        </div>
      )}
    </div>
  );
}


// ==========================================
// COMPONENT CHÍNH: QUẢN LÝ APP (Gắn thẻ Audio ở đây)
// ==========================================
export default function BirthdayApp() {
  const [pin, setPin] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState(null); 
  const [error, setError] = useState('');

  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const songs = [
    {
      title: "Ai Ngoài Anh",
      artist: "VSTRA",
      src: process.env.PUBLIC_URL + "/song1.mp3",
      cover: process.env.PUBLIC_URL + "/cover1.jpg"
    },
    {
      title: "Người Im Lặng Gặp Người Hay Nói",
      artist: "HIEUTHUHAI",
      src: process.env.PUBLIC_URL + "/song2.mp3",
      cover: process.env.PUBLIC_URL + "/cover2.jpg"
    },
    {
      title: "Dạo Gần Đây Anh Thấy Anh Không Bằng Người Ta",
      artist: "HIEUTHUHAI",
      src: process.env.PUBLIC_URL + "/song3.mp3",
      cover: process.env.PUBLIC_URL + "/cover3.jpg" 
    },
    {
      title: "Ordinary",
      artist: "White Man",
      src: process.env.PUBLIC_URL + "/song4.mp3",
      cover: process.env.PUBLIC_URL + "/cover4.jpg"
    }
  ];

  const currentSong = songs[currentSongIndex];

  // Xóa bỏ cái useEffect đếm thời gian lỗi ở đây đi, chỉ giữ lại hiệu ứng Play/Pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(e => console.log("Chưa thể phát nhạc:", e));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSongIndex]);

  const SECRET_PIN = '1412';

  const handleNumberClick = (num) => {
    if (pin.length < 4) {
      setPin(prev => prev + num);
      setError('');
    }
  };

  const handleDelete = () => setPin(prev => prev.slice(0, -1));

  useEffect(() => {
    if (pin.length === 4) {
      if (pin === SECRET_PIN) {
        setTimeout(() => setIsUnlocked(true), 300);
      } else {
        setError('Mã sai rồi, thử lại xem! 🕵️‍♂️');
        setTimeout(() => setPin(''), 500);
      }
    }
  }, [pin]);

  if (!isUnlocked) {
    return (
      <div className="container login-screen-split fade-in">
        <div className="login-photo-section">
          <div className="login-photo-vertical-frame">
            <img 
              src={process.env.PUBLIC_URL + "/recipient-photo.jpg"} 
              alt="Recipient" 
              onError={(e) => { e.target.src = "https://via.placeholder.com/320x550?text=Recipient"; }}
            />
          </div>
        </div>
        <div className="login-controls-section">
          <h2>Nhập mã PIN để mở quà 🔐</h2>
          <div className="pin-display">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className={`pin-dot ${index < pin.length ? 'filled' : ''}`}></div>
            ))}
          </div>
          {error && <p className="error-text shake-animation">{error}</p>}
          <div className="numpad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button key={num} className="num-btn" onClick={() => handleNumberClick(num.toString())}>{num}</button>
            ))}
            <button className="num-btn empty" disabled></button>
            <button className="num-btn" onClick={() => handleNumberClick('0')}>0</button>
            <button className="num-btn delete-btn" onClick={handleDelete}>⌫</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container dashboard fade-in">
      <h1>🎉 Mừng Sinh Nhật! 🎉</h1>

      <div className="menu-grid">
        <button onClick={() => setActiveTab('music')} className={activeTab === 'music' ? 'active' : ''}>🎵 Music</button>
        <button onClick={() => setActiveTab('letter')} className={activeTab === 'letter' ? 'active' : ''}>💌 Letter</button>
        <button onClick={() => setActiveTab('image')} className={activeTab === 'image' ? 'active' : ''}>📸 Image</button>
        <button onClick={() => setActiveTab('gift')} className={activeTab === 'gift' ? 'active' : ''}>🎁 Gift</button>
      </div>

      <div className="content-area">
        
        {/* ĐÂY LÀ CHÌA KHÓA: Gắn sự kiện thời gian trực tiếp vào thẻ audio */}
        <audio 
          ref={audioRef} 
          src={currentSong?.src} 
          onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.target.duration)}
          onEnded={() => setCurrentSongIndex((prev) => (prev + 1) % songs.length)}
        />

        {!activeTab && <p className="hint-text">Hãy chọn một mục để khám phá nhé!</p>}
        
        {activeTab === 'music' && (
          <MusicTab 
            songs={songs}
            currentSong={currentSong}
            currentSongIndex={currentSongIndex}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            currentTime={currentTime}
            setCurrentTime={setCurrentTime}
            duration={duration}
            audioRef={audioRef}
            setCurrentSongIndex={setCurrentSongIndex}
          />
        )}
        {activeTab === 'letter' && <LetterTab />}
        {activeTab === 'image' && <ImageTab />}
        {activeTab === 'gift' && <GiftTab />}
      </div>
    </div>
  );
}