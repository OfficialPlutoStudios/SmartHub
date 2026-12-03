let backend = null;
let loggedIn = false;

new QWebChannel(qt.webChannelTransport, (channel) => {
  backend = channel.objects.backend;
  console.log("SmartHub connected to Python backend.");

  const badge = document.getElementById("connection-badge");
  badge.textContent = "Backend Connected";
  badge.className = "badge online";

  // Listen for login updates from Python
  backend.loginStateChanged.connect((status) => {
    loggedIn = status;
    updateAuthUI();
  });

  // Listen for scan results from Python
  backend.scanFinished.connect((devices) => {
    if (devices.length === 0) {
      showStatus("No local SmartTech has been found. Please try again.");
    } else {
      showStatus(`Found ${devices.length} SmartTech device(s).`);
      renderDevices(devices);
    }
  });
});

function handleLogin() {
  if (!backend) return;

  if (loggedIn) {
    backend.logout();
    return;
  }

  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  backend.login(user, pass, (success) => {
    if (success) {
      showStatus("Logged in to SmartHub.");
    } else {
      showStatus("Invalid credentials. Please try again.");
    }
  });
}

function updateAuthUI() {
  const userInput = document.getElementById("username");
  const passInput = document.getElementById("password");
  const loginBtn = document.getElementById("login-btn");

  if (loggedIn) {
    userInput.style.display = "none";
    passInput.style.display = "none";
    loginBtn.textContent = "Log Out";
  } else {
    userInput.style.display = "inline-block";
    passInput.style.display = "inline-block";
    loginBtn.textContent = "Log In";
    document.getElementById("device-grid").innerHTML =
      '<p class="empty-state">Log in to view devices.</p>';
  }
}

function findLocalSmartTech() {
  if (loggedIn === true) {
    showStatus("Scanning disabled for maintanence.");
    if (backend) {
      backend.scan_devices();
    }
  } else {
    showStatus("Please log in to your SmartHub account to continue to scanning.");
  }
}


function renderDevices(devices) {
  const grid = document.getElementById("device-grid");
  grid.innerHTML = "";

  devices.forEach((device) => {
    const card = document.createElement("div");
    card.className = "device-card";
    card.innerHTML = `
      <div>
        <h3>${device.name}</h3>
        <span class="device-type">${device.type} • ${device.ip}</span>
      </div>
      <button onclick="toggleDevice('${device.id}', this)">
        ${device.state ? "Turn Off" : "Turn On"}
      </button>
    `;
    grid.appendChild(card);
  });
}

function toggleDevice(deviceId, btnElement) {
  if (!backend) return;
  backend.toggle_device(deviceId, (newState) => {
    btnElement.textContent = newState ? "Turn Off" : "Turn On";
  });
}

function showStatus(message) {
  document.getElementById("status-banner").textContent = message;
}
