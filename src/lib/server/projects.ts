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
        choices: 'Redirects still work if recording a click fails. Reports distinguish days with zero clicks from days with missing data. The app is built around Cloudflare’s services and supports exporting configuration and analytics for portability.',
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
        choices: 'クリックの記録に失敗してもリダイレクトは続行します。レポートはクリックがゼロの日と計測データが欠けている日を区別します。Cloudflareを前提とした構成で、移行に備えて設定と解析データをエクスポートできます。',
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
        choices: 'Keeping layout on the server lets me change the interface without rebuilding the firmware. Vistink checks for changes before rendering or refreshing. The e-paper panel holds the last frame while the device sleeps.',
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
        choices: 'サーバー側で画面を描画するため、レイアウトを変更するたびにファームウェアを作り直す必要がありません。データや画像に差分があるときに描画や更新を行い、端末がスリープしている間も電子ペーパーに直近の画面が残ります。',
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
        choices: 'Keeping extracted facts as a separate step lets readers see what informed a summary and lets me regenerate it from the saved facts. The pipeline also checks the extracted facts and tests whether the summary stays faithful to the source.',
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
        choices: '抽出した事実を保存しておくことで、読者は要約のもとになった内容を確認でき、要約だけを作り直すこともできます。抽出した事実が原文に沿っているか、要約が原文の意味を保っているかも確認します。',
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
        choices: 'Cycrio asks for approval before changing subscription terms and leaves unknown amounts unset. With consent, Cycrio sends message bodies to the configured AI providers for analysis. Cycrio keeps extracted records and processing metadata without permanently storing message bodies or subjects.',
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
        choices: '契約内容の変更は利用者の承認を通し、金額を特定できない場合は不明のまま扱います。メール本文は同意を得たうえで設定済みのAIプロバイダーに送信し、Cycrioには抽出した情報と処理に必要なメタデータを保存します。本文と件名は永続保存しません。',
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
    stack: ['M5Stack Tab5', 'C++', 'TypeScript', 'Cloudflare Workers', 'D1'],
    repository: 'https://github.com/enjoydarts/miruba',
    // Synthetic data from the project's public README.
    image: {
      src: '/images/projects/miruba-market-board.webp',
      width: 1280,
      height: 720,
      alt: {
        en: 'Miruba’s touchscreen market board showing sample Japanese and US market data',
        ja: '日米市場のサンプルデータを表示するMirubaのタッチ操作画面',
      },
    },
    articles: [],
    localized: {
      en: {
        category: 'Touchscreen & firmware',
        description: 'A self-hosted desk display for Japanese and US markets and local weather, built for the M5Stack Tab5.',
        overview: 'Miruba turns an M5Stack Tab5 into a touchscreen dashboard for market indices, favorite symbols, and local weather.',
        motivation: 'Miruba puts market and weather information on a dedicated screen so both are easy to check at a glance.',
        features: [
          'Switch between Japanese and US market summaries and review recent price charts.',
          'Find symbols by ticker or Japanese security code and save favorites on each device.',
          'Check current weather, hourly and five-day forecasts, and Japan Meteorological Agency reports.',
        ],
        architecture: 'A TypeScript Cloudflare Worker handles HTTP requests and scheduled data collection. D1 stores market observations and device-specific favorites. The C++ firmware polls the Worker for compact updates over HTTPS.',
        choices: 'A local replay mode uses synthetic data to exercise the backend without a Tab5 or provider credentials. The market board shows observation times so delayed quotes and daily closes have context.',
      },
      ja: {
        category: 'タッチディスプレイ・ファームウェア',
        description: '日米の市場情報と地域の天気を表示する、M5Stack Tab5向けのセルフホスト型デスクディスプレイ。',
        overview: 'Mirubaは、M5Stack Tab5を使ったタッチ操作式のダッシュボードです。主要指数、登録した銘柄、地域の天気を表示します。',
        motivation: '日米の市場と天気を、机の上の専用画面でひと目で確認できるようにしました。',
        features: [
          '日本と米国の市場概要を切り替え、直近の価格チャートを確認できます。',
          'ティッカーや証券コードで銘柄を検索し、端末ごとにお気に入りを登録できます。',
          '現在の天気、時間別・5日間の予報、気象庁の地域情報を確認できます。',
        ],
        architecture: 'TypeScriptで書いたCloudflare WorkerがHTTPリクエストと定期収集を処理します。市場データと端末ごとのお気に入りはD1に保存し、C++ファームウェアがHTTPS経由で更新を取得します。',
        choices: 'ローカルのリプレイモードでは、Tab5やデータ提供元の認証情報がなくても、サンプルデータでバックエンドを確認できます。相場の観測時刻を表示し、遅延した価格や日次の終値がいつのデータか分かるようにしました。',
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
        choices: 'The local demo uses synthetic data and works without provider credentials. Users can add their own data connections or import a CSV when they need live or historical market data.',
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
        choices: 'ローカルデモではサンプルデータを使うため、データ提供元の認証情報は不要です。実際の価格データが必要になったら、利用者自身のデータソースを接続するか、CSVを取り込めます。',
      },
    },
  },
];

export function getPublicProjects(): Project[] {
  return projects
    .filter((project) => project.visibility === 'public')
    .sort((first, second) => first.order - second.order);
}
