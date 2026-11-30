// Open · Abierto sign reporter for a Shelly Gen2+ smart plug
// (Plus Plug US, Plug US Gen4, Plug S Gen3, Outdoor Plug...). Runs on the plug itself.
//
// The shop's OPEN sign plugs into this plug. Sign lit = ABIERTO, sign dark (or plug off) = CERRADO.
// It also checks in every 5 minutes, so the heart can tell if the plug goes quiet (Wi-Fi down).
//
// Your shop's private link goes between the quotes. Keep it SECRET: anyone with it can flip your status.
// (Your Open · Abierto dashboard fills it in for you: just copy and paste the whole script.)
let HOOK = "PASTE-HOOK-LINK-HERE";

let WATTS_ON = 2;   // a lit LED OPEN sign draws ~3-15 W; less than this = sign is dark
let OFF_AFTER = 10; // seconds below WATTS_ON before saying "closed" (flashing modes dip for a moment)
let CHECKIN = 300;  // seconds between "still here" reports
let EVERY = 2;      // seconds between power readings ("open" reports within ~2 s, "closed" within ~12 s)

let dark = 9999;    // seconds the sign has been dark
let sent = "";      // last state the heart accepted
let quiet = 9999;   // seconds since the last accepted report
let busy = false;

function done(res, code, msg, state) {
  busy = false;
  if (code === 0 && res && res.code === 200) {
    sent = state;
    quiet = 0;
  } else {
    print("report failed", code, msg, res ? res.code : "");
  }
}

function tick() {
  let sw = Shelly.getComponentStatus("switch", 0);
  if (!sw) return;
  let w = sw.output ? (sw.apower || 0) : 0;
  dark = w >= WATTS_ON ? 0 : dark + EVERY;
  let state = dark < OFF_AFTER ? "on" : "off";
  quiet += EVERY;
  if (busy) return;
  if (state === sent && quiet < CHECKIN) return;
  busy = true;
  let url = HOOK + "&state=" + state + "&watts=" + JSON.stringify(Math.round(w * 10) / 10);
  Shelly.call("HTTP.GET", { url: url, timeout: 10 }, done, state);
}

Timer.set(EVERY * 1000, true, tick);
tick();
