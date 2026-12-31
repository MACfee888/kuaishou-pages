(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const files = byId('pagesVideoFiles');
  const status = byId('pagesVideoStatus');
  const start = byId('pagesVideoStart');
  const cancel = byId('pagesVideoCancel');
  const preview = byId('pagesVideoPreview');
  const download = byId('pagesVideoDownload');
  const save = byId('pagesVideoSave');
  const library = byId('pagesVideoLibrary');
  let active;
  let output;
  let outputBlob;
  let libraryGeneration = 0;
  let sessionGeneration = 0;
  let requests = new AbortController();

  const signedIn = () => Boolean(window.PAGES_WORKSPACE && window.PAGES_WORKSPACE !== 'guest');
  const currentSession = generation => generation === sessionGeneration && signedIn();

  function clearOutput() {
    preview.pause();
    preview.removeAttribute('src');
    preview.load();
    preview.hidden = download.hidden = save.hidden = true;
    download.removeAttribute('href');
    if (output) URL.revokeObjectURL(output);
    output = undefined;
    outputBlob = undefined;
  }

  function fit(context, image, width, height) {
    const scale = Math.min(width / image.width, height / image.height);
    const w = Math.round(image.width * scale);
    const h = Math.round(image.height * scale);
    context.fillStyle = '#101828';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
  }

  function caption(context, value, width, height) {
    if (!value) return;
    const size = Math.floor(width / 25);
    context.font = '600 ' + size + 'px sans-serif';
    const lines = [''];
    for (const character of value) {
      const last = lines.length - 1;
      if (context.measureText(lines[last] + character).width > width * .84) lines.push(character);
      else lines[last] += character;
    }
    const step = size * 1.35;
    const top = height - size * 2 - lines.length * step;
    context.fillStyle = '#101828dd';
    context.fillRect(width * .05, top - size / 2, width * .9, lines.length * step + size);
    context.fillStyle = '#fff';
    context.textAlign = 'center';
    context.textBaseline = 'top';
    lines.forEach((line, index) => context.fillText(line, width / 2, top + index * step));
  }

  async function loadLibrary() {
    const generation = ++libraryGeneration;
    const session = sessionGeneration;
    const {signal} = requests;
    library.replaceChildren();
    if (!signedIn()) {
      library.textContent = '登录在线工作台后，可在这里管理已保存成片。';
      return;
    }
    try {
      const response = await fetch('/workbench/api/videos', {signal});
      const result = await response.json();
      if (generation !== libraryGeneration || !currentSession(session)) return;
      if (!response.ok || !result.ok) throw new Error(result.error || '视频库读取失败');
      if (!result.videos.length) {
        library.textContent = '当前工作区还没有保存的成片。';
        return;
      }
      for (const video of result.videos) {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--line);padding:8px 0';
        const label = document.createElement('span');
        const extension = video.media_type === 'video/mp4' ? 'MP4' : 'WebM';
        label.textContent = extension + ' 成片 · ' + Math.ceil(video.size / 1024 / 1024) + ' MB · ' + new Date(video.created * 1000).toLocaleString();
        const get = document.createElement('button');
        get.className = 'btn2'; get.type = 'button'; get.textContent = '下载';
        get.onclick = async () => {
          if (!currentSession(session)) return;
          get.disabled = true;
          try {
            const fileResponse = await fetch('/workbench/api/videos/' + video.id, {signal});
            if (!currentSession(session)) return;
            if (!fileResponse.ok) throw new Error('下载失败，请刷新后重试');
            const blob = await fileResponse.blob();
            if (!currentSession(session)) return;
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url; link.download = '工作台成片.' + (extension === 'MP4' ? 'mp4' : 'webm');
            link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
          } catch (error) { if (currentSession(session)) status.textContent = error.message || '下载失败'; }
          finally { get.disabled = false; }
        };
        const remove = document.createElement('button');
        remove.className = 'btn2'; remove.type = 'button'; remove.textContent = '删除';
        remove.onclick = async () => {
          if (!currentSession(session) || !window.confirm('删除这条工作区成片？')) return;
          remove.disabled = true;
          try {
            const deleted = await fetch('/workbench/api/videos/' + video.id + '/delete', {
              method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}', signal});
            const result = await deleted.json();
            if (!currentSession(session)) return;
            if (!deleted.ok || !result.ok) throw new Error(result.error || '删除失败');
            await loadLibrary();
          } catch (error) { if (currentSession(session)) status.textContent = error.message || '删除失败'; }
          finally { remove.disabled = false; }
        };
        row.append(label, get, remove);
        library.append(row);
      }
    } catch (error) {
      if (generation === libraryGeneration && currentSession(session)) library.textContent = error.message || '视频库读取失败';
    }
  }

  async function record(canvas, images, captions, seconds, format, signal) {
    const context = canvas.getContext('2d', {alpha: false});
    const stream = canvas.captureStream(30);
    let recorder;
    try {
      recorder = new MediaRecorder(stream, {mimeType: format, videoBitsPerSecond: 4000000});
      const chunks = [];
      const result = new Promise((resolve, reject) => {
        recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
        recorder.onstop = () => resolve(new Blob(chunks, {type: recorder.mimeType}));
        recorder.onerror = () => reject(new Error('浏览器无法完成视频编码'));
      });
      const started = performance.now();
      const duration = images.length * seconds * 1000;
      recorder.start(500);
      let timer = setInterval(() => {
        const elapsed = performance.now() - started;
        if (signal.aborted || document.hidden || elapsed >= duration) {
          clearInterval(timer);
          if (recorder.state !== 'inactive') recorder.stop();
          return;
        }
        const index = Math.floor(elapsed / (seconds * 1000));
        fit(context, images[index], canvas.width, canvas.height);
        caption(context, captions[index], canvas.width, canvas.height);
        status.textContent = '正在生成 ' + Math.floor(elapsed / duration * 100) + '%';
      }, 33);
      try {
        fit(context, images[0], canvas.width, canvas.height);
        caption(context, captions[0], canvas.width, canvas.height);
        const blob = await result;
        if (signal.aborted) return null;
        if (document.hidden) throw new Error('页面切到后台，重新生成时请保持页面可见');
        if (!blob.size) throw new Error('未生成有效视频');
        return blob;
      } finally {
        clearInterval(timer);
      }
    } finally {
      if (recorder && recorder.state !== 'inactive') recorder.stop();
      stream.getTracks().forEach(track => track.stop());
    }
  }

  start.onclick = async () => {
    if (active) return;
    const session = sessionGeneration;
    const selected = [...files.files];
    if (selected.length < 1 || selected.length > 8 || selected.some(file => file.size > 8 * 1024 ** 2)) {
      status.textContent = '请选择 1 至 8 张图片，每张不超过 8 MB。';
      return;
    }
    if (!window.MediaRecorder || !HTMLCanvasElement.prototype.captureStream) {
      status.textContent = '当前浏览器不支持生成视频。请用支持视频录制的浏览器打开工作台。';
      return;
    }
    const format = ['video/mp4;codecs=avc1.42001f', 'video/webm;codecs=vp8']
      .find(type => MediaRecorder.isTypeSupported(type));
    if (!format) {
      status.textContent = '当前浏览器没有可用的视频编码格式。';
      return;
    }
    const seconds = Number(byId('pagesVideoSeconds').value);
    const captions = byId('pagesVideoCaptions').value.split(/\r?\n/).map(line => line.trim());
    if ((captions.length > selected.length && captions.slice(selected.length).some(Boolean)) ||
        captions.some(line => [...line].length > 54)) {
      status.textContent = '每张图对应一行字幕，每行最多 54 字。';
      return;
    }
    clearOutput();
    const controller = new AbortController();
    active = controller;
    start.disabled = true;
    cancel.hidden = false;
    status.textContent = '正在读取图片…';
    const images = [];
    try {
      for (const file of selected) {
        if (controller.signal.aborted) return;
        const bitmap = await createImageBitmap(file);
        images.push(bitmap);
        if (bitmap.width * bitmap.height > 16000000) throw new Error('单张图片不能超过 1600 万像素');
      }
      if (controller.signal.aborted) return;
      const canvas = document.createElement('canvas');
      const landscape = byId('p3ar').value === '16:9';
      const square = byId('p3ar').value === '1:1';
      canvas.width = landscape ? 1280 : 720;
      canvas.height = landscape || square ? 720 : 1280;
      const blob = await record(canvas, images, captions, seconds, format, controller.signal);
      if (!blob || session !== sessionGeneration) return;
      outputBlob = blob;
      output = URL.createObjectURL(blob);
      const extension = blob.type.startsWith('video/mp4') ? 'mp4' : 'webm';
      preview.src = download.href = output;
      download.download = '工作台成片.' + extension;
      preview.hidden = download.hidden = false;
      status.textContent = '已生成 ' + (selected.length * seconds) + ' 秒 ' + extension.toUpperCase() + ' 视频，可下载或保存到在线工作台。';
      save.hidden = false;
    } catch (error) {
      if (!controller.signal.aborted) status.textContent = error.message || '生成失败，请检查图片格式。';
    } finally {
      images.forEach(image => image.close());
      active = undefined;
      start.disabled = false;
      cancel.hidden = true;
      if (controller.signal.aborted && session === sessionGeneration) status.textContent = '已取消。';
    }
  };
  save.onclick = async () => {
    if (!outputBlob) return;
    if (!signedIn()) { status.textContent = '请登录在线工作台后保存。'; return; }
    const session = sessionGeneration;
    const {signal} = requests;
    const extension = outputBlob.type.startsWith('video/mp4') ? 'mp4' : 'webm';
    const form = new FormData();
    form.append('video', new File([outputBlob], '工作台成片.' + extension, {type: outputBlob.type}));
    save.disabled = true;
    status.textContent = '正在保存到当前工作区…';
    try {
      const response = await fetch('/workbench/api/videos', {method: 'POST', body: form, signal});
      const result = await response.json();
      if (!currentSession(session)) return;
      if (!response.ok || !result.ok) throw new Error(result.error || '保存失败');
      status.textContent = '已保存到当前在线工作区（' + Math.ceil(result.video.size / 1024 / 1024) + ' MB）。';
      await loadLibrary();
    } catch (error) {
      if (currentSession(session)) status.textContent = error.message || '保存失败，请登录后重试。';
    } finally {
      if (currentSession(session)) save.disabled = false;
    }
  };
  cancel.onclick = () => active?.abort();
  window.addEventListener('workbench-session', () => {
    sessionGeneration++;
    requests.abort();
    requests = new AbortController();
    active?.abort();
    save.disabled = false;
    files.value = byId('pagesVideoCaptions').value = '';
    clearOutput();
    status.textContent = '';
    loadLibrary();
  });
  loadLibrary();
})();

