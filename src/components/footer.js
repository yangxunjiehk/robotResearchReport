// Shared Footer Component
export function createFooter() {
  const footer = document.createElement('footer');
  footer.className = 'bg-background-dark pt-20 pb-8 border-t border-white/5';
  footer.innerHTML = `
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
        <div class="col-span-1 space-y-5">
          <a href="/index.html" class="flex items-center gap-3">
            <div class="size-8 bg-primary rounded flex items-center justify-center">
              <span class="material-symbols-outlined text-white text-lg">precision_manufacturing</span>
            </div>
            <span class="text-base font-bold font-display text-white">具身智能研究院</span>
          </a>
          <p class="text-slate-500 text-sm leading-relaxed">中国领先的机器人与人工智能垂直领域深度媒体与研究机构。专注于技术底层逻辑与商业落地路径。</p>
        </div>
        <div>
          <h4 class="text-white font-bold mb-5 text-sm">研究报告</h4>
          <ul class="space-y-3 text-slate-500 text-sm">
            <li><a class="hover:text-primary transition-colors" href="/pages/chapter1.html">市场全景</a></li>
            <li><a class="hover:text-primary transition-colors" href="/pages/chapter2.html">硬件供应链</a></li>
            <li><a class="hover:text-primary transition-colors" href="/pages/chapter3.html">AI大模型</a></li>
            <li><a class="hover:text-primary transition-colors" href="/pages/chapter4.html">商业落地</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-5 text-sm">更多内容</h4>
          <ul class="space-y-3 text-slate-500 text-sm">
            <li><a class="hover:text-primary transition-colors" href="/pages/chapter5.html">资本市场</a></li>
            <li><a class="hover:text-primary transition-colors" href="/pages/chapter6.html">政策体系</a></li>
            <li><a class="hover:text-primary transition-colors" href="/pages/dashboard.html">数据看板</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-bold mb-5 text-sm">联系我们</h4>
          <ul class="space-y-3 text-slate-500 text-sm">
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-slate-400">location_on</span> 上海市徐汇区西岸AI中心</li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-slate-400">phone</span> 400-888-2026</li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-slate-400">mail</span> contact@embodied-ai.cn</li>
          </ul>
        </div>
      </div>
      <div class="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5">
        <p class="text-slate-600 text-xs">&copy; 2026 具身智能研究院. All Rights Reserved.</p>
        <div class="flex gap-6 mt-4 md:mt-0">
          <a class="text-slate-600 text-xs hover:text-slate-400" href="#">服务条款</a>
          <a class="text-slate-600 text-xs hover:text-slate-400" href="#">隐私政策</a>
        </div>
      </div>
    </div>
  `;
  return footer;
}
