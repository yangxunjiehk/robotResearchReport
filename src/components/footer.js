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
              <span class="material-symbols-outlined text-white text-lg">school</span>
            </div>
            <span class="text-base font-bold font-display text-white">徐子钰的调研报告</span>
          </a>
          <p class="text-slate-500 text-sm leading-relaxed">复旦大学高分子科学系课程调研项目。2026中国具身智能行业发展深度研究。</p>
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
          <h4 class="text-white font-bold mb-5 text-sm">调研人信息</h4>
          <ul class="space-y-3 text-slate-500 text-sm">
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-slate-400">location_on</span> 复旦大学 高分子科学系</li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-slate-400">badge</span> 学号：25800440037</li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-sm text-slate-400">mail</span> 25800440037@m.fudan.edu.cn</li>
          </ul>
        </div>
      </div>
      <div class="flex items-center justify-center pt-8 border-t border-white/5">
        <p class="text-slate-600 text-xs">&copy; 2026 徐子钰 · 复旦大学高分子科学系</p>
      </div>
    </div>
  `;
  return footer;
}
