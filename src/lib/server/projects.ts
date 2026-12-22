import type { Locale } from '../site';

type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
};

type ProjectCopy = {
  category: string;
  description: string;
  overview: string;
  motivation: string;
  features: string[];
  architecture: string;
  choices: string;
};

export type Project = {
  slug: string;
  name: string;
  visibility: 'public' | 'private';
  featured: boolean;
  order: number;
  image?: ProjectImage;
  gallery?: ProjectImage[];
  tone: 'linkrovia' | 'vistink' | 'neutral';
  stack: string[];
  website?: string;
  repository: string;
  articles: { title: string; url: string; source: string; lang: Locale }[];
  localized: Record<Locale, ProjectCopy>;
};

const projects: Project[] = [
  {
    slug: 'linkrovia',
    name: 'Linkrovia',
    visibility: 'public',
    featured: true,
    order: 1,
    tone: 'linkrovia',
    stack: ['SvelteKit', 'TypeScript', 'Cloudflare Workers', 'D1', 'Analytics Engine'],
    website: 'https://linkrovia.com/',
    repository: 'https://github.com/enjoydarts/linkrovia',
    // Example data from https://github.com/enjoydarts/linkrovia/tree/main/docs/screenshots
    image: {
      src: '/images/projects/linkrovia-dashboard.webp',
      width: 1440,
      height: 860,
      alt: {
        en: 'Linkrovia dashboard showing sample click activity and popular links',
        ja: 'サンプルのクリック推移と人気リンクを表示するLinkroviaのダッシュボード',
      },
    },
    gallery: [
      {
        src: '/images/projects/linkrovia-links.webp',
        width: 1440,
        height: 860,
        alt: {
          en: 'Linkrovia links workspace with sample short URLs, destinations, and statuses',
          ja: '短縮URL、転送先、ステータスのサンプルが並ぶLinkroviaのリンク管理画面',
        },
      },
    ],
    articles: [
      {
        title: 'I built a URL shortener that lives in your Cloudflare account',
        url: 'https://dev.to/enjoydarts/i-built-a-url-shortener-that-lives-in-your-cloudflare-account-4old',
        source: 'DEV',
        lang: 'en',
      },
      {
        title: 'Cloudflare Workersで動くURL短縮サービス「Linkrovia」をOSSとして公開しました',
        url: 'https://zenn.dev/enjoydarts/articles/59315db278104d',
        source: 'Zenn',
        lang: 'ja',
      },
      {
        title: 'Cloudflareで手軽にセルフホスト！短縮URLサービス「Linkrovia」を作りました',
        url: 'https://enjoydarts.blog/archives/1003',
        source: 'Blog',
        lang: 'ja',
      },
    ],
    localized: {
      en: {
        category: 'Link management',
        description: 'A self-hosted URL shortener with custom domains, conditional redirects, and click analytics.',
        overview: 'Linkrovia is an open-source link manager you deploy to your own Cloudflare account. You can keep a short URL or printed QR code in circulation, update its destination, and see how people reach it.',
        motivation: 'I wanted to keep control of the links I publish under my own domains. Cloudflare’s managed services gave me a way to do that without maintaining a server for redirects and reporting.',
        features: [
          'Create short links on custom domains and change where their QR codes lead.',
          'Route visitors by device, operating system, country, or language, then test the rules in a simulator.',
          'Review click trends and traffic breakdowns for an individual link or the entire instance.',
          'Sign in with a passkey and grant scoped access to the REST API and MCP tools.',
        ],
        architecture: 'A single Cloudflare Worker serves the SvelteKit dashboard, resolves redirects, and runs scheduled jobs. D1 stores link settings and long-term daily totals. Workers Analytics Engine records individual click events.',
        choices: 'I run the SvelteKit dashboard and redirects in one Cloudflare Worker so a self-hosted installation can run without a separate application server. D1 holds link settings and daily totals, while Workers Analytics Engine records individual clicks. A failure to record a click leaves the redirect working.',
      },
      ja: {
        category: 'リンク管理',
        description: '独自ドメイン、条件付きリダイレクト、アクセス解析に対応したセルフホスト型のURL短縮サービス。',
        overview: 'Linkroviaは、自分のCloudflareアカウントにデプロイできるオープンソースのリンク管理ツールです。公開済みの短縮URLや印刷したQRコードを使い続けながら、転送先を変更したり、アクセス経路を確認したりできます。',
        motivation: '自分のドメインで公開したリンクを自分で管理したいと考えました。Cloudflareのマネージドサービスを活用することで、転送や集計のためにサーバーを運用する手間を減らしました。',
        features: [
          '独自ドメインで短縮URLを発行し、配布済みのQRコードの転送先も変更できます。',
          'デバイス、OS、国、言語に応じて転送先を切り替え、シミュレーターで動作を確認できます。',
          'リンク単位やインスタンス全体で、クリック数の推移とアクセスの内訳を確認できます。',
          'パスキーで管理画面にログインし、REST APIとMCPには用途に応じた権限を付与できます。',
        ],
        architecture: '単一のCloudflare Workerで、SvelteKitの管理画面、リダイレクト処理、定期ジョブを実行します。リンク設定と長期保存用の日次集計はD1に保存し、クリックイベントはWorkers Analytics Engineに記録します。',
        choices: 'セルフホスト時にアプリケーションサーバーを別途管理しなくて済むよう、SvelteKitの管理画面と転送処理を一つのCloudflare Workerで動かしています。リンク設定と日次集計はD1、クリック単位の記録はWorkers Analytics Engineに分け、計測に失敗しても転送は続けます。',
      },
    },
  },
  {
    slug: 'vistink',
    name: 'Vistink',
    visibility: 'public',
    featured: false,
    order: 2,
    tone: 'vistink',
    stack: ['TypeScript', 'Cloudflare Workers', 'Browser Run', 'Playwright', 'C++', 'ESP32-S3'],
    repository: 'https://github.com/enjoydarts/vistink',
    // Synthetic-data dashboard examples from https://enjoydarts.blog/archives/1005
    image: {
      src: '/images/projects/vistink-dashboard.webp',
      width: 800,
      height: 480,
      alt: {
        en: 'Vistink’s Japanese e-paper dashboard showing sample weather, market, and subscription data',
        ja: '天気、相場、サブスクリプションのサンプルデータを表示するVistinkの電子ペーパー画面',
      },
    },
    gallery: [
      {
        src: '/images/projects/vistink-studio.webp',
        width: 960,
        height: 1002,
        alt: {
          en: 'Vistink Studio showing page controls and a preview of the sample frame',
          ja: '表示ページの設定と配信フレームのサンプルを確認できるVistink Studio',
        },
      },
    ],
    articles: [
      {
        title: '電子ペーパーの画面をHTML/CSSで作る ― reTerminal E1002とCloudflareによるダッシュボード開発',
        url: 'https://zenn.dev/enjoydarts/articles/e88fa5a1e3d12c',
        source: 'Zenn',
        lang: 'ja',
      },
      {
        title: 'Seeed Studio reTerminal E1002が面白い！ カラー電子ペーパー端末を買ったのでファームウェアから自作してみた',
        url: 'https://enjoydarts.blog/archives/1005',
        source: 'Blog',
        lang: 'ja',
      },
    ],
    localized: {
      en: {
        category: 'E-paper & firmware',
        description: 'Custom firmware and a weather dashboard for a color e-paper display.',
        overview: 'Vistink is a self-hosted dashboard for the reTerminal E1002. Its Japanese home screen brings together weather, room temperature and humidity, market data, and upcoming subscription renewals.',
        motivation: 'I wanted a dashboard I could glance at from my desk. Building the interface with HTML and CSS let me work with Japanese typography, grids, and charts, and preview layout changes before updating the device.',
        features: [
          'View local weather and room conditions alongside market data and upcoming renewals.',
          'Use the device’s physical buttons to switch between the home screen and market charts.',
          'Configure pages and preview the frame the device will receive in Vistink Studio.',
        ],
        architecture: 'A Cloudflare Worker collects and normalizes data. Cloudflare Browser Run and Playwright render the HTML/CSS into an 800 × 480 image, which is converted to a six-color frame and cached in Workers KV. The C++ firmware on the ESP32-S3 fetches, validates, and displays the frame.',
        choices: 'I render the dashboard’s HTML and CSS with Playwright on Cloudflare Browser Run so I can adjust the layout and Japanese typography without rebuilding the ESP32-S3 firmware. Workers KV caches the rendered frame, and the C++ firmware checks for a new frame before refreshing the panel.',
      },
      ja: {
        category: '電子ペーパー・ファームウェア',
        description: 'カラー電子ペーパー向けに作ったファームウェアと日本語の天気ダッシュボード。',
        overview: 'Vistinkは、reTerminal E1002向けのセルフホスト型ダッシュボードです。日本語のホーム画面に、天気、室温・湿度、市場データ、サブスクリプションの更新予定をまとめています。',
        motivation: '机の上で、日常的に見る情報をひと目で確認できる画面が欲しいと思いました。HTMLとCSSを使えば、日本語の文字組みやグラフをブラウザーで調整し、端末に反映する前に確認できます。',
        features: [
          '天気や室内環境に加えて、市場データとサブスクリプションの更新予定を表示します。',
          '端末の物理ボタンで、ホーム画面と市場データのチャートを切り替えられます。',
          'Vistink Studioで表示ページを設定し、端末へ配信する画面をプレビューできます。',
        ],
        architecture: 'Cloudflare Workersでデータを取得して整形し、Cloudflare Browser RunとPlaywrightでHTML/CSSを800×480ピクセルの画像に変換します。電子ペーパー用の6色に変換したフレームをWorkers KVにキャッシュし、ESP32-S3上のC++ファームウェアが取得・検証して表示します。',
        choices: '画面はHTML/CSSで組み、Cloudflare Browser Run上のPlaywrightで描画します。日本語の組版やレイアウトを変更するたびにESP32-S3のファームウェアを作り直さずに済みます。描画済みの画像はWorkers KVにキャッシュし、C++ファームウェアは新しい画像があるときに表示を更新します。',
      },
    },
  },
  {
    slug: 'sifto',
    name: 'Sifto',
    visibility: 'public',
    featured: false,
    order: 3,
    tone: 'neutral',
    stack: ['Next.js', 'TypeScript', 'Go', 'Python', 'FastAPI', 'PostgreSQL', 'Inngest', 'Meilisearch'],
    repository: 'https://github.com/enjoydarts/sifto',
    articles: [
      {
        title: 'AIで記事を整理するRSSアプリ「Sifto」を作った',
        url: 'https://zenn.dev/enjoydarts/articles/d5e9e1815f8294',
        source: 'Zenn',
        lang: 'ja',
      },
      {
        title: 'SiftoのAI基盤設計：複数LLMをちゃんと扱うためにやったこと — OpenRouter・コスト分析まで',
        url: 'https://enjoydarts.blog/archives/943',
        source: 'Blog',
        lang: 'ja',
      },
      {
        title: 'RSSはもう“読むもの”じゃない。Siftoで「聞く」体験を作った話',
        url: 'https://enjoydarts.blog/archives/951',
        source: 'Blog',
        lang: 'ja',
      },
    ],
    localized: {
      en: {
        category: 'RSS & reading',
        description: 'An RSS reader that uses AI summaries and daily briefings to help you decide what to read.',
        overview: 'Sifto collects articles from RSS feeds and individual URLs. It extracts key facts before generating summaries, then brings recent highlights together in a briefing. You can compare the summary, extracted facts, and original text in the reader.',
        motivation: 'When I followed more technical blogs and release notes, deciding which articles to read took up too much of my reading time. I built Sifto to make that choice easier and keep the original article close at hand.',
        features: [
          'Follow RSS feeds, import subscriptions from OPML or Inoreader, and save individual URLs.',
          'Find articles with full-text search, see which topics are gaining attention, and queue articles for later.',
          'Receive a daily email digest or listen to generated audio briefings through a podcast feed.',
        ],
        architecture: 'A Next.js frontend talks to a Go API backed by PostgreSQL, with Meilisearch for full-text search. Inngest schedules feed collection and runs article processing in the background. A Python worker built with FastAPI extracts article text and handles language model tasks.',
        choices: 'Inngest runs feed collection and article processing in the background, so they can proceed independently of requests from the reader. The Python/FastAPI worker extracts key facts before generating summaries. Saving those facts separately lets readers see the basis of a summary and lets me regenerate it from the same material. Meilisearch handles full-text search.',
      },
      ja: {
        category: 'RSS・記事管理',
        description: 'AI要約と毎日のダイジェストで、読む記事を選びやすくするRSSリーダー。',
        overview: 'Siftoは、RSSフィードや個別のURLから記事を集めるアプリです。本文から主な事実を抽出したうえで要約を作り、最近の注目記事をブリーフィングにまとめます。リーダー画面では、要約、抽出した事実、原文を見比べられます。',
        motivation: '技術ブログやリリースノートを追ううちに、何を読むか決めるだけで時間がかかるようになりました。読む記事を選びやすくし、気になった記事はすぐに原文を確認できるようにしたいと思い、Siftoを作りました。',
        features: [
          'RSSフィードを購読し、OPMLやInoreaderから購読先を取り込めます。個別のURLも登録できます。',
          '全文検索で記事を探し、話題の推移を確認したり、気になる記事を「あとで読む」に追加したりできます。',
          '毎日のダイジェストをメールで受け取ったり、音声ブリーフィングをポッドキャストで聞いたりできます。',
        ],
        architecture: 'Next.jsのフロントエンドは、PostgreSQLを使うGo APIと通信します。全文検索にはMeilisearchを使い、フィードの定期取得と記事処理はInngestでバックグラウンド実行します。本文の抽出とLLM処理は、FastAPIで実装したPythonワーカーが担当します。',
        choices: 'RSSの取得と記事処理はInngestでバックグラウンド実行し、閲覧画面からのリクエストとは独立して進めます。PythonとFastAPIのワーカーで、要約を生成する前に主な事実を抽出します。抽出結果を別に保存することで、読者は要約の根拠を確認でき、同じ内容から要約を作り直せます。全文検索はMeilisearchに任せています。',
      },
    },
  },
  {
    slug: 'cycrio',
    name: 'Cycrio',
    visibility: 'public',
    featured: false,
    order: 4,
    tone: 'neutral',
    stack: ['SvelteKit', 'TypeScript', 'Go', 'PostgreSQL', 'Hatchet', 'Cloudflare Workers'],
    repository: 'https://github.com/enjoydarts/cycrio',
    articles: [
      {
        title: 'メールからサブスクを自動で見つける「Cycrio」を作った',
        url: 'https://enjoydarts.blog/archives/994',
        source: 'Blog',
        lang: 'ja',
      },
      {
        title: 'メール解析AIをサブスク管理に組み込んで学んだ、承認・時刻・再試行・原価管理の設計',
        url: 'https://zenn.dev/enjoydarts/articles/94e72ea1a7e332',
        source: 'Zenn',
        lang: 'ja',
      },
    ],
    localized: {
      en: {
        category: 'Subscription tracking',
        description: 'A subscription tracker that finds recurring bills in your email and lets you review them before adding them.',
        overview: 'Cycrio looks for subscription details in billing and renewal emails across connected accounts. You can review the suggestions, add a subscription, link a message to an existing record, or dismiss it. I develop Cycrio primarily for personal use.',
        motivation: 'I had monthly and annual subscriptions spread across several email addresses. The receipts and renewal notices already held the details I needed, so I built Cycrio to bring them together without having to keep a spreadsheet up to date.',
        features: [
          'Choose folders and date ranges to import from Gmail, Google Workspace, personal Outlook accounts, FranklyMail via JMAP, or IMAP services such as Fastmail.',
          'Review suggested changes and schedule approved price changes for the date they take effect.',
          'See upcoming bills, estimated monthly and annual costs, and payment history, and export reports as CSV.',
        ],
        architecture: 'Cloudflare Workers Static Assets serves the SvelteKit frontend. A Go API accepts import requests, Hatchet orchestrates the jobs, and a separate Go worker fetches and analyzes messages. PostgreSQL stores subscription records and job history.',
        choices: 'The Go API hands email imports off to Hatchet so the worker can fetch and analyze messages in the background and retry failed steps. PostgreSQL keeps extracted records and processing history so suggestions can be reviewed before changing subscription terms. With consent, Cycrio sends message bodies to the configured AI providers for analysis and keeps bodies and subjects out of permanent storage.',
      },
      ja: {
        category: 'サブスクリプション管理',
        description: '請求や更新のメールからサブスク候補を見つけ、内容を確認して登録できる管理アプリ。',
        overview: 'Cycrio（サイクリオ）は、複数のメールアカウントに届く請求・更新のお知らせから、サブスクリプションの契約情報を抽出します。候補を確認し、新規登録、既存契約への紐付け、除外を選べます。主に個人利用のために開発しています。',
        motivation: '月払いと年払いの契約が複数のメールアドレスに散らばり、全体を把握しづらくなっていました。請求や更新のお知らせに必要な情報がそろっているので、管理表を手で更新する手間を減らし、一か所にまとめられるようにしました。',
        features: [
          'Gmail、Google Workspace、個人向けOutlook、FranklyMail（JMAP）、FastmailなどのIMAPサービスから、フォルダーと期間を指定してメールを取り込めます。',
          '変更候補を確認し、承認した料金改定を適用日に反映するよう予約できます。',
          '今後の請求、月額・年額に換算した目安、支払い履歴を確認し、レポートをCSVで出力できます。',
        ],
        architecture: 'SvelteKitの画面はCloudflare Workers Static Assetsで配信します。Go APIが取り込みを受け付け、Hatchetがジョブを管理し、別のGoワーカーがメールを取得・解析します。契約情報と処理履歴はPostgreSQLに保存します。',
        choices: 'Go APIからメールの取り込みをHatchetに渡し、ワーカーがバックグラウンドで取得・解析し、失敗した処理を再試行できるようにしています。抽出結果と処理履歴はPostgreSQLに残し、利用者が変更候補を確認してから契約内容に反映します。メール本文は同意を得てから設定済みのAIプロバイダーに送信し、本文と件名は永続保存しません。',
      },
    },
  },
  {
    slug: 'miruba',
    name: 'Miruba',
    visibility: 'public',
    featured: false,
    order: 5,
    tone: 'neutral',
    stack: ['M5Stack Tab5', 'reTerminal D1001', 'C++', 'TypeScript', 'Cloudflare Workers', 'D1'],
    repository: 'https://github.com/enjoydarts/miruba',
    // Synthetic data from the project's public README.
    image: {
      src: '/images/projects/miruba-market-board.webp?v=d9254e78',
      width: 1280,
      height: 720,
      alt: {
        en: 'Miruba market board showing synthetic Japanese and US market quotes on an M5Stack Tab5',
        ja: '日米市場のサンプルデータを表示するMirubaのM5Stack Tab5向け相場画面',
      },
    },
    gallery: [
      {
        src: '/images/projects/miruba-weather-current.webp',
        width: 1280,
        height: 720,
        alt: {
          en: 'Miruba current weather and six-hour forecast with synthetic data on an M5Stack Tab5',
          ja: '現在の天気と6時間分の予報をサンプルデータで表示するMirubaの画面',
        },
      },
    ],
    articles: [],
    localized: {
      en: {
        category: 'Touchscreen & firmware',
        description: 'A self-hosted touchscreen desk display for Japanese and US markets and local weather, built for the M5Stack Tab5.',
        overview: 'Miruba is a touch-operated desk display for Japanese and US markets and local weather. It includes shared application code, production M5Stack Tab5 firmware, a reTerminal D1001 development target, and a Cloudflare Workers backend.',
        motivation: 'Miruba puts market and weather information on a dedicated screen so both are easy to check at a glance.',
        features: [
          'Review major indices, USD/JPY, previous-close changes, observation times, and 5-, 20-, or 60-session charts. Switch markets manually, follow the active market, or pin a symbol.',
          'Find symbols by ticker or Japanese security code, save favorites on each device, and use the same comparison and detail views as the built-in indices.',
          'Check current weather, hourly and five-day forecasts, Japan Meteorological Agency reports, and a zoomable JMA surface chart. Weather location can come from a configured Vistink installation.',
          'Configure Wi-Fi on the touchscreen, synchronize the JST clock over NTP, and check battery charging status. Firmware also supports the optional A164 keyboard.',
        ],
        architecture: 'A TypeScript Cloudflare Worker handles HTTP requests and scheduled market data collection. D1 stores market observations, board snapshots, provider budget reservations, device registrations, and favorites. The C++ firmware polls the Worker for compact updates over HTTPS. Weather requests follow a separate path and reuse cached upstream results when available.',
        choices: 'The shared C++ renderer uses high-precision color interpolation, RGB565 dithering, antialiased charts, and native-size glyphs to improve readability on the touchscreen. Bounded glyph caches and diagnostics with live performance and memory counters help manage device resources. Six synthetic local replay scenarios allow backend testing without a Cloudflare account, device, or provider credentials.',
      },
      ja: {
        category: 'タッチディスプレイ・ファームウェア',
        description: '日米の市場情報と地域の天気を表示する、M5Stack Tab5向けのセルフホスト型タッチディスプレイ。',
        overview: 'Mirubaは、日米の市場情報と地域の天気を表示するタッチ操作式のデスクディスプレイです。共通アプリケーション、M5Stack Tab5向けのファームウェア、reTerminal D1001向けの開発用ファームウェア、Cloudflare Workersバックエンドで構成しています。',
        motivation: '日米の市場と天気を、机の上の専用画面でひと目で確認できるようにしました。',
        features: [
          '主要指数、USD/JPY、前日比、観測時刻、5・20・60営業日のチャートを確認できます。市場の手動切替、現在の市場への追従、銘柄の固定にも対応します。',
          'ティッカーや証券コードで銘柄を検索し、端末ごとにお気に入りを登録できます。主要指数と同じ比較画面・詳細画面で確認できます。',
          '現在の天気、時間別・5日間の予報、気象庁の地域情報、拡大表示できる地上天気図を確認できます。Vistinkの設定から天気を表示する地域を取得できます。',
          'タッチ画面でのWi-Fi設定、NTPによる日本時間の同期、充電状態の表示に対応します。オプションのA164キーボードも利用できます。',
        ],
        architecture: 'TypeScriptで書いたCloudflare WorkerがHTTPリクエストと相場データの定期収集を処理します。D1には市場データ、相場画面用のスナップショット、データ提供元の利用枠の予約、端末登録、お気に入りを保存します。C++ファームウェアがHTTPS経由で更新を取得します。天気は別経路で取得し、利用可能なキャッシュを再利用します。',
        choices: '画面の見やすさを高めるため、共通のC++描画処理では高精度の色補間、RGB565ディザリング、チャートのアンチエイリアス、等倍の文字描画を採用しています。文字のキャッシュ容量を制限し、診断画面で描画性能やメモリ使用量を確認できます。ローカルリプレイではCloudflareアカウント、端末、データ提供元の認証情報がなくても、6種類のサンプルシナリオを実行できます。',
      },
    },
  },
  {
    slug: 'trendivis',
    name: 'Trendivis',
    visibility: 'public',
    featured: false,
    order: 6,
    tone: 'neutral',
    stack: ['SvelteKit', 'TypeScript', 'Cloudflare Workers', 'D1', 'R2', 'Python'],
    repository: 'https://github.com/enjoydarts/trendivis',
    // Synthetic data from the project's public README.
    image: {
      src: '/images/projects/trendivis-market-today.webp',
      width: 1440,
      height: 1046,
      alt: {
        en: 'Trendivis market overview showing sample index performance and sector trends',
        ja: '主要指数の値動きと業種別動向をサンプルデータで表示するTrendivisの市場概要画面',
      },
    },
    articles: [],
    localized: {
      en: {
        category: 'Market research',
        description: 'A self-hostable research workspace for Japanese and US equities, with company search, price history, and watchlists.',
        overview: 'Trendivis brings market overviews, company discovery, saved daily price charts, and research notes into one workspace.',
        motivation: 'The workspace keeps company search, historical data, and saved research together while letting each instance owner configure their own data sources.',
        features: [
          'Browse Japanese and US markets, find companies by symbol or research filters, and chart historical prices.',
          'Import price history from J-Quants, EODHD, or CSV.',
          'Manage watchlists and saved research in a passkey-protected workspace, with optional local technical analysis.',
        ],
        architecture: 'A SvelteKit app runs on Cloudflare Workers with D1 and R2 storage. Provider adapters handle data imports, and an optional Python worker runs analysis locally.',
        choices: 'Trendivis uses TypeScript adapters so J-Quants, EODHD, and CSV data can feed the same price history views. SvelteKit runs on Cloudflare Workers with D1 and R2, which are also available in the local demo with synthetic data. Technical analysis runs in a separate, optional Python worker so the main workspace can run on its own.',
      },
      ja: {
        category: '株式リサーチ',
        description: '銘柄検索、価格履歴、ウォッチリストをまとめた、日米株向けのセルフホスト型リサーチツール。',
        overview: 'Trendivisは、日米の市場概要、銘柄の絞り込み、日足チャート、保存したリサーチを一か所で確認できるワークスペースです。',
        motivation: '銘柄検索から過去の価格データの確認、調査内容の保存までを一つの画面にまとめ、使うデータソースは利用者が選べるようにしました。',
        features: [
          '日米市場の概要を見ながら、銘柄コードや条件で企業を探し、価格の推移を確認できます。',
          'J-Quants、EODHD、CSVから価格履歴を取り込めます。',
          'パスキーで保護された画面でウォッチリストとリサーチを管理し、必要に応じてローカルでテクニカル分析を実行できます。',
        ],
        architecture: 'SvelteKitのアプリをCloudflare Workersで動かし、D1とR2を使ってデータを保存します。データソースごとのアダプターが取り込みを処理し、オプションのPythonワーカーがローカルで分析を実行します。',
        choices: 'J-Quants、EODHD、CSVの違いをTypeScriptのアダプターで吸収し、同じ価格履歴画面で扱えるようにしています。SvelteKitはCloudflare Workersで動かし、D1とR2はサンプルデータを使うローカルデモでも利用します。テクニカル分析は独立したオプションのPythonワーカーで実行するため、調査画面だけでも利用できます。',
      },
    },
  },
  {
    slug: 'geologkit',
    name: 'GeoLogKit',
    visibility: 'public',
    featured: false,
    order: 7,
    tone: 'neutral',
    stack: ['nRF Connect SDK 3.2.0', 'SvelteKit', 'Hono', 'Cloudflare Workers', 'D1', 'R2'],
    repository: 'https://github.com/enjoydarts/geologkit',
    articles: [],
    // Synthetic data from https://github.com/enjoydarts/geologkit/blob/main/README.md
    image: {
      src: '/images/projects/geologkit-overview.webp',
      width: 1512,
      height: 1040,
      alt: {
        en: 'Synthetic GPS and environmental logs shown in the GeoLogKit map dashboard',
        ja: '合成データのGPS・環境ログを表示するGeoLogKitの地図ダッシュボード',
      },
    },
    localized: {
      en: {
        category: 'GPS environmental logging',
        description: 'An open-source, self-hosted GPS and environmental logger for Nordic Thingy:91 X, with a map dashboard.',
        overview: 'GeoLogKit records GNSS tracks and sensor readings in the field, then presents them in a map dashboard.',
        motivation: 'It makes location and environmental observations practical to collect over long field sessions and review later.',
        features: ['Explore GNSS tracks in 2D and 3D.', 'Record temperature, humidity, pressure, motion, battery, and network readings.', 'Send data in LTE-M batches with a persistent queue, and use a simulator for development.', 'Query collected data through a read-only MCP interface.'],
        architecture: 'The Thingy:91 X firmware uses nRF Connect SDK 3.2.0. A SvelteKit dashboard connects to a Hono API on Cloudflare Workers, backed by D1 and private R2 storage.',
        choices: 'Batch transmission and a persistent queue support intermittent connectivity. The simulator supports development without field hardware.',
      },
      ja: {
        category: 'GPS・環境ロギング',
        description: 'Nordic Thingy:91 X向けのオープンソース・セルフホスト型GPS・環境ロガーと地図ダッシュボード。',
        overview: 'GeoLogKitはGNSS軌跡とセンサー値を現地で記録し、地図ダッシュボードで振り返るツールです。',
        motivation: '長時間のフィールド計測で位置と環境の記録を継続し、後から確認できるようにします。',
        features: ['GNSS軌跡を2D・3Dで確認できます。', '気温、湿度、気圧、動き、電池、ネットワークの状態を記録します。', 'LTE-Mでまとめて送信し、永続キューで通信断に備えます。シミュレーターも利用できます。', '読み取り専用MCPインターフェースから記録データを参照できます。'],
        architecture: 'Thingy:91 XのファームウェアはnRF Connect SDK 3.2.0を使用します。SvelteKitのダッシュボードはCloudflare Workers上のHono APIに接続し、データの保存にはD1と非公開R2を使います。',
        choices: 'バッチ送信と永続キューで断続的な通信に対応し、シミュレーターで実機がない場合の開発も行えます。',
      },
    },
  },
  {
    slug: 'pixovue',
    name: 'Pixovue',
    visibility: 'public',
    featured: false,
    order: 8,
    tone: 'neutral',
    stack: ['ESP32-P4', 'ESP-IDF', 'C++', 'Cloudflare Workers', 'D1'],
    repository: 'https://github.com/enjoydarts/pixovue',
    articles: [],
    // Synthetic data from https://github.com/enjoydarts/pixovue/blob/main/README.md
    image: {
      src: '/images/projects/pixovue-clock.webp',
      width: 1280,
      height: 800,
      alt: {
        en: 'Pixovue sample screen showing a clock and synthetic weather data',
        ja: '時計と合成データの天気を表示するPixovueのサンプル画面',
      },
    },
    localized: {
      en: {
        category: 'Ambient dashboard',
        description: 'An always-on 8-inch dashboard for Seeed reTerminal D1001 (ESP32-P4), spanning weather, markets, indoor conditions, and daily context.',
        overview: 'Pixovue brings everyday information onto the reTerminal D1001 display, with touch interaction and switchable scenes.',
        motivation: 'A dedicated screen keeps useful context visible at a glance and adjusts its brightness for nighttime use.',
        features: ['Show weather and forecasts, market data, and indoor environmental readings.', 'Add news, itineraries, and astronomy information to the dashboard.', 'Use touch controls to switch scenes and lower brightness at night.', 'Preview the interface during development with synthetic data.'],
        architecture: 'The device renders the interface natively using ESP-IDF and C++. An optional self-hosted API uses Cloudflare Workers and D1.',
        choices: 'Native rendering targets the 8-inch 1280×800 screen. The optional API and synthetic-data preview support self-hosting and development.',
      },
      ja: {
        category: '常時表示ダッシュボード',
        description: 'Seeed reTerminal D1001（ESP32-P4）向けの8インチ常時表示ダッシュボード。天気、市況、室内環境や日々の情報を表示します。',
        overview: 'PixovueはreTerminal D1001に日常の情報をまとめ、タッチ操作とシーン切替に対応します。',
        motivation: '必要な情報をひと目で確認できる専用画面を用意し、夜間は輝度を抑えられるようにします。',
        features: ['天気と予報、市況、室内環境を表示します。', 'ニュース、旅程、天文情報もまとめられます。', 'タッチ操作でシーンを切り替え、夜間は輝度を下げられます。', '開発時は合成データを使ったプレビューを利用できます。'],
        architecture: 'ESP-IDFとC++で端末上にネイティブ描画します。任意のセルフホストAPIにはCloudflare WorkersとD1を利用します。',
        choices: '8インチ1280×800画面に合わせたネイティブ描画を採用し、APIなしの開発用プレビューにも対応します。',
      },
    },
  },
];

export function getPublicProjects(): Project[] {
  return projects
    .filter((project) => project.visibility === 'public')
    .sort((first, second) => first.order - second.order);
}
