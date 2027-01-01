(function () {
  addEventListener("hashchange", function () { location.reload(); });
  var m = document.getElementById("m");
  function say(t) { m.textContent = t; }
  var NO = "이 주소로는 열 수 없어요.";
  var k = (location.hash || "").slice(1);
  if (!/^[A-Za-z0-9_-]{43}$/.test(k)) { say(NO); return; }
  if (!("serviceWorker" in navigator) || !window.crypto || !crypto.subtle) {
    say("이 브라우저에서는 열 수 없어요. 사파리나 크롬 앱에서 주소를 열어 주세요."); return;
  }
  function b64(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function hex(buf) { return Array.from(new Uint8Array(buf).slice(0, 16), function (x) { return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }
  function b64u(buf) { var u = new Uint8Array(buf), s = ""; for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  var enc = new TextEncoder(), raw = b64(k);
  crypto.subtle.importKey("raw", raw, "HKDF", false, ["deriveKey"]).then(function (base) {
    var p = function (info) { return { name: "HKDF", hash: "SHA-256", salt: new Uint8Array(32), info: enc.encode(info) }; };
    return Promise.all([
      crypto.subtle.deriveKey(p("miu-a"), base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]),
      crypto.subtle.deriveKey(p("miu-n"), base, { name: "HMAC", hash: "SHA-256", length: 256 }, false, ["sign"])
    ]);
  }).then(function (ks) {
    return crypto.subtle.sign("HMAC", ks[1], enc.encode("__check")).then(function (h) {
      return fetch("d/" + hex(h) + ".bin", { cache: "no-store" });
    }).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
      var u = new Uint8Array(b);
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: u.slice(0, 12) }, ks[0], u.slice(12));
    });
  }).then(function (pt) {
    if (new TextDecoder().decode(pt) !== "ok-miu") throw 0;
    return navigator.serviceWorker.register("s.js", { scope: "./" }).then(function () { return navigator.serviceWorker.ready; });
  }).then(function (reg) {
    return new Promise(function (ok, no) {
      var ch = new MessageChannel(); ch.port1.onmessage = function (e) { e.data === "ok" ? ok() : no(); };
      reg.active.postMessage({ k: k }, [ch.port2]); setTimeout(no, 8000);
    });
  }).then(function () {
    location.replace("v/site/index-sky.html");
  }).catch(function () { say(NO); });
})();
