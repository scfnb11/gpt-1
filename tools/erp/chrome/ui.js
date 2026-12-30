"use strict";
const select = document.querySelector("#kind");
const date = document.querySelector("#month");
const field = document.querySelector("#token");
const button = document.querySelector("#run");
const result = document.querySelector("output");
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
  button.disabled = select.disabled = date.disabled = true;
  result.dataset.ok = "";
  result.textContent = "조회 중…";
  try {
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
    result.textContent = messages[e.message] || (/^HTTP_\d{3}$/.test(e.message) ? e.message : "연결 실패 · 인터넷과 확장 프로그램의 사이트 접근 권한을 확인하세요.");
  } finally {
    button.disabled = select.disabled = date.disabled = false;
  }
};
field.onkeydown = event => { if(event.key === "Enter") button.click(); };
