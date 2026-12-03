/* ============================================
   INFRANETIX SOLUTIONS — Chatbot
   Rule-based floating assistant
   ============================================ */

const CHATBOT_FLOWS = {
  welcome: {
    message: "👋 Welcome to <strong>INFRANETIX SOLUTIONS</strong>!<br>How can we help you today?",
    options: [
      { text: "📶 New Broadband Connection",        next: "broadband" },
      { text: "🔗 Dedicated Leased Line",            next: "leased" },
      { text: "🏢 Enterprise Internet",              next: "enterprise" },
      { text: "📹 CCTV Installation & Support",      next: "cctv" },
      { text: "🛠️ Technical Support",               next: "support" },
      { text: "📋 Request a Quote",                  next: "quote" },
      { text: "📞 Contact Sales Team",               next: "sales" },
    ]
  },

  broadband: {
    message: "Great! Our <strong>Home Broadband</strong> plans offer high-speed fiber internet with unlimited data.<br><br>📌 Plans are customized — no fixed packages. Every customer gets a unique quote based on their location and requirements.",
    options: [
      { text: "📋 Request a Quote",        next: "quote" },
      { text: "📞 Talk to Sales",          next: "sales" },
      { text: "🏠 Back to Main Menu",      next: "welcome" },
    ]
  },

  leased: {
    message: "Our <strong>Dedicated Leased Line</strong> service provides:<br>✅ Symmetrical speeds (same upload & download)<br>✅ 99.9% SLA-backed uptime<br>✅ Static IP addresses<br>✅ 24/7 NOC monitoring",
    options: [
      { text: "📋 Get a Leased Line Quote",  next: "quote" },
      { text: "📞 Talk to Sales",            next: "sales" },
      { text: "🏠 Back to Main Menu",        next: "welcome" },
    ]
  },

  enterprise: {
    message: "Our <strong>Enterprise Solutions</strong> include:<br>✅ Multi-location connectivity<br>✅ MPLS & SD-WAN<br>✅ Managed firewall & DDoS protection<br>✅ Custom SLA agreements<br><br>Contact our enterprise team for a tailored proposal.",
    options: [
      { text: "📋 Request Enterprise Quote",   next: "quote" },
      { text: "📞 Talk to Enterprise Sales",   next: "sales" },
      { text: "🏠 Back to Main Menu",          next: "welcome" },
    ]
  },

  cctv: {
    message: "📹 <strong>CCTV Services</strong> by INFRANETIX:<br><br>✅ HD & 4K IP Camera Installation<br>✅ DVR / NVR Setup & Configuration<br>✅ Remote Mobile Viewing Setup<br>✅ Night Vision Cameras (Indoor/Outdoor)<br>✅ CCTV Repair & Service Support<br>✅ Annual Maintenance Contract (AMC)<br><br>📌 Pricing is customized based on number of cameras and location.",
    options: [
      { text: "📋 Get CCTV Quote",                   next: "quote" },
      { text: "🔧 CCTV Service / Repair",            next: "cctvSupport" },
      { text: "💬 WhatsApp Vijay Yadav (CEO)", whatsapp: "919411421971" },
      { text: "🏠 Back to Main Menu",                next: "welcome" },
    ]
  },

  cctvSupport: {
    message: "🔧 For <strong>CCTV Repair or Service</strong>, contact our technical team directly:<br><br><strong>Vijay Yadav (CEO)</strong><br>📞 <a href='tel:+919411421971' style='color:#0066ff;'>+91 94114 21971</a><br><br><strong>Mantu Kumar (MD)</strong><br>📞 <a href='tel:+917992297991' style='color:#0066ff;'>+91 79922 97991</a><br><br>Or raise a support ticket for faster resolution.",
    options: [
      { text: "🎫 Raise Support Ticket",             link: "support.html" },
      { text: "💬 WhatsApp Vijay Yadav (CEO)", whatsapp: "919411421971" },
      { text: "💬 WhatsApp Mantu Kumar (MD)",  whatsapp: "917992297991" },
      { text: "🏠 Back to Main Menu",                next: "welcome" },
    ]
  },

  support: {
    message: "🛠️ For <strong>Technical Support</strong>, our team is available 24/7.<br><br><strong>Vijay Yadav (CEO)</strong><br>📞 <a href='tel:+919411421971' style='color:#0066ff;'>+91 94114 21971</a><br><br><strong>Mantu Kumar (MD)</strong><br>📞 <a href='tel:+917992297991' style='color:#0066ff;'>+91 79922 97991</a><br><br>📧 <a href='mailto:info@infranetixsolution.in' style='color:#0066ff;'>info@infranetixsolution.in</a><br><br>Or raise a support ticket on our support page.",
    options: [
      { text: "🎫 Raise a Support Ticket",           link: "support.html" },
      { text: "💬 WhatsApp Vijay Yadav (CEO)", whatsapp: "919411421971" },
      { text: "💬 WhatsApp Mantu Kumar (MD)",  whatsapp: "917992297991" },
      { text: "🏠 Back to Main Menu",                next: "welcome" },
    ]
  },

  quote: {
    message: "📋 We provide <strong>custom quotations</strong> for every customer — no fixed packages!<br><br>Fill our quick quote form with your requirements and our team will send you a personalized price within 24 hours.",
    options: [
      { text: "📝 Fill Quote Form Now",              link: "quote.html" },
      { text: "💬 WhatsApp Vijay Yadav (CEO)", whatsapp: "919411421971" },
      { text: "💬 WhatsApp Mantu Kumar (MD)",  whatsapp: "917992297991" },
      { text: "📞 Talk to Sales",                    next: "sales" },
      { text: "🏠 Back to Main Menu",                next: "welcome" },
    ]
  },

  sales: {
    message: "📞 Our team is ready to help!<br><br><strong>Vijay Yadav (CEO)</strong><br>📱 <a href='tel:+919411421971' style='color:#0066ff;font-weight:600;'>+91 94114 21971</a><br><br><strong>Mantu Kumar (MD)</strong><br>📱 <a href='tel:+917992297991' style='color:#0066ff;font-weight:600;'>+91 79922 97991</a><br><br>📧 <a href='mailto:info@infranetixsolution.in' style='color:#0066ff;'>info@infranetixsolution.in</a><br><br>Office Hours: Mon–Sat, 9AM–7PM<br><span style='color:#10b981;font-weight:600;'>Support: 24/7</span>",
    options: [
      { text: "💬 WhatsApp Vijay Yadav (CEO)", whatsapp: "919411421971" },
      { text: "💬 WhatsApp Mantu Kumar (MD)",  whatsapp: "917992297991" },
      { text: "📋 Request a Quote",                  next: "quote" },
      { text: "🏠 Back to Main Menu",                next: "welcome" },
    ]
  }
};

/* ============================================
   CHATBOT ENGINE
   ============================================ */

let chatbotOpen = false;
let chatInitialized = false;

function toggleChatbot() {
  chatbotOpen = !chatbotOpen;
  const win = document.getElementById('chatbotWindow');
  const btn = document.getElementById('chatbotToggle');
  if (!win) return;
  if (chatbotOpen) {
    win.classList.add('open');
    btn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    if (!chatInitialized) { initChat(); chatInitialized = true; }
  } else {
    win.classList.remove('open');
    btn.innerHTML = '<i class="fa-solid fa-comments"></i>';
  }
}

function initChat() {
  showBotMessage(CHATBOT_FLOWS.welcome.message);
  setTimeout(() => showOptions(CHATBOT_FLOWS.welcome.options), 600);
}

function showBotMessage(text) {
  const messages = document.getElementById('chatMessages');
  if (!messages) return;
  const msg = document.createElement('div');
  msg.className = 'chat-msg bot';
  msg.innerHTML = `<div class="bubble">${text}</div>`;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function showUserMessage(text) {
  const messages = document.getElementById('chatMessages');
  if (!messages) return;
  const msg = document.createElement('div');
  msg.className = 'chat-msg user';
  msg.innerHTML = `<div class="bubble">${text}</div>`;
  messages.appendChild(msg);
  messages.scrollTop = messages.scrollHeight;
}

function showOptions(options) {
  const container = document.getElementById('chatOptions');
  if (!container) return;
  container.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'chat-option';
    btn.textContent = opt.text;
    btn.onclick = () => handleOption(opt);
    container.appendChild(btn);
  });
}

function handleOption(opt) {
  showUserMessage(opt.text);
  clearOptions();

  if (opt.whatsapp) {
    // Agar specific number already given hai to seedha open karo
    if (typeof opt.whatsapp === 'string' && opt.whatsapp !== 'ask') {
      const number = opt.whatsapp;
      const name   = number === '919411421971' ? 'Vijay Yadav (CEO)' : 'Mantu Kumar (MD)';
      const role   = number === '919411421971' ? 'CEO — Sales, New Connections, Quotes' : 'MD — Support, Operations, Escalations';
      showBotMessage(`📱 Opening WhatsApp with <strong>${name}</strong>...<br><small style="color:#64748b;">${role}</small>`);
      setTimeout(() => {
        window.open(`https://wa.me/${number}?text=Hi%2C%20I%20need%20help%20with%20INFRANETIX%20SOLUTIONS%20services.`, '_blank');
        setTimeout(() => showOptions([
          { text: "💬 Message Mantu Kumar (MD) instead", whatsapp: number === '919411421971' ? '917992297991' : '919411421971' },
          { text: "🏠 Back to Main Menu", next: "welcome" }
        ]), 900);
      }, 600);
      return;
    }

    // whatsapp: true ya 'ask' — pehle poochho kise message karna hai
    showBotMessage("📱 <strong>Kise WhatsApp karna chahte hain?</strong><br><br>Dono available hain — apni zaroorat ke hisaab se choose karo:");
    setTimeout(() => showOptions([
      { text: "👨‍💼 Vijay Yadav (CEO) — Sales & New Connections", whatsapp: "919411421971" },
      { text: "👨‍💼 Mantu Kumar (MD) — Support & Operations",    whatsapp: "917992297991" },
      { text: "🏠 Back to Main Menu", next: "welcome" }
    ]), 400);
    return;
  }

  if (opt.link) {
    showBotMessage("✅ Redirecting you now...");
    setTimeout(() => { window.location.href = opt.link; }, 800);
    return;
  }

  if (opt.next && CHATBOT_FLOWS[opt.next]) {
    const flow = CHATBOT_FLOWS[opt.next];
    setTimeout(() => {
      showBotMessage(flow.message);
      if (flow.options) setTimeout(() => showOptions(flow.options), 500);
    }, 400);
  }
}

function clearOptions() {
  const container = document.getElementById('chatOptions');
  if (container) container.innerHTML = '';
}

/* ============================================
   FREE TEXT INPUT — KEYWORD DETECTION
   ============================================ */
function sendChatMessage() {
  const input = document.getElementById('chatInput');
  if (!input || !input.value.trim()) return;
  const text  = input.value.trim();
  input.value = '';
  showUserMessage(text);
  clearOptions();

  const lower = text.toLowerCase();

  setTimeout(() => {
    if (lower.includes('broadband') || lower.includes('fiber') || lower.includes('home internet')) {
      showBotMessage(CHATBOT_FLOWS.broadband.message);
      setTimeout(() => showOptions(CHATBOT_FLOWS.broadband.options), 500);

    } else if (lower.includes('cctv') || lower.includes('camera') || lower.includes('dvr') || lower.includes('nvr') || lower.includes('surveillance')) {
      showBotMessage(CHATBOT_FLOWS.cctv.message);
      setTimeout(() => showOptions(CHATBOT_FLOWS.cctv.options), 500);

    } else if (lower.includes('leased') || lower.includes('dedicated') || lower.includes('dll')) {
      showBotMessage(CHATBOT_FLOWS.leased.message);
      setTimeout(() => showOptions(CHATBOT_FLOWS.leased.options), 500);

    } else if (lower.includes('enterprise') || lower.includes('mpls') || lower.includes('sd-wan') || lower.includes('corporate')) {
      showBotMessage(CHATBOT_FLOWS.enterprise.message);
      setTimeout(() => showOptions(CHATBOT_FLOWS.enterprise.options), 500);

    } else if (lower.includes('support') || lower.includes('help') || lower.includes('problem') || lower.includes('issue') || lower.includes('complaint')) {
      showBotMessage(CHATBOT_FLOWS.support.message);
      setTimeout(() => showOptions(CHATBOT_FLOWS.support.options), 500);

    } else if (lower.includes('quote') || lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('plan')) {
      showBotMessage(CHATBOT_FLOWS.quote.message);
      setTimeout(() => showOptions(CHATBOT_FLOWS.quote.options), 500);

    } else if (lower.includes('call') || lower.includes('contact') || lower.includes('phone') || lower.includes('number') || lower.includes('sales')) {
      showBotMessage(CHATBOT_FLOWS.sales.message);
      setTimeout(() => showOptions(CHATBOT_FLOWS.sales.options), 500);

    } else if (lower.includes('whatsapp') || lower.includes('wa ')) {
      // Show selector in chatbot
      showBotMessage("📱 <strong>Kise WhatsApp karna chahte hain?</strong>");
      setTimeout(() => showOptions([
        { text: "👨‍💼 Vijay Yadav (CEO) — Sales & Quotes",   whatsapp: "919411421971" },
        { text: "👨‍💼 Mantu Kumar (MD) — Support & Ops",    whatsapp: "917992297991" },
        { text: "🏠 Main Menu", next: "welcome" }
      ]), 400);

    } else {
      showBotMessage("🤔 I'm not sure about that, but our team can help!<br><br>📞 <a href='tel:+919411421971' style='color:#0066ff;font-weight:600;'>Vijay: +91 94114 21971</a><br>📞 <a href='tel:+917992297991' style='color:#0066ff;font-weight:600;'>Mantu: +91 79922 97991</a>");
      setTimeout(() => showOptions([
        { text: "📋 Request a Quote",          next: "quote" },
        { text: "💬 WhatsApp Vijay (CEO)", whatsapp: "919411421971" },
        { text: "💬 WhatsApp Mantu (MD)",  whatsapp: "917992297991" },
        { text: "🏠 Main Menu",               next: "welcome" }
      ]), 500);
    }
  }, 400);
}

function handleChatKey(e) {
  if (e.key === 'Enter') sendChatMessage();
}
