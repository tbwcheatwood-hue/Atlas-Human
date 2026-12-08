const container = document.getElementById('offlineStatus');
if (container && 'serviceWorker' in navigator && window.isSecureContext) {
  const text = document.createElement('span');
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Download offline';
  button.title = 'Save the atlas and all nine 3D layers in this browser';
  button.disabled = true;
  container.append(button, text);
  let registration, current, busy = false, initialized = false;
  function update(value = {}) {
    if (value.state === 'progress') {
      text.textContent = ' Saving ' + value.done + ' / ' + value.total + '…';
    } else {
      busy = false;
      const ready = value.state === 'ready';
      button.textContent = ready ? 'Offline ready' : 'Download offline';
      button.disabled = ready || !current;
      text.textContent = value.state === 'error' ? ' Couldn’t save the full atlas. Try again online.' : '';
    }
  }
  async function ask(type, report) {
    if (!current) throw new Error('Offline worker is unavailable.');
    const channel = new MessageChannel();
    let timer;
    const expire = () => {
      channel.port1.close();
      report({state:'error'});
    };
    const reset = () => {clearTimeout(timer); timer = setTimeout(expire, 45000);};
    channel.port1.onmessage = event => {
      reset();
      report(event.data);
      if (event.data.state !== 'progress') {
        clearTimeout(timer);
        channel.port1.close();
      }
    };
    reset();
    try {current.postMessage({type}, [channel.port2]);}
    catch (error) {clearTimeout(timer); channel.port1.close(); throw error;}
  }
  async function refresh() {
    current = navigator.serviceWorker.controller || registration?.active;
    if (!current || busy) return;
    try {await ask('ATLAS_OFFLINE_STATUS', update);}
    catch {update({state:'error'});}
  }
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (initialized) refresh();
  });
  navigator.serviceWorker.register('./sw.js').then(async r => {
    registration = r;
    await navigator.serviceWorker.ready;
    initialized = true;
    await refresh();
  }).catch(() => {
    button.remove();
    text.textContent = 'Offline mode unavailable on this connection.';
  });
  button.onclick = async () => {
    busy = true;
    button.disabled = true;
    text.textContent = ' Preparing download…';
    // The platform may decline persistence. That does not stop the download.
    navigator.storage?.persist?.().catch(() => {});
    try {await ask('ATLAS_OFFLINE_DOWNLOAD', update);}
    catch {update({state:'error'});}
  };
}
