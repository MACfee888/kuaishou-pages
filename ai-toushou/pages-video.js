(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const files = byId('pagesVideoFiles');
  const status = byId('pagesVideoStatus');
  const start = byId('pagesVideoStart');
  const cancel = byId('pagesVideoCancel');
  const preview = byId('pagesVideoPreview');
  const download = byId('pagesVideoDownload');
  let active;
  let output;

  function clearOutput() {
    preview.pause();
    preview.removeAttribute('src');
    preview.load();
    preview.hidden = download.hidden = true;
    download.removeAttribute('href');
    if (output) URL.revokeObjectURL(output);
    output = undefined;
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
      if (!blob) return;
      output = URL.createObjectURL(blob);
      const extension = blob.type.startsWith('video/mp4') ? 'mp4' : 'webm';
      preview.src = download.href = output;
      download.download = '工作台成片.' + extension;
      preview.hidden = download.hidden = false;
      status.textContent = '已生成 ' + (selected.length * seconds) + ' 秒 ' + extension.toUpperCase() + ' 视频。';
    } catch (error) {
      if (!controller.signal.aborted) status.textContent = error.message || '生成失败，请检查图片格式。';
    } finally {
      images.forEach(image => image.close());
      active = undefined;
      start.disabled = false;
      cancel.hidden = true;
      if (controller.signal.aborted) status.textContent = '已取消。';
    }
  };
  cancel.onclick = () => active?.abort();
  window.addEventListener('workbench-session', () => {
    active?.abort();
    files.value = byId('pagesVideoCaptions').value = '';
    clearOutput();
    status.textContent = '';
  });
})();
