import type { Diccionario } from "../tipos";

/** 日本語。es.ts から翻訳。 */
const ja: Diccionario = {
  meta: {
    titulo: "Zexu Guo — ポートフォリオ",
    descripcion:
      "Zexu Guo、バルセロナのジュニア開発者（DAM・42）。Web アプリ、データベース、小規模ビジネス向けツールを開発しています。インターンシップまたはリモートのジュニア職を探しています。",
    descripcionCorta: "ジュニア開発者：Web アプリ、データベース、小規模ビジネス向けツール。",
    sitio: "Zexu Guo のポートフォリオ",
    ogAlt: "ジュニア開発者 Zexu Guo のポートフォリオ",
    puesto: "ジュニア開発者",
  },
  ui: {
    saltar: "本文へスキップ",
    navPrincipal: "メイン",
    nav: { trabajo: "実績", sobreMi: "自己紹介", contacto: "連絡先" },
    idioma: "言語",
    disponible: "応募受付中",
    verTrabajo: "実績を見る",
    heroFrase: "ジュニア開発者。データベースから画面まで、*Web アプリ*をつくっています。",
    queHago: "(01) — できること",
    trabajoTitulo: "*主な*実績",
    verEnVivo: "公開中のプロジェクトを見る",
    abrir: "開く ↗",
    abrirEn: "{titulo} を新しいタブで開く",
    casoEstudio: "ケーススタディ",
    caso: { problema: "課題", hice: "取り組み", reto: "技術的な挑戦", resultado: "結果" },
    tambien: "そのほか",
    herramientasTitulo: "使っている*技術*",
    formacion: "学歴",
    sobreTitulo: "*つくっている*人",
    sobreFrase: "ハードウェアとネットワークから、*ソフトウェアへ。*",
    fuera: "画面の外では",
    ahoraMismo: "いま取り組んでいること",
    actualizado: "{fecha}更新",
    hackathonsFrase: "*締め切り*とチームがあると一番伸びる。だからハッカソンに参加しています。",
    arrastra: "ドラッグ",
    siguienteFoto: "次の写真",
    contactoBusco: "インターンシップまたはリモートのジュニア職を探しています",
    hablamos: "*お話し*しませんか？",
    escribir: "メールする",
    copiarEmail: "メールアドレスをコピー",
    copiado: "コピーしました ✓",
    guardarContacto: "連絡先を保存",
    volverArriba: "トップへ戻る ↑",
    noEncontrado: {
      codigo: "エラー 404",
      titulo: "このページは存在しません",
      texto: "リンクが間違っているか、ページが移動した可能性があります。ポートフォリオの内容はすべてトップページにあります。",
      volver: "トップページへ戻る",
    },
  },
  presentacion: { rol: "ジュニア開発者 · バルセロナ" },
  manifiesto:
    "*小規模ビジネスのための* Web アプリやツールを、データベースから画面までつくっています。*42 Barcelona* と DAM で学んでいて、知っていることのほとんどは*実際に使われるものをつくりながら*身につけました。",
  cifras: ["ケーススタディ付きのプロジェクト", "ハッカソン参加（2026–2027）", "プロジェクトの自動テスト", "Libft（42）の C 関数"],
  tecnico: {
    intro:
      "ハードウェアとネットワークから始めて、だんだんソフトウェアに移ってきました。そのため、データベースでも Linux サーバーでも同じように扱えます。知識のほとんどは、実際のプロジェクトを組み立てる中で身につけたものです。",
    stack: [
      { grupo: "言語", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML・CSS"] },
      { grupo: "Web", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "データ・クラウド", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy・pandas", "Vercel"] },
      { grupo: "システム・ツール", items: ["Linux", "Shell", "Git・GitHub", "REST API", "Ollama（ローカル AI）"] },
    ],
    formacion: [
      {
        titulo: "DAM · マルチプラットフォームアプリケーション開発（スペインの高等職業課程）",
        lugar: "ITIC Barcelona · 1年次・在学中",
        texto: "プログラミング、データベース、コンピューターシステム、マークアップ言語、企業経営（ERP/CRM）、ビジネス英語。",
      },
      {
        titulo: "42 Barcelona",
        lugar: "プログラミングスクール · 在学中",
        texto: "教師も時間割もなく、プロジェクトに取り組み、学生同士でレビューし合って学びます。Shell と C の Piscine を修了し、Libft（C 標準ライブラリの関数 43 個）を完成。",
      },
      {
        titulo: "SMX · マイクロコンピューターシステム・ネットワーク（中等職業課程）",
        lugar: "Escola del Treball · 中等職業課程",
        texto: "PC の組み立てと保守、ネットワーク、OS、情報セキュリティ。",
      },
    ],
    hackathons:
      "ハッカソン：チーム Logos で NASA Space Apps Challenge 2026（Terra Vista）、チーム Kronos で Talent Arena の More Than A Hack 2027 に参加。",
  },
  sobreMi: {
    texto:
      "バルセロナ出身の Zexu です。ハードウェアとネットワークから IT の世界に入り、少しずつソフトウェアへ移ってきました。バルセロナとポルトガル（Erasmus）で、テクニカルサポートやシステム担当として働いた経験があります。実際に使えるものをつくりながら学ぶのが好きです。",
    intereses: [
      { titulo: "クライミング", texto: "ジムとボルダリング。" },
      { titulo: "経営・建設ゲーム", texto: "Factorio、Cities: Skylines、Kerbal Space Program。" },
      { titulo: "マンガ、アニメ、映画", texto: "それと、音楽もたくさん。" },
      { titulo: "スポーツ", texto: "トライアスロンに向けてトレーニング中：ジム、ランニング、サイクリング。" },
    ],
    ahora: [
      "Libft を仕上げ、42 でのディフェンス（口頭審査）を準備中。",
      "DAM の1年次に在籍中：プログラミング、データベース、システム。",
      "このポートフォリオと自分のプロジェクト（教育プラットフォーム、自動動画生成）を磨いています。",
      "初めてのハッカソンを終えたところ：チーム Logos で NASA Space Apps Challenge 2026 に参加。",
      "More Than A Hack 2027（Talent Arena）の課題、Kronos を提出中。",
    ],
    fecha: "2026年11月",
  },
  fotos: {
    perfil: { alt: "明るい背景の前で微笑む Zexu Guo のポートレート", pie: "Zexu Guo、バルセロナ" },
    eventoRetrato: { alt: "テックイベントで腕を組む Zexu Guo", pie: "テックイベントにて、バルセロナ" },
    evento: { alt: "テックイベントで腕を組む Zexu Guo", pie: "テックイベントにて、バルセロナ" },
    pitch: {
      alt: "ハッカソンの観客の前で、チームと並んでマイクを手にプレゼンする Zexu Guo",
      pie: "チーム Logos でプレゼン · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "チーム Logos で参加した NASA のハッカソン。月や火星への具体的なミッションを、地球上のどこで訓練できるかを示します。",
      stack: ["Next.js", "TypeScript", "Three.js", "NASA のデータ"],
      alt: "地球と月、番号付きのアナログサイト。左側にミッションの説明文",
      nota: "カバーは公開中の Web サイトのスクリーンショット",
      caso: {
        problema: "既存のアナログサイトの地図は「どこが月に似ているか」を問います。私たちは「具体的なミッションをどこで訓練できるか」を問いました。",
        hice: "5人チームで開発：3D 地球儀付きの Web サイト、実際の調査キャンペーンに基づく4つのミッション、条件ごとの各地点のスコアリング、実際の地形上で基地を計画できるモード。",
        reto: "すべての数値の出典を示し、実際のキャンペーンで検証済みのものと計算のみのものを区別すること。",
        resultado: "期限内に提出・公開し、調査候補となる新たな19地域を提案。受賞は逃しましたが、プロジェクトは手元に残りました。",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027（Talent Arena）",
      resumen: "サッカーの試合のトラッキングデータから、どちらのチームがボールを保持しているかをフレームごとに判定します。",
      stack: ["Python", "NumPy", "pandas", "マルコフモデル"],
      alt: "Kronos のカバー：赤と青の選手とボールが並ぶ、遠近法で描いたサッカーフィールド",
      nota: "カバー：オープンデータの試合（SkillCorner）をもとにしたフィールドのイラスト。課題のデータではありません",
      caso: {
        problema: "1試合分、199,319 フレーム。そのうち 41% の時間はボールが検出されません。",
        hice: "3状態（ホーム、アウェイ、セットプレー）の隠れマルコフモデルを Viterbi で復号。手がかりは、ボールとの距離、チームの陣形、セットプレーの兆候の3つ。",
        reto: "課題の試合のラベルは一切使わず、ほかの試合だけで12個のパラメータを調整すること。",
        resultado: "評価用に取っておいた10試合で、課題の指標（spellF1）が 0.408 から 0.528 に向上。提出は11月17日。",
      },
    },
    granja: {
      nombre: "プログラミング学習プラットフォーム",
      resumen: "農業ドローンをプログラミングしながら Java と C を学べるゲーム。コードは実際にコンパイルされます。",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "プラットフォームの入口画面：10 のワールドがある島のマップとアカウント作成フォーム",
      nota: "カバーは公開中の入口画面のスクリーンショット",
      caso: {
        problema: "何もインストールせずに Java と C を練習でき、42 に近い自動採点を受けられるようにすること。",
        hice: "ブラウザ上のエディター、10 ワールド・40 レベル、アカウント、クラウドセーブ、週間リーグ。",
        reto: "共有の無料枠の中で、他人のコードを安全に実行すること：権限のないユーザー、キュー、1人あたりの実行回数制限。",
        resultado: "デプロイ済みで、30 個の自動テストがすべて成功。実際の授業での検証はこれから。",
      },
    },
    "crm-leads": {
      nombre: "リード獲得 CRM",
      resumen: "Web サイトを持たない地元の店舗を見つけてスコアを付け、セールスファネルで管理するツール。",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "構成図：店舗の検索、リードのスコアリング、セールスファネル、予定表、請求書",
      nota: "動作の構成図（実データなし）",
      caso: {
        problema: "Web サイトのない地元店舗を探してフォローする作業が、手作業でばらばらになっていました。",
        hice: "OpenStreetMap のオープンデータを使った検索、リードのスコアリング、セールスファネル、予定表、請求書。",
        reto: "フレームワークも npm も使わず（HTML と JavaScript、サーバーレス関数）、本番では Redis、ローカルではファイルにデータを保存すること。",
        resultado: "ローカルでは動作。実際の顧客はまだいません。次のステップは本番環境の検証と API の強化。",
      },
    },
    "taller-crm": {
      nombre: "修理工房向け CRM",
      resumen: "顧客、修理、支払い、QR コード付きの預かり証、顧客向けの公開進捗ページ。複数店舗に対応。",
      stack: ["Next.js", "React", "Supabase"],
      alt: "構成図：顧客と修理、支払い、QR コード付き預かり証、公開進捗ページ",
      nota: "動作の構成図（実データなし）",
      caso: {
        problema: "修理工房には、スプレッドシートに頼らずに顧客・修理・入金を管理する仕組みが必要でした。",
        hice: "顧客と修理のカルテ、見積もり、支払いと未払い、印刷できる QR コード付き預かり証、公開の進捗確認ページ。",
      },
    },
    trading: {
      nombre: "アルゴリズム取引ボット（デモ口座）",
      resumen: "言語モデルが取引を提案し、コードで書かれたリスク管理層がそれを検証します。使うのは仮想資金のみ。",
      stack: ["Python", "OKX API", "Claude API", "テスト"],
      alt: "構成図：市場データ、LLM の提案、コードによるリスク管理層、デモ口座での注文",
      nota: "動作の構成図（取引履歴・残高なし）",
      caso: {
        problema: "投資判断に言語モデルを使いつつ、過度なリスクを取らせないこと。",
        hice: "LLM が提案し、コードのリスクルールが注文を1件ずつ検証。デモ以外の口座はプログラムがすべて拒否します。",
        reto: "ローカルのポートフォリオを常に取引所と一致させること：自動照合とステータスアラート。",
        resultado: "自動テスト 170 個。デモでの結果はサンプルが小さく、まだ結論は出せません。",
      },
    },
    videos: {
      nombre: "AI による自動動画パイプライン",
      resumen: "オリジナルの 3D キャラクターで 60–75 秒の縦型動画を生成するプロトタイプ：台本、音声、シーン、レンダリング。",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "オレンジの帽子をかぶったキャラクターが電車に乗る 3D アニメーション動画の3フレーム",
      nota: "カバーはこのパイプライン自身が生成した動画のフレーム",
      caso: {
        problema: "有料ツールにお金をかけずに、縦型のショート動画をつくること。",
        hice: "台本、音声、オリジナルキャラクターの 3D シーン、自動レンダリングまでの一連のフロー。",
        reto: "音声、字幕、アニメーションの同期を保つこと。",
        resultado: "70 秒の動画を最初から最後まで自動で1本生成。未公開で、細部はまだ調整中です。",
      },
    },
  },
  tambien: [
    "個人用 Web 手帳（非公開）：Next.js、Prisma、Supabase でつくったカレンダー・習慣・思い出の記録。テスト 105 個。",
    "Ollama によるローカル AI：自分の PC で 3B と 7B の Qwen モデルを動かし、Modelfile でキャラクターを定義。",
    "いまの地球：NASA のイベント（EONET API）を表示する地図。ハッカソンの練習として制作。",
  ],
};

export default ja;
