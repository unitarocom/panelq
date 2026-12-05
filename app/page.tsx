import {
  ArrowRight,
  Brush,
  CheckCircle2,
  Gamepad2,
  MonitorUp,
  QrCode,
  Radio,
  Smartphone,
  Sparkles,
  Trophy,
  UsersRound,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="landing-page">
      <header className="landing-header">
        <Link className="brand-mark" href="/">PANEL Q</Link>
        <span className="working-title">手書きクイズ・プロトタイプ</span>
        <Link className="header-join-link" href="/join/demo">
          参加する <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </header>

      <section className="hero-section">
        <div className="hero-copy-block">
          <p className="stage-kicker"><Radio aria-hidden="true" size={20} /> LIVE QUIZ EXPERIENCE</p>
          <h1>
            書いて、見せて、<br />
            <em>みんなで笑おう。</em>
          </h1>
          <p className="hero-description">
            スマホを回答パネルに。司会者のひと声で、全員の手書き回答がテレビ番組のように一斉オープンします。
          </p>
          <div className="hero-actions">
            <Link className="primary-cta" href="/host/demo">
              <Gamepad2 aria-hidden="true" size={20} />
              司会者デモを始める
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link className="landing-secondary-cta" href="/display/demo" target="_blank">
              <MonitorUp aria-hidden="true" size={19} />
              演出画面を見る
            </Link>
          </div>
          <div className="hero-trust-row">
            <span><CheckCircle2 aria-hidden="true" size={16} /> アプリ不要</span>
            <span><CheckCircle2 aria-hidden="true" size={16} /> QRですぐ参加</span>
            <span><CheckCircle2 aria-hidden="true" size={16} /> 最大32人想定</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="クイズ演出のイメージ">
          <div className="visual-burst visual-burst-one" />
          <div className="visual-burst visual-burst-two" />
          <div className="show-screen-mock">
            <div className="show-screen-top">
              <span>PANEL Q</span>
              <small>QUESTION 01</small>
            </div>
            <h2>日本でいちばん<br />高い山は？</h2>
            <div className="mock-answer-grid">
              <div className="mock-answer correct">富士山<span>みさき</span></div>
              <div className="mock-answer incorrect">エベレスト<span>タクミ</span></div>
              <div className="mock-answer correct">ふじ山<span>ユウ</span></div>
              <div className="mock-answer incorrect">高尾山<span>マリ</span></div>
            </div>
          </div>
          <div className="phone-mock">
            <div className="phone-notch" />
            <span>QUESTION 01</span>
            <strong>日本でいちばん<br />高い山は？</strong>
            <div className="phone-canvas"><i>富士山</i></div>
            <button type="button">回答を確定</button>
          </div>
          <div className="live-sticker"><Sparkles aria-hidden="true" size={21} /> LIVE!</div>
        </div>
      </section>

      <section className="role-section">
        <div className="section-title-row">
          <div>
            <p className="eyebrow">THREE SCREENS, ONE SHOW</p>
            <h2>3つの画面が、ひとつにつながる</h2>
          </div>
          <p>開発サーバーを共有状態の親にして、別タブや同じネットワークのスマホから一連の進行を体験できます。</p>
        </div>
        <div className="role-card-grid">
          <Link className="role-card role-card-host" href="/host/demo">
            <span className="role-number">01</span>
            <Gamepad2 aria-hidden="true" size={34} />
            <h3>司会者</h3>
            <p>出題、締切、回答のピックアップ、採点、正解発表をコントロール。</p>
            <strong>操作画面を開く <ArrowRight aria-hidden="true" size={17} /></strong>
          </Link>
          <Link className="role-card role-card-display" href="/display/demo" target="_blank">
            <span className="role-number">02</span>
            <MonitorUp aria-hidden="true" size={34} />
            <h3>演出画面</h3>
            <p>Zoom共有やプロジェクター専用。QR、問題、回答、ランキングを大きく表示。</p>
            <strong>共有画面を開く <ArrowRight aria-hidden="true" size={17} /></strong>
          </Link>
          <Link className="role-card role-card-player" href="/join/demo">
            <span className="role-number">03</span>
            <Smartphone aria-hidden="true" size={34} />
            <h3>参加者</h3>
            <p>ニックネームだけで入室。手書きと文字入力を切り替えて回答できます。</p>
            <strong>スマホ画面を開く <ArrowRight aria-hidden="true" size={17} /></strong>
          </Link>
        </div>
      </section>

      <section className="feature-strip">
        <article><QrCode aria-hidden="true" /><strong>QR参加</strong><span>短縮URLとルームコードも表示</span></article>
        <article><Brush aria-hidden="true" /><strong>手書き＋文字</strong><span>ペン・消しゴム・Undoに対応</span></article>
        <article><UsersRound aria-hidden="true" /><strong>個別／一斉公開</strong><span>気になる回答をスポットライト</span></article>
        <article><Trophy aria-hidden="true" /><strong>得点・ランキング</strong><span>正解演出から結果発表まで同期</span></article>
      </section>

      <footer className="landing-footer">
        <span className="brand-mark">PANEL Q</span>
        <p>手書きで、クイズをもっと人間らしく。</p>
        <span>WORKING PROTOTYPE / 2026</span>
      </footer>
    </main>
  );
}
