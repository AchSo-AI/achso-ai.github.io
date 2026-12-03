import { useState } from 'react';

const stages = [
  ['main', '文章和组件写在源码分支；提交后 GitHub Actions 会开始构建。'],
  ['Astro + Pagefind', 'Astro 生成静态页面，Pagefind 为文章正文构建浏览器可读的搜索索引。'],
  ['gh-pages / Pages', '把静态产物同步到独立分支，再通过 GitHub Pages 官方部署发布同一份构建产物。'],
];

export default function DeployFlow() {
  const [step, setStep] = useState(0);
  return (
    <div className="deploy-demo">
      <strong>试一试：点击查看发布流程</strong>
      <div className="demo-buttons" role="group" aria-label="发布流程阶段">
        {stages.map(([name], index) => (
          <button key={name} type="button" aria-pressed={index === step} onClick={() => setStep(index)}>{name}</button>
        ))}
      </div>
      <p aria-live="polite">{stages[step][1]}</p>
    </div>
  );
}
