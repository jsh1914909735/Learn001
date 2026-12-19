# LearnChinese · 你好 Chinese

面向英语教师的普通话学习网站。三门课程各 10 课。答对后可进入下一课，完成记录用于恢复进度和导出 Markdown 笔记。完成全部课程后仍可复习。

## 本地预览

直接打开 docs/index.html 可体验访客模式。推荐在 LearnChinese 文件夹运行以下命令，再打开 [本地网站](http://127.0.0.1:8000/)。停止时按 Ctrl+C。

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

网站无需构建。docs 下 index.html 是入口，style.css 管理样式，data.js 保存内置教材，app.js 处理交互和同步，config.js 默认为空。访客进度只保存在当前浏览器和站点，换域名或清除站点数据不会保留。访客记录不会并入登录账号。

## 一、用 GitHub 网页发布

1. 登录 GitHub，打开已有仓库 [jsh1914909735/Learn001](https://github.com/jsh1914909735/Learn001)。本地项目文件夹名为 LearnChinese，可以保留原名。
2. 在空仓库点击 uploading an existing file，已有仓库使用 Add file → Upload files。打开本地 LearnChinese 文件夹，将里面的 docs 文件夹和 README.md、schema.sql、seed.sql、generate-seed.js 一起拖入。只上传项目内容，避免上传上级目录的作业、个人资料或整个 ZIP。
3. 检查仓库根目录下能直接看到 docs/index.html，提交说明填 Initial LearnChinese website，点击 Commit changes。确认默认分支为 main。
4. 打开仓库 [Settings → Pages](https://github.com/jsh1914909735/Learn001/settings/pages) → Build and deployment，Source 选择 Deploy from a branch。Branch 选 main，目录选择 **/docs**，点击 Save。
5. 在 [Actions](https://github.com/jsh1914909735/Learn001/actions) 查看 Pages 部署任务。成功后回到 Settings → Pages，点击 Visit site。首次发布可能需要几分钟。
6. 提交作业时分别提供仓库链接和体验链接。下面列出默认发布地址，实际网址以 Visit site 为准。

| 用途 | 地址 |
|---|---|
| 源代码 | https://github.com/jsh1914909735/Learn001 |
| 网站 | https://jsh1914909735.github.io/Learn001/ |

[GitHub Pages 发布来源官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 二、使用 Git 命令发布（可代替网页上传）

已有项目目录时选方案 A。希望另建本地副本时选方案 B。两种方式任选一种。

### 方案 A · 直接上传已有的 LearnChinese 目录

在终端进入本机项目目录。若已在该目录，跳过第一行。换电脑时请调整路径。

```bash
cd /Users/ivan/git/xiaomingweb/LearnChinese
ls -a
```

确认当前目录包含 `docs/index.html` 和 `README.md`。首次上传且目录内没有 `.git` 时，执行以下命令。若已有 `.git`，跳过初始化，运行 `git remote -v` 检查地址，仅在缺少 origin 时执行第二行。若 origin 指向其他项目，请先核对仓库。

```bash
git init -b main
git remote add origin https://github.com/jsh1914909735/Learn001.git
```

提交项目文件，再查看远程分支。提交前检查文件清单，确保没有私密密钥或个人资料。

```bash
git add docs README.md schema.sql seed.sql generate-seed.js
git diff --cached --stat
git commit -m "Publish LearnChinese website"
git ls-remote --heads origin
```

**远程仓库为空**时，最后一条命令成功且没有输出，直接推送即可。如果提示登录失败或网络错误，请解决后重新查询。

```bash
git push -u origin HEAD:main
```

**远程已有 main 分支**时，即使只有一个 README，也先合并远程提交。若只看到其他分支，请先确认目标分支。

```bash
git fetch origin
git merge origin/main --allow-unrelated-histories --no-edit
```

合并成功后执行下面的推送命令。若发生冲突，先用 `git status` 找到冲突文件，编辑并保留需要的内容，删除冲突标记，再对每个已解决的文件执行 `git add 文件名`，最后执行 `git commit --no-edit`。如需取消本次冲突合并，执行 `git merge --abort` 并暂停推送。

```bash
git push -u origin HEAD:main
```

推送成功后按第一节第 4–6 步启用 Pages。仓库根目录下应直接显示 `docs` 文件夹。

### 方案 B · 先克隆远程仓库再复制文件

在本地 LearnChinese 文件夹的上级目录运行以下命令，先克隆现有仓库。若已有本地克隆，直接进入该仓库并执行 `git pull --ff-only`。

```bash
git clone https://github.com/jsh1914909735/Learn001.git
cd Learn001
```

将 LearnChinese 文件夹内的项目文件复制到 Learn001 根目录，合并已有文件并检查差异。以下命令按发布分支 main 编写。首次推送按 GitHub 提示登录，随后完成上面第 4–6 步。

```bash
git add docs README.md schema.sql seed.sql generate-seed.js
git diff --cached --stat
git commit -m "Publish LearnChinese website"
git push -u origin HEAD:main
```

### 后续更新

后续更新可直接在 GitHub 编辑目标文件并提交，或在已关联的本地仓库中执行以下命令。提交前核对变动文件。

```bash
git status
git add docs README.md schema.sql seed.sql generate-seed.js
git diff --cached --stat
git commit -m "Update lessons and website"
git push origin HEAD:main
```

## 三、邮箱账号与学习记录

1. 在首页选择 **Sign up**，填写邮箱、至少 8 位密码并再次确认密码。打开邮箱中的确认链接，回到网站选择 **Sign in** 登录。邮箱验证由 Supabase Auth 处理。
2. 点击 **Learning history** 查看三门课的完成数、已完成课时和首次完成时间。记录按时间倒序显示，点击 **Review** 重新练习。每课首次答对计为完成，重复练习不会增加完成数。旧版访客进度可能没有日期。
3. 登录、答对、打开记录、网络恢复或返回页面时会同步。**Synced** 显示最近成功时间。出现 **Not synced** 时保留当前浏览器数据，网络恢复后点击 **Sync now**。请等同步成功后再清除本地数据。
4. 换设备登录同一个账号，打开 Learning history 核对记录。**Sign out** 仅退出本机。访客与账号记录分开，不自动合并。
5. 管理员在 [Supabase URL Configuration](https://supabase.com/dashboard/project/zekhnhdzkuhdsloqfdbp/auth/url-configuration) 核对 Site URL 为 https://jsh1914909735.github.io/Learn001/ ，确保邮箱确认后返回正确页面。

### 数据库与权限

公开课程和已发布题目允许读取。user_progress 使用 user_id 与 lesson_id 联合主键，completed_at 记录完成时间。RLS 将读取和新增权限限定在当前账号，访客无权读取，浏览器无更新或删除权限。新增记录时忽略已存在的课时，从而合并不同设备的完成记录。网站不保存明文密码。详见 [邮箱认证](https://supabase.com/docs/guides/auth/passwords) 和 [当前设备登出](https://supabase.com/docs/reference/javascript/auth-signout)。

### 新项目初始化

当前项目已配置公钥并初始化数据库，无需重复执行 SQL。以下初始化步骤供新建项目使用。未配置时登录入口显示设置说明，内置课程仍可用。云端模式依赖网络、Supabase 和 jsDelivr。只在新建的空项目执行以下初始化，避免与已有同名表冲突。

1. 登录 [Supabase](https://supabase.com/dashboard)，新建项目，妥善保存数据库密码。进入 SQL Editor → New query。先复制 schema.sql 全文运行，再单独运行 seed.sql 全文。两个文件各执行一次。
2. 在 Table Editor 核对 courses 3 行、lessons 30 行、questions 30 行、user_progress 初始 0 行。表结构专用于此项目。每课一题，correct 从 0 开始。题目和答案用于自测，不能用于保密考试。
3. Authentication 中启用 Email 登录。在 URL Configuration 中将 Site URL 设为`https://jsh1914909735.github.io/Learn001/`（若使用自定义域名，请填写实际网址）。保留邮箱确认时，注册后先打开邮件中的确认链接，再回网站登录。
4. 从项目 Connect 或 Settings → API Keys 获取项目 URL 和 **Publishable key**。编辑 docs/config.js 并提交到 main。只使用公开客户端密钥，禁止填入数据库密码、secret 或 service_role。示例中的值必须替换。

```js
const config = {
  url: 'https://YOUR_PROJECT_REF.supabase.co',
  key: 'sb_publishable_REPLACE_ME'
}
```

5. 部署完成后刷新，确认出现 Sign in。选择 Sign up 注册测试账号。登录后答对一课，查看 user_progress 是否新增一行。退出确认回到访客模式，在另一浏览器用同一账号登录，核对进度。另一个账号应无法读取该记录。
6. 云端读取 lessons 及关联的已发布 questions。保持三组各 10 课且每课一条已发布题目。云端数据不完整或加载失败时，页面提示并回退至公开内置教材。内置内容始终公开，云端下架不会删除内置副本。更新教材应同时维护 docs/data.js 和云端记录，保留课时 ID。generate-seed.js 仅用于从内置教材重新生成新项目的初始化数据，已有库不要重复插入。
7. 当前使用系统普通话语音，无需创建音频桶。账号进度表仅允许登录用户读取和新增自己的完成记录，前端也会按用户分别缓存课时 ID。共用设备使用后请退出。

参考 [Supabase 密钥说明](https://supabase.com/docs/guides/api/api-keys) 和 [行级安全策略](https://supabase.com/docs/guides/database/postgres/row-level-security)。

## 四、发布验收

- 404 时检查 Pages 来源为 main 和 /docs，核对 index.html 大小写和 Actions 日志。更新未显示时等待部署完成并强制刷新。
- 在 390 px 和 1440 px 下检查排版。分别进入三门课，选错后重试，答对后继续，第十课完成后换课确认测验重新显示。
- 在两款浏览器试听 10 个拼音示例。无声时检查设备中文语音包和浏览器语音支持。文字和拼音可独立阅读。
- 完成一课后刷新，检查进度与 Study notes 下载内容。登录模式另做三次重开恢复测试。
- 保存真实的测试时间、截图与同伴反馈。课程视频未随项目提供，需另选合适的教学素材。
