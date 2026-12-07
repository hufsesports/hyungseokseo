// 국문/영문 전환용 타입. 같은 문구를 두 언어로 적습니다. 문자열 하나만 쓰면 두 언어에 같이 보입니다.
export type L = { ko: string; en: string };
export type Text = L | string;
export const both = (t: Text): L => (typeof t === 'string' ? { ko: t, en: t } : t);
