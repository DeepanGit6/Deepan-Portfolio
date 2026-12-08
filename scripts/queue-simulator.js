/**
 * CuraQueue Simulator - Interactive Real-Time Queue Management Module
 * Based strictly on Deepan A's flagship project specifications from the PDF:
 * - Live Queue Size: 14 Patients (baseline)
 * - Est. Wait Time: 18 mins (baseline)
 * - Live WebSockets-driven queue progression updates
 * - Clinic dashboard interface for managing active patient rooms
 * - SMS/Email status alerts for incoming patient notifications
 */

(function () {
  let queueCount = 14;
  let waitTime = 18;
  let activeTicketNum = 1082;
  const activeRooms = [
    { id: 1, name: 'Room 1 (General)', status: 'In Consultation', patient: '#CQ-1079' },
    { id: 2, name: 'Room 2 (Diagnostics)', status: 'Calling Patient', patient: '#CQ-1080' },
    { id: 3, name: 'Room 3 (Pediatrics)', status: 'Available', patient: 'Waiting' }
  ];

  const queueList = [
    { ticket: '#CQ-1081', status: 'Next Up', eta: '2 mins' },
    { ticket: '#CQ-1082', status: 'In Queue', eta: '5 mins' },
    { ticket: '#CQ-1083', status: 'In Queue', eta: '9 mins' },
    { ticket: '#CQ-1084', status: 'In Queue', eta: '12 mins' }
  ];

  function updateDOM() {
    const queueSizeEl = document.getElementById('cq-queue-size');
    const waitTimeEl = document.getElementById('cq-wait-time');
    const queueListEl = document.getElementById('cq-queue-list');
    const roomsListEl = document.getElementById('cq-rooms-list');

    if (queueSizeEl) queueSizeEl.textContent = `${queueCount} Patients`;
    if (waitTimeEl) waitTimeEl.textContent = `${waitTime} mins`;

    // Render Mini Patient Queue List
    if (queueListEl) {
      queueListEl.innerHTML = queueList.map((item, idx) => `
        <div class="cq-item flex items-center justify-between p-2 rounded bg-white/5 border border-white/10 text-xs">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full ${idx === 0 ? 'bg-amber-400 animate-ping' : 'bg-cyan-400'}"></span>
            <span class="font-mono text-cyan-300 font-semibold">${item.ticket}</span>
            <span class="text-slate-400">${item.status}</span>
          </div>
          <span class="text-slate-300 font-mono">ETA: ${item.eta}</span>
        </div>
      `).join('');
    }

    // Render Clinic Rooms
    if (roomsListEl) {
      roomsListEl.innerHTML = activeRooms.map(r => `
        <div class="p-2 rounded bg-black/40 border border-white/5 flex items-center justify-between text-xs">
          <div>
            <div class="font-medium text-slate-200">${r.name}</div>
            <div class="text-[11px] text-emerald-400">● ${r.status}</div>
          </div>
          <div class="font-mono text-xs px-2 py-0.5 rounded bg-white/10 text-cyan-200">${r.patient}</div>
        </div>
      `).join('');
    }
  }

  function logWebSocketEvent(message) {
    const logEl = document.getElementById('cq-ws-log');
    if (!logEl) return;

    const time = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logLine = document.createElement('div');
    logLine.className = 'text-[11px] font-mono text-cyan-300/80 leading-relaxed';
    logLine.innerHTML = `<span class="text-slate-500">[${time}]</span> <span class="text-emerald-400">[WS:STREAM]</span> ${message}`;

    logEl.insertBefore(logLine, logEl.firstChild);
    while (logEl.children.length > 5) {
      logEl.removeChild(logEl.lastChild);
    }
  }

  function showCuraNotification(title, message) {
    const banner = document.getElementById('cq-notification-banner');
    if (!banner) return;

    banner.innerHTML = `
      <div class="flex items-center gap-3">
        <span class="text-lg">📲</span>
        <div>
          <div class="font-semibold text-white text-xs">${title}</div>
          <div class="text-[11px] text-slate-300">${message}</div>
        </div>
      </div>
    `;
    banner.classList.remove('hidden', 'opacity-0');
    banner.classList.add('opacity-100');

    if (window.soundEngine) window.soundEngine.playChime('success');

    setTimeout(() => {
      banner.classList.add('opacity-0');
      setTimeout(() => banner.classList.add('hidden'), 400);
    }, 4500);
  }

  // Join Queue Action
  window.curaQueueJoin = function () {
    activeTicketNum++;
    queueCount++;
    waitTime = Math.round(queueCount * 1.3);

    const newTicket = `#CQ-${activeTicketNum}`;
    queueList.push({
      ticket: newTicket,
      status: 'Joined Remotely',
      eta: `${waitTime} mins`
    });

    if (queueList.length > 4) queueList.shift();

    updateDOM();
    logWebSocketEvent(`Remote patient joined -> Created ticket ${newTicket}`);
    showCuraNotification(
      'SMS Alert Sent to +1 (555) 234-8901',
      `You have joined the queue! Ticket ${newTicket}. Est wait: ${waitTime} mins.`
    );

    if (window.soundEngine) window.soundEngine.playClick();
  };

  // Call Next Patient Action
  window.curaQueueNext = function () {
    if (queueCount > 0) {
      queueCount--;
      waitTime = Math.max(2, Math.round(queueCount * 1.3));
      const called = queueList.shift() || { ticket: `#CQ-${activeTicketNum}` };
      activeRooms[1].patient = called.ticket;
      activeRooms[1].status = 'Consulting';

      updateDOM();
      logWebSocketEvent(`Doctor called ${called.ticket} to Room 2`);
      showCuraNotification(
        `Doctor Ready: Calling ${called.ticket}`,
        'Live notification pushed to patient mobile device via WebSockets.'
      );

      if (window.soundEngine) window.soundEngine.playChime('info');
    }
  };

  // Initialize on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    updateDOM();
    logWebSocketEvent('WebSocket server connection established (ws://curaqueue.internal)');
    logWebSocketEvent('MongoDB clinic room index synced: 3 consultation zones');
  });
})();
