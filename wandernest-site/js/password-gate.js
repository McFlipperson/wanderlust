/* ── PASSWORD GATE ─────────────────────────────────────────
   Blocks the page until the correct password is entered.
   Sets a session cookie on success so it only asks once.
   Remove this file and its <script> tag before public launch.
──────────────────────────────────────────────────────────── */
(function () {
  const PASSWORD    = 'wanderAI';
  const COOKIE_NAME = 'wn_preview';

  function hasAccess() {
    return document.cookie.split(';').some(c => c.trim().startsWith(COOKIE_NAME + '=1'));
  }

  function grantAccess() {
    document.cookie = COOKIE_NAME + '=1; path=/; samesite=strict';
  }

  if (hasAccess()) return;

  // Hide page content immediately to prevent flash
  document.documentElement.style.overflow = 'hidden';

  const styles = `
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    #wn-gate{
      position:fixed;inset:0;z-index:99999;
      background:#0f1f0f;
      display:flex;align-items:center;justify-content:center;
      font-family:'Inter',system-ui,sans-serif;
    }
    #wn-gate-inner{
      text-align:center;
      padding:48px 40px;
      max-width:420px;
      width:90%;
    }
    #wn-gate-logo{
      font-family:'Cormorant Garamond',Georgia,serif;
      font-size:2rem;
      font-weight:400;
      color:#f9f6f0;
      letter-spacing:0.04em;
      margin-bottom:8px;
    }
    #wn-gate-sub{
      font-size:0.72rem;
      font-weight:600;
      letter-spacing:0.14em;
      text-transform:uppercase;
      color:rgba(200,169,110,0.85);
      margin-bottom:48px;
    }
    #wn-gate-label{
      display:block;
      font-size:0.72rem;
      font-weight:600;
      letter-spacing:0.1em;
      text-transform:uppercase;
      color:rgba(249,246,240,0.5);
      margin-bottom:12px;
    }
    #wn-gate-input{
      width:100%;
      padding:14px 18px;
      background:rgba(255,255,255,0.06);
      border:1px solid rgba(255,255,255,0.15);
      border-radius:4px;
      color:#f9f6f0;
      font-size:1rem;
      letter-spacing:0.08em;
      text-align:center;
      outline:none;
      transition:border-color 0.2s;
      margin-bottom:16px;
    }
    #wn-gate-input:focus{border-color:rgba(200,169,110,0.6);}
    #wn-gate-input.error{border-color:#c0392b;animation:shake 0.3s ease;}
    @keyframes shake{
      0%,100%{transform:translateX(0)}
      25%{transform:translateX(-6px)}
      75%{transform:translateX(6px)}
    }
    #wn-gate-btn{
      width:100%;
      padding:14px;
      background:#c8a96e;
      border:none;
      border-radius:4px;
      color:#0f1f0f;
      font-size:0.75rem;
      font-weight:700;
      letter-spacing:0.12em;
      text-transform:uppercase;
      cursor:pointer;
      transition:background 0.2s,transform 0.1s;
    }
    #wn-gate-btn:hover{background:#d4b87e;}
    #wn-gate-btn:active{transform:scale(0.98);}
    #wn-gate-error{
      font-size:0.78rem;
      color:#e74c3c;
      margin-top:12px;
      min-height:20px;
      letter-spacing:0.04em;
    }
    #wn-gate-divider{
      width:40px;height:1px;
      background:rgba(200,169,110,0.3);
      margin:40px auto;
    }
    #wn-gate-note{
      font-size:0.7rem;
      color:rgba(249,246,240,0.25);
      letter-spacing:0.06em;
      line-height:1.6;
    }
  `;

  const html = `
    <style>${styles}</style>
    <div id="wn-gate">
      <div id="wn-gate-inner">
        <div id="wn-gate-logo">The Wander Nest</div>
        <div id="wn-gate-sub">Panglao, Bohol — Client Preview</div>
        <label id="wn-gate-label" for="wn-gate-input">Enter Preview Password</label>
        <input id="wn-gate-input" type="password" placeholder="••••••••" autocomplete="off" autofocus>
        <button id="wn-gate-btn">Enter Site</button>
        <div id="wn-gate-error"></div>
        <div id="wn-gate-divider"></div>
        <div id="wn-gate-note">This is a private preview for review purposes only.<br>Not yet available to the public.</div>
      </div>
    </div>
  `;

  document.addEventListener('DOMContentLoaded', function () {
    document.body.insertAdjacentHTML('afterbegin', html);
    document.documentElement.style.overflow = '';

    const input  = document.getElementById('wn-gate-input');
    const btn    = document.getElementById('wn-gate-btn');
    const gate   = document.getElementById('wn-gate');
    const errMsg = document.getElementById('wn-gate-error');

    function attempt() {
      if (input.value === PASSWORD) {
        grantAccess();
        gate.style.opacity = '0';
        gate.style.transition = 'opacity 0.4s ease';
        setTimeout(() => gate.remove(), 400);
      } else {
        input.classList.add('error');
        errMsg.textContent = 'Incorrect password. Please try again.';
        input.value = '';
        setTimeout(() => input.classList.remove('error'), 400);
      }
    }

    btn.addEventListener('click', attempt);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') attempt(); });
  });
})();
