const NAV_ITEMS = [
  { id: 'ad-analysis', label: '광고 분석 관리', active: true },
  { id: 'customer-db', label: '고객 DB 관리', active: false },
  { id: 'landing', label: '랜딩 관리', active: false },
  { id: 'advertiser', label: '광고주 관리', active: false },
  { id: 'member', label: '회원 관리', active: false },
  { id: 'accounting', label: '회계 관리', active: false },
  { id: 'settings', label: '설정 관리', active: false },
  { id: 'support', label: '사용 지원', active: false },
];

export function TopNav() {
  return (
    <header className="h-12 shrink-0 bg-[#FFFFFF] border-b border-z-line flex items-center px-4">
      <a href="#" className="flex items-center gap-2 mr-6 shrink-0">
        <span className="text-base font-bold text-z-blue-50">Zenith</span>
      </a>
      <nav className="flex items-center gap-1 overflow-x-auto">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href="#"
            className={`px-3 py-1.5 rounded-m text-sm font-medium whitespace-nowrap transition-colors ${
              item.active
                ? 'bg-z-blue-10 text-z-blue-50'
                : 'text-z-txt-02 hover:text-z-txt-01 hover:bg-z-input'
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
