export const formatKrw = (value: number): string =>
  new Intl.NumberFormat("ko-KR", {
    maximumFractionDigits: 0
  }).format(value) + "원";

export const formatPercent = (value: number): string =>
  new Intl.NumberFormat("ko-KR", {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(value);

export const formatNumber = (value: number, maximumFractionDigits = 2): string =>
  new Intl.NumberFormat("ko-KR", {
    maximumFractionDigits
  }).format(value);

export const formatKrwKorean = (value: number): string => {
  if (!value || value <= 0) return "0원";
  
  const unitEok = 100_000_000;
  const unitMan = 10_000;
  
  if (value >= unitEok) {
    const eok = Math.floor(value / unitEok);
    const remainder = value % unitEok;
    const man = Math.floor(remainder / unitMan);
    const won = remainder % unitMan;
    
    let result = `${formatNumber(eok, 0)}억`;
    if (man > 0) result += ` ${formatNumber(man, 0)}만`;
    if (won > 0) result += ` ${formatNumber(won, 0)}`;
    return result + " 원";
  }
  
  if (value >= unitMan) {
    const man = Math.floor(value / unitMan);
    const won = value % unitMan;
    
    let result = `${formatNumber(man, 0)}만`;
    if (won > 0) result += ` ${formatNumber(won, 0)}`;
    return result + " 원";
  }
  
  return formatKrw(value);
};
