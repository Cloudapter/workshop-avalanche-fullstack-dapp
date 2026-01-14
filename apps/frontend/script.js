const connectBtn = document.getElementById("connectBtn");
const statusEl = document.getElementById("status");
const addressEl = document.getElementById("address");
const balanceEl = document.getElementById("balance");
const networkEl = document.getElementById("network");

const FUJI_CHAIN_ID = "0xa869"; // 43113

let currentAccount = null;

function shortenAddress(addr) {
  return addr.slice(0, 6) + "..." + addr.slice(-4);
}

async function connectWallet() {
  if (!window.ethereum) {
    alert("Wallet not detected");
    return;
  }

  try {
    // 2️⃣ Request wallet connection
    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    currentAccount = accounts[0];

    statusEl.textContent = "Connected";
    connectBtn.disabled = true;

    addressEl.textContent =
      shortenAddress(currentAccount) +
      " – Aldebaran M. Bazil (NIM: 231011402029)";

    await checkNetwork();
    await getBalance();

  } catch (err) {
    console.error(err);
    alert("User rejected or network switch failed");
  }
}


async function checkNetwork() {
  const chainId = await window.ethereum.request({
    method: "eth_chainId",
  });

  console.log("Detected chainId:", chainId);

  if (chainId === "0xa869") {
    networkEl.textContent = "Avalanche Fuji Testnet ✅";
    networkEl.className = "ok";
  } else {
    networkEl.textContent = `Wrong Network ❌ (${chainId})`;
    networkEl.className = "err";
  }
}


/* 🔁 Optional improvements (Task 4) */
window.ethereum?.on("accountsChanged", () => {
  location.reload();
});

window.ethereum?.on("chainChanged", () => {
  location.reload();
});

connectBtn.addEventListener("click", connectWallet);
