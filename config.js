/* =========================================================
   CẤU HÌNH TRANG WEB BIO (Chỉnh sửa toàn bộ thông tin tại đây)
   ========================================================= */
window.BIO_CONFIG = {
  // 1. Ảnh bìa & nền động (dán đường dẫn file trong máy/project hoặc URL: .gif, .webp, .png, .jpg, .mp4, .webm)
  // Ví dụ: backgroundMedia: "assets/bg.gif" hoặc bannerMedia: "assets/banner.mp4"
  // Để "" nếu muốn dùng hiệu ứng canvas động mặc định
  media: {
    backgroundMedia: "pic/bg.mp4",
    bannerMedia: "pic/banner.mp4",
    bannerTitle: "Y U N A   :   W E L C O M E",
    bannerSubtitle: "Memories of fallen leaves",
  },

  // 2. Thông tin hồ sơ chính
  profile: {
    avatar: "pic/avt.png", // Đường dẫn ảnh đại diện (.png, .jpg, .gif, .webp) hoặc URL (để "" dùng ảnh mặc định)
    avatarFrame: "static.gif", // Đường dẫn ảnh/GIF viền Discord (Avatar Decoration) cho avatar chính (để "" nếu không dùng ảnh)
    discordBorder: true, // true: bật viền phát sáng phong cách Discord quanh avatar chính
    name: "Yuna",
    subtitle: "Thao Linh",
    initialViews: 3811,
    quote:
      "Đường đời lắm nỗi lo âu, mới đẻ thì bé sống lâu thì già",
    location: "Can Tho, Viet Nam",
    socialLinks: {
      tiktok: "https://www.tiktok.com/@yunaa06_", // Để "" sẽ tự lấy link ở tiktokCard.url
      discord: "https://discord.com/users/878498815357894716", // Để "" sẽ tự lấy link ở discordCard.url
      facebook: "https://www.facebook.com/Yunari06", // Dán link Facebook của bạn vào đây
      spotify: "https://open.spotify.com/user/31qfycl2htfcgdiqiep4vhbqp4fq?si=8b1c9b932f684f99", // Dán link Spotify của bạn vào đây
      email: "[EMAIL_ADDRESS]", // Dán địa chỉ email của bạn vào đây (vd: "ten@gmail.com")
    },
  },

  // 3. Thẻ hoạt động (ĐANG NGHE)
  studio: {
    avatar: "pic/minecraft.png", // Ảnh/icon thẻ hoạt động (để "" dùng icon mặc định)
    status: "ĐANG CHƠI",
    title: "MINECRAFT",
    subtitle: "Chilll",
    initialSeconds: 5 * 3600 + 20 * 60 + 49,
  },

  // 4. Nút DONATE & Hi Seri
  donate: {
    cardTitle: "DONATE",
    cardDesc: "dev này hơi đói 😀",
    modalTitle: "DONATE",
    modalIntro: "Cảm ơn bạn đã ghé thăm và ủng hộ!",
    // Dán đường dẫn ảnh QR (.png, .jpg) hoặc link ảnh VietQR vào đây (để "" sẽ hiện QR mẫu)
    qrImage: "pic/qr.jpg",
    bankName: "MoMo",
    accountNumber: "",
    accountName: "",
    transferNote: "",
  },

  hiSeri: {
    cardTitle: "Hey Seri",
    cardDesc: "Bộ sưu tập",
    modalTitle: "Hey Seri",
    modalIntro: "Bộ sưu tập",
    modalBoxHtml:
      "",
  },

  // 5. Thẻ Discord, YouTube, TikTok
  discordCard: {
    avatar: "pic/avt.png", // Avatar Discord (để "" dùng avatar mặc định)
    avatarFrame: "static.gif", // Đường dẫn ảnh/GIF viền Discord cho thẻ Discord (để "" dùng viền Discord mặc định)
    displayName: "Yuna",
    username: "Mahiruchar",
    url: "https://discord.com/users/878498815357894716",
    statusText: "Online 🟢",
    roleText: "Dev",
    note: "",
  },

  youtubeCard: {
    avatar: "", // Avatar YouTube (để "" dùng avatar mặc định)
    displayName: "Soon",
    handle: "soon",
    url: "https://youtube.com",
    subscribers: "8,3 N",
    videos: "0",
    views: "0",
    contentTags: "soon",
    highlight: "soon",
    note: "",
  },

  tiktokCard: {
    avatar: "", // Avatar TikTok (để "" dùng avatar mặc định)
    displayName: "Yuna",
    handle: "@yunaa06_",
    url: "https://www.tiktok.com/@yunaa06_",
    topic: "Minecraft",
    hashtag: "...",
    note: "",
  },

  // 6. Danh sách nhạc (ĐANG PHÁT)
  // - defaultTrack: Số thứ tự bài mặc định khi vào trang (0 = bài đầu, 1 = bài thứ hai...) HOẶC tên bài hát (vd: "Shape of You")
  // - alwaysStartWithDefault: true = luôn mở bài mặc định khi vào/F5; false = nhớ bài đã nghe lần trước
  // - autoPlayOnVisit: true = tự động phát khi vào trang (nếu trình duyệt chặn, sẽ phát ngay khi chạm/click lần đầu)
  // - src: Đường dẫn file nhạc (.mp3, .wav, .ogg) hoặc URL (để "" nếu chạy mô phỏng)
  // - lyric: Đường dẫn file lyric .srt riêng cho từng bài (ví dụ: "lyric/shapeofyou.srt")
  defaultTrack: 2,
  alwaysStartWithDefault: true,
  autoPlayOnVisit: true,
  tracks: [
    { title: "Cho Anh Quay Về", artist: "Trịnh Đình Quang", duration: "3:40", src: "music/choanhquayve.mp3", lyric: "lyric/file.srt" },
    { title: "Shape of You", artist: "Ed Sheeran", duration: "3.51", src: "music/ShapeOfYou.mp3", lyric: "lyric/shapeofyou.srt" },
    { title: "Co Tham Khong Ve", artist: "Jokes Bii, Phát Hồ, Sinike", duration: "4:14", src: "music/cothamkhongve.mp3", lyric: "lyric/cothamkhongve.srt" },
  ],

  // 7. Hiệu ứng thời tiết tự động chuyển đổi
  weather: {
    autoSwitch: true, // true: tự động chuyển, false: giữ cố định
    switchIntervalSec: 15, // Thời gian mỗi hiệu ứng (giây)
    modes: ["rain"], // Thứ tự: mưa -> hoa rơi -> lá rơi "sakura", "leaves
    initialMode: "rain",
    initialIntensityIdx: 0, // 0: Nhẹ, 1: Vừa, 2: Nặng
  },
};
