<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="icon" type="image/png" href="favicon.png?v=2">
  
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>ChallanShield — AI Defense System</title>
  <link rel="stylesheet" href="styles.css">
  <style>
    /* Added tiny CSS for PHP error messages */
    .error-msg { color: #ff4040; font-size: 13px; font-weight: 600; margin-bottom: 12px; min-height: 18px; text-align: center; }
  </style>
</head>

<div class="theme-wrap" id="themeWrap">
  <span id="themeText">Dark</span>
  <input type="checkbox" id="themeChk" class="tchk">
  <label for="themeChk" class="tlbl"><div class="tslide"></div></label>
</div>

<div id="loader">
  <canvas id="sphereCanvas" width="420" height="420"></canvas>
  <div class="hud-bar">
    <div class="hud-pct" id="hudPct">0% SYNCED</div>
    <div class="hud-track"><div class="hud-fill" id="hudFill"></div></div>
    <div class="hud-msg" id="hudMsg">SYSTEM BOOT: DEPLOYING CHALLANSHIELD AI...</div>
  </div>
</div>

<div id="authWrap">
  <div class="auth-container" id="authBox">

    <div class="form-container sign-up-container">
      <form class="auth-form" id="signUpForm" onsubmit="handleSignUp(event)">
        <div class="dash-logo" style="margin-bottom:20px;font-size:22px;">ChallanShield AI</div>
        <div class="auth-title">Create Account</div>
        <div class="inp"><input type="text" name="fullName" placeholder="Full Name" required><span class="inp-icon">👤</span></div>
        <div class="inp"><input type="email" name="email" placeholder="Email Address" required><span class="inp-icon">✉️</span></div>
        <div class="inp"><input type="password" name="password" placeholder="Password" required><span class="inp-icon">🔒</span></div>
        <div class="error-msg" id="signUpError"></div>
        <button class="btn-main" type="submit" id="signUpBtn">Deploy Shield</button>
        <div class="auth-toggle-text">Already secured? <span id="signInToggle">Log In Here</span></div>
      </form>
    </div>

    <div class="form-container sign-in-container">
      <form class="auth-form" id="signInForm" onsubmit="handleSignIn(event)">
        <div class="dash-logo" style="margin-bottom:20px;font-size:22px;">ChallanShield AI</div>
        <div class="auth-title">System Access</div>
        <div class="inp"><input type="email" name="email" placeholder="Email Address" required><span class="inp-icon">✉️</span></div>
        <div class="inp"><input type="password" name="password" placeholder="Password" required><span class="inp-icon">🔒</span></div>
        <div class="error-msg" id="signInError"></div>
        <button class="btn-main" type="submit" id="signInBtn">Authenticate &amp; Enter</button>
        <div class="auth-toggle-text">Need defense? <span id="signUpToggle">Sign Up Now</span></div>
      </form>
    </div>

    <div class="overlay-container">
      <div class="overlay">
        <div class="overlay-panel overlay-left">
          <h1>WELCOME BACK!</h1>
          <p>Access your defense terminal to review analyzed violations and deploy legal counters.</p>
        </div>
        <div class="overlay-panel overlay-right">
          <h1>HELLO FRIEND!</h1>
          <p>Enter your details and let our AI infrastructure dismantle unfair traffic fines for you.</p>
        </div>
      </div>
    </div>

  </div>
</div>

<div id="chaseWrap">
  <canvas id="chaseCanvas"></canvas>
  <div class="chase-ui">
    <div class="chase-label govt-label" id="govtLabel">⚠ GOVERNMENT TRACKER ACTIVE</div>
    <div class="chase-label speed-label" id="speedLabel">128 km/h</div>
    <div class="chase-label phase-label">LIVE SURVEILLANCE FEED</div>
  </div>
</div>

<div id="flashOverlay"></div>

<div id="dashWrap">
  <nav class="dash-nav">
    <span class="dash-logo-dot"></span>
    <span class="dash-logo">ChallanShield AI</span>
    <div class="nav-spacer"></div>
    <div class="nav-badge">SHIELD ACTIVE</div>
  </nav>

  <div class="dash-body">
    <div class="dash-hero">
      <div class="hero-icon">🛡️</div>
      <div class="hero-text">
        <h2>Defense Terminal Ready</h2>
        <p>Upload your challan notice and our AI will verify, analyze discrepancies, and guide you through the legal defense process step-by-step.</p>
      </div>
    </div>

    <div class="dash-grid">
      <div class="stat-card">
        <div class="stat-label">Challans Uploaded</div>
        <div class="stat-val pink" id="statUploaded">0</div>
        <div class="stat-sub">Pending analysis</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Defects Found</div>
        <div class="stat-val green" id="statDefects">—</div>
        <div class="stat-sub">Legal vulnerabilities</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Est. Capital Saved</div>
        <div class="stat-val pink" id="statSaved">₹0</div>
        <div class="stat-sub">Post-dismissal estimate</div>
      </div>
    </div>

    <div class="section-title">Upload Challan Notice</div>
    <div class="upload-zone" id="uploadZone">
      <input type="file" id="fileInput" accept=".pdf,.jpg,.jpeg,.png" multiple>
      <div class="upload-icon">📁</div>
      <div class="upload-title">Drop your challan here or click to browse</div>
      <div class="upload-sub">PDF, JPG, PNG — Neural extraction is immediate</div>
      <div class="file-list" id="fileList"></div>
    </div>

    <div class="section-title">ChallanShield Logic Core</div>
    <div class="ai-panel">
      <div class="ai-panel-header">
        <div class="ai-status-dot"></div>
        <div class="ai-panel-title">AI Defense Assistant</div>
      </div>

      <div class="ai-thinking-box" id="thinkingBox">
        <div class="ai-thinking-label">⚡ Neural Processing</div>
        <div class="thinking-tokens" id="thinkingTokens"></div>
      </div>

      <div class="q-chips" id="qChips">
        <div class="q-chip" onclick="sendChip(this)">How do I contest a speed challan?</div>
        <div class="q-chip" onclick="sendChip(this)">What documents do I need?</div>
        <div class="q-chip" onclick="sendChip(this)">Check radar calibration validity</div>
        <div class="q-chip" onclick="sendChip(this)">Draft a legal objection letter</div>
      </div>

      <div class="ai-messages" id="aiMessages">
        <div class="ai-msg">
          <div class="ai-msg-label sys">System AI</div>
          <div class="ai-msg-body">Welcome to ChallanShield. Upload your challan notice above, then ask me anything — I'll verify the evidence, find technical discrepancies, and help you build a legal defense.</div>
        </div>
      </div>

      <div class="ai-input-row">
        <textarea
          class="ai-input"
          id="aiInput"
          placeholder="Ask about your challan, legal rights, or contest procedure..."
          rows="1"
          onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendAI();}"
        ></textarea>
        <button class="ai-send-btn" id="sendBtn" onclick="sendAI()">Send ↗</button>
      </div>
    </div>

  </div>
</div>

<script src="script.js"></script>
</body>
</html>