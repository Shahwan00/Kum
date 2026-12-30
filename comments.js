window.DTMDComments = {
  open(post, actions) {
    const dialog = document.createElement("dialog");
    dialog.className = "dtmd-comments";
    dialog.dir = "rtl";
    dialog.innerHTML = `
      <button type="button">إغلاق</button>
      <h3>التعليقات على هذا الجهاز</h3>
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
    dialog.querySelector("form").onsubmit = event => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      const latest = DTMDPosts.getPosts().find(item => String(item.id) === String(post.id));
      if (!latest) return output.textContent = "لم يعد المنشور متاحاً.";
      Object.assign(post, latest);
      try {
        const author = DTMDPosts.getCurrentReactionUser();
        if (!author.username) return output.textContent = "سجّل الدخول أولاً.";
        post.commentList = [...(post.commentList || []), {...author,text,createdAt:Date.now()}];
        post.comments = (Number(post.comments) || 0) + 1;
        actions.updateActivity();
        actions.save();
      } catch {
        Object.assign(post, latest, {commentList:latest.commentList || [],comments:latest.comments || 0});
        output.textContent = "تعذر حفظ التعليق.";
        return;
      }
      input.value = output.textContent = "";
      render();
      actions.onChange();
    };
    document.body.append(dialog);
    dialog.showModal();
    render();
  }
};
