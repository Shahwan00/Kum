// Shared Supabase client. Access is checked by PostgreSQL and Storage policies.
const Kum = (() => {
  const db = window.supabase?.createClient("https://klbvxxodgwpakxpfcxgv.supabase.co",
    "sb_publishable_kyMqsDnt08UF-FS2ChAX3g_hk8naIIM",
    {auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
  const media = db?.storage.from('kum');
  const loginPage = /\/(index\.html)?$/.test(location.pathname);
  let me, account;
  const table = name => db.from('kum_' + name);
  async function result(request) {
    const {data,error} = await request;
    if (error) throw error;
    return data;
  }
  function explain(e) {
    if (!db) return 'تعذّر تحميل الاتصال. تحقق من الإنترنت وأعد فتح الصفحة.';
    if (e?.code === '23505') return 'اسم المستخدم محجوز. اختر اسماً آخر.';
    if (e?.code === 'email_not_confirmed') return 'أكد بريدك الإلكتروني ثم سجّل الدخول.';
    if (e?.code === 'invalid_credentials') return 'البريد أو كلمة المرور غير صحيحة.';
    if (e?.status === 429) return 'طلبات كثيرة. حاول لاحقاً.';
    if (e?.code === 'user_already_exists') return 'هذا البريد مسجّل. سجّل الدخول.';
    return e?.userMessage || 'تعذّر إكمال الطلب. تحقق من البيانات والاتصال وحاول مجدداً.';
  }
  function fail(userMessage) {throw {userMessage};}
  function cache() {
    // Older pages use this display-only snapshot. Keep private details out.
    const {id,username,fullName,profileImage} = me;
    const old=localStorage.getItem('dtmdProfile');
    if(old && !localStorage.getItem('kum.snapshot') && !localStorage.getItem('dtmdLocalBackup')) {
      localStorage.setItem('dtmdLocalBackup',old);
    }
    localStorage.setItem('kum.snapshot','1');
    localStorage.setItem('dtmdProfile',JSON.stringify({id,username,fullName,profileImage}));
  }
  async function upload(file) {
    if (!file) return null;
    if (file.size > 52428800 || !/^(image\/(jpeg|png|gif|webp)|video\/(mp4|webm|quicktime))$/.test(file.type))
      fail('اختر صورة JPG أو PNG أو GIF أو WebP أو فيديو MP4 أو MOV أو WebM حتى 50 ميغابايت.');
    const path = account.id + '/' + crypto.randomUUID();
    await result(media.upload(path,file,{contentType:file.type}));
    return path;
  }
  async function urls(paths) {
    const keys = [...new Set(paths.filter(Boolean))];
    if (!keys.length) return new Map();
    const items = await result(media.createSignedUrls(keys, 7200));
    return new Map(items.map(item=>[item.path,item.signedUrl]));
  }
  function person(p,links) {
    return {id:p.id,username:p.username,fullName:p.name,bio:p.bio,avatar:p.avatar,
      avatarUrl:links.get(p.avatar)||'',profileImage:links.get(p.avatar)||'',
      followersCount:p.followers,followingCount:p.following,postsCount:p.total,
      isFollowing:p.followed,followsYou:p.follows_you};
  }
  async function people({id,query,ids}={}) {
    let request = table('people').select('*');
    if (id) request=request.eq('id',id);
    if (ids) request=request.in('id',ids);
    if (query) {
      const term = query.replace(/[^\p{L}\p{M}\p{N} ._-]/gu,'').trim().slice(0,64);
      if (!term) return [];
      request=request.neq('id',account.id).or('username.ilike.*'+term+'*,name.ilike.*'+term+'*');
    }
    const rows = await result(request.limit(ids?.length || 40));
    const links = await urls(rows.map(p=>p.avatar));
    return rows.map(p=>person(p,links));
  }
  async function save(p) {
    const {username,fullName,bio,profileImage} = p;
    const details = {};
    for (const key of ['birthday','zodiac','gender','maritalStatus','country','region','profession',
      'motherTongue','languages','ezidiClass','community','friendsVisible','maritalStatusChangedAt',
      'profileImageChangedAt','extraInfo']) if (p[key]!==undefined) details[key]=p[key];
    const old = me?.avatar || null;
    let avatar = old;
    if (profileImage?.startsWith('data:image/')) avatar=await upload(await (await fetch(profileImage)).blob());
    try {
      await result(table('profiles').upsert({id:account.id,username,name:fullName,bio:bio||'',avatar}));
    } catch (e) {
      if (avatar && avatar!==old) await media.remove([avatar]);
      throw e;
    }
    await result(table('private').upsert({id:account.id,details}));
    if (old && old!==avatar) await media.remove([old]);
    me={...details,...(await people({id:account.id}))[0],email:account.email};
    cache();
    return me;
  }
  async function initialize(user) {
    account=user;
    const key='kum.pending.' + user.id;
    const pending=JSON.parse(localStorage.getItem(key)||'null');
    const [existing]=await people({id:user.id});
    if (existing && !pending) {
      const record=await result(table('private').select('details').eq('id',user.id).maybeSingle());
      me={...record?.details,...existing,email:user.email};
      cache();
    } else {
      const p=pending || {username:user.user_metadata?.username || 'kum_'+user.id.slice(0,12),
        fullName:user.user_metadata?.fullName || 'مستخدم Kum'};
      if (existing) me=existing;
      while (true) {
        try { await save(p); break; }
        catch(e) {
          if (e.code!=='23505') throw e;
          const name=prompt('اسم المستخدم محجوز. اختر اسماً آخر من 3 إلى 64 حرفاً',p.username);
          if (!name || !/^\S{3,64}$/u.test(name)) throw e;
          p.username=name;
        }
      }
      localStorage.removeItem(key);
    }
    return me;
  }
  async function start() {
    if (!db) fail('تعذّر الاتصال.');
    const {session}=await result(db.auth.getSession());
    if (!session) {
      if (!loginPage) location.replace('index.html');
      return null;
    }
    const {user}=await result(db.auth.getUser());
    await initialize(user);
    if (loginPage) location.replace('main.html');
    return me;
  }
  const ready=start();
  ready.catch(e=>alert(explain(e)));
  window.addEventListener('pageshow',e=>{if(e.persisted) location.reload();});
  db?.auth.onAuthStateChange((event,session)=>{
    if (account && session && session.user.id!==account.id) {
      location.replace("index.html");
      return;
    }
    if(event==='SIGNED_OUT') {
      localStorage.removeItem('dtmdProfile');
      if(!loginPage) location.replace('index.html');
    }
  });
  async function register(p,password) {
    if(!/^\S{3,64}$/u.test(p.username)||p.fullName.length>150||p.bio.length>2000)
      fail('تحقق من طول اسمك واسم المستخدم والنبذة.');
    if (p.profileImage) {
      const img=new Image();
      img.src=p.profileImage;
      await img.decode();
      const canvas=document.createElement('canvas');
      const scale=Math.min(1,720/Math.max(img.width,img.height));
      canvas.width=Math.max(1,Math.round(img.width*scale));
      canvas.height=Math.max(1,Math.round(img.height*scale));
      canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
      p.profileImage=canvas.toDataURL('image/jpeg',0.85);
    }
    const {user,session}=await result(db.auth.signUp({email:p.email,password,
      options:{data:{username:p.username,fullName:p.fullName}}}));
    if (!user || user.identities?.length===0) fail('افحص بريدك أو سجّل الدخول إذا كان الحساب موجوداً.');
    localStorage.setItem('kum.pending.'+user.id, JSON.stringify(p));
    if (!session) return false;
    await initialize(user);
    return true;
  }
  async function login(email,password) {
    const {user}=await result(db.auth.signInWithPassword({email,password}));
    await initialize(user);
  }
  async function follow(target,remove) {
    await ready;
    const t=table('follows');
    await result(remove?t.delete().eq('follower',me.id).eq('target',target):t.insert({target}));
  }
  async function publish(body,file) {
    await ready;
    const path=await upload(file);
    try {
      return await result(table('posts').insert({body,media:path,mime:file?.type||null}).select('id').single());
    } catch(e) {
      if(path) await media.remove([path]);
      throw e;
    }
  }
  async function remove(post) {
    await result(table('posts').delete().eq('id',post.id).eq('author',me.id).select('id').single());
    if(post.path) await media.remove([post.path]);
  }
  async function feed({owner,id,offset=0}={}) {
    await ready;
    let q=table('posts').select('*,kum_reactions(emoji,author,kum_profiles(name,username,avatar)),kum_comments(count)')
      .order('created_at',{ascending:false}).order('id').range(offset,offset+29);
    if (owner) q=q.eq('author',owner);
    if (id) q=q.eq('id',id);
    const rows=await result(q);
    if (!rows.length) return [];
    const authors=await people({ids:[...new Set(rows.map(p=>p.author))]});
    const links=await urls(rows.map(p=>p.media));
    return rows.map(p=>({id:p.id,text:p.body,createdAt:Date.parse(p.created_at),
      author:authors.find(a=>a.id===p.author),path:p.media,mediaUrl:links.get(p.media),mediaType:p.mime,
      comments:p.kum_comments[0]?.count||0,likes:p.kum_reactions.length,
      reactions:p.kum_reactions.map(r=>({username:r.kum_profiles.username,fullName:r.kum_profiles.name,emoji:r.emoji}))}));
  }
  async function react(post,emoji) {
    const t=table('reactions');
    await result(emoji?t.upsert({author:me.id,post:post.id,emoji}):
      t.delete().eq('author',me.id).eq('post',post.id));
    post.reactions=post.reactions.filter(r=>r.username!==me.username);
    if(emoji) post.reactions.push({username:me.username,fullName:me.fullName,emoji});
    post.likes=post.reactions.length;
    post.likedByMe=!!emoji;
    post.myReaction=emoji;
  }
  async function send(recipient,body,shared=null) {
    await ready;
    const {error}=await table('messages').insert({recipient,body,shared});
    if(error?.code==='42501')fail('المراسلة غير متاحة بين هذين الحسابين.');
    if(error)throw error;
  }
  async function inbox() {
    await ready;
    const rows=await result(table('messages').select('sender,recipient,body,created_at')
      .order('created_at',{ascending:false}).limit(500));
    const latest=new Map();
    for(const row of rows) {
      const id=row.sender===me.id?row.recipient:row.sender;
      if(!latest.has(id)) latest.set(id,row);
    }
    if(!latest.size) return [];
    const contacts=await people({ids:[...latest.keys()]});
    return contacts.map(c=>{
      const row=latest.get(c.id);
      return {id:c.id,name:c.fullName,avatarUrl:c.avatarUrl,lastMessage:row.body.slice(0,100),
        lastMessageAt:row.created_at,lastMessageTime:new Date(row.created_at).toLocaleTimeString('ar',{hour:'2-digit',minute:'2-digit'})};
    });
  }
  return {db,ready,table,result,explain,people,save,register,login,follow,publish,remove,feed,react,send,inbox,
    get me(){return me;}};
})();
