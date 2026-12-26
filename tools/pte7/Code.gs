/**
 * T1A PTE 101 웰컴과제 응답 수신기 (Google Apps Script)
 * script.google.com 새 프로젝트(독립형)에 붙여넣고 웹 앱으로 배포합니다. SHEET_ID 시트에 기록합니다.
 *  - '응답' 탭: 학생 1명(제출 1건) = 1행, 역량 격차 GAP 포함
 *  - '응답_long' 탭: 제출·문항·응답 1개 = 1행 (DB·AI 분석용)
 * 같은 학생이 여러 번 내면 행이 쌓이고, 분석할 때는 이름별 마지막 제출을 씁니다.
 *
 * [2026.12 추가] 5주차 미니 프로젝트 "우리 구단의 EWC 포트폴리오" (hyungseokseo.com/pte7/w5/)
 *  - kind === 'pte101_w5' 인 POST → 'W5_EWC포트폴리오' 탭에 조별 제출 1건 = 1행
 *  - GET ?mode=w5board&code=수업코드 → 조별 마지막 제출만 JSON으로 (발표 보드용)
 * [2026.12 추가] 팬덤 비즈니스&마케팅 5주차 "STP 스프린트" (hyungseokseo.com/pte7/fdb5/, 수업 코드 FDB_CODE)
 *  - kind === 'fdb_w5' 인 POST → 'FDB5_STP스프린트' 탭 · GET ?mode=fdb5board&code=FDB_CODE
 * [2026.12 추가] 6주차부터의 간단한 미니 프로젝트 공용 (hyungseokseo.com/pte7/w6/, /pte7/fdb6/)
 *  - kind === 'mini' 인 POST → MINI[week].tab 탭 · GET ?mode=mini&week=W6&code=수업코드
 */
const FDB_CODE = 'T1FDB7';
const CLASS_CODE = 'T1PTE7'; // 수업 시간에 학생들에게 알려줄 코드 (대소문자 무시)
const SHEET_ID = '16_Oem1Tlqh2o48OeAQgj0U3YCU9BFfh4degOfLvaSTc'; // 응답 시트
const WIDE = '응답';
const LONG = '응답_long';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out_({ ok: true }); // 스팸 봇
    if (d.kind === 'mini') return out_(saveMini_(d));
    if (d.kind === 'fdb_w5') {
      if (String(d.classCode || '').trim().toUpperCase() !== FDB_CODE) return out_({ ok: false, error: '수업 코드가 올바르지 않습니다.' });
      return out_(saveFdb5_(d));
    }
    if (String(d.classCode || '').trim().toUpperCase() !== CLASS_CODE.toUpperCase()) {
      return out_({ ok: false, error: '수업 코드가 올바르지 않습니다.' });
    }
    if (d.kind === 'pte101_w5') return out_(saveW5_(d));
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const wide = ss.getSheetByName(WIDE) || ss.insertSheet(WIDE, 0);
    const long = ss.getSheetByName(LONG) || ss.insertSheet(LONG, 1);

    // 헤더 준비 (문항이 늘어나면 뒤에 열 추가)
    if (wide.getLastRow() === 0) wide.appendRow(['SUBMITTED_AT', 'SUBMISSION_ID'].concat(d.columns));
    let header = wide.getRange(1, 1, 1, wide.getLastColumn()).getValues()[0];
    const missing = d.columns.filter((c) => header.indexOf(c) < 0);
    if (missing.length) {
      wide.getRange(1, header.length + 1, 1, missing.length).setValues([missing]);
      header = header.concat(missing);
    }

    // 같은 제출 id는 한 번만 저장
    if (wide.getLastRow() > 1) {
      const ids = wide.getRange(2, 2, wide.getLastRow() - 1, 1).getValues().map((r) => r[0]);
      if (ids.indexOf(d.id) >= 0) return out_({ ok: true, duplicate: true });
    }

    const now = new Date();
    wide.appendRow(header.map((h) => (h === 'SUBMITTED_AT' ? now : h === 'SUBMISSION_ID' ? d.id : safe_(d.wide[h]))));

    if (long.getLastRow() === 0) long.appendRow(['SUBMITTED_AT', 'SUBMISSION_ID', 'NAME', 'PART', 'KEY', 'QUESTION', 'VALUE', 'LABEL']);
    const rows = (d.long || []).map((r) => [now, d.id, safe_(d.wide.NAME), r.part, r.key, r.q, r.value, safe_(r.label)]);
    if (rows.length) long.getRange(long.getLastRow() + 1, 1, rows.length, 8).setValues(rows);

    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: '저장 중 오류가 났습니다.' });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.mode === 'w5board') {
    if (String(p.code || '').trim().toUpperCase() !== CLASS_CODE.toUpperCase()) return out_({ ok: false, error: '수업 코드가 올바르지 않습니다.' });
    return out_({ ok: true, teams: w5Board_() });
  }
  if (p.mode === 'fdb5board') {
    if (String(p.code || '').trim().toUpperCase() !== FDB_CODE) return out_({ ok: false, error: '수업 코드가 올바르지 않습니다.' });
    return out_({ ok: true, teams: fdb5Board_() });
  }
  if (p.mode === 'mini') return out_(miniBoard_(p));
  return out_({ ok: true, service: 'T1A PTE 101 welcome' });
}

// ---------- 6주차~ 간단한 미니 프로젝트 (공용) ----------
const MINI = {
  W6: { tab: 'W6_코스트리밍결정', code: CLASS_CODE, teams: 6 },
  FDB6: { tab: 'FDB6_첫메시지', code: FDB_CODE, teams: 9 },
};
const MINI_HEAD = ['SUBMITTED_AT', 'SUBMISSION_ID', 'TEAM', 'MEMBERS', 'SUBJECT', 'CHOICE', 'DETAIL', 'TEXT'];

function saveMini_(d) {
  const m = MINI[String(d.week || '')];
  if (!m) return { ok: false, error: '알 수 없는 주차입니다.' };
  if (String(d.classCode || '').trim().toUpperCase() !== m.code) return { ok: false, error: '수업 코드가 올바르지 않습니다.' };
  const team = Number(d.team);
  if (!(team >= 1 && team <= m.teams)) return { ok: false, error: '팀 번호가 올바르지 않습니다.' };
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sh = ss.getSheetByName(m.tab) || ss.insertSheet(m.tab);
  if (sh.getLastRow() === 0) sh.appendRow(MINI_HEAD);
  const s = (v, n) => safe_(String(v || '').slice(0, n));
  sh.appendRow([new Date(), s(d.id, 60), team, s(d.members, 200), s(d.subject, 80), s(d.choice, 80), s(d.detail, 80), s(d.text, 300)]);
  return { ok: true };
}

function miniBoard_(p) {
  const m = MINI[String(p.week || '')];
  if (!m) return { ok: false, error: '알 수 없는 주차입니다.' };
  if (String(p.code || '').trim().toUpperCase() !== m.code) return { ok: false, error: '수업 코드가 올바르지 않습니다.' };
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(m.tab);
  if (!sh || sh.getLastRow() < 2) return { ok: true, teams: [] };
  const latest = {};
  sh.getRange(2, 1, sh.getLastRow() - 1, MINI_HEAD.length).getValues().forEach((r) => {
    latest[r[2]] = { team: r[2], at: r[0], members: r[3], subject: r[4], choice: r[5], detail: r[6], text: r[7] };
  });
  return { ok: true, teams: Object.keys(latest).sort((a, b) => a - b).map((k) => latest[k]) };
}

// ---------- 팬덤 비즈니스&마케팅 5주차 ----------
const F5 = 'FDB5_STP스프린트';
const F5_HEAD = ['SUBMITTED_AT', 'SUBMISSION_ID', 'TEAM', 'MEMBERS', 'SUBJECT', 'TARGET', 'POSITIONING', 'PRODUCT', 'LEVER', 'PAYLOAD_JSON'];

function saveFdb5_(d) {
  const team = Number(d.team);
  if (!(team >= 1 && team <= 12)) return { ok: false, error: '팀 번호가 올바르지 않습니다.' };
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sh = ss.getSheetByName(F5) || ss.insertSheet(F5);
  if (sh.getLastRow() === 0) sh.appendRow(F5_HEAD);
  const t = (d.segments || [])[Number(d.target)] || {};
  sh.appendRow([new Date(), String(d.id || ''), team, safe_(String(d.members || '')), safe_(String(d.subject || '')), safe_(String(t.name || '')),
    safe_(String(d.positioning || '')), safe_(String((d.product || {}).name || '')), safe_(String((d.product || {}).lever || '')), JSON.stringify(d).slice(0, 45000)]);
  return { ok: true };
}

function fdb5Board_() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(F5);
  if (!sh || sh.getLastRow() < 2) return [];
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, F5_HEAD.length).getValues();
  const latest = {};
  rows.forEach((r) => {
    let p = {};
    try { p = JSON.parse(r[9]); } catch (err) {}
    latest[r[2]] = { team: r[2], at: r[0], members: r[3], subject: r[4], segments: p.segments || [], target: p.target, positioning: r[6], why: p.why || '', product: p.product || {} };
  });
  return Object.keys(latest).sort((a, b) => a - b).map((k) => latest[k]);
}

// ---------- 5주차 미니 프로젝트 ----------
const W5 = 'W5_EWC포트폴리오';
const W5_HEAD = ['SUBMITTED_AT', 'SUBMISSION_ID', 'TEAM', 'MEMBERS', 'GAMES', 'BUDGET_USED', 'EXPECTED_POINTS', 'CONCLUSION', 'RISK', 'PAYLOAD_JSON'];

function saveW5_(d) {
  const team = Number(d.team);
  if (!(team >= 1 && team <= 12)) return { ok: false, error: '조 번호가 올바르지 않습니다.' };
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sh = ss.getSheetByName(W5) || ss.insertSheet(W5);
  if (sh.getLastRow() === 0) sh.appendRow(W5_HEAD);
  const games = (d.games || []).map((g) => g.name).join(' · ');
  const payload = JSON.stringify(d).slice(0, 45000);
  sh.appendRow([new Date(), String(d.id || ''), team, safe_(String(d.members || '')), safe_(games), Number(d.budget) || 0,
    Number(d.points) || 0, safe_(String(d.conclusion || '')), safe_(String(d.risk || '')), payload]);
  return { ok: true };
}

function w5Board_() {
  const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(W5);
  if (!sh || sh.getLastRow() < 2) return [];
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, W5_HEAD.length).getValues();
  const latest = {};
  rows.forEach((r) => {
    let p = {};
    try { p = JSON.parse(r[9]); } catch (err) {}
    latest[r[2]] = { team: r[2], at: r[0], members: r[3], budget: r[5], points: r[6], conclusion: r[7], risk: r[8], games: p.games || [] };
  });
  return Object.keys(latest).sort((a, b) => a - b).map((k) => latest[k]);
}

// 학생 입력이 =, +, -, @ 로 시작하면 수식으로 실행되지 않게 막음
function safe_(v) {
  if (v === undefined || v === null) return '';
  if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
  return v;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// 관리용: 이름이 TEST_ 로 시작하는 시험 제출 행을 두 탭에서 지움 (편집기에서 직접 실행)
function cleanupTestRows() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  [[WIDE, 3], [LONG, 3]].forEach(([name, col]) => {
    const sh = ss.getSheetByName(name);
    if (!sh || sh.getLastRow() < 2) return;
    const vals = sh.getRange(2, col, sh.getLastRow() - 1, 1).getValues();
    for (let i = vals.length - 1; i >= 0; i--) if (String(vals[i][0]).indexOf('TEST_') === 0) sh.deleteRow(i + 2);
  });
}
