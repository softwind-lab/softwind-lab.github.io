// 在中国大陆用电脑打开不带国家代码的 App Store 链接（https://apps.apple.com/app/…），苹果会跳到中国区的 Today 页，进不了产品页
// （2026-12-05 实测，别人家 App 的链接也一样；iPhone 上会直接打开 App Store，不受影响）。
// 时区在中国大陆的访客，把这种链接改成 https://apps.apple.com/cn/app/…，后面的推广参数照留；
// 其余访客不动，苹果会按他们所在的地区打开产品页。各产品页在 <head> 里引用。
(function () {
  var timeZone = "";
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  } catch (e) {}
  if (!/^Asia\/(Shanghai|Urumqi|Chongqing|Chungking|Harbin)$/.test(timeZone)) return;

  document.addEventListener("DOMContentLoaded", function () {
    var links = document.querySelectorAll('a[href^="https://apps.apple.com/app/"]');
    for (var i = 0; i < links.length; i++) {
      links[i].href = links[i].href.replace("https://apps.apple.com/app/", "https://apps.apple.com/cn/app/");
    }
  });
})();
