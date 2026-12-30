"use strict";
const select = document.querySelector("#kind");
const date = document.querySelector("#month");
const field = document.querySelector("#token");
const button = document.querySelector("#run");
const result = document.querySelector("#result");
date.value = new Date(Date.now()+9*3600000).toISOString().slice(0,7);
select.onchange = () => {
  document.querySelector("#period").hidden = ["stores","profit"].includes(select.value);
  result.textContent = "조회 대기 중";
  result.dataset.ok = "";
};
window.onpagehide = () => { field.value = ""; };
button.onclick = async () => {
  const token = field.value.trim();
  field.value = "";
  probe.disabled = button.disabled = select.disabled = date.disabled = true;
  result.dataset.ok = "";
  result.textContent = "조회 중…";
  try {
    await ensureAccess();
    const {total} = await check(select.value,date.value.replace("-",""),token);
    result.textContent = "연결 성공 · " + select.selectedOptions[0].text + " " + total.toLocaleString("ko-KR") + "건";
    result.dataset.ok = "yes";
  } catch (e) {
    const messages = {
      CHECK_TOKEN:"공백 없이 고유토큰 원문을 입력하세요.",
      CHECK_MONTH:"조회 연월을 선택하세요.",
      HTTP_401:"401 · 토큰이 유효한지 확인하세요.",
      HTTP_403:"403 · 해당 항목의 조회 권한과 접속 조건을 확인하세요.",
      HTTP_429:"429 · 호출 한도에 도달했습니다. 잠시 후 시도하세요.",
      CHECK_RESPONSE:"응답 형식을 확인할 수 없습니다."
    };
    result.textContent = messages[e.message] || explain(e);
  } finally {
    probe.disabled = button.disabled = select.disabled = date.disabled = false;
  }
};
field.onkeydown = event => { if(event.key === "Enter") button.click(); };

const probe = document.querySelector("#probe");
const network = document.querySelector("#network");
const originPattern = "https://openapi.leadplanet.kr/*";
let networkError = "";
// Listen only for failed requests to this API. Do not access headers or payloads.
globalThis.chrome?.webRequest?.onErrorOccurred.addListener(event => {
  if (event.initiator === location.origin && /^net::ERR_[A-Z0-9_]+$/.test(event.error))
    networkError = event.error.slice(5);
}, {urls:[originPattern], types:["xmlhttprequest"]});

async function ensureAccess() {
  networkError = "";
  if (!globalThis.chrome?.runtime?.id) throw Error("NOT_EXTENSION");
  if (!await chrome.permissions.contains({origins:[originPattern]}))
    throw Error("NO_ACCESS");
  if (!navigator.onLine) throw Error("OFFLINE");
}

function explain(e) {
  const messages = {
    NOT_EXTENSION:"크롬 퍼즐 아이콘에서 SCFB ERP 연결 확인을 열어 주세요. HTML 파일을 직접 열면 접속할 수 없습니다.",
    NO_ACCESS:"크롬 확장 프로그램 세부정보에서 openapi.leadplanet.kr 사이트 접근을 허용하세요.",
    OFFLINE:"오프라인 상태입니다. 인터넷 연결을 확인하세요.",
    TIMEOUT:"TIMEOUT · 20초 동안 응답이 없었습니다. 운영 주소와 허용 IP 조건을 문의하세요.",
    HTTP_503:"503 · 서버 또는 중간 경로에서 요청을 처리하지 못했습니다."
  };
  if (messages[e.message]) return messages[e.message];
  if (/^HTTP_\d{3}$/.test(e.message)) return e.message;
  const code = networkError || "NETWORK";
  if (code.includes("CERT") || code.includes("SSL")) return code+" · 인증서 확인이 필요합니다. 토큰을 입력하지 마세요.";
  if (code.includes("NAME_NOT_RESOLVED")) return code+" · 서버 주소를 찾지 못했습니다.";
  return code+" · 응답을 읽을 수 없습니다. 리드플래닛에 운영 주소와 IP 제한을 문의하세요.";
}

probe.onclick = async () => {
  probe.disabled = button.disabled = true;
  field.value = "";
  network.dataset.ok = "";
  network.textContent = "접속 확인 중…";
  try {
    await ensureAccess();
    const r = await fetch(query("stores"), {
      credentials:"omit", cache:"no-store", redirect:"manual",
      signal:AbortSignal.timeout(20000), headers:{Accept:"application/json"}
    });
    if (r.type === "opaqueredirect") {
      network.textContent = "주소 이동이 감지됐습니다. 운영 주소를 확인하세요.";
    } else if (r.status === 401 || r.status === 403) {
      network.dataset.ok = "yes";
      network.textContent = "HTTP "+r.status+" · 토큰 없이 응답을 받았습니다. 아래에서 토큰으로 조회해 보세요.";
    } else {
      network.textContent = "HTTP "+r.status+" · 토큰 없이 받은 응답입니다. 운영 주소와 서버 상태를 확인하세요.";
    }
  } catch (e) {
    await new Promise(resolve => setTimeout(resolve,100));
    network.textContent = explain(e.name === "TimeoutError" ? Error("TIMEOUT") : e);
  } finally {
    probe.disabled = button.disabled = false;
  }
};
