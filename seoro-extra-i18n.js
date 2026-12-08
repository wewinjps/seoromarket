/* SEOROMARKET — 5개 국어 보완 사전 + 스페인어 활성화 */
(function () {
  "use strict";
  var D = {
    "추천 · 예시": ["Suggested · sample", "おすすめ・例", "推荐 · 示例", "Sugerido · ejemplo"],
    "128만": ["1.28M", "128万", "128万", "1,28 M"],
    "94만": ["940K", "94万", "94万", "940 K"],
    "61만": ["610K", "61万", "61万", "610 K"],
    "47만": ["470K", "47万", "47万", "470 K"],
    "33만": ["330K", "33万", "33万", "330 K"],
    "28만": ["280K", "28万", "28万", "280 K"],
    "KR · 지금 보시는 이 세럼은 대구에서 직접 만든 거예요.": [
      "KR · This serum you're watching is made right here in Daegu.",
      "KR・ご覧のこのセラムは大邱で作られています。",
      "KR · 您正在看的这款精华在大邱本地制作。",
      "KR · Este sérum que ves se fabrica aquí, en Daegu."
    ],
    "이 앱": ["This app", "このアプリ", "本应用", "Esta app"],
    "짤푼": ["Jjalpun", "ジジャルプン", "Jjalpun", "Jjalpun"],
    "그때우리": ["ThenUs", "クテウリ", "ThenUs", "ThenUs"],
    "건": ["items", "件", "件", "artículos"],
    "사회적 기업 선행 공익 프로젝트 · 국가공헌 소액기부 연동": ["SEONHAENG social enterprise · national-contribution micro-giving", "社会企業ソンヘンの公益プロジェクト・国家貢献の少額寄付連動", "社会企业善行公益项目 · 国家贡献小额捐赠联动", "Empresa social SEONHAENG · microdonación de contribución nacional"],
    "검색": ["Search", "検索", "搜索", "Buscar"],
    "찜": ["Saved", "お気に入り", "收藏", "Favoritos"],
    "장바구니": ["Cart", "カート", "购物车", "Carrito"],
    "카테고리": ["Category", "カテゴリー", "分类", "Categoría"],
    "이전": ["Previous", "前へ", "上一页", "Anterior"],
    "다음": ["Next", "次へ", "下一页", "Siguiente"],
    "정렬": ["Sort", "並び替え", "排序", "Ordenar"],
    "선행 통합 거버넌스": ["SEONHAENG governance", "ソンヘン統合ガバナンス", "善行统合治理", "Gobernanza SEONHAENG"],
    "닫기": ["Close", "閉じる", "关闭", "Cerrar"],
    "상품 상세": ["Product details", "商品詳細", "商品详情", "Detalles del producto"],
    "캡틴 AI 고객센터 열기": ["Open Captain AI support", "キャプテンAIサポートを開く", "打开Captain AI客服", "Abrir soporte Captain AI"],
    "캡틴 AI 고객센터": ["Captain AI support", "キャプテンAIサポート", "Captain AI客服", "Soporte Captain AI"],
    "고객센터 닫기": ["Close support", "サポートを閉じる", "关闭客服", "Cerrar soporte"],
    "고객센터 메뉴": ["Support menu", "サポートメニュー", "客服菜单", "Menú de soporte"],
    "상담 내용": ["Conversation", "相談内容", "咨询内容", "Conversación"],
    "자주 묻는 질문": ["Common questions", "よくある質問", "常见问题", "Preguntas frecuentes"],
    "예: DDP 관세는 어떻게 계산되나요?": ["e.g. How is DDP duty calculated?", "例：DDP関税はどう計算されますか？", "例：DDP关税如何计算？", "Ej.: ¿cómo se calcula el arancel DDP?"],
    "질문 입력": ["Type a question", "質問を入力", "输入问题", "Escribe una pregunta"],
    "질문 보내기": ["Send question", "質問を送る", "发送问题", "Enviar pregunta"],
    "예: api/ask 또는 https://...": ["e.g. api/ask or https://...", "例：api/ask または https://...", "例：api/ask 或 https://...", "Ej.: api/ask o https://..."],
    "의견 분류": ["Feedback type", "意見の分類", "意见分类", "Tipo de opinión"],
    "닉네임 (선택 · 비우면 익명)": ["Nickname (optional · blank = anonymous)", "ニックネーム（任意・空欄なら匿名）", "昵称（可选 · 留空为匿名）", "Apodo (opcional · vacío = anónimo)"],
    "닉네임 선택": ["Choose nickname", "ニックネームを選択", "选择昵称", "Elegir apodo"],
    "바라는 점이나 불편을 적어 주세요": ["Tell us what you'd like or what feels awkward", "ご希望や不便な点をお書きください", "请写下您的期望或不便", "Cuéntanos qué deseas o qué te resulta incómodo"],
    "의견 내용": ["Your message", "ご意見の内容", "意见内容", "Tu mensaje"],
    "직접 입력": ["Enter amount", "直接入力", "直接输入", "Introducir importe"],
    "모아헤어 · 대전": ["Moa Hair · Daejeon", "モアヘア・大田", "Moa Hair · 大田", "Moa Hair · Daejeon"],
    "쿠션 하나로 3분 완성": ["Three minutes with one cushion", "クッション1つで3分完成", "一块气垫三分钟完成", "Tres minutos con un solo colchón"],
    "매운맛 라면 제대로 끓이기": ["Cooking spicy ramen the right way", "辛口ラーメンの正しい茹で方", "正确煮辣味拉面", "Cocinar ramen picante bien"],
    "한복 셔츠 데일리 스타일": ["Hanbok shirt, everyday style", "韓服シャツのデイリースタイル", "韩服衬衫日常搭配", "Camisa hanbok, estilo diario"],
    "자개 케이스 언박싱": ["Unboxing the mother-of-pearl case", "螺鈿ケースの開封", "螺钿手机壳开箱", "Unboxing de la funda de nácar"],
    "청자 머그 물레 과정": ["Celadon mug on the wheel", "青磁マグのろくろ作業", "青瓷马克杯拉坯过程", "Taza de celadón en el torno"],
    "홍삼 스틱 하루 루틴": ["A day of red ginseng sticks", "紅参スティックの1日", "红参条的一天", "Un día de barras de ginseng rojo"],
    "지금 보시는 이 세럼은 대구에서 직접 만든 거예요.": ["This serum you're watching is made right here in Daegu.", "ご覧のこのセラムは大邱で作られています。", "您正在看的这款精华在大邱本地制作。", "Este sérum que ves se fabrica aquí, en Daegu."],
    "세럼 향이 정말 좋아요": ["The serum smells wonderful", "セラムの香りが本当に良いです", "精华的香味真好", "El sérum huele muy bien"],
    "관세 포함이라 결제가 간단하네요": ["Duty included makes checkout simple", "関税込みなので決済が簡単ですね", "含关税，结算很简单", "Con arancel incluido, pagar es simple"],
    "선크림도 같이 보여주세요!": ["Please show the sun cream too!", "日焼け止めも見せてください！", "也请展示防晒霜！", "¡Muestren también el protector solar!"],
    "파리까지 며칠 걸리나요?": ["How many days to Paris?", "パリまで何日かかりますか？", "到巴黎要几天？", "¿Cuántos días tarda a París?"],
    "미니어처 증정은 오늘까지인가요?": ["Is the miniature gift only until today?", "ミニチュアの贈呈は今日までですか？", "赠品小样到今天就结束吗？", "¿El regalo en miniatura es solo hasta hoy?"],
    "방금 2개 담았어요": ["Just added two", "たった今2つ追加しました", "刚刚加了两个", "Acabo de añadir dos"],
    "피부가 예민한데 괜찮을까요?": ["My skin is sensitive — is it okay?", "肌が敏感なのですが大丈夫ですか？", "我的皮肤很敏感，可以用吗？", "Tengo la piel sensible, ¿va bien?"],
    "배송이 정말 빠르네요": ["Shipping is really fast", "配送が本当に速いですね", "配送真快", "El envío es rapidísimo"],
    "골목식품": ["Golmok Foods", "コルモク食品", "巷子食品", "Golmok Foods"],
    "매운맛 라면 5종 비교 · 2,310views": ["Spicy ramen, 5 brands compared · 2,310 views", "辛口ラーメン5種比較・2,310回再生", "辣味拉面5款对比 · 2,310次观看", "5 ramen picantes comparados · 2.310 vistas"],
    "도예공방 소담": ["Sodam Pottery", "陶芸工房ソダム", "陶艺工坊素谈", "Cerámica Sodam"],
    "청자 머그 물레 시연 · 680views": ["Celadon mug wheel demo · 680 views", "青磁マグのろくろ実演・680回再生", "青瓷马克杯拉坯演示 · 680次观看", "Demo de torno con taza de celadón · 680 vistas"],
    "한결뷰티": ["Hangyeol Beauty", "ハンギョルビューティー", "Hangyeol Beauty", "Hangyeol Beauty"],
    "대구 · 3대째 화장품 공방": ["Daegu · cosmetics studio, three generations", "大邱・3代続く化粧品工房", "大邱 · 三代化妆品工坊", "Daegu · taller de cosmética de tres generaciones"],
    "겨울 세럼 하나로 첫 수출을 시작했어요.": ["One winter serum started our first exports.", "冬のセラム1本で初輸出を始めました。", "靠一瓶冬季精华开始了首次出口。", "Con un sérum de invierno empezamos a exportar."],
    "대구 · 40년 라면 제조": ["Daegu · 40 years of ramen", "大邱・40年のラーメン製造", "大邱 · 40年制面", "Daegu · 40 años de ramen"],
    "매운맛 하나로 일본·동남아에 팔고 있어요.": ["One spicy flavour sells to Japan and Southeast Asia.", "辛口ひとつで日本・東南アジアに販売中。", "靠一种辣味销往日本与东南亚。", "Un sabor picante se vende a Japón y el Sudeste Asiático."],
    "나전공방": ["Najeon Studio", "螺鈿工房", "螺钿工坊", "Taller de nácar"],
    "통영 · 30년 장인": ["Tongyeong · 30-year artisan", "統営・30年の職人", "统营 · 30年匠人", "Tongyeong · artesano de 30 años"],
    "자개 손거울이 프랑스에서 단골이 생겼어요.": ["Our mother-of-pearl hand mirror found regulars in France.", "螺鈿の手鏡がフランスで常連を獲得しました。", "螺钿手镜在法国有了常客。", "Nuestro espejo de nácar tiene clientes fijos en Francia."],
    "몽글공방": ["Monggeul Studio", "モングル工房", "Monggeul工坊", "Taller Monggeul"],
    "대구 · 1인 캐릭터 작가": ["Daegu · solo character artist", "大邱・個人キャラクター作家", "大邱 · 个人角色作家", "Daegu · artista de personajes en solitario"],
    "스티커 한 장으로 세계 팬을 만나는 중.": ["One sticker at a time, meeting fans worldwide.", "ステッカー1枚で世界のファンと出会っています。", "用一张贴纸结识全球粉丝。", "Un sticker a la vez, conociendo fans en todo el mundo."],
    "다섯 개의 앱은, 하나의 선행으로 이어집니다": ["Five apps, one act of good", "5つのアプリは、ひとつの善行につながります", "五个应用，连成一份善行", "Cinco apps, un mismo bien"],
    "「선행」은 짤푼·GACHI ON·워스위브·서로마켓·그때우리를 아우르는 모기업이자 총괄 거버넌스입니다. 각 앱의 활동·거래·광고 수익 일부와 이용자의 소액 참여가 하나의 공익기금으로 모여 학교·일자리·돌봄으로 돌아갑니다.": [
      "SEONHAENG is the parent and governing body behind Jjalpun, GACHI ON, WorthWeave, SEOROMARKET and ThenUs. Part of each app's revenue and small user contributions gather into one public fund that returns as schools, jobs and care.",
      "「ソンヘン」はジジャルプン・GACHI ON・ワースウィーブ・ソロマーケット・クテウリを束ねる親会社であり統括ガバナンスです。各アプリの収益の一部と利用者の少額参加がひとつの公益基金に集まり、学校・雇用・ケアに戻ります。",
      "「善行」是统合Jjalpun、GACHI ON、WorthWeave、SEOROMARKET与ThenUs的母公司与治理机构。各应用收益的一部分与用户小额参与汇成公益基金，回到学校、就业与照护。",
      "SEONHAENG es la matriz y gobernanza de Jjalpun, GACHI ON, WorthWeave, SEOROMARKET y ThenUs. Parte de los ingresos y las aportaciones se reúnen en un fondo público que vuelve en escuelas, empleo y cuidados."
    ],
    "모기업 · 총괄 거버넌스": ["Parent · governing body", "親会社・統括ガバナンス", "母公司 · 统合治理", "Matriz · gobernanza"],
    "선행 (SEONHAENG)": ["SEONHAENG", "ソンヘン (SEONHAENG)", "善行 (SEONHAENG)", "SEONHAENG"],
    "공익기금 운용 · 회계 분리 · 집행 공개": ["Public fund · separate books · open spending", "公益基金の運用・会計分離・執行公開", "公益基金运营 · 会计分离 · 执行公开", "Fondo público · contabilidad separada · gasto abierto"],
    "5개 사업 총괄": ["Oversees 5 businesses", "5事業を統括", "统管5项事业", "Coordina 5 negocios"],
    "산하 공익·소셜벤처 사업부": ["Public-benefit and social venture units", "傘下の公益・ソーシャルベンチャー事業部", "旗下公益与社会企业事业部", "Unidades de interés público y emprendimiento social"],
    "지역 상품 · 수출": ["Local goods · exports", "地域商品・輸出", "地方商品 · 出口", "Productos locales · exportación"],
    "10원 소액기부 · 지역 미션": ["₩10 micro-giving · local missions", "10ウォン少額寄付・地域ミッション", "10韩元小额捐赠 · 地区任务", "Microdonación de ₩10 · misiones locales"],
    "봉사 · 선행 인증": ["Volunteering · good-deed proof", "ボランティア・善行認証", "志愿服务 · 善行认证", "Voluntariado · prueba de buen obrar"],
    "일자리 · 노동 보호": ["Jobs · worker protection", "仕事・労働保護", "就业 · 劳动保护", "Empleo · protección laboral"],
    "모교 · 교육 공익": ["Alma mater · education", "母校・教育公益", "母校 · 教育公益", "Escuela · educación"],
    "수익이 공익으로 흐르는 길": ["How revenue flows to the public good", "収益が公益へ流れる道", "收益流向公益的路径", "Cómo fluyen los ingresos al bien común"],
    "활동·거래·광고 수익의 5%": ["5% of activity, transaction and ad revenue", "活動・取引・広告収益の5%", "活动、交易与广告收益的5%", "5% de ingresos por actividad, transacciones y anuncios"],
    "이용자 1탭 소액기부": ["One-tap micro-giving", "利用者の1タップ少額寄付", "用户一键小额捐赠", "Microdonación con un toque"],
    "선행 공익기금 · 짤푼 트랙": ["SEONHAENG public fund · Jjalpun track", "ソンヘン公益基金・ジジャルプン枠", "善行公益基金 · Jjalpun通道", "Fondo SEONHAENG · línea Jjalpun"],
    "집행 증빙 · 분기 공개": ["Spending proofs · quarterly reports", "執行の証憑・四半期公開", "执行凭证 · 季度公开", "Comprobantes · informes trimestrales"],
    "지금, 1탭으로 함께하기": ["Join with one tap", "今、1タップで参加", "现在一键参与", "Únete con un toque"],
    "실제 결제·이체는 없습니다. 참여 의사와 금액만 이 기기에 기록됩니다.": ["No real payment or transfer happens. Only your intent and amount are recorded on this device.", "実際の決済・送金はありません。参加の意思と金額だけがこの端末に記録されます。", "没有实际支付或转账。只在设备上记录参与意愿与金额。", "No hay pago ni transferencia real. Solo se guardan tu intención y el importe en este dispositivo."],
    "내 참여": ["My participation", "私の参加", "我的参与", "Mi participación"],
    "선행 공익기부 참여하기": ["Give through SEONHAENG", "ソンヘン公益寄付に参加", "参与善行公益捐赠", "Donar con SEONHAENG"],
    "0원 · 실제 결제 없음 · 개인정보(이름·전화·계좌)를 받지 않습니다.": ["₩0 · no real payment · we never ask for your name, phone or account.", "0ウォン・実際の決済なし・個人情報（名前・電話・口座）は受け取りません。", "0韩元 · 无实际支付 · 不收集个人信息（姓名、电话、账号）。", "₩0 · sin pago real · no pedimos nombre, teléfono ni cuenta."]
  };
  window.SEORO_DICT = D;

  /* 스페인어를 앱 언어 목록에 등록 (영어 사전을 기본으로 두고 화면 문구는 사전이 덮는다) */
  try {
    if (window.I18N && !window.I18N.es) window.I18N.es = Object.assign({}, window.I18N.en || window.I18N.ko);
  } catch (e) {}

  var orig = new WeakMap(), busy = false, timer = null;
  function lang() {
    var l = (window.SEORO_LANG ? window.SEORO_LANG() : "ko");
    return ["ko", "en", "ja", "zh", "es"].indexOf(l) < 0 ? "ko" : l;
  }
  function idx(l) { return { ko: -1, en: 0, ja: 1, zh: 2, es: 3 }[l]; }
  function tr(s, l) { var r = D[s]; if (!r) return null; var i = idx(l); return i < 0 ? null : (r[i] != null ? r[i] : r[0]); }
  function walk() {
    if (busy) return;
    busy = true;
    var l = lang();
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var p = n.parentElement; if (!p) continue;
        var tag = p.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "OPTION" || tag === "NOSCRIPT") continue;
        if (p.closest("#syuiSheet,#syuiGear,#appSplash,#ccsRoot")) continue;
        var raw = n.nodeValue, s = raw.trim(); if (!s) continue;
        if (l === "ko") { var o = orig.get(n); if (o != null && raw !== o) n.nodeValue = raw.replace(s, o); continue; }
        var key = orig.get(n) || s, r = tr(key, l);
        if (r == null) continue;
        if (!orig.has(n)) orig.set(n, key);
        if (raw !== raw.replace(s, r)) n.nodeValue = raw.replace(s, r);
      }
      ["placeholder", "aria-label", "title", "alt"].forEach(function (a) {
        Array.prototype.forEach.call(document.querySelectorAll("[" + a + "]"), function (el) {
          if (el.closest("#syuiSheet,#syuiGear,#appSplash,#ccsRoot")) return;
          var cur = el.getAttribute(a), s = String(cur || "").trim(); if (!s) return;
          var dk = "data-syd-" + a;
          if (l === "ko") { if (el.hasAttribute(dk)) el.setAttribute(a, el.getAttribute(dk)); return; }
          var base = el.hasAttribute(dk) ? el.getAttribute(dk) : cur, r = tr(String(base).trim(), l);
          if (r == null) return;
          if (!el.hasAttribute(dk)) el.setAttribute(dk, cur);
          if (cur !== r) el.setAttribute(a, r);
        });
      });
    } catch (e) {}
    busy = false;
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(walk, 90); }
  document.addEventListener("DOMContentLoaded", schedule);
  if (window.MutationObserver) new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
  var prev = window.SEORO_SET_LANG;
  window.SEORO_SET_LANG = function (l) { if (typeof prev === "function") { try { prev(l); } catch (e) {} } setTimeout(walk, 80); };
  window.SEORO_DICT_WALK = walk;
})();
