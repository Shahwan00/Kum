window.DTMDComments = {
  open(post, actions) {
    const dialog = document.createElement("dialog");
    dialog.className = "dtmd-comments";
    dialog.dir = "rtl";
    dialog.innerHTML = `
      <button type="button">إغلاق</button>
      <h3>التعليقات</h3>
      <section></section>
      <form><input required maxlength="2000" aria-label="نص التعليق" placeholder="اكتب تعليقاً"><button>إضافة</button></form>
      <output role="status"></output>`;
    dialog.querySelector("button").onclick = () => dialog.close();
    dialog.onclose = () => dialog.remove();
    const list = dialog.querySelector("section");
    const input = dialog.querySelector("input");
    const output = dialog.querySelector("output");
    function render() {
      list.replaceChildren();
      for (const comment of post.commentList || []) {
        const row = document.createElement("p");
        row.textContent = comment.fullName + " · " + comment.text;
        list.append(row);
      }
      list.scrollTop = list.scrollHeight;
    }
    async function reload() {
      const rows=await Kum.result(Kum.table('comments').select('body,kum_profiles(name)',{count:'exact'})
        .eq('post',post.id).order('created_at',{ascending:false}).limit(100));
      post.commentList=rows.reverse().map(row=>({text:row.body,fullName:row.kum_profiles.name}));
      render();
    }
    dialog.querySelector("form").onsubmit = async event => {
      event.preventDefault();
      const text=input.value.trim();
      if(!text || input.disabled)return;
      input.disabled=true;
      try {
        await Kum.result(Kum.table('comments').insert({post:post.id,body:text}));
        input.value=output.textContent="";
        post.comments++;
        post.refreshCounts?.();
        actions.onChange();
        await reload();
      }catch(e){output.textContent=Kum.explain(e)}
      finally{input.disabled=false;input.focus()}
    };
    document.body.append(dialog);
    dialog.showModal();
    reload().catch(e=>output.textContent=Kum.explain(e));
  }
};
