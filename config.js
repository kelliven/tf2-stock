// ?src=test → data-test (CTF 테스트), ?src=mettugi → data-mettugi (메뚜기 테섭), 없으면 data (완장 서버)
window.STOCK_DATA_URL = (function () {
  var m = /[?&]src=(test|mettugi)(&|$)/.exec(location.search);
  return 'https://raw.githubusercontent.com/kelliven/tf2-stock/' + (m ? 'data-' + m[1] : 'data') + '/';
})();
// 오른쪽 위 "관리자" 버튼이 여는 곳: 비밀번호로 잠긴 경제 통계 (economy-site/publish.py)
window.STOCK_ADMIN_URL = 's-8b42vvvhnn3z/';
