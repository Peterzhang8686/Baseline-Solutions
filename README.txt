Baseline Solutions 网站 —— 上传和修改说明
==========================================

一、文件结构
  index.html            首页
  repairs/index.html    房屋维修
  renovation/index.html 翻新改造
  smart-home/index.html 智能家居
  about/index.html      关于我们
  contact/index.html    联系我们（含估价表单）
  assets/style.css      全站样式（颜色、字体、版面）
  assets/site.js        中英切换、手机菜单、滚动淡入
  assets/logo-full.png  页头 Logo
  assets/logo-mark.png、favicon.png   页脚图标和浏览器小图标
  assets/hero-home.jpg、hero-smart-home.jpg  首页和智能家居页的主图
  robots.txt、sitemap.xml        给搜索引擎用

二、上传到 Porkbun Static Hosting
  1. 解压这个压缩包。
  2. Porkbun → Domain Management → baseline-solutions-inc.com → Website 栏的 Static Hosting 图标。
  3. 在 Publishing 区用文件编辑器上传，或用 FTP（FileZilla）上传。
  4. 上传的是【解压后的所有内容】，index.html 必须在网站根目录，
     repairs、renovation 等子文件夹保持原样。
  5. 打开 https://www.baseline-solutions-inc.com 检查，右上角“中文/EN”可以切换语言。
  （本说明文件可以不上传。）

三、上线前必须替换的占位内容（页面上用黄色底标出，搜索 “[” 就能找到）
  - 电话 [(555) 000-0000]：所有页面的页脚、联系页；
    电话按钮的链接在每页的 href="tel:+15550000000"，一起替换成真实号码。
  - 服务城市 [City] / [城市]
  - 执照和保险 [confirm] / [请确认]：如果没有执照或保险，请删掉首页这一项。
  - 营业时间、最低收费/上门费、估价是否免费、订金和付款方式
  - 关于我们：创业故事、团队介绍
  - 照片：页面上斜纹的浅紫色框，换成真实的项目或团队照片
    （把图片放进 assets 文件夹，用 <img src="../assets/xxx.jpg" alt="说明" style="border-radius:24px"> 替换那个 <div class="photo">…</div>）

四、联系表单（Formspree）
  表单目前提交到 https://formspree.io/f/YOUR_FORM_ID ，需要先设置才能用：
  1. 到 formspree.io 注册，新建一个表单，收件邮箱填 sales@baseline-solutions-inc.com
     （或任何你会看的邮箱；如果想自动进 Odoo CRM，填 Odoo 销售团队的别名地址）。
  2. 复制它给你的表单网址（类似 https://formspree.io/f/abcdwxyz）。
  3. 打开 contact/index.html，把 https://formspree.io/f/YOUR_FORM_ID 换成你的网址。
  免费方案每月有提交次数上限，以 Formspree 官网为准。

五、修改文字
  每段文字都有英文和中文两份，写在一起：
    <span class="en">English text</span><span class="zh" lang="zh-CN">中文内容</span>
  改的时候两份都要改。
