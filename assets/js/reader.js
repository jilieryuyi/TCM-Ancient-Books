(function () {
  var box = document.querySelector('.reader');
  if (!box) return;
  var btn = box.querySelector('.reader-btn'),
      body = box.querySelector('.reader-body'),
      tip = box.querySelector('.reader-tip'),
      src = box.getAttribute('data-src'),
      loaded = false;

  btn.addEventListener('click', function () {
    if (loaded) return;
    btn.disabled = true;
    btn.textContent = '载入中…';
    fetch(src, { cache: 'force-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.arrayBuffer();
      })
      .then(function (buf) {
        var txt = new TextDecoder('gb18030').decode(buf);
        txt = txt.replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n');
        body.textContent = txt;
        body.hidden = false;
        loaded = true;
        btn.textContent = '全文已载入';
        tip.textContent = '共 ' + txt.length.toLocaleString() + ' 字';
      })
      .catch(function (e) {
        btn.disabled = false;
        btn.textContent = '重试载入';
        tip.textContent = '载入失败（' + e.message + '），可直接下载 TXT 阅读';
      });
  });
})();
