
/* =========================================
   DTMD - PROFESSIONAL POSTS SYSTEM
   Trending + Animated Fire + 72 Hours
========================================= */

const DTMDPosts = {

  // إعدادات النظام
  settings: {
    lightLikes: 200,
    mediumLikes: 500,
    hotLikes: 1000,
    inactiveHours: 72
  },

  // التصميم
  styles: `
    .dtmd-posts-area {
      background: linear-gradient(
        135deg,
        rgba(190,255,215,.65),
        rgba(190,235,255,.55)
      );
      border: 1px solid rgba(255,255,255,.8);
      border-radius: 22px;
      padding: 14px;
      position: relative;
      isolation: isolate;
    }

    .dtmd-post-card {
      position: relative;
      background: rgba(255,255,255,.92);
      border: 1px solid rgba(255,255,255,.95);
      border-radius: 20px;
      padding: 14px;
      margin-bottom: 17px;
      box-shadow: 0 8px 25px rgba(20,100,80,.12);
      backdrop-filter: blur(14px);
      overflow: visible;
      isolation: isolate;
    }

    /* إطار النار المتحرك */

    .dtmd-post-card.trend-light::before,
    .dtmd-post-card.trend-medium::before,
    .dtmd-post-card.trend-hot::before {
      content: "";
      position: absolute;
      inset: -3px;
      border-radius: 23px;
      z-index: -1;
      background: conic-gradient(
        from 0deg,
        #ff3b16,
        #ffb52e,
        #ff4a00,
        #ffe66d,
        #ff3b16
      );
      animation: dtmdFire 3s linear infinite;
    }

    .dtmd-post-card.trend-light::before {
      opacity: .65;
      filter: blur(3px);
    }

    .dtmd-post-card.trend-medium::before {
      opacity: .9;
      filter: blur(5px);
      animation-duration: 2s;
    }

    .dtmd-post-card.trend-hot::before {
      opacity: 1;
      filter: blur(7px);
      animation-duration: 1.2s;
    }

    @keyframes dtmdFire {
      to { transform: rotate(360deg); }
    }

    .dtmd-trend-label {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 5px 10px;
      border-radius: 20px;
      background: #fff0df;
      color: #e65b16;
      font-size: 12px;
      font-weight: bold;
      margin-bottom: 9px;
    }

    .dtmd-fire-icon {
      display: inline-block;
      animation: dtmdFlame  .65s ease-in-out infinite alternate;
    }

    @keyframes dtmdFlame {
      from { transform: scale(1) rotate(-5deg); }
      to { transform: scale(1.2) rotate(5deg); }
    }

    /* إطار الصورة */

    .dtmd-post-media {
      width: 100%;
      overflow: hidden;
      border-radius: 16px;
      position: relative;
      padding: 3px;
      box-sizing: border-box;
      margin-top: 10px;
    }

    .dtmd-post-media.image {
  background: #000;
  padding: 1px;
  animation: none;
}
/* إطار الفيديو */
.dtmd-post-media.video {
  background: #000;
  padding: 1px;
  animation: none;
}

    @keyframes dtmdImageFrame {
      0%,100% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
    }

    @keyframes dtmdVideoFrame {
      0%,100% { background-position: 100% 50%; }
      50% { background-position: 0% 50%; }
    }

    .dtmd-post-media img,
    .dtmd-post-media video {
      display: block;
      width: 100%;
      max-height: 430px;
      object-fit: cover;
      border-radius: 13px;
      background: #e9f5ef;
    }

    .dtmd-post-text {
      color: #20352b;
      font-size: 15px;
      line-height: 1.8;
      overflow-wrap: anywhere;
      margin: 10px 0;
    }

    .dtmd-post-counts {
      display: flex;
      justify-content: space-between;
      color: #668071;
      font-size: 12px;
      margin-top: 10px;
    }

    .dtmd-post-actions {
      display: flex;
      justify-content: space-around;
      align-items: center;
      gap: 8px;
      border-top: 1px solid #e3eee8;
      margin-top: 12px;
      padding-top: 10px;
    }

    .dtmd-action {
      border: 0;
      background: transparent;
      color: #405c4c;
      font-size: 14px;
      padding: 9px 8px;
      border-radius: 12px;
      cursor: pointer;
    }

    .dtmd-action:active {
      background: #e5f8eb;
      transform: scale(.96);
    }









    .dtmd-like {
      color: #16a34a;
      font-weight: bold;
    }

    .dtmd-like.active {
      color: #00b85c;
      text-shadow: 0 0 9px rgba(0,220,100,.55);
    }

    .dtmd-reactions {
      display: none;
      gap: 9px;
      padding: 10px;
      background: white;
      border: 1px solid #d8eee0;
      border-radius: 30px;
      width: fit-content;
      box-shadow: 0 5px 20px rgba(0,0,0,.12);
      margin-bottom: 8px;
    }

    .dtmd-reactions.show {
      display: flex;
    }

    .dtmd-reaction {
      border: 0;
      background: transparent;
      font-size: 25px;
      cursor: pointer;
    }

    .dtmd-reaction:active {
      transform: scale(1.3);
    }

    .dtmd-comment {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid #dcebe2;
      border-radius: 12px;
      padding: 10px;
      margin-top: 10px;
      color: #20352b;
    }

    .dtmd-comments-list {
      margin-top: 8px;
      color: #405c4c;
      font-size: 13px;
    }

    .dtmd-comment-item {
      background: #f0f8f3;
      padding: 8px;
      border-radius: 10px;
      margin-top: 6px;
      overflow-wrap: anywhere;
    }
  
  
  
  
  
  
  .dtmd-more-button {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px;
  border: none;
  background: transparent;
  cursor: pointer;
}

.dtmd-more-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  display: block;
}

.dtmd-more-dot.red {
  background-color: #ff3030;
}

.dtmd-more-dot.blue {
  background-color: #258bff;
}

.dtmd-more-dot.green {
  background-color: #16b957;
}





/* نافذة الخيارات */
.dtmd-more-menu {
  display: none;
  position: absolute;
  left: 10px;
  bottom: 45px;
  width: 210px;
  max-width: 80vw;
  padding: 10px;
  background: linear-gradient(
    135deg,
    rgba(15,85,65,.88),
    rgba(12,35,75,.92)
  );
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(125,240,255,.75);
  border-radius: 22px;
  box-shadow:
    -3px 0 15px rgba(57,255,20,.25),
    3px 0 15px rgba(37,139,255,.35),
    inset 0 0 12px rgba(255,255,255,.15);
  z-index: 100;
}

.dtmd-more-menu.show {
  display: block;
}

.dtmd-more-item {
  display: block;
  width: 100%;
  box-sizing: border-box;
  padding: 12px 10px;
  margin: 5px 0;
  border: 1px solid rgba(255,255,255,.18);
  border-radius: 12px;
  background: rgba(255,255,255,.09);
  color: #ffffff;
  text-align: right;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background .2s;
}

.dtmd-more-item:active {
  background: rgba(60,200,255,.25);
  border-color: rgba(100,255,200,.65);
  transform: scale(.97);
}






@keyframes dtmdColorCycle {
  0%, 100% { background-color: #ff3030; }
  33% { background-color: #258bff; }
  66% { background-color: #16b957; }
}
  
  
  
  
  .dtmd-more-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  display: block;
}
  
  

  
  

    .dtmd-sheet-list {
      flex: 1;
      overflow-y: auto;
      padding: 12px;
    }

    .dtmd-comment-replies {
      margin-right: 25px;
      padding-right: 10px;
      border-right: 2px solid #dcebe2;
    }

    .dtmd-comment-reply-button {
      border: 0;
      background: transparent;
      color: #258bff;
      padding: 6px;
      cursor: pointer;
    }

    .dtmd-sheet-input-row {
      display: flex;
      gap: 8px;
      padding: 12px;
      border-top: 1px solid #eee;
    }

    .dtmd-sheet-input {
      flex: 1;
      min-width: 0;
      border: 1px solid #dcebe2;
      border-radius: 20px;
      padding: 12px;
      color: #111;
    }

    .dtmd-sheet-send {
      border: 0;
      border-radius: 20px;
      padding: 10px 16px;
      background: #258bff;
      color: white;
      cursor: pointer;
    }
    `,
  
  
  

  // تثبيت التصميم
  install() {
    if (document.getElementById("dtmd-posts-styles")) return;

    const style = document.createElement("style");
    style.id = "dtmd-posts-styles";
    style.textContent = this.styles;
    document.head.appendChild(style);
    window.addEventListener("scroll", () => {
  document.querySelectorAll(".dtmd-more-menu.show")
    .forEach(menu => menu.classList.remove("show"));
}, { capture: true, passive: true });

document.addEventListener("click", event => {
  if (!event.target.closest(
    ".dtmd-more-menu, .dtmd-more-button"
  )) {
    document.querySelectorAll(".dtmd-more-menu.show")
      .forEach(menu => menu.classList.remove("show"));
  }
});
  },

  // قراءة المنشورات
  getPosts() {
    try {
      const posts = JSON.parse(localStorage.getItem("dtmdPosts") || "[]");
      return Array.isArray(posts) ? posts : [];
    } catch {
      return [];
    }
  },
// حفظ المنشورات والتعليقات والردود والملصقات
savePosts(posts) {
  try {
    const data = JSON.stringify(posts);

    localStorage.setItem("dtmdPosts", data);

    const savedData = localStorage.getItem("dtmdPosts");

    if (savedData !== data) {
      throw new Error("لم يتم تأكيد حفظ المنشورات");
    }

    try {
      const profile = JSON.parse(
        localStorage.getItem("dtmdProfile") || "{}"
      );

      if (Array.isArray(profile.posts)) {
        profile.posts = profile.posts.map(oldPost => {
          const updated = posts.find(
            p => String(p.id) === String(oldPost.id)
          );

          return updated || oldPost;
        });

        localStorage.setItem(
          "dtmdProfile",
          JSON.stringify(profile)
        );
      }
    } catch (error) {
      console.error("خطأ في مزامنة البروفايل:", error);
    }

    return true;

  } catch (error) {
    console.error("فشل حفظ المنشور:", error);
    throw error;
  }
},
  // آخر نشاط للمنشور
  lastActivity(post) {
    return Number(
      post.lastActivityAt ||
      post.createdAt ||
      Date.now()
    );
  },

  // هل انتهت مدة الرواج؟
  isExpired(post) {
    const hours = this.settings.inactiveHours;
    const inactiveTime = hours * 60 * 60 * 1000;

    return Date.now() - this.lastActivity(post) >= inactiveTime;
  },

  // مستوى الرواج
  getTrend(post) {
    if (this.isExpired(post)) return "normal";

    const likes = Number(post.likes || 0);

    if (likes >= this.settings.hotLikes) return "hot";
    if (likes >= this.settings.mediumLikes) return "medium";
    if (likes >= this.settings.lightLikes) return "light";

    return "normal";
  },

  // تحديث نشاط المنشور
  updateActivity(post) {
    post.lastActivityAt = Date.now();
    post.updatedAt = Date.now();
  },

  // قراءة الوسائط من IndexedDB
  async getMedia(post) {
    if (post.mediaUrl) return post.mediaUrl;
    if (!post.mediaId) return null;

    return new Promise(resolve => {
      try {
        const request = indexedDB.open("DTMD_Local_DB");

        request.onsuccess = () => {
          const db = request.result;

          if (!db.objectStoreNames.contains("media")) {
            db.close();
            resolve(null);
            return;
          }

          try {
            const transaction = db.transaction(
              "media",
              "readonly"
            );

            const store = transaction.objectStore("media");
            const getRequest = store.get(post.mediaId);

            getRequest.onsuccess = () => {
              const result = getRequest.result;

              if (!result) {
                resolve(null);
                return;
              }

              const blob = result.blob || result.data || result;

              if (blob instanceof Blob) {
                resolve(URL.createObjectURL(blob));
              } else {
                resolve(null);
              }
            };

            getRequest.onerror = () => resolve(null);
            db.close();
          } catch {
            resolve(null);
          }
        };

        request.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  },





// حفظ تحديثات المنشور

updateSavedPost(post) {
if (!post || !post.id) {
console.error("لا يمكن حفظ المنشور: المعرّف غير موجود");
return;
}

const posts = this.getPosts();

const index = posts.findIndex(
item => String(item.id) === String(post.id)
);

if (index === -1) {
posts.push(post);
} else {
posts[index] = post;
}

this.savePosts(posts);
},
// سجل تفاعلات المستخدمين الحقيقيين لكل منشور

getCurrentReactionUser() {
  const profile = JSON.parse(
    localStorage.getItem("dtmdProfile") || "{}"
  );

  return {
    username: profile.username || "",
    fullName: profile.fullName || ""
  };
},

getReactions(post) {
  if (!Array.isArray(post.reactions)) {
    post.reactions = [];
  }
  return post.reactions;
},

saveUserReaction(post, emoji) {
  const user = this.getCurrentReactionUser();

  if (!user.username) {
    alert("يرجى تسجيل الدخول أولاً");
    return false;
  }

  const reactions = this.getReactions(post);

  const index = reactions.findIndex(
    item => item.username === user.username
  );

  const reaction = {
  username: user.username,
  fullName: user.fullName,
  emoji: emoji,
  reactedAt: index !== -1 && reactions[index].reactedAt
    ? reactions[index].reactedAt
    : Date.now()
};

  if (index === -1) {
    reactions.push(reaction);
  } else {
    reactions[index] = reaction;
  }

  if (post.reactionBaseLikes === undefined) {
  post.reactionBaseLikes = Math.max(
    0,
    Number(post.likes || 0) - (index === -1 ? reactions.length - 1 : reactions.length)
  );
}

post.likes = post.reactionBaseLikes + reactions.length;
  this.updateActivity(post);
  this.updateSavedPost(post);

  return true;
},



removeUserReaction(post) {
  const user = this.getCurrentReactionUser();

  if (!user.username) {
    alert("يرجى تسجيل الدخول أولاً");
    return false;
  }

  const reactions = this.getReactions(post);
if (post.reactionBaseLikes === undefined) {
  post.reactionBaseLikes = Math.max(
    0,
    Number(post.likes || 0) - reactions.length
  );
}
  post.reactions = reactions.filter(
    item => item.username !== user.username
  );

  post.likes = Math.max(
  0,
  Number(post.reactionBaseLikes || 0) + post.reactions.length
);
  this.updateActivity(post);
  this.updateSavedPost(post);

  return true;
},
// نافذة مشاركة المنشور
openShareSheet(post) {
  document.querySelector(".dtmd-share-overlay")?.remove();

  const overlay = document.createElement("div");
  overlay.className = "dtmd-share-overlay";
  overlay.style.cssText = `
    position:fixed;
    inset:0;
    background:rgba(0,0,0,0.5);
    z-index:999999;
    display:flex;
    align-items:flex-end;
    justify-content:center;
  `;

  const sheet = document.createElement("div");
  sheet.style.cssText = `
    width:100%;
    max-width:550px;
    min-height:45vh;
    max-height:85vh;
    overflow-y:auto;
    box-sizing:border-box;
    padding:22px 18px 30px;
    direction:rtl;
    background:linear-gradient(160deg,#ffffff,#f0fff6);
    border-radius:30px 30px 0 0;
    box-shadow:0 -12px 45px rgba(0,90,55,0.2);
  `;

  const handle = document.createElement("div");
  handle.style.cssText = `
    width:42px;
    height:5px;
    border-radius:20px;
    background:#c9dcd2;
    margin:0 auto 20px;
  `;

  const header = document.createElement("div");
  header.style.cssText = `
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:22px;
  `;

  const title = document.createElement("h3");
  title.textContent = "مشاركة المنشور";
  title.style.cssText = `
    margin:0;
    font-size:22px;
    font-weight:800;
    color:#087a4b;
  `;

  const closeButton = document.createElement("button");
  closeButton.textContent = "✕";
  closeButton.style.cssText = `
    width:38px;
    height:38px;
    border:none;
    border-radius:50%;
    background:#e2f7eb;
    color:#087a4b;
    font-size:20px;
    cursor:pointer;
  `;

  closeButton.onclick = () => overlay.remove();

  overlay.onclick = event => {
    if (event.target === overlay) overlay.remove();
  };

  header.append(title, closeButton);
  
  
  const friendsTitle = document.createElement("div");
friendsTitle.style.cssText = `
  display:flex;
  align-items:center;
  gap:9px;
  margin:8px 0 16px;
  color:#174f37;
  font-size:17px;
  font-weight:800;
`;

const friendsIcon = document.createElement("span");
friendsIcon.textContent = "👥";
friendsIcon.style.fontSize = "21px";

const friendsText = document.createElement("span");
friendsText.textContent = "إرسال إلى الأصدقاء";

friendsTitle.append(friendsIcon, friendsText);
const friendsSearch = document.createElement("input");
friendsSearch.type = "search";
friendsSearch.placeholder = "🔍 ابحث عن صديق بالاسم...";
friendsSearch.autocomplete = "off";

friendsSearch.style.cssText = `
  width:100%;
  height:48px;
  box-sizing:border-box;
  padding:0 16px;
  margin-bottom:18px;
  border:1px solid #d5eee0;
  border-radius:16px;
  outline:none;
  background:rgba(255,255,255,0.95);
  color:#174f37;
  font-size:15px;
  font-family:inherit;
  direction:rtl;
  box-shadow:0 4px 14px rgba(0,100,60,0.06);
`;

friendsSearch.addEventListener("focus", () => {
  friendsSearch.style.borderColor = "#16b978";
  friendsSearch.style.boxShadow =
    "0 0 0 3px rgba(22,185,120,0.12)";
});

friendsSearch.addEventListener("blur", () => {
  friendsSearch.style.borderColor = "#d5eee0";
  friendsSearch.style.boxShadow =
    "0 4px 14px rgba(0,100,60,0.06)";
});
  const contactsList = document.createElement("div");

contactsList.style.cssText = `
  display:flex;
  gap:18px;
  overflow-x:auto;
  padding:12px 4px 22px;
  scrollbar-width:none;
`;

let shareContacts = [];

try {
  shareContacts = JSON.parse(
    localStorage.getItem("dtmdShareContacts") || "[]"
  );
} catch {
  shareContacts = [];
}

function renderShareContacts(search = "") {
  contactsList.innerHTML = "";

  const contacts = shareContacts.filter(contact =>
    String(contact.name || contact.fullName || contact.username || "")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  contacts.forEach(contact => {
    const name =
      contact.name ||
      contact.fullName ||
      contact.username ||
      "مستخدم";

    const person = document.createElement("button");

    person.style.cssText = `
      display:flex;
      flex-direction:column;
      align-items:center;
      gap:9px;
      min-width:76px;
      width:76px;
      flex-shrink:0;
      border:none;
      background:transparent;
      cursor:pointer;
      font-family:inherit;
    `;

    const avatar = document.createElement("div");

    avatar.style.cssText = `
      width:66px;
      height:66px;
      border-radius:50%;
      background:linear-gradient(135deg,#d9f9e8,#dceeff);
      border:2px solid #ffffff;
      box-shadow:0 4px 14px rgba(0,100,60,.15);
      overflow:hidden;
      display:flex;
      align-items:center;
      justify-content:center;
      font-size:28px;
      color:#168b65;
    `;

    avatar.textContent = name.charAt(0);

    if (contact.avatarUrl) {
      const image = document.createElement("img");
      image.src = contact.avatarUrl;

      image.style.cssText = `
        width:100%;
        height:100%;
        object-fit:cover;
      `;

      image.onload = () => {
        avatar.replaceChildren(image);
      };
    }

    const label = document.createElement("span");

    label.textContent = name;

    label.style.cssText = `
      font-size:12px;
      font-weight:600;
      color:#174f37;
      max-width:76px;
      overflow:hidden;
      text-overflow:ellipsis;
      white-space:nowrap;
    `;

    person.append(avatar, label);

person.addEventListener("click", () => {

  function showShareToast(message) {
    document.getElementById("dtmdShareToast")?.remove();

    const toast = document.createElement("div");

    toast.id = "dtmdShareToast";
    toast.textContent = message;

    toast.style.cssText = `
      position:fixed;
      bottom:35px;
      left:50%;
      transform:translateX(-50%);
      background:rgba(20,35,28,.95);
      color:#ffffff;
      padding:11px 22px;
      border-radius:30px;
      font-size:13px;
      font-weight:600;
      white-space:nowrap;
      box-shadow:0 5px 20px rgba(0,0,0,.2);
      z-index:2147483647;
      pointer-events:none;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 2200);
  }

  const chatId = contact.id;

  if (chatId === undefined || chatId === null || chatId === "") {
    showShareToast("المحادثة غير متاحة");
    return;
  }

  try {
    const storageKey = "dtmd-chat-" + chatId;

    const messages = JSON.parse(
      localStorage.getItem(storageKey) || "[]"
    );

    const postLink = new URL("main.html", location.href);

    postLink.searchParams.set("post", String(post.id));

    messages.push({
      text:
        "🔗 منشور من DTMD\n" +
        (post.text || "شاهد هذا المنشور") +
        "\n" + postLink.href,

      sentAt: new Date().toISOString(),

      sharedPostId: String(post.id)
    });

    localStorage.setItem(
      storageKey,
      JSON.stringify(messages)
    );

    overlay.remove();

    showShareToast("تم الحفظ في المحادثة ✓");

  } catch (error) {
    console.error(error);
    showShareToast("تعذرت المشاركة");
  }
});

contactsList.appendChild(person);
  });

  if (!contacts.length) {
    const empty = document.createElement("div");

    empty.textContent = search
      ? "لا توجد نتائج للبحث"
      : "لا توجد محادثات متاحة حالياً";

    empty.style.cssText = `
      width:100%;
      text-align:center;
      color:#82998d;
      font-size:13px;
      padding:20px 0;
    `;

    contactsList.appendChild(empty);
  }
}

friendsSearch.addEventListener("input", () => {
  renderShareContacts(friendsSearch.value.trim());
});

renderShareContacts();

const socialTitle = document.createElement("div");

socialTitle.textContent = "مشاركة عبر";

socialTitle.style.cssText = `
  border-top:1px solid #dceee5;
  padding:20px 4px 15px;
  font-size:17px;
  font-weight:800;
  color:#174f37;
`;

const socialList = document.createElement("div");

socialList.style.cssText = `
  display:flex;
  gap:17px;
  overflow-x:auto;
  padding:8px 4px 20px;
  scrollbar-width:none;
`;

const shareUrl = new URL("main.html", location.href);

shareUrl.searchParams.set("post", String(post.id));

const link = shareUrl.href;

const shareText = post.text || "شاهد هذا المنشور على DTMD";

const socialApps = [
  {
    name:"واتساب",
    icon:"https://cdn.simpleicons.org/whatsapp/ffffff",
    color:"#25D366",
    action:() => window.open(
      "https://wa.me/?text=" +
      encodeURIComponent(shareText + "\n" + link),
      "_blank"
    )
  },
  {
    name:"تيليجرام",
    icon:"https://cdn.simpleicons.org/telegram/ffffff",
    color:"#229ED9",
    action:() => window.open(
      "https://t.me/share/url?url=" +
      encodeURIComponent(link) +
      "&text=" + encodeURIComponent(shareText),
      "_blank"
    )
  },
  {
    name:"إنستغرام",
    icon:"https://cdn.simpleicons.org/instagram/ffffff",
    color:"linear-gradient(135deg,#833ab4,#fd1d1d,#fcb045)",
    action:shareNative
  },
  {
    name:"تيك توك",
    icon:"https://cdn.simpleicons.org/tiktok/ffffff",
    color:"#111111",
    action:shareNative
  },
  {
    name:"فيسبوك",
    icon:"https://cdn.simpleicons.org/facebook/ffffff",
    color:"#1877F2",
    action:() => window.open(
      "https://www.facebook.com/sharer/sharer.php?u=" +
      encodeURIComponent(link),
      "_blank"
    )
  },
  {
    name:"سناب شات",
    icon:"https://cdn.simpleicons.org/snapchat/000000",
    color:"#FFFC00",
    action:shareNative
  },
  {
    name:"الإيميل",
    symbol:"✉",
    color:"#64748b",
    action:() => {
      location.href =
        "mailto:?subject=" +
        encodeURIComponent("DTMD") +
        "&body=" +
        encodeURIComponent(shareText + "\n" + link);
    }
  },
  {
    name:"نسخ الرابط",
    symbol:"🔗",
    color:"#168b65",
    action:copyShareLink
  },
  {
    name:"المزيد",
    symbol:"•••",
    color:"#64748b",
    action:shareNative
  }
];

function showSocialToast(message) {
  document.getElementById("dtmdSocialToast")?.remove();

  const toast = document.createElement("div");

  toast.id = "dtmdSocialToast";
  toast.textContent = message;

  toast.style.cssText = `
    position:fixed;
    bottom:35px;
    left:50%;
    transform:translateX(-50%);
    background:rgba(20,30,25,.96);
    color:#ffffff;
    padding:11px 22px;
    border-radius:30px;
    font-size:13px;
    font-weight:600;
    font-family:inherit;
    white-space:nowrap;
    box-shadow:0 5px 20px rgba(0,0,0,.2);
    z-index:2147483647;
    pointer-events:none;
    opacity:0;
    transition:opacity .2s ease;
  `;

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = "1";
  });

  setTimeout(() => {
    toast.style.opacity = "0";

    setTimeout(() => {
      toast.remove();
    }, 200);
  }, 2000);
}

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText(link);
    showSocialToast("تم نسخ الرابط ✓");
  } catch {
    showSocialToast("تعذر نسخ الرابط");
  }
}

async function shareNative() {
  if (typeof navigator.share !== "function") {
    showSocialToast("المشاركة غير متاحة");
    return;
  }

  try {
    await navigator.share({
      title: "DTMD",
      text: shareText,
      url: link
    });

  } catch (error) {
    if (error.name === "AbortError") return;

    showSocialToast("تعذرت المشاركة");
  }
}

socialApps.forEach(app => {
  const button = document.createElement("button");

  button.type = "button";

  button.style.cssText = `
    display:flex;
    flex-direction:column;
    align-items:center;
    gap:10px;
    min-width:68px;
    flex-shrink:0;
    border:none;
    background:transparent;
    font-family:inherit;
    cursor:pointer;
  `;

  const circle = document.createElement("div");

  circle.style.cssText = `
    width:57px;
    height:57px;
    border-radius:50%;
    background:${app.color};
    display:flex;
    align-items:center;
    justify-content:center;
    color:white;
    font-size:25px;
    box-shadow:0 5px 13px rgba(0,0,0,.13);
  `;

  if (app.icon) {
    circle.textContent = app.name.charAt(0);

    const image = document.createElement("img");

    image.src = app.icon;

    image.style.cssText = `
      width:29px;
      height:29px;
      object-fit:contain;
    `;

    image.onload = () => {
      circle.replaceChildren(image);
    };
  } else {
    circle.textContent = app.symbol;
  }

  const label = document.createElement("span");

  label.textContent = app.name;

  label.style.cssText = `
    font-size:12px;
    font-weight:600;
    color:#174f37;
    white-space:nowrap;
  `;

  button.append(circle, label);

  button.addEventListener("click", app.action);

  socialList.appendChild(button);
});

sheet.append(
  handle,
  header,
  friendsTitle,
  friendsSearch,
  contactsList,
  socialTitle,
  socialList
);
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);
},
openReactionsSheet(post) {
  document.querySelector(".dtmd-reactions-overlay")?.remove();

  const overlay = document.createElement("div");
  overlay.className = "dtmd-reactions-overlay";
  overlay.style.cssText = `
    position:fixed;
    inset:0;
    background:rgba(0,0,0,0.45);
    z-index:999999;
    display:flex;
    align-items:flex-end;
  `;

  const sheet = document.createElement("div");
sheet.style.cssText = `
  width:100%;
  height:55vh;
  background:linear-gradient(160deg,#ffffff 0%,#f3fff8 55%,#e8f8f0 100%);
  border-radius:30px 30px 0 0;
  padding:20px;
  box-sizing:border-box;
  direction:rtl;
  overflow-y:auto;
  box-shadow:0 -12px 45px rgba(0,90,55,0.18);
  border-top:1px solid rgba(255,255,255,0.9);
`;

  const title = document.createElement("h3");
title.textContent = "✨ التفاعلات";
title.style.cssText = `
  margin:0 0 22px;
  padding-bottom:14px;
  font-size:23px;
  font-weight:800;
  color:#087a4b;
  letter-spacing:0.2px;
  border-bottom:3px solid transparent;
  border-image:linear-gradient(90deg,#12c878,#6ee7b7,transparent) 1;
`;
  const closeButton = document.createElement("button");
closeButton.textContent = "✕";
closeButton.style.cssText = `
  width:38px;
  height:38px;
  border:none;
  border-radius:50%;
  background:#e2f7eb;
  color:#087a4b;
  font-size:20px;
  font-weight:bold;
  cursor:pointer;
  display:flex;
  align-items:center;
  justify-content:center;
  margin-bottom:15px;
  box-shadow:0 3px 12px rgba(0,100,60,0.12);
`;

  closeButton.onclick = () => overlay.remove();
  overlay.onclick = event => {
    if (event.target === overlay) overlay.remove();
  };
const reactionList = this.getReactions(post);

const reactionCounts = document.createElement("div");
reactionCounts.style.cssText = `
  display:flex;
  gap:10px;
  overflow-x:auto;
  padding:12px;
  font-size:17px;
  direction:rtl;
  background:rgba(255,255,255,0.82);
  border:1px solid rgba(22,185,87,0.16);
  border-radius:20px;
  box-shadow:0 6px 20px rgba(0,100,60,0.08);
  scrollbar-width:none;
`;

["👍", "❤️", "😂", "😮", "😢", "😡"].forEach(emoji => {
  const count = reactionList.filter(
    item => item.emoji === emoji
  ).length;

const item = document.createElement("button");
item.textContent = emoji + " " + count;
item.style.cssText = `
  white-space:nowrap;
  border:1px solid #d5f1e2;
  background:#f0fff6;
  color:#176344;
  border-radius:16px;
  padding:10px 14px;
  font-size:17px;
  font-weight:700;
  font-family:inherit;
  cursor:pointer;
  flex-shrink:0;
  box-shadow:0 3px 8px rgba(0,100,60,0.06);
`;
  reactionCounts.appendChild(item);
});
  const usersList = document.createElement("div");
usersList.style.cssText = `
  display:flex;
  flex-direction:column;
  gap:10px;
  margin-top:18px;
`;

if (reactionList.length === 0) {
  const emptyMessage = document.createElement("p");
  emptyMessage.textContent = "لا توجد تفاعلات مسجّلة حتى الآن 💚";
  emptyMessage.style.cssText = `
    text-align:center;
    color:#789487;
    padding:35px 10px;
    font-size:15px;
  `;
  usersList.appendChild(emptyMessage);
} else {
  reactionList.forEach(reaction => {
    const userRow = document.createElement("div");
    userRow.style.cssText = `
      display:flex;
      align-items:center;
      gap:12px;
      padding:12px;
      background:rgba(255,255,255,0.9);
      border:1px solid #e1f3e8;
      border-radius:18px;
    `;

    const name = document.createElement("div");
name.style.cssText = `
  flex:1;
  display:flex;
  flex-direction:column;
  gap:5px;
`;

const userName = document.createElement("span");
userName.textContent = reaction.fullName || reaction.username;
userName.style.cssText = `
  font-size:15px;
  font-weight:700;
  color:#20533b;
`;

const reactionDate = document.createElement("span");

reactionDate.textContent = reaction.reactedAt
  ? "🕒 " + new Date(reaction.reactedAt).toLocaleString("ar", {
      year:"numeric",
      month:"2-digit",
      day:"2-digit",
      hour:"2-digit",
      minute:"2-digit"
    })
  : "وقت التفاعل غير مسجل";

reactionDate.style.cssText = `
  font-size:12px;
  color:#789487;
`;

name.append(userName, reactionDate);

    const emoji = document.createElement("span");
    emoji.textContent = reaction.emoji;
    emoji.style.fontSize = "24px";

    const avatar = document.createElement("img");

const currentProfile = JSON.parse(
  localStorage.getItem("dtmdProfile") || "{}"
);

const isCurrentUser =
  reaction.username === currentProfile.username;

avatar.src = isCurrentUser
  ? (currentProfile.profileImage || "")
  : (reaction.avatarUrl || "");

if (!avatar.src || avatar.getAttribute("src") === "") {
  avatar.src = "data:image/svg+xml," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
      <rect width="48" height="48" rx="24" fill="#e2f7eb"/>
      <circle cx="24" cy="18" r="8" fill="#70b99a"/>
      <path d="M9 42c0-10 7-16 15-16s15 6 15 16" fill="#70b99a"/>
    </svg>
  `);
}

avatar.style.cssText = `
  width:46px;
  height:46px;
  border-radius:50%;
  object-fit:cover;
  flex-shrink:0;
  border:2px solid #d5f1e2;
`;

userRow.append(avatar, name, emoji);
usersList.appendChild(userRow);
  });
}

sheet.append(title, closeButton, reactionCounts, usersList);
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);
},
// تحديث عدد الإعجابات
changeLike(post, liked) {
const currentLikes = Number(post.likes || 0);

post.likes = Math.max(
0,
currentLikes + (liked ? 1 : -1)
);

this.updateActivity(post);
this.updateSavedPost(post);
},




// نافذة عرض الفيديوهات مثل TikTok
async openVideoFeed(startPost) {
  const system = this;

  const videos = this.getPosts().filter(post =>
    post.mediaType &&
    post.mediaType.startsWith("video/")
  );

  if (!videos.length) return;

  let currentIndex = videos.findIndex(
    post => String(post.id) === String(startPost.id)
  );

  if (currentIndex < 0) return;

  const overlay = document.createElement("div");

  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: #000;
    z-index: 999999;
    display: flex;
    align-items: center;
    justify-content: center;
    touch-action: none;
  `;

  const closeButton = document.createElement("button");
  closeButton.textContent = "✕";
  closeButton.style.cssText = `
    position: absolute;
    top: 20px;
    right: 20px;
    z-index: 10;
    color: white;
    background: rgba(0,0,0,.5);
    border: 0;
    border-radius: 50%;
    width: 42px;
    height: 42px;
    font-size: 22px;
  `;

  const video = document.createElement("video");
  video.style.cssText = `
    width: 100%;
    height: 100%;
    object-fit: contain;
  `;
  video.playsInline = true;
  video.controls = true;
  video.loop = true;

  overlay.appendChild(video);
  overlay.appendChild(closeButton);
  document.body.appendChild(overlay);

  const closeFeed = () => {
    video.pause();
    overlay.remove();
  };

  closeButton.addEventListener("click", closeFeed);

  const showVideo = async () => {
    video.pause();

    const post = videos[currentIndex];
    const url = await system.getMedia(post);

    if (!overlay.isConnected) return;

    video.src = url || "";
    video.load();

    if (url) {
      video.play().catch(() => {});
    }
  };

  let startY = 0;

  overlay.addEventListener("touchstart", event => {
    startY = event.touches[0].clientY;
  }, { passive: true });

  overlay.addEventListener("touchend", event => {
    const difference =
      startY - event.changedTouches[0].clientY;

    if (Math.abs(difference) < 50) return;

    if (difference > 0 && currentIndex < videos.length - 1) {
      currentIndex++;
      showVideo();
    } else if (difference < 0 && currentIndex > 0) {
      currentIndex--;
      showVideo();
    }
  }, { passive: true });

  showVideo();
},



// عرض المنشورات في الصفحة
async render(container, posts, options = {}) {
  if (!container) return;

  container.innerHTML = "";

  const profile = JSON.parse(
    localStorage.getItem("dtmdProfile") || "{}"
  );

  const username = profile.username || "guest";

  let hiddenPosts = [];
  let blockedUsers = [];

  try {
    hiddenPosts = JSON.parse(
      localStorage.getItem("dtmdHiddenPosts_" + username) || "[]"
    );
  } catch {
    hiddenPosts = [];
  }

  try {
    blockedUsers = JSON.parse(
      localStorage.getItem("dtmdBlockedUsers_" + username) || "[]"
    );
  } catch {
    blockedUsers = [];
  }

  const visiblePosts = (Array.isArray(posts) ? posts : []).filter(post =>
    !hiddenPosts.includes(String(post.id)) &&
    !blockedUsers.includes(post.author?.username)
  );

  // نظام توصيات DTMD حسب اهتمامات المستخدم
  if (container.id === "feed") {
    let interests = {};

    try {
      interests = JSON.parse(
        localStorage.getItem(
          "dtmdInterests_" + username
        ) || "{}"
      ) || {};
    } catch {
      interests = {};
    }

    const authors = interests.authors || {};
    const words = interests.words || {};
    const interestedPosts = interests.posts || [];

    function getInterestScore(post) {
      let score = 0;

      const author = post.author?.username;

      // زيادة ظهور منشورات الحساب المفضل
      if (author) {
        score += Math.min(
          Number(authors[author]) || 0, 10
        ) * 5;
      }

      // البحث عن المواضيع المتشابهة
      const content = [
        post.text,
        post.caption,
        post.title,
        post.description,
        post.category
      ].filter(Boolean).join(" ").toLowerCase();

      const postWords = content.match(
        /[\p{L}\p{N}]{3,}/gu
      ) || [];

      [...new Set(postWords)].forEach(word => {
        score += Math.min(
          Number(words[word]) || 0, 10
        ) * 3;
      });

      // إعطاء فرصة للمنشورات الجديدة
      if (interestedPosts.includes(String(post.id))) {
        score -= 15;
      }

      return score;
    }

    visiblePosts.sort((a, b) =>
      getInterestScore(b) - getInterestScore(a)
    );
  }


  if (container.id === "feed") this.feedPosts = visiblePosts;
  for (const post of visiblePosts) {
    const card = await this.create(post, options);

    if (card) {
      container.appendChild(card);
    }
  }

  const emptyMessage = document.getElementById("feedEmpty");

  if (emptyMessage) {
    emptyMessage.hidden = container.children.length > 0;
  }
},











  // إنشاء المنشور
  async create(post, options = {}) {
    this.install();

    const card = document.createElement("article");
    
    
    
    
    
    
const author = post.author || {};
const currentProfile = JSON.parse(
  localStorage.getItem("dtmdProfile") || "{}"
);

const authorHeader = document.createElement("div");
authorHeader.className = "post-author";

const authorImage = document.createElement("img");
card.dataset.postId = String(post.id);
card.dataset.author = author.username || "";
const own = author.username && author.username === currentProfile.username;
const avatar = own ? currentProfile.profileImage : author.avatarUrl || author.profileImage;
if (avatar) authorImage.src = avatar;
else authorImage.hidden = true;
authorImage.alt = "صورة البروفايل";








authorHeader.style.display = "flex";
authorHeader.style.alignItems = "center";
authorHeader.style.gap = "10px";
authorHeader.style.marginBottom = "12px";

authorImage.style.width = "45px";
authorImage.style.height = "45px";
authorImage.style.borderRadius = "50%";
authorImage.style.objectFit = "cover";
authorImage.style.flexShrink = "0";





authorImage.style.cursor = "pointer";
authorImage.style.border = "none";
authorImage.style.outline = "none";
authorImage.style.webkitTapHighlightColor = "transparent";

authorImage.addEventListener("click", () => {
  const userId = author.id || author.userId || author.username;
  if (own) location.href = "profile.html";
  else if (userId) location.href = "user-profile.html?id=" + encodeURIComponent(userId);
});







const authorName = document.createElement("span");
authorName.textContent = (own && currentProfile.fullName) || author.fullName || author.username || "مستخدم DTMD";




authorName.style.color = "#000000";
authorName.style.fontSize = "14px";
authorName.style.fontWeight = "500";


const postDate = document.createElement("span");
const createdAt = Number(post.createdAt);

if (createdAt) {
  const minutes = Math.floor((Date.now() - createdAt) / 60000);

  if (minutes < 1) {
    postDate.textContent = "الآن";
  } else if (minutes < 60) {
    postDate.textContent = `قبل ${minutes} دقيقة`;
  } else if (minutes < 1440) {
    postDate.textContent = `قبل ${Math.floor(minutes / 60)} ساعة`;
  } else {
    postDate.textContent = new Date(createdAt).toLocaleDateString("ar");
  }
}

postDate.style.display = "block";
postDate.style.color = "#777";
postDate.style.fontSize = "11px";
postDate.style.marginTop = "3px";



authorHeader.appendChild(authorImage);
authorHeader.appendChild(authorName);
authorHeader.appendChild(postDate);
card.appendChild(authorHeader);


    
    
    
    
    
    
    
    card.className = "dtmd-post-card";

    const trend = this.getTrend(post);

    // إظهار المنشورات القديمة في البروفايل فقط
    if (trend === "normal" && this.isExpired(post)) {
      if (!options.showExpired) return null;
    }

    if (trend !== "normal") {
      card.classList.add("trend-" + trend);

      const label = document.createElement("div");
      label.className = "dtmd-trend-label";

      if (trend === "light") {
        label.innerHTML = '<span class="dtmd-fire-icon">🔥</span> منشور رائج';
      }

      if (trend === "medium") {
        label.innerHTML = '<span class="dtmd-fire-icon">🔥</span> رواج متوسط';
      }

      if (trend === "hot") {
        label.innerHTML = '<span class="dtmd-fire-icon">🔥</span> رواج قوي';
      }

      card.appendChild(label);
    }

    // نص المنشور
    if (post.text) {
      const text = document.createElement("div");
      text.className = "dtmd-post-text";
      text.textContent = post.text;
      card.appendChild(text);
    }

    // صورة أو فيديو
    const mediaUrl = await this.getMedia(post);

    if (mediaUrl) {
      const media = document.createElement("div");

      const isVideo =
        post.mediaType &&
        post.mediaType.startsWith("video/");

      media.className =
        "dtmd-post-media " +
        (isVideo ? "video" : "image");

      const element = document.createElement(
        isVideo ? "video" : "img"
      );

      element.src = mediaUrl;

      
      
      if (isVideo) {
  element.controls = false;
  element.playsInline = true;
  element.preload = "metadata";
  element.autoplay = true;
  element.muted = true;
  element.loop = true;




const videoObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
      document.querySelectorAll(".dtmd-post-media video").forEach(other => {
        if (other !== element) {
          other.pause();
          other.muted = true;
        }
      });

      element.play().catch(() => {});
    } else {
      element.pause();
      element.muted = true;
    }
  });
}, { threshold: [0, 0.6, 1] });
  
  videoObserver.observe(element);

  element.addEventListener("click", () => {
    window.DTMDVideoFeed.open(post);
  });
} else {
  element.alt = "صورة المنشور";
  element.style.cursor = "pointer";

  element.addEventListener("click", event => {
    event.stopPropagation();

    const overlay = document.createElement("div");

    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: #000;
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
    `;

    const image = document.createElement("img");
    image.src = element.src;

    image.style.cssText = `
      width: 100%;
      height: 100%;
      object-fit: contain;
    `;

    const closeButton = document.createElement("button");
    closeButton.textContent = "✕";

    closeButton.style.cssText = `
      position: absolute;
      top: 20px;
      right: 16px;
      width: 42px;
      height: 42px;
      border: none;
      border-radius: 50%;
      background: rgba(255,255,255,.15);
      color: white;
      font-size: 22px;
      cursor: pointer;
    `;

    closeButton.onclick = () => overlay.remove();

    overlay.append(image, closeButton);
    document.body.appendChild(overlay);
  });
}
      
      
      
      
      
      
      
      
      
      
      
      

      media.appendChild(element);
      
      if (isVideo) {
  const soundButton = document.createElement("button");

  soundButton.type = "button";
  soundButton.textContent = "🔇";

  soundButton.style.cssText = `
    position: absolute;
    bottom: 12px;
    left: 12px;
    z-index: 10;
    width: 38px;
    height: 38px;
    border: none;
    outline: none;
    border-radius: 50%;
    background: rgba(0,0,0,0.55);
    color: white;
    font-size: 19px;
    cursor: pointer;
    box-shadow: none;
    -webkit-tap-highlight-color: transparent;
  `;

  soundButton.addEventListener("click", event => {
    event.stopPropagation();

    element.muted = !element.muted;
    soundButton.textContent = element.muted ? "🔇" : "🔊";
  });

  media.appendChild(soundButton);
}
      
      
      card.appendChild(media);
    }

    // الأعداد
    const counts = document.createElement("div");
    counts.className = "dtmd-post-counts";

    const likesCount = document.createElement("button");
    
    
    likesCount.style.cssText = "background:transparent;border:none;padding:0;color:inherit;font:inherit;cursor:pointer;";
    const commentsCount = document.createElement("span");
likesCount.addEventListener("click", () => {
  this.openReactionsSheet(post);
});
    likesCount.textContent =
      "❤️ " + Number(post.likes || 0) + " إعجاب";

    commentsCount.textContent =
      "💬 " + Number(post.comments || 0) + " تعليق";

    counts.append(likesCount, commentsCount);
    card.appendChild(counts);

    // التفاعلات
    const reactions = document.createElement("div");
    reactions.className = "dtmd-reactions";

    const likeButton = document.createElement("button");
    likeButton.className = "dtmd-action dtmd-like";
    likeButton.textContent = "💚 إعجاب";

    const reactionUser = this.getCurrentReactionUser();

const savedReaction = this.getReactions(post).find(
  item => item.username === reactionUser.username && reactionUser.username
);

post.likedByMe = Boolean(savedReaction);
post.myReaction = savedReaction ? savedReaction.emoji : null;

if (savedReaction) {
  likeButton.textContent = savedReaction.emoji + " أعجبني";
  likeButton.classList.add("active");
}

    let pressTimer;
    let longPress = false;

    ["❤️", "😂", "😮", "😢", "😡"].forEach(emoji => {
      const button = document.createElement("button");
      button.className = "dtmd-reaction";
      button.textContent = emoji;

      button.addEventListener("click", () => {
        const wasLiked = Boolean(post.likedByMe);
        post.myReaction = emoji;
        post.likedByMe = true;
        reactions.classList.remove("show");
        likeButton.textContent = emoji + " أعجبني";
        likeButton.classList.add("active");
        this.saveUserReaction(post, emoji);
        refreshCounts();
      });

      reactions.appendChild(button);
    });

    card.appendChild(reactions);

    function refreshCounts() {
      likesCount.textContent =
        "❤️ " + Number(post.likes || 0) + " إعجاب";

      commentsCount.textContent =
        "💬 " + Number(post.comments || 0) + " تعليق";
    }

    likeButton.addEventListener("pointerdown", () => {
      longPress = false;

      pressTimer = setTimeout(() => {
        longPress = true;
        reactions.classList.add("show");
      }, 500);
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(event => {
      likeButton.addEventListener(event, () => {
        clearTimeout(pressTimer);
      });
    });

    likeButton.addEventListener("click", () => {
      if (longPress) {
        longPress = false;
        return;
      }

      const newState = !post.likedByMe;
      post.likedByMe = newState;

      if (newState) {
        post.myReaction = "❤️";
        likeButton.textContent = "❤️ أعجبني";
        likeButton.classList.add("active");
      } else {
        post.myReaction = null;
        likeButton.textContent = "💚 إعجاب";
        likeButton.classList.remove("active");
      }

      if (newState) {
  this.saveUserReaction(post, "❤️");
} else {
  this.removeUserReaction(post);
}
      refreshCounts();
    });

// التعليقات - فتح النافذة المنفصلة
const commentButton = document.createElement("button");
commentButton.className = "dtmd-action";
commentButton.textContent = "💬 تعليق";

commentButton.addEventListener("click", () => {
  const savedPost = this.getPosts().find(
    item => String(item.id) === String(post.id)
  );

  if (savedPost) {
    Object.assign(post, savedPost);
  }

  if (window.DTMDComments) {
    window.DTMDComments.open(post, {
      updateActivity: () => this.updateActivity(post),
      save: () => this.updateSavedPost(post),
      onChange: refreshCounts
    });
  } else {
    console.error("DTMDComments غير محمّل");
  }
});
    // المشاركة
    const shareButton = document.createElement("button");
    shareButton.className = "dtmd-action";
    shareButton.textContent = "↗ مشاركة";

    shareButton.addEventListener("click", () => {
  this.openShareSheet(post);
});



// زر النقاط الثلاث المتحركة
const moreButton = document.createElement("button");
moreButton.className = "dtmd-more-button";
moreButton.type = "button";
moreButton.setAttribute("aria-label", "المزيد");

["red", "blue", "green"].forEach(color => {
  const dot = document.createElement("span");
  dot.className = "dtmd-more-dot " + color;
  moreButton.appendChild(dot);
});






    const actions = document.createElement("div");
    actions.className = "dtmd-post-actions";
    
    
    
    
    
    // إنشاء نافذة الخيارات الخمسة
const moreMenu = document.createElement("div");
moreMenu.className = "dtmd-more-menu";


// زر إغلاق قائمة الخيارات
const closeMenuButton = document.createElement("button");
closeMenuButton.type = "button";
closeMenuButton.textContent = "×";
closeMenuButton.style.cssText = `
  position: absolute;
  top: 5px;
  left: 8px;
  border: none;
  background: transparent;
  color: #777;
  font-size: 23px;
  cursor: pointer;
`;

closeMenuButton.addEventListener("click", () => {
  moreMenu.classList.remove("show");
});

moreMenu.appendChild(closeMenuButton);




const currentUsername = currentProfile.username || "guest";

const oldProfilePosts = Array.isArray(currentProfile.posts)
  ? currentProfile.posts
  : [];

const isMyPost =
  (currentProfile.username && post.author?.username === currentUsername) ||
  oldProfilePosts.some(
    oldPost => String(oldPost.id) === String(post.id)
  );
const menuOptions = [
  "⭐ مهتم",
  "🚫 غير مهتم",
  "⛔ حظر المستخدم",
  "⬇️ حفظ الفيديو",
  "⚠️ إبلاغ"
];

if (isMyPost) {
  menuOptions.push("🗑️ حذف المنشور");
}

menuOptions.forEach(option => {
  const item = document.createElement("button");
  item.className = "dtmd-more-item";
  item.type = "button";
  item.textContent = option;

  item.addEventListener("click", () => {
    moreMenu.classList.remove("show");




    // حذف منشور صاحب الحساب فقط
    if (option === "🗑️ حذف المنشور") {
      if (!post.id || !isMyPost) {
        alert("لا يمكن حذف هذا المنشور");
        return;
      }

      if (!confirm("هل تريد حذف هذا المنشور؟")) return;

      const postId = String(post.id);

      // حذف المنشور من الصفحة الرئيسية
      const allPosts = this.getPosts();
      this.savePosts(
        allPosts.filter(p => String(p.id) !== postId)
      );

      // حذفه من منشورات البروفايل
      const savedProfile = JSON.parse(
        localStorage.getItem("dtmdProfile") || "{}"
      );

      if (Array.isArray(savedProfile.posts)) {
        savedProfile.posts = savedProfile.posts.filter(
          p => String(p.id) !== postId
        );

        localStorage.setItem(
          "dtmdProfile",
          JSON.stringify(savedProfile)
        );
      }

      card.remove();
      alert("تم حذف المنشور بنجاح");
      return;
    }




    // خيار غير مهتم
    if (option === "🚫 غير مهتم") {
      const profile = JSON.parse(
        localStorage.getItem("dtmdProfile") || "{}"
      );

      const username = profile.username || "guest";
      const storageKey = "dtmdHiddenPosts_" + username;

      let hiddenPosts = [];

      try {
        hiddenPosts = JSON.parse(
          localStorage.getItem(storageKey) || "[]"
        );
      } catch {
        hiddenPosts = [];
      }

      const postId = String(post.id);

      if (!hiddenPosts.includes(postId)) {
        hiddenPosts.push(postId);
        localStorage.setItem(
          storageKey,
          JSON.stringify(hiddenPosts)
        );
      }

      card.remove();
    }

    // خيار مهتم - نظام التوصيات
    if (option === "⭐ مهتم") {
      const profile = JSON.parse(
        localStorage.getItem("dtmdProfile") || "{}"
      );

      const username = profile.username || "guest";
      const storageKey = "dtmdInterests_" + username;

      let interests = {};

      try {
        interests = JSON.parse(
          localStorage.getItem(storageKey) || "{}"
        ) || {};
      } catch {
        interests = {};
      }

      interests.posts = interests.posts || [];
      interests.authors = interests.authors || {};
      interests.words = interests.words || {};

      const postId = String(post.id);
      const author = post.author?.username;

      if (interests.posts.includes(postId)) {
        return;
      }

      interests.posts.push(postId);

      // حفظ الاهتمام بصاحب المنشور
      if (author) {
        interests.authors[author] =
          (interests.authors[author] || 0) + 1;
      }

      // استخراج الكلمات من وصف المنشور
      const content = [
        post.text,
        post.caption,
        post.title,
        post.description,
        post.category
      ].filter(Boolean).join(" ").toLowerCase();

      const words = content.match(
        /[\p{L}\p{N}]{3,}/gu
      ) || [];

      // حفظ الكلمات والمواضيع المفضلة
      [...new Set(words)].forEach(word => {
        interests.words[word] =
          (interests.words[word] || 0) + 1;
      });

      localStorage.setItem(
        storageKey,
        JSON.stringify(interests)
      );

      showSocialToast("تم حفظ اهتمامك");

      return;
    }


    // خيار حظر المستخدم
    if (option === "⛔ حظر المستخدم") {
      const profile = JSON.parse(
        localStorage.getItem("dtmdProfile") || "{}"
      );

      const currentUsername = profile.username || "guest";
      const blockedUsername = post.author?.username;

      if (
        blockedUsername &&
        blockedUsername !== currentUsername
      ) {
        const storageKey =
          "dtmdBlockedUsers_" + currentUsername;

        let blockedUsers = [];

        try {
          blockedUsers = JSON.parse(
            localStorage.getItem(storageKey) || "[]"
          );
        } catch {
          blockedUsers = [];
        }

        if (!blockedUsers.includes(blockedUsername)) {
          blockedUsers.push(blockedUsername);

          localStorage.setItem(
            storageKey,
            JSON.stringify(blockedUsers)
          );
        }

        const container = card.parentElement;
        if (container) {
          for (const item of Array.from(container.children)) {
            if (item.dataset.author === blockedUsername) item.remove();
          }
        }
      }
    }

    // خيار الإبلاغ
    if (option === "⚠️ إبلاغ") {
      const reportOverlay = document.createElement("div");

      reportOverlay.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 99999;
        padding: 20px;
      `;

      const reportBox = document.createElement("div");

      reportBox.style.cssText = `
        width: 100%;
        max-width: 380px;
        background: white;
        padding: 22px;
        border-radius: 16px;
        direction: rtl;
        color: #222;
      `;

      reportBox.innerHTML = `
        <h3>الإبلاغ عن محتوى</h3>
        <p>ما سبب الإبلاغ؟</p>

        <select id="dtmdReportReason"
          style="width:100%;padding:12px;margin-bottom:12px;">
          <option value="">اختر سبب الإبلاغ</option>
          <option value="محتوى غير مناسب">محتوى غير مناسب</option>
          <option value="إساءة أو تنمر">إساءة أو تنمر</option>
          <option value="معلومات مضللة">معلومات مضللة</option>
          <option value="انتحال شخصية">انتحال شخصية</option>
          <option value="محتوى مزعج أو متكرر">محتوى مزعج أو متكرر</option>
          <option value="ادعاء صفة أو هوية غير صحيحة">ادعاء صفة أو هوية غير صحيحة</option>
          <option value="ادعاء الانتماء إلى الإيزيدية بشكل غير صحيح">ادعاء الانتماء إلى الإيزيدية بشكل غير صحيح</option>
          <option value="سبب آخر">سبب آخر</option>
        </select>

        <textarea id="dtmdReportDetails"
          placeholder="تفاصيل إضافية (اختياري)"
          style="width:100%;height:85px;padding:10px;margin-bottom:12px;"></textarea>

        <button id="dtmdSendReport"
          style="padding:11px 18px;background:#168b45;color:white;border:0;border-radius:8px;">
          إرسال البلاغ
        </button>

        <button id="dtmdCancelReport"
          style="padding:11px 18px;background:#ddd;color:#222;border:0;border-radius:8px;">
          إلغاء
        </button>
      `;

      reportOverlay.appendChild(reportBox);
      document.body.appendChild(reportOverlay);

      reportBox.querySelector("#dtmdCancelReport").onclick = () => {
        reportOverlay.remove();
      };

      reportBox.querySelector("#dtmdSendReport").onclick = () => {
        const reason = reportBox.querySelector(
          "#dtmdReportReason"
        ).value;

        const details = reportBox.querySelector(
          "#dtmdReportDetails"
        ).value.trim();

        if (!reason) {
          alert("يرجى اختيار سبب الإبلاغ");
          return;
        }

        let reports = [];

        try {
          reports = JSON.parse(
            localStorage.getItem("dtmdReports") || "[]"
          );
        } catch {
          reports = [];
        }

        reports.push({
          postId: String(post.id),
          username: post.author?.username || "",
          reason,
          details,
          date: new Date().toISOString()
        });

        localStorage.setItem(
          "dtmdReports",
          JSON.stringify(reports)
        );

        reportOverlay.remove();
        alert("تم حفظ البلاغ بنجاح");
      };
    }
  });

  moreMenu.appendChild(item);
});

// فتح وإغلاق النافذة
moreButton.addEventListener("click", () => {
  moreMenu.classList.toggle("show");
});




// إغلاق قائمة الخيارات
actions.append(
  likeButton,
  commentButton,
  shareButton,
  moreButton
);

actions.appendChild(moreMenu);
card.appendChild(actions);

return card;
}
};