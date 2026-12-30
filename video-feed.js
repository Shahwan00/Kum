/* =================================
   DTMD VIDEO FEED
   Vertical video viewer
================================= */

window.DTMDVideoFeed = {
  overlay: null,
  video: null,
  videos: [],
  currentIndex: 0,

  async open(startPost) {
    if (typeof DTMDPosts === "undefined" || !startPost) return;

    this.videos = (DTMDPosts.feedPosts || DTMDPosts.getPosts()).filter(post =>
      (!DTMDPosts.visibleIds || DTMDPosts.visibleIds.has(String(post.id))) &&
      post.mediaType &&
      post.mediaType.startsWith("video/")
    );

    this.currentIndex = this.videos.findIndex(post =>
      String(post.id) === String(startPost.id)
    );

    if (this.currentIndex < 0) {
  this.videos.unshift(startPost);
  this.currentIndex = 0;
}




document.querySelectorAll(".dtmd-post-media video").forEach(inlineVideo => {
  inlineVideo.pause();
  inlineVideo.muted = true;
});





    this.close();

    const overlay = document.createElement("div");
    overlay.className = "dtmd-video-feed";

    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: #000;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      touch-action: pan-x;
    `;

    const video = document.createElement("video");
    video.style.cssText = `
      width: 100%;
      height: 100%;
      object-fit: contain;
      background: #000;
    `;

    video.playsInline = true;
    video.controls = false;
    video.loop = true;

    const closeButton = document.createElement("button");
    closeButton.textContent = "✕";
    closeButton.style.cssText = `
      position: absolute;
      top: 20px;
      right: 16px;
      z-index: 5;
      width: 42px;
      height: 42px;
      border: 0;
      border-radius: 50%;
      color: white;
      background: #333a;
      font-size: 22px;
    `;

    closeButton.addEventListener("click", () => this.close());

    overlay.append(video, closeButton);
    document.body.appendChild(overlay);

    this.overlay = overlay;
    this.video = video;





// مجموعة صورة البروفايل وعلامة المتابعة
const profileBox = document.createElement("div");

profileBox.style.cssText = `
  position: absolute;
  right: 18px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  width: 58px;
  height: 58px;
`;

// صورة صاحب الفيديو
const profileAvatar = document.createElement("img");

const currentProfile = JSON.parse(
  localStorage.getItem("dtmdProfile") || "{}"
);

profileAvatar.src =
  startPost.author?.username &&
  startPost.author.username === currentProfile.username
    ? currentProfile.profileImage || ""
    : startPost.author?.avatarUrl ||
      startPost.author?.profileImage ||
      "";
  this.profileAvatar = profileAvatar;
profileAvatar.alt = "صورة صاحب الفيديو";

profileAvatar.style.cssText = `
  width: 58px;
  height: 58px;
  display: block;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #39ff14;
  box-shadow: 0 0 10px rgba(57,255,20,.4);
  background: #202a27;
  cursor: pointer;
`;

profileAvatar.addEventListener("click", (event) => {
  event.stopPropagation();
const post = this.videos[this.currentIndex];
const author = post?.author || {};

const profile = JSON.parse(
  localStorage.getItem("dtmdProfile") || "{}"
);

if (author.username && author.username === profile.username) {
  window.location.href = "profile.html";
  return;
}

const userId = author.id || author.userId || author.username;

if (!userId) return;

window.location.href =
  "user-profile.html?id=" + encodeURIComponent(userId);
});


// زر المتابعة أعلى يسار الشاشة
profileBox.appendChild(profileAvatar);
overlay.appendChild(profileBox);

const followButton = document.createElement("button");

followButton.type = "button";
followButton.textContent = "متابعة";

followButton.style.cssText = `
  position: absolute;
  top: 20px;
  left: 16px;
  z-index: 30;
  min-width: 100px;
  height: 40px;
  padding: 0 16px;
  border: 1px solid rgba(255,255,255,0.7);
  border-radius: 9px;
  background: transparent;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
`;

this.followButton = followButton;
followButton.addEventListener("click", async event => {
  event.stopPropagation();
  const author = this.videos[this.currentIndex]?.author;
  const id = author?.id || author?.userId || author?.username;
  if (!id || followButton.disabled) return;
  const following = Boolean(author.isFollowing);
  followButton.disabled = true;
  try {
    const response = await fetch("/api/users/" + encodeURIComponent(id) + "/follow", {
      method: following ? "DELETE" : "POST", credentials: "include",
      headers: {Accept: "application/json"}
    });
    if (!response.ok) throw new Error();
    for (const video of this.videos) {
      const other = video.author;
      if ((other?.id || other?.userId || other?.username) === id) other.isFollowing = !following;
    }
    const current = this.videos[this.currentIndex]?.author;
    followButton.textContent = current?.isFollowing ? "تتابعه" : "متابعة";
  } catch {
    alert("تعذّر تحديث المتابعة. تحقق من اتصال الخادم.");
  } finally { followButton.disabled = false; }
});
overlay.appendChild(followButton);


// شريط الإعجاب والتعليقات والمشاركة
const videoActions = document.createElement("div");

videoActions.style.cssText = `
  position: absolute;
  right: 18px;
  top: calc(50% + 45px);
  z-index: 30;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
`;

const heartButton = document.createElement("button");
heartButton.type = "button";
heartButton.style.cssText = `
  width: 48px;
  height: 48px;
  border: none;
  background: transparent;
  padding: 4px;
  cursor: pointer;
`;

heartButton.innerHTML = `
  <svg width="38" height="38" viewBox="0 0 24 24">
    <defs>
      <linearGradient id="dtmdHeartGradient">
        <stop offset="0%" stop-color="#39ff14"/>
        <stop offset="100%" stop-color="#258bff"/>
      </linearGradient>
    </defs>
    <path
      d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
      fill="none"
      stroke="white"
      stroke-width="1.5"
    />
    <path
      class="dtmd-heart-fill"
      d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
      fill="url(#dtmdHeartGradient)"
      opacity="0"
      style="transition: opacity .7s ease"
    />
  </svg>
`;

const commentButton = document.createElement("button");
commentButton.type = "button";
commentButton.textContent = "💬";
commentButton.style.cssText = `
  width: 48px;
  height: 48px;
  border: none;
  background: transparent;
  color: white;
  font-size: 30px;
  cursor: pointer;
`;

const shareButton = document.createElement("button");
shareButton.type = "button";
shareButton.textContent = "↗";
shareButton.style.cssText = `
  width: 48px;
  height: 48px;
  border: none;
  background: transparent;
  color: white;
  font-size: 32px;
  cursor: pointer;
`;

const likesCount = document.createElement("span");
const commentsCount = document.createElement("span");

[likesCount, commentsCount].forEach(count => {
  count.style.cssText = `
    display: block;
    color: white;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
  `;
});

likesCount.textContent = startPost.likes || 0;
commentsCount.textContent = startPost.comments || 0;

heartButton.appendChild(likesCount);
commentButton.appendChild(commentsCount);

this.likesCount = likesCount;
this.commentsCount = commentsCount;

shareButton.addEventListener("click", event => {
  event.stopPropagation();
  const post = this.videos[this.currentIndex];
  if (post) DTMDPosts.openShareSheet(post);
});
videoActions.append(heartButton, commentButton, shareButton);
overlay.appendChild(videoActions);
heartButton.addEventListener("click", (event) => {
  event.stopPropagation();

  const post = this.videos[this.currentIndex];
  if (!post) return;

  const user = DTMDPosts.getCurrentReactionUser();
if (!user.username) return;

const savedPost = DTMDPosts.getPosts().find(
  item => String(item.id) === String(post.id)
);

if (!savedPost) return;

Object.assign(post, savedPost);

const alreadyLiked = DTMDPosts.getReactions(post).some(
  item => item.username === user.username
);

post.likedByMe = !alreadyLiked;
post.myReaction = alreadyLiked ? null : "❤️";

try {
  if (alreadyLiked) {
    DTMDPosts.removeUserReaction(post);
  } else {
    DTMDPosts.saveUserReaction(post, "❤️");
  }
} catch (error) {
  Object.assign(post, savedPost);
  console.error(error);
  return;
}

if (this.likesCount) {
  this.likesCount.textContent = post.likes || 0;
}
  const heartFill = heartButton.querySelector(".dtmd-heart-fill");
  heartFill.style.opacity = post.likedByMe ? "1" : "0";

  heartButton.style.transform = "scale(1.18)";
  setTimeout(() => {
    heartButton.style.transform = "scale(1)";
  }, 180);
});




commentButton.addEventListener("click", (event) => {
  event.stopPropagation();

  const post = this.videos[this.currentIndex];
  if (!post) return;

  DTMDComments.open(post, {
    updateActivity: () => DTMDPosts.updateActivity(post),
    save: () => DTMDPosts.updateSavedPost(post),
    onChange: () => {
  if (this.commentsCount) {
    this.commentsCount.textContent = post.comments || 0;
  }
}
  });
});










videoActions.querySelectorAll("button").forEach(button => {
  button.style.outline = "none";
  button.style.boxShadow = "none";
  button.style.webkitTapHighlightColor = "transparent";

  button.addEventListener("focus", () => {
    button.style.outline = "none";
    button.style.boxShadow = "none";
  });
});








// شريط تقدم احترافي
const progressBar = document.createElement("div");
progressBar.style.cssText = `
  position: absolute;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 18px;
  background: transparent;
  z-index: 10;
  display: flex;
  align-items: center;
  touch-action: none;
`;

const progressTrack = document.createElement("div");
progressTrack.style.cssText = `
  position: absolute;
  right: 0;
  top: 8px;
  width: 100%;
  height: 2px;
  background: rgba(255,255,255,0.22);
`;

const progressFill = document.createElement("div");
progressFill.style.cssText = `
  width: 0%;
  height: 2px;
  background: #39ff14;
  box-shadow: 0 0 7px #39ff14;
  position: absolute;
  right: 0;
  top: 8px;
`;

const progressThumb = document.createElement("div");
progressThumb.style.cssText = `
  position: absolute;
  right: 0%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #39ff14;
  box-shadow: 0 0 8px #39ff14;
  opacity: 0;
  pointer-events: none;
`;

progressBar.append(progressTrack, progressFill, progressThumb);
overlay.appendChild(progressBar);



let isSeeking = false;

const seekVideo = (event) => {
  const rect = progressBar.getBoundingClientRect();
  const position = Math.max(0, Math.min(1,
    (rect.right - event.clientX) / rect.width
  ));

  if (Number.isFinite(video.duration)) {
    video.currentTime = position * video.duration;
    progressFill.style.width = (position * 100) + "%";
    progressThumb.style.left = (position * 100) + "%";
  }
};

progressBar.addEventListener("pointerdown", event => {
  isSeeking = true;
  progressBar.setPointerCapture(event.pointerId);

  progressFill.style.background = "#00bfff";
  progressThumb.style.background = "#00bfff";
  progressThumb.style.boxShadow = "0 0 10px #00bfff";
  progressThumb.style.opacity = "1";

  seekVideo(event);
  event.stopPropagation();
});

progressBar.addEventListener("pointermove", event => {
  if (!isSeeking) return;
  seekVideo(event);
  event.stopPropagation();
});

progressBar.addEventListener("pointerup", event => {
  isSeeking = false;

  progressFill.style.background = "#39ff14";
  progressThumb.style.background = "#39ff14";
  progressThumb.style.boxShadow = "0 0 8px #39ff14";

  event.stopPropagation();
});

progressBar.addEventListener("touchstart", event => {
  event.stopPropagation();
}, { passive: true });

progressBar.addEventListener("touchend", event => {
  event.stopPropagation();
}, { passive: true });



// الوقت بجانب الشريط
const videoTime = document.createElement("div");
videoTime.style.cssText = `
  position: absolute;
  bottom: 12px;
  right: 12px;
  color: white;
  font-size: 11px;
  font-family: Arial, sans-serif;
  text-shadow: 0 1px 4px #000;
  z-index: 10;
`;
videoTime.textContent = "00:00 / 00:00";
overlay.appendChild(videoTime);

// تحويل الثواني إلى دقائق وثوانٍ
const formatTime = seconds => {
  if (!Number.isFinite(seconds)) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return String(minutes).padStart(2, "0") + ":" +
         String(remaining).padStart(2, "0");
};

// دائرة التشغيل والإيقاف
const playIcon = document.createElement("div");
playIcon.style.cssText = `
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: rgba(0,0,0,0.48);
  border: 1px solid rgba(255,255,255,0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
  pointer-events: none;
  z-index: 11;
`;

overlay.appendChild(playIcon);

// رسم علامة التشغيل أو الإيقاف
const showPlaybackIcon = playing => {
  playIcon.innerHTML = playing
    ? `<svg width="25" height="25" viewBox="0 0 24 24">
         <path d="M7 5h4v14H7z M15 5h4v14h-4z" fill="white"/>
       </svg>`
    : `<svg width="27" height="27" viewBox="0 0 24 24">
         <path d="M8 5v14l11-7z" fill="white"/>
       </svg>`;

  playIcon.style.opacity = "1";
  clearTimeout(playIcon.hideTimer);

  playIcon.hideTimer = setTimeout(() => {
    playIcon.style.opacity = "0";
  }, 650);
};

// تحديث الشريط والوقت
const updateProgress = () => {
  if (!this.overlay?.isConnected || this.video !== video) return;

  if (Number.isFinite(video.duration) && video.duration > 0) {
    const percentage = (video.currentTime / video.duration) * 100;

    progressFill.style.width = percentage + "%";
progressThumb.style.right = percentage + "%";
    videoTime.textContent =
      formatTime(video.currentTime) + " / " +
      formatTime(video.duration);
  }

  requestAnimationFrame(updateProgress);
};

requestAnimationFrame(updateProgress);

// الضغط للتشغيل والإيقاف
video.addEventListener("click", () => {
  if (video.paused) {
    video.play().then(() => {
      showPlaybackIcon(true);
    }).catch(() => {});
  } else {
    video.pause();
    showPlaybackIcon(false);
  }
});



    let startY = 0;

    overlay.addEventListener("touchstart", event => {
      startY = event.touches[0].clientY;
    }, { passive: true });

    overlay.addEventListener("touchend", event => {
      const difference =
        startY - event.changedTouches[0].clientY;

      if (Math.abs(difference) < 70) return;

      if (difference > 0) {
        this.next();
      } else {
        this.previous();
      }
    }, { passive: true });

    await this.showCurrent();
  },

  async showCurrent() {
    const savedPost = DTMDPosts.getPosts().find(
      item => String(item.id) ===
        String(this.videos[this.currentIndex]?.id)
    );

    if (savedPost) {
      const following = this.videos[this.currentIndex]?.author?.isFollowing;
      if (savedPost.author && following !== undefined) savedPost.author.isFollowing = following;
      this.videos[this.currentIndex] = savedPost;

      if (this.likesCount) {
        this.likesCount.textContent = savedPost.likes || 0;
      }

      if (this.commentsCount) {
        this.commentsCount.textContent = savedPost.comments || 0;
      }
    }
    if (!this.overlay || !this.video) return;

    const post = this.videos[this.currentIndex];
    if (!post) return;

    const profile = JSON.parse(localStorage.getItem("dtmdProfile") || "{}");
    const author = post.author || {};
    const own = author.username && author.username === profile.username;
    this.followButton.style.display = own || !(author.id || author.userId || author.username) ? "none" : "block";
    this.followButton.textContent = author.isFollowing ? "تتابعه" : "متابعة";
    this.profileAvatar.src = (own ? profile.profileImage : author.avatarUrl || author.profileImage) || "";
    const user = DTMDPosts.getCurrentReactionUser();

const liked = Boolean(user.username) &&
  DTMDPosts.getReactions(post).some(
    item => item.username === user.username
  );

const heartFill = this.overlay.querySelector(
  ".dtmd-heart-fill"
);

if (heartFill) {
  heartFill.style.opacity = liked ? "1" : "0";
}

this.video.pause();

const activeVideo = this.video;
const url = await DTMDPosts.getMedia(post);
if (activeVideo !== this.video || post !== this.videos[this.currentIndex]) return;

    if (!this.overlay || !this.overlay.isConnected) return;

    this.video.src = url || "";
    this.video.load();

    if (url) {
      this.video.play().catch(() => {});
    }
  },

  next() {
    if (this.currentIndex >= this.videos.length - 1) return;

    this.currentIndex++;
    this.showCurrent();
  },

  previous() {
    if (this.currentIndex <= 0) return;

    this.currentIndex--;
    this.showCurrent();
  },

  close() {
    if (this.video) {
      this.video.pause();
      this.video.removeAttribute("src");
      this.video.load();
    }

    if (this.overlay) {
      this.overlay.remove();
    }

    this.video = null;
    this.overlay = null;
  }
};