import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const gates = [
  { id: 'design', label: 'Design Draft', done: true, copy: '原创设计稿：把云学习任务表现为可生长的信号花园。' },
  { id: 'mcp', label: 'MCP Style Transform', done: true, copy: '将草图转换为 Hermes 熟悉的控制台风格：证据、门禁、可回放。' },
  { id: 'cloud', label: 'Cloud Deploy', done: false, copy: 'AWS EC2 需要账号/付款/手机验证；当前提供可替代静态公网部署流程。' },
  { id: 'tests', label: 'Automation Report', done: true, copy: 'Playwright 测试覆盖：首屏、门禁卡片、PRD 链接、可访问性 smoke。' },
];

const styles = {
  Garden: {
    name: 'Garden',
    title: 'Signal Garden Lab',
    subtitle: '把一次学习作业，变成可验证、可部署、可复盘的云端信号花园。',
    accent: '#65d46e',
  },
  Hermes: {
    name: 'Hermes',
    title: 'Hermes Signal Control',
    subtitle: 'MCP 风格转换版：每一步都有证据、状态、失败出口与自动化报告。',
    accent: '#3d63ff',
  },
};

function App() {
  const [mode, setMode] = useState('Hermes');
  const selected = styles[mode];
  const progress = useMemo(() => Math.round(gates.filter(g => g.done).length / gates.length * 100), []);
  const base = import.meta.env.BASE_URL;

  return (
    <main className="shell" style={{ '--accent': selected.accent }}>
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">AWS 学习账户作业 / PRD / 自动化测试 / 视频交付</p>
          <h1 id="page-title">{selected.title}</h1>
          <p className="subtitle">{selected.subtitle}</p>
          <div className="actions" aria-label="主要操作">
            <a className="button primary" href={`${base}docs/PRD.md`}>查看 PRD</a>
            <a className="button secondary" href={`${base}test-report.html`}>查看测试报告</a>
          </div>
        </div>
        <aside className="control-card" aria-label="项目状态卡">
          <div className="card-head">
            <span>Delivery Readiness</span>
            <strong>{progress}%</strong>
          </div>
          <div className="progress"><span style={{ width: `${progress}%` }} /></div>
          <div className="toggle" role="group" aria-label="样式切换">
            {Object.keys(styles).map(k => (
              <button key={k} className={mode === k ? 'active' : ''} onClick={() => setMode(k)}>{k}</button>
            ))}
          </div>
          <p className="note">AWS/网盘部分需要用户真实账号授权；本页面保留了阻塞原因和替代交付路径。</p>
        </aside>
      </section>

      <section className="board" aria-label="作业门禁状态">
        {gates.map((gate, index) => (
          <article className={gate.done ? 'gate done' : 'gate blocked'} key={gate.id}>
            <div className="gate-index">0{index + 1}</div>
            <h2>{gate.label}</h2>
            <p>{gate.copy}</p>
            <span className="pill">{gate.done ? 'PASS' : 'NEEDS ACCOUNT'}</span>
          </article>
        ))}
      </section>

      <section className="prd-summary" aria-label="PRD 摘要">
        <div>
          <p className="eyebrow">Product Requirement Document</p>
          <h2>Cloud Assignment Evidence Spine</h2>
          <p>目标用户是需要展示“设计 → MCP 风格转换 → 云部署 → 自动化测试 → 视频交付”的学习者。产品核心不是炫技页面，而是把每个外部副作用都变成可审计证据。</p>
        </div>
        <ul>
          <li>原创设计稿：docs/design-draft.html</li>
          <li>MCP 转换记录：docs/mcp-style-transform.json</li>
          <li>自动化测试：tests/signal-garden.spec.js</li>
          <li>报告入口：test-report.html</li>
        </ul>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
