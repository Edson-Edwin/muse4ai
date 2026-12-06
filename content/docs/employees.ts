import type { DocArticle } from "../types";
import { FACTS } from "../facts";

// Build 4.0 (AC-DOC-01/03) — the "Muse employees" chapter. Every number and name comes from FACTS.staff, which the
// desktop test `staff-docs.test.ts` checks against the app. Wording follows docs/build-4.0/spec.md: no promise that
// conversations move, none that anything is wiped for good, and the non-commercial research note on every article.

const S = FACTS.staff;

export const RESEARCH = {
  en: `${FACTS.productName} is a non-commercial, open-source research project and is not affiliated with Meta. Employees work on your own Muse accounts and use those accounts’ usage limits.`,
  vi: `${FACTS.productName} là dự án nghiên cứu phi thương mại, mã nguồn mở và không liên kết với Meta. Nhân viên làm việc trên chính tài khoản Muse của bạn và dùng hạn mức của các tài khoản đó.`,
};

export const SINCE = {
  en: `Employees are part of ${FACTS.productName} from version ${S.since}.`,
  vi: `Nhân viên có trong ${FACTS.productName} từ phiên bản ${S.since}.`,
};

export const DOCS_EMPLOYEES: DocArticle[] = [
  {
    slug: "employees",
    chapter: "employees",
    order: 1,
    title: { en: "Muse employees", vi: "Nhân viên Muse" },
    summary: {
      en: "Give a Muse account a lasting identity, memory and skills as an employee, keep its profile backed up on your computer and export it as a ZIP.",
      vi: "Biến một tài khoản Muse thành nhân viên có danh tính, bộ nhớ và skill riêng, luôn được sao lưu về máy bạn và xuất được thành tệp ZIP.",
    },
    before: [
      RESEARCH,
      SINCE,
      {
        en: "You need at least one Muse account that is signed in and ready. See [Add your Muse account](/docs/add-muse-account).",
        vi: "Bạn cần ít nhất một tài khoản Muse đã đăng nhập và sẵn sàng. Xem [Thêm tài khoản Muse](/docs/add-muse-account).",
      },
    ],
    steps: [
      {
        title: { en: "Open Employees", vi: "Mở Nhân viên" },
        body: {
          en: "Click **Employees** in the sidebar. The **Team** tab shows one card per employee: its name, its handle for agents (for example `@scriptwriter`), its status, the account it works on, its open tasks and its last backup.\n\nAn employee is not an account. It is a profile — identity, memory and skills — that works on one Muse account at a time and keeps that profile when it moves to another account. The status is one of:\n- **Idle** — ready for work.\n- **Working** — at least one task is with Muse.\n- **Backing up** — the app is reading the profile from the account.\n- **Changing account** — the profile is being moved to another account.\n- **Needs an account** — no account is attached, so tasks wait.",
          vi: "Bấm **Nhân viên** ở thanh bên. Thẻ **Đội** hiện mỗi nhân viên một thẻ: tên, tên gọi cho agent (ví dụ `@bien-kich`), trạng thái, tài khoản đang gắn, việc đang mở và lần sao lưu gần nhất.\n\nNhân viên không phải là tài khoản. Đó là một hồ sơ — danh tính, bộ nhớ và skill — làm việc trên một tài khoản Muse tại một thời điểm và mang theo hồ sơ đó khi sang tài khoản khác. Trạng thái là một trong:\n- **Rảnh** — sẵn sàng nhận việc.\n- **Đang làm** — có ít nhất một việc đang ở Muse.\n- **Đang sao lưu** — app đang đọc hồ sơ từ tài khoản.\n- **Đang đổi tài khoản** — hồ sơ đang được chuyển sang tài khoản khác.\n- **Cần tài khoản** — chưa gắn tài khoản nào nên việc phải chờ.",
        },
        shot: "employees-team",
      },
      {
        title: { en: "Create an employee", vi: "Tạo nhân viên" },
        body: {
          en: "Click **Create employee** and choose where the profile comes from:\n- **Loose account** — a signed-in account that is attached to no employee. The app only reads the profile now on that account to this computer; it writes nothing to Muse.\n- **ZIP file** — a package exported from Muse4AI, for example on another computer. The new employee has no account yet.\n- **No account** — the employee starts with an empty profile and you attach an account later.\n\nType a name and a short description. Agents read the description to pick the right employee. The app makes the handle from the name — “Scriptwriter” becomes `scriptwriter`; if that handle is taken it adds `-2`, `-3` and so on. Two employees cannot share a name.",
          vi: "Bấm **Tạo nhân viên** rồi chọn hồ sơ lấy từ đâu:\n- **Tài khoản rời** — tài khoản đã đăng nhập và chưa gắn nhân viên nào. App chỉ đọc hồ sơ đang có trên tài khoản đó về máy, không ghi gì lên Muse.\n- **Tệp ZIP** — gói đã xuất từ Muse4AI, ví dụ trên máy khác. Nhân viên mới chưa gắn tài khoản.\n- **Chưa gắn** — nhân viên bắt đầu với hồ sơ trống, bạn gắn tài khoản sau.\n\nGõ tên và một dòng mô tả. Agent đọc dòng mô tả để chọn đúng người. App tự đặt tên gọi từ tên — “Biên kịch” thành `bien-kich`; nếu tên gọi đó đã có thì thêm `-2`, `-3`… Hai nhân viên không được trùng tên.",
        },
        shot: "employee-create",
      },
      {
        title: { en: "Read the employee’s page", vi: "Xem trang của nhân viên" },
        body: {
          en: "Click a card to open the employee. The top shows the status, the account and the last backup, with the buttons **Back up now**, **Assign a task**, **Switch account** and **Export ZIP**. Below are three cards — **Identity**, **Soul** and **Memory** — that open the matching file so you can read or edit it, then the employee’s skills, its recent tasks, the account change history, **All files** and **Backups**.\n\nWhen you save a file while an account is attached, the app writes it to Muse, reads it back and compares it before the change counts. The state before your edit is kept as a backup.",
          vi: "Bấm vào một thẻ để mở nhân viên. Phần đầu hiện trạng thái, tài khoản và lần sao lưu gần nhất, cùng các nút **Sao lưu ngay**, **Giao việc**, **Đổi tài khoản** và **Xuất ZIP**. Bên dưới là ba thẻ — **Identity**, **Soul** và **Memory** — mở đúng tệp tương ứng để bạn đọc hoặc sửa, rồi tới danh sách skill, việc gần đây, lịch sử đổi tài khoản, **Tất cả tệp** và **Bản sao lưu**.\n\nKhi bạn lưu một tệp lúc nhân viên đang gắn tài khoản, app ghi tệp lên Muse, đọc lại và so khớp rồi mới tính là xong. Trạng thái trước khi sửa được giữ lại thành một bản sao lưu.",
        },
        shot: "employee-page",
      },
      {
        title: { en: "Know what the profile holds", vi: "Hồ sơ gồm những gì" },
        body: {
          en: `The profile is a fixed set of files in the account’s Muse home:\n- The home files \`AGENTS.md\`, \`HEARTBEAT.md\`, \`IDENTITY.md\`, \`MEMORY.md\`, \`PROACTIVE_PREFERENCES.md\`, \`SOUL.md\`, \`TOOLS.md\` and \`USER.md\`.\n- Everything under \`memory/\`.\n- Your own skills under \`workspace/custom-skills/\`.\n- \`config/skills.yaml\` and \`config/home.yaml\` — backed up only; the app neither edits them nor loads them onto another account.\n\nNot part of the profile, so never backed up or moved: Muse conversations, files under \`workspace/user/\`, the sign-in session, logins of connectors and Muse schedules.\n\nLimits: one file up to ${S.fileMaxMiB} MiB, and the whole profile up to ${S.profileMaxFiles.toLocaleString("en-US")} files and ${S.profileMaxMiB} MiB. A larger file is left out and listed as skipped (too large).`,
          vi: `Hồ sơ là một nhóm tệp cố định trong thư mục nhà của tài khoản trên Muse:\n- Các tệp nhà \`AGENTS.md\`, \`HEARTBEAT.md\`, \`IDENTITY.md\`, \`MEMORY.md\`, \`PROACTIVE_PREFERENCES.md\`, \`SOUL.md\`, \`TOOLS.md\` và \`USER.md\`.\n- Mọi tệp trong \`memory/\`.\n- Skill riêng của bạn trong \`workspace/custom-skills/\`.\n- \`config/skills.yaml\` và \`config/home.yaml\` — chỉ sao lưu; app không sửa và không nạp sang tài khoản khác.\n\nKhông thuộc hồ sơ nên không bao giờ được sao lưu hay chuyển đi: hội thoại Muse, tệp trong \`workspace/user/\`, phiên đăng nhập, đăng nhập của các connector và lịch hẹn của Muse.\n\nGiới hạn: mỗi tệp tối đa ${S.fileMaxMiB} MiB, cả hồ sơ tối đa ${S.profileMaxFiles.toLocaleString("vi-VN")} tệp và ${S.profileMaxMiB} MiB. Tệp lớn hơn bị bỏ qua và được liệt kê là bỏ qua (quá lớn).`,
        },
      },
      {
        title: { en: "Keep backups", vi: "Sao lưu" },
        body: {
          en: `While an account is attached, the files on Muse are the live copy and the copy on your computer is a checked backup. The app backs up:\n- within a minute after a task turn of the employee ends;\n- when you click **Back up now**;\n- when an account is attached;\n- before the account is switched or a ZIP is exported, if the account can be reached;\n- every 10 minutes, but only while the account’s connection is already open — the app does not wake Muse just for a routine backup.\n\nA backup that fails part-way changes nothing: the profile and the last backup stay as they were and the employee shows why. Under **Backups** the app keeps the ${S.snapshotsKept} latest backups and one per day for 30 days. Restoring one snapshots the current state first.`,
          vi: `Khi đang gắn tài khoản, tệp trên Muse là bản đang sống còn bản ở máy bạn là bản sao đã được kiểm. App sao lưu:\n- trong vòng một phút sau khi một lượt việc của nhân viên kết thúc;\n- khi bạn bấm **Sao lưu ngay**;\n- khi gắn tài khoản;\n- trước khi đổi tài khoản hoặc xuất ZIP, nếu còn nối được tới tài khoản;\n- mỗi 10 phút, nhưng chỉ khi kết nối của tài khoản đang mở sẵn — app không đánh thức Muse chỉ để sao lưu định kỳ.\n\nLần sao lưu hỏng giữa chừng không làm đổi gì: hồ sơ và bản sao lưu gần nhất giữ nguyên, nhân viên hiện lý do. Trong **Bản sao lưu**, app giữ ${S.snapshotsKept} bản mới nhất và mỗi ngày một bản trong 30 ngày. Khôi phục một bản thì hiện trạng được chụp lại trước.`,
        },
      },
      {
        title: { en: "Export, import, detach and delete", vi: "Xuất, nhập, gỡ và xoá" },
        body: {
          en: "**Export ZIP** saves the profile files and a manifest. The ZIP holds no account, no sign-in and no task history. **Import ZIP** on the Employees screen creates an employee from such a package, without an account.\n\n**Detach account** (in the employee’s settings) makes one last backup if the account can be reached; the account becomes a loose account, its files on Muse are left untouched and the employee shows **Needs an account**.\n\n**Delete employee** asks you to type the employee’s exact name and is refused while one of its tasks is running. The profile and every backup on this computer are deleted; nothing is deleted on Muse; its finished tasks stay in the history.",
          vi: "**Xuất ZIP** lưu các tệp hồ sơ kèm một bản kê. Gói ZIP không chứa tài khoản, phiên đăng nhập hay lịch sử việc. **Nhập ZIP** ở màn Nhân viên tạo một nhân viên từ gói như vậy, chưa gắn tài khoản.\n\n**Gỡ tài khoản** (trong phần thiết lập của nhân viên) sao lưu lần cuối nếu còn nối được; tài khoản thành tài khoản rời, tệp của nó trên Muse không bị đụng tới và nhân viên hiện **Cần tài khoản**.\n\n**Xoá nhân viên** yêu cầu gõ đúng tên nhân viên và bị từ chối khi nhân viên đang có việc chạy. Hồ sơ và mọi bản sao lưu ở máy này bị xoá; không xoá gì trên Muse; các việc đã xong vẫn còn trong lịch sử.",
        },
      },
    ],
    success: {
      en: "The employee’s card shows Idle with an account and a recent backup, and its page shows the Identity, Soul and Memory cards.",
      vi: "Thẻ nhân viên hiện Rảnh, có tài khoản và một lần sao lưu gần đây; trang của nhân viên có đủ ba thẻ Identity, Soul và Memory.",
    },
    troubleshoot: [
      {
        q: { en: "Why is no loose account offered?", vi: "Vì sao không có tài khoản rời nào để chọn?" },
        a: {
          en: "A loose account is signed in, has usage left and is attached to no employee. Add or sign in an account under Accounts, or choose “No account” and attach one later.",
          vi: "Tài khoản rời là tài khoản đã đăng nhập, còn lượt và chưa gắn nhân viên nào. Thêm hoặc đăng nhập một tài khoản ở Tài khoản, hoặc chọn “Chưa gắn” rồi gắn sau.",
        },
      },
      {
        q: { en: "The backup did not finish. Is anything lost?", vi: "Sao lưu chưa xong. Có mất gì không?" },
        a: {
          en: "No. The profile and the last backup are unchanged and the reason is shown on the employee. Fix the account if it needs you, then click “Back up now”.",
          vi: "Không. Hồ sơ và bản sao lưu gần nhất giữ nguyên, lý do hiện ngay trên nhân viên. Xử lý tài khoản nếu nó cần bạn rồi bấm “Sao lưu ngay”.",
        },
      },
      {
        q: { en: "Does deleting an employee erase its Muse account?", vi: "Xoá nhân viên có xoá sạch tài khoản Muse không?" },
        a: {
          en: "No. Deleting removes the profile and backups kept by Muse4AI on this computer. The files and conversations on Muse stay; the app has no way to delete Muse conversations.",
          vi: "Không. Xoá nhân viên chỉ gỡ hồ sơ và các bản sao lưu Muse4AI giữ ở máy này. Tệp và hội thoại trên Muse còn nguyên; app không có cách nào xoá hội thoại của Muse.",
        },
      },
      {
        q: { en: "Can two employees share one account?", vi: "Hai nhân viên dùng chung một tài khoản được không?" },
        a: {
          en: "No. One account belongs to at most one employee, and one employee has at most one account at a time. The app names the employee that already holds the account.",
          vi: "Không. Một tài khoản chỉ thuộc về nhiều nhất một nhân viên, và một nhân viên chỉ gắn nhiều nhất một tài khoản tại một thời điểm. App sẽ nêu tên nhân viên đang giữ tài khoản đó.",
        },
      },
    ],
    related: ["tasks-and-codes", "switch-account", "accounts-and-limits", "employee-api"],
    appRoute: "/employees",
    updated: "2026-12-05",
  },
  {
    slug: "tasks-and-codes",
    chapter: "employees",
    order: 2,
    title: { en: "Assign tasks and task codes", vi: "Giao việc và mã việc" },
    summary: {
      en: "Give an employee work in plain words, follow it by its task code such as V-0012, read the answer and files, and send a follow-up.",
      vi: "Giao việc cho nhân viên bằng lời thường, theo dõi bằng mã việc như V-0012, đọc câu trả lời, tệp trả về và nhắn tiếp khi cần.",
    },
    before: [
      RESEARCH,
      {
        en: "The employee needs an attached account that is ready. Without one the task waits; it is not lost.",
        vi: "Nhân viên cần đang gắn một tài khoản sẵn sàng. Chưa có thì việc sẽ chờ, không bị mất.",
      },
      {
        en: "Every turn of a task is one Muse answer on the employee’s account and counts against that account’s usage limit.",
        vi: "Mỗi lượt của một việc là một câu trả lời của Muse trên tài khoản của nhân viên và được tính vào hạn mức của tài khoản đó.",
      },
    ],
    steps: [
      {
        title: { en: "Assign a task", vi: "Giao việc" },
        body: {
          en: `Click **Assign a task** on the Employees screen or on an employee’s page. Choose the employee and type the work in plain words — from 1 to ${S.promptMax.toLocaleString("en-US")} characters. A title is optional (up to ${S.titleMax} characters); without one the app uses the first line of the task.\n\nThe task runs as a Muse conversation of its own on the employee’s account, so Muse answers with that employee’s identity, memory and skills.`,
          vi: `Bấm **Giao việc** ở màn Nhân viên hoặc trên trang của một nhân viên. Chọn nhân viên rồi gõ nội dung việc bằng lời thường — từ 1 tới ${S.promptMax.toLocaleString("vi-VN")} ký tự. Tiêu đề là tuỳ chọn (tối đa ${S.titleMax} ký tự); không gõ thì app lấy dòng đầu của nội dung.\n\nViệc chạy thành một hội thoại Muse riêng trên tài khoản của nhân viên, nên Muse trả lời với đúng danh tính, bộ nhớ và skill của nhân viên đó.`,
        },
        shot: "task-assign",
      },
      {
        title: { en: "Keep the task code", vi: "Giữ mã việc" },
        body: {
          en: `The app gives every task a code: \`V-0001\`, \`V-0002\` and so on. Codes only go up and are never used again, even after a task is deleted. You do not choose them.\n\nThe code is how everyone refers to the task: you in **All tasks**, an AI agent through the API, and the command line (\`muse4ai task ${S.taskCodeExample}\`).`,
          vi: `App tự đặt cho mỗi việc một mã: \`V-0001\`, \`V-0002\`… Mã chỉ tăng dần và không bao giờ dùng lại, kể cả sau khi việc bị xoá. Bạn không phải tự đặt.\n\nMọi nơi đều gọi việc bằng mã này: bạn ở thẻ **Tất cả việc**, AI agent qua API, và dòng lệnh (\`muse4ai task ${S.taskCodeExample}\`).`,
        },
      },
      {
        title: { en: "Follow the status", vi: "Theo dõi trạng thái" },
        body: {
          en: "Open **All tasks** to see every task with its code, status and who assigned it — “In the app”, or the name of the API key or connected app. A task moves through:\n- **Queued** — waiting for its turn.\n- **Working** — the message is with Muse.\n- **Done**, **Failed** or **Cancelled** — it has ended.\n- **Waiting for an account** — the account could not be used before the message was sent (it must sign in again, ran out of usage, its proxy failed, it was paused or removed). This is not a failure: nothing was sent, and the task runs by itself as soon as the employee has a usable account.\n\nTasks that were waiting stay through a restart of the app and carry on afterwards.",
          vi: "Mở **Tất cả việc** để xem mọi việc kèm mã, trạng thái và người giao — “Trong app”, hoặc tên khoá API hay ứng dụng đã kết nối. Một việc đi qua:\n- **Chờ lượt** — đang đợi tới lượt.\n- **Đang làm** — tin đã ở Muse.\n- **Xong**, **Lỗi** hoặc **Đã huỷ** — việc đã kết thúc.\n- **Chờ tài khoản** — tài khoản không dùng được trước khi tin được gửi (phải đăng nhập lại, hết lượt, proxy lỗi, bị tạm dừng hoặc bị gỡ). Đây không phải lỗi: chưa có gì được gửi, và việc tự chạy ngay khi nhân viên có tài khoản dùng được.\n\nViệc đang chờ vẫn còn nguyên sau khi tắt mở app và chạy tiếp sau đó.",
        },
        shot: "tasks-all",
      },
      {
        title: { en: "Run several tasks at once", vi: "Chạy nhiều việc cùng lúc" },
        body: {
          en: `One employee works on several tasks at the same time — as many as its account’s parallel-jobs setting allows (1–${S.concurrentMax}, ${S.concurrentDefault} by default; it is the same setting you see on the account’s card under Accounts). Tasks start in the order they were given; the rest wait and take a free place as soon as a task ends. Each task has its own conversation, so answers never mix. Two different employees work side by side and do not share places.`,
          vi: `Một nhân viên làm nhiều việc cùng lúc — nhiều nhất bằng số việc song song của tài khoản đang gắn (1–${S.concurrentMax}, mặc định ${S.concurrentDefault}; chính là thiết lập bạn thấy trên thẻ tài khoản ở Tài khoản). Việc bắt đầu theo đúng thứ tự giao; việc còn lại chờ và vào chỗ ngay khi một việc kết thúc. Mỗi việc ở một hội thoại riêng nên câu trả lời không lẫn sang nhau. Hai nhân viên khác nhau chạy song song và không dùng chung chỗ.`,
        },
      },
      {
        title: { en: "Read the result", vi: "Đọc kết quả" },
        body: {
          en: "Click a task to open it. You see its code, the request, the result with any files Muse returned, and the task log: assigned, started (on which account), sent, answered or failed (with the reason), waiting for an account, account changed, cancelled, backed up.\n\nThe answer is shown as Muse wrote it. Muse4AI does not check facts — verify anything that matters before you use it.",
          vi: "Bấm vào một việc để mở. Bạn thấy mã việc, yêu cầu, kết quả cùng các tệp Muse trả về, và dòng việc: giao, bắt đầu (trên tài khoản nào), đã gửi, có trả lời hoặc lỗi (kèm lý do), chờ tài khoản, đổi tài khoản, huỷ, đã sao lưu.\n\nCâu trả lời hiện đúng như Muse viết. Muse4AI không kiểm chứng nội dung — hãy tự kiểm những gì quan trọng trước khi dùng.",
        },
        shot: "task-detail",
      },
      {
        title: { en: "Follow up, cancel or run again", vi: "Nhắn tiếp, huỷ hoặc chạy lại" },
        body: {
          en: `**Follow up** on a finished task sends a further message. It continues the same Muse conversation while the employee is still on the account that ran the task. If the employee has moved to another account, the earlier conversation does not move with it: the app opens a new conversation, sends along a short summary it builds itself (the original request and the latest answer, up to ${S.summaryMax.toLocaleString("en-US")} characters) and notes “Continued in a new conversation because the account changed” in the task log.\n\n**Cancel task** ends a queued or waiting task at once. For a task that is working, the app stops waiting and tells Muse to stop that turn; whatever Muse had done so far cannot be recovered.\n\n**Run again** sends the last message of a failed or cancelled task once more. The app never does this by itself.`,
          vi: `**Nhắn tiếp** ở một việc đã xong gửi thêm một lời nhắn. Lời nhắn tiếp tục đúng hội thoại Muse cũ khi nhân viên vẫn ở tài khoản đã chạy việc đó. Nếu nhân viên đã sang tài khoản khác thì hội thoại cũ không đi theo: app mở hội thoại mới, gửi kèm một phần tóm lược do app tự dựng (yêu cầu gốc và câu trả lời gần nhất, tối đa ${S.summaryMax.toLocaleString("vi-VN")} ký tự) và ghi “Tiếp tục ở hội thoại mới vì đã đổi tài khoản” vào dòng việc.\n\n**Huỷ việc** kết thúc ngay một việc đang chờ lượt hoặc chờ tài khoản. Với việc đang làm, app ngừng chờ và báo Muse dừng lượt đó; phần Muse đã làm tới đâu thì không lấy lại được.\n\n**Chạy lại** gửi lại đúng tin cuối của một việc bị lỗi hoặc đã huỷ. App không bao giờ tự làm việc này.`,
        },
      },
    ],
    success: {
      en: "The task shows Done with its code, and opening it shows Muse’s answer and any returned files.",
      vi: "Việc hiện Xong kèm mã việc; mở ra thấy câu trả lời của Muse và các tệp trả về nếu có.",
    },
    troubleshoot: [
      {
        q: { en: "The task says “Sent, but the result could not be retrieved”.", vi: "Việc báo “Đã gửi nhưng chưa lấy được kết quả”." },
        a: {
          en: "The message reached Muse but the app did not get the answer, so Muse may already have answered. Open that turn in Queue to fetch the result first. “Run again” sends the message once more and uses usage again; the app never resends by itself, not even after the account is switched.",
          vi: "Tin đã tới Muse nhưng app chưa lấy được câu trả lời, nên có thể Muse đã trả lời rồi. Hãy mở lượt đó trong Hàng chờ để lấy kết quả trước. “Chạy lại” sẽ gửi tin thêm một lần và tốn thêm lượt; app không bao giờ tự gửi lại, kể cả sau khi đổi tài khoản.",
        },
      },
      {
        q: { en: "The task stays on “Waiting for an account”.", vi: "Việc cứ ở “Chờ tài khoản”." },
        a: {
          en: "Open the employee’s page to see why its account cannot be used. Sign the account in again under Accounts, or switch the employee to a loose account. The task then runs by itself; do not assign it a second time.",
          vi: "Mở trang nhân viên để xem vì sao tài khoản không dùng được. Đăng nhập lại tài khoản ở Tài khoản, hoặc đổi nhân viên sang một tài khoản rời. Việc sẽ tự chạy; đừng giao lại lần hai.",
        },
      },
      {
        q: { en: "Why can I not retry a task’s turn from Queue?", vi: "Vì sao không thử lại được lượt của một việc từ Hàng chờ?" },
        a: {
          en: "A turn of a task always runs on its employee’s account and is sent again only from the task, with “Run again”. Queue’s Retry and Switch account are refused for such turns so nothing is sent twice behind the task’s back.",
          vi: "Lượt của một việc luôn chạy trên tài khoản của nhân viên và chỉ được gửi lại từ chính việc đó bằng “Chạy lại”. “Thử lại” và “Đổi tài khoản” của Hàng chờ bị từ chối với các lượt này để không có gì bị gửi hai lần sau lưng việc.",
        },
      },
      {
        q: { en: "An agent cannot see a task I assigned in the app.", vi: "Agent không thấy việc tôi giao trong app." },
        a: {
          en: "Each API key sees only the tasks it assigned; a code that belongs to someone else looks like a code that does not exist. A key with the “Manage employees” scope, and the app itself, see every task.",
          vi: "Mỗi khoá API chỉ thấy việc do chính nó giao; mã việc của người khác trông giống hệt mã không tồn tại. Khoá có quyền “Quản lý nhân viên” và chính app thì thấy mọi việc.",
        },
      },
    ],
    related: ["employees", "switch-account", "queue", "cli", "employee-api"],
    appRoute: "/employees",
    updated: "2026-12-05",
  },
  {
    slug: "switch-account",
    chapter: "employees",
    order: 3,
    title: { en: "Switch an employee’s account", vi: "Đổi tài khoản cho nhân viên" },
    summary: {
      en: "Move an employee’s identity, memory and skills to another Muse account in seven checked steps, with Load on top or Clean, then load.",
      vi: "Chuyển danh tính, bộ nhớ và skill của nhân viên sang tài khoản Muse khác qua bảy bước có kiểm, theo cách Nạp thêm hoặc Làm sạch rồi nạp.",
    },
    before: [
      RESEARCH,
      {
        en: "Switching accounts adds no usage. The employee simply continues on another account of yours, within that account’s own limit and Muse’s terms. It is for keeping one profile when an account is signed out or you reorganise your accounts.",
        vi: "Đổi tài khoản không cho thêm lượt. Nhân viên chỉ tiếp tục trên một tài khoản khác của bạn, trong hạn mức của chính tài khoản đó và theo điều khoản của Muse. Tính năng này để giữ một hồ sơ khi tài khoản bị thoát đăng nhập hoặc khi bạn sắp xếp lại tài khoản.",
      },
      {
        en: "You need a loose account as the target: signed in, ready, and attached to no employee.",
        vi: "Bạn cần một tài khoản rời làm đích: đã đăng nhập, sẵn sàng và chưa gắn nhân viên nào.",
      },
    ],
    steps: [
      {
        title: { en: "Open Switch account", vi: "Mở Đổi tài khoản" },
        body: {
          en: "On the employee’s page click **Switch account** (or **Attach account** when the employee has none). Choose the **Target account** and how to load the profile:\n- **Load on top** (the default) — the employee’s profile is written to the target account; files already there that the profile does not have are kept.\n- **Clean, then load** — memory files and custom skills on the target account that the profile does not have are deleted first, then the profile is written.\n\nThe app reads the target account and shows a preview: how many files it will write, delete, find already matching and keep.",
          vi: "Ở trang nhân viên, bấm **Đổi tài khoản** (hoặc **Gắn tài khoản** khi nhân viên chưa có). Chọn **Tài khoản đích** và cách nạp hồ sơ:\n- **Nạp thêm** (mặc định) — hồ sơ của nhân viên được ghi lên tài khoản đích; tệp sẵn có ở đó mà hồ sơ không có thì giữ nguyên.\n- **Làm sạch rồi nạp** — tệp bộ nhớ và skill riêng đang có trên tài khoản đích mà hồ sơ không có sẽ bị xoá trước, rồi hồ sơ được ghi lên.\n\nApp đọc tài khoản đích và cho xem trước: sẽ ghi, xoá, thấy đã khớp và giữ lại bao nhiêu tệp.",
        },
        shot: "employee-swap",
      },
      {
        title: { en: "Know what “Clean, then load” removes", vi: "“Làm sạch rồi nạp” xoá những gì" },
        body: {
          en: "It removes only profile files on the target account that the employee’s profile does not have: files under `memory/` and your own skills under `workspace/custom-skills/`. It does not touch `workspace/user/`, the `config/` files, the sign-in or the account’s connectors.\n\nIt does not delete the target account’s old Muse conversations — the app cannot. The confirmation says so and names the account and the number of files. To clear everything on an account, use the Reset button under Settings › Data controls in Muse itself.\n\nThe target account is always backed up before anything is written, so **Undo** can put those files back.",
          vi: "Chỉ xoá các tệp hồ sơ trên tài khoản đích mà hồ sơ của nhân viên không có: tệp trong `memory/` và skill riêng trong `workspace/custom-skills/`. Không đụng tới `workspace/user/`, các tệp `config/`, phiên đăng nhập hay connector của tài khoản.\n\nKhông xoá hội thoại Muse cũ của tài khoản đích — app không làm được việc đó. Hộp xác nhận ghi rõ điều này, kèm tên tài khoản và số tệp. Muốn xoá hết trên một tài khoản, dùng nút Reset trong Settings › Data controls của chính Muse.\n\nTài khoản đích luôn được sao lưu trước khi ghi bất cứ gì, nên **Hoàn tác** đưa lại được các tệp đó.",
        },
      },
      {
        title: { en: "Let the seven steps finish", vi: "Chờ đủ bảy bước" },
        body: {
          en: `Click **Start the change**. The app runs ${S.swapSteps} steps in order and shows each one:\n- **Back up the old account** — one last read of the profile, if the old account can still be reached.\n- **Back up the destination account** — if this cannot be saved, the change stops with nothing written.\n- **Plan the changes** — which files to write and, when cleaning, which to delete.\n- **Write files** — onto the target account.\n- **Read back and compare hashes** — every file is read again from Muse and must match.\n- **Attach the employee** — only now does the employee move.\n- **Record the history**.\n\nDo not quit the app while it runs. During the change none of the employee’s tasks is sent; they carry on afterwards.`,
          vi: `Bấm **Bắt đầu đổi**. App chạy ${S.swapSteps} bước theo thứ tự và hiện từng bước:\n- **Sao lưu tài khoản cũ** — đọc hồ sơ lần cuối, nếu còn nối được tới tài khoản cũ.\n- **Sao lưu tài khoản đích** — không lưu được thì dừng, chưa ghi gì.\n- **Lập kế hoạch** — tệp nào sẽ ghi và, khi làm sạch, tệp nào sẽ xoá.\n- **Ghi tệp** — lên tài khoản đích.\n- **Đọc lại và so băm** — từng tệp được đọc lại từ Muse và phải khớp.\n- **Gắn nhân viên** — tới lúc này nhân viên mới chuyển sang.\n- **Ghi lịch sử**.\n\nĐừng tắt app khi đang chạy. Trong lúc đổi, không việc nào của nhân viên được gửi; xong thì các việc chạy tiếp.`,
        },
      },
      {
        title: { en: "If it stops: Retry or Undo", vi: "Nếu dừng giữa chừng: Thử lại hoặc Hoàn tác" },
        body: {
          en: "When a step fails — for example a file does not match after it is read back — the employee stays on its old account and the app names the step and the file. **Retry** plans again, then writes and reads back in the same order. **Undo** returns the target account to how it was before loading and checks it; the employee stays where it was.",
          vi: "Khi một bước hỏng — ví dụ một tệp đọc lại không khớp — nhân viên vẫn ở tài khoản cũ và app nêu đúng bước, đúng tệp. **Thử lại** lập lại kế hoạch, rồi ghi và đọc lại theo đúng thứ tự. **Hoàn tác** đưa tài khoản đích về như trước khi nạp và kiểm lại; nhân viên ở nguyên chỗ cũ.",
        },
      },
      {
        title: { en: "Check the history", vi: "Xem lịch sử" },
        body: {
          en: "**Account change history** on the employee’s page lists every change: when, from which account to which, the way it was loaded, why (by hand, signed out, or out of usage), how many files were written, deleted and already matching, and the result.\n\nThe old account becomes a loose account and its files are left as they were.",
          vi: "**Lịch sử đổi tài khoản** ở trang nhân viên liệt kê mọi lần đổi: lúc nào, từ tài khoản nào sang tài khoản nào, cách nạp, lý do (tự tay, thoát đăng nhập hoặc hết lượt), số tệp đã ghi, đã xoá, đã khớp và kết quả.\n\nTài khoản cũ trở thành tài khoản rời, tệp trên đó giữ nguyên như cũ.",
        },
        shot: "employee-swap-history",
      },
      {
        title: { en: "What happens to open tasks", vi: "Việc đang mở sẽ ra sao" },
        body: {
          en: "Tasks that are queued or waiting for an account run on the new account once the change is done. A follow-up on an older task opens a new conversation with a short summary, because the earlier conversation stays on the old account — see [Assign tasks and task codes](/docs/tasks-and-codes).\n\nA turn that had already been sent and has no result is never sent again by the app, on the old account or the new one. Only you decide that, with **Run again**.",
          vi: "Việc đang chờ lượt hoặc chờ tài khoản sẽ chạy trên tài khoản mới sau khi đổi xong. Lời nhắn tiếp ở một việc cũ sẽ mở hội thoại mới kèm phần tóm lược, vì hội thoại trước ở lại tài khoản cũ — xem [Giao việc và mã việc](/docs/tasks-and-codes).\n\nLượt đã gửi mà chưa có kết quả thì app không bao giờ tự gửi lại, dù ở tài khoản cũ hay mới. Chỉ bạn quyết định việc đó bằng **Chạy lại**.",
        },
      },
      {
        title: { en: "Optional: replace the account automatically", vi: "Tuỳ chọn: tự thay tài khoản" },
        body: {
          en: "In the employee’s settings, **Replace the account automatically** is off by default. Turned on, it acts in two cases only: the account must sign in again, or it has run out of usage. The app then picks a loose account — ready, attached to no one, with usage left, the longest-rested first — and runs the same seven steps in the way set for that employee. With no loose account, the employee shows **Needs an account** and you are told.\n\nAn account that is locked or under a security check is never replaced automatically; it needs you. Left off, the employee’s page simply offers a **Switch to …** button in those two cases.",
          vi: "Trong phần thiết lập của nhân viên, **Tự thay tài khoản** mặc định tắt. Khi bật, nó chỉ chạy trong hai trường hợp: tài khoản phải đăng nhập lại, hoặc đã hết lượt. Khi đó app chọn một tài khoản rời — sẵn sàng, chưa gắn ai, còn lượt, tài khoản nghỉ lâu nhất trước — và chạy đúng bảy bước theo cách nạp đã đặt cho nhân viên đó. Không còn tài khoản rời thì nhân viên hiện **Cần tài khoản** và bạn được báo.\n\nTài khoản bị khoá hoặc bị kiểm tra bảo mật không bao giờ được tự thay; nó cần bạn xử lý. Để tắt thì trang nhân viên chỉ hiện nút **Đổi sang …** trong hai trường hợp trên.",
        },
      },
      {
        title: { en: "Accounts that work for an employee", vi: "Tài khoản đang làm cho nhân viên" },
        body: {
          en: "Under **Accounts**, a card shows which employee an account works for. Such an account takes no automatic image or video work unless you tick **Still use for images/video**, and never takes an automatic Q&A question — a question landing there would be answered with the employee’s identity and could change its memory. Choosing the account by name still works. Loose accounts stay in the rotation as before.",
          vi: "Ở **Tài khoản**, thẻ tài khoản cho biết nó đang làm cho nhân viên nào. Tài khoản như vậy không nhận việc tạo ảnh/video tự động trừ khi bạn tích **Vẫn dùng để tạo ảnh/video**, và không bao giờ nhận câu Hỏi đáp tự động — câu hỏi rơi vào đó sẽ được trả lời bằng danh tính của nhân viên và có thể làm đổi bộ nhớ của nó. Chọn đích danh tài khoản thì vẫn chạy. Tài khoản rời vẫn ở trong vòng xoay như trước.",
        },
        shot: "accounts-employee",
      },
    ],
    success: {
      en: "The employee’s page shows the new account, and Account change history has a new line with the files written and a successful result.",
      vi: "Trang nhân viên hiện tài khoản mới, và Lịch sử đổi tài khoản có thêm một dòng ghi số tệp đã ghi cùng kết quả thành công.",
    },
    troubleshoot: [
      {
        q: { en: "Why is the change refused?", vi: "Vì sao bị từ chối đổi?" },
        a: {
          en: "The app refuses, with the reason, when the target already belongs to another employee, the target is not ready, the employee has a task that is working right now, or another change or backup of the same employee is running. Wait for the task to end, or cancel it, then try again.",
          vi: "App từ chối kèm lý do khi tài khoản đích đã thuộc nhân viên khác, đích chưa sẵn sàng, nhân viên đang có việc chạy ngay lúc đó, hoặc đang có một lần đổi hay sao lưu khác của chính nhân viên này. Chờ việc xong hoặc huỷ nó rồi thử lại.",
        },
      },
      {
        q: { en: "Do the old conversations move to the new account?", vi: "Hội thoại cũ có sang tài khoản mới không?" },
        a: {
          en: "No. Muse keeps conversations with the account that had them. What moves is the profile: identity, memory and skills. A follow-up after the change starts a new conversation with a short summary of the task.",
          vi: "Không. Muse giữ hội thoại ở đúng tài khoản đã tạo ra nó. Thứ được chuyển là hồ sơ: danh tính, bộ nhớ và skill. Lời nhắn tiếp sau khi đổi sẽ bắt đầu hội thoại mới kèm phần tóm lược của việc.",
        },
      },
      {
        q: { en: "The old account could not be read. What was loaded?", vi: "Không đọc được tài khoản cũ. App đã nạp gì?" },
        a: {
          en: "The latest backup on your computer. The app tells you how old that backup is, so you know whether recent memory changes on the old account are missing.",
          vi: "Bản sao lưu gần nhất ở máy bạn. App báo bản đó cách đây bao lâu để bạn biết có thiếu thay đổi bộ nhớ gần đây trên tài khoản cũ hay không.",
        },
      },
      {
        q: { en: "Does switching give the employee more usage?", vi: "Đổi tài khoản có cho nhân viên thêm lượt không?" },
        a: {
          en: "No. Each Muse account has its own limit set by Muse, and Muse4AI changes none of them. Use only accounts that are yours and follow Muse’s terms.",
          vi: "Không. Mỗi tài khoản Muse có hạn mức riêng do Muse đặt, và Muse4AI không thay đổi hạn mức nào. Chỉ dùng tài khoản của chính bạn và tuân theo điều khoản của Muse.",
        },
      },
    ],
    related: ["employees", "tasks-and-codes", "accounts-and-limits", "employee-api"],
    appRoute: "/employees",
    updated: "2026-12-05",
  },
  {
    slug: "cli",
    chapter: "employees",
    order: 4,
    advanced: true,
    title: { en: "The muse4ai command line", vi: "Dòng lệnh muse4ai" },
    summary: {
      en: "Use the muse4ai command in a terminal to list employees, assign a task, wait for its answer and read files, from scripts or AI agents.",
      vi: "Dùng lệnh muse4ai trong cửa sổ dòng lệnh để xem nhân viên, giao việc, chờ câu trả lời và đọc tệp, từ script hoặc AI agent.",
    },
    before: [
      RESEARCH,
      {
        en: `${FACTS.productName} must be open: the command talks to the app’s API on this computer (\`${S.cliDefaultUrl}\` by default). It works the same on Windows and Linux.`,
        vi: `${FACTS.productName} phải đang mở: lệnh nói chuyện với API của app trên chính máy này (mặc định \`${S.cliDefaultUrl}\`). Trên Windows và Linux dùng giống nhau.`,
      },
      {
        en: "You need an API key. See [API keys](/docs/api-keys). A key that may create is enough to assign tasks; profile and account commands need a “Manage employees” key.",
        vi: "Bạn cần một khoá API. Xem [Khoá API](/docs/api-keys). Khoá có quyền tạo là đủ để giao việc; các lệnh về hồ sơ và tài khoản cần khoá “Quản lý nhân viên”.",
      },
    ],
    steps: [
      {
        title: { en: "Open a terminal", vi: "Mở cửa sổ dòng lệnh" },
        body: {
          en: `The command comes with the app; you do not install Node.js or anything else.\n- **Windows** — the standard install adds \`muse4ai\` to your PATH. Open a new PowerShell or Command Prompt window after installing.\n- **Linux** — \`./install.sh\` puts \`muse4ai\` in \`${FACTS.linux.cliDir}\`. Without installing, run \`bin/muse4ai\` inside the Muse4AI folder.\n\nType \`muse4ai --help\` to see every command. Add \`--lang vi\` for Vietnamese.`,
          vi: `Lệnh đi kèm app; bạn không phải cài Node.js hay thứ gì khác.\n- **Windows** — bản cài chuẩn thêm \`muse4ai\` vào PATH. Mở một cửa sổ PowerShell hoặc Command Prompt mới sau khi cài.\n- **Linux** — \`./install.sh\` đặt \`muse4ai\` vào \`${FACTS.linux.cliDir}\`. Không cài thì chạy \`bin/muse4ai\` trong thư mục Muse4AI.\n\nGõ \`muse4ai --help\` để xem mọi lệnh. Thêm \`--lang vi\` để đọc bằng tiếng Việt.`,
        },
        code: { lang: "bash", text: "muse4ai --help" },
      },
      {
        title: { en: "Save your key once", vi: "Lưu khoá một lần" },
        body: {
          en: `Create the key in **Settings › API & agent** and choose its permission there; the picture shows the “Manage employees” choice. Then run \`muse4ai login\` and paste the key when asked; it is not shown while you paste and is never printed afterwards. The address and key are saved for your user only.\n\nScripts and agents can instead set the environment variables \`${S.cliEnvKey}\` and, for another address, \`${S.cliEnvUrl}\`. \`muse4ai logout\` forgets the saved key.`,
          vi: `Tạo khoá ở **Cài đặt › API & agent** và chọn quyền của khoá ngay tại đó; hình minh hoạ đang chọn quyền “Quản lý nhân viên”. Sau đó chạy \`muse4ai login\` rồi dán khoá khi được hỏi; khoá không hiện lúc dán và không bao giờ được in ra sau đó. Địa chỉ và khoá chỉ lưu cho riêng người dùng của bạn.\n\nScript và agent có thể đặt biến môi trường \`${S.cliEnvKey}\` và, khi dùng địa chỉ khác, \`${S.cliEnvUrl}\`. \`muse4ai logout\` xoá khoá đã lưu.`,
        },
        code: { lang: "bash", text: "muse4ai login\nmuse4ai status" },
        shot: "settings-api-staff",
      },
      {
        title: { en: "Look around", vi: "Xem tình hình" },
        body: {
          en: "`status` shows the app, the key in use, the accounts and the employees at a glance. `employees` lists employees with their handle and status; `employee <name>` shows one. `tasks` lists tasks, newest first — filter with `--employee` or `--status`. `task <code>` shows one task with its messages, answers, files and log.\n\nWherever a command takes `<name>`, use the employee’s handle, its id or its exact name.",
          vi: "`status` cho thấy app, khoá đang dùng, tài khoản và nhân viên trong một màn. `employees` liệt kê nhân viên kèm tên gọi và trạng thái; `employee <tên>` xem một người. `tasks` liệt kê việc, mới nhất trước — lọc bằng `--employee` hoặc `--status`. `task <mã>` xem một việc cùng lời nhắn, câu trả lời, tệp và dòng việc.\n\nChỗ nào lệnh cần `<tên>`, dùng tên gọi của nhân viên, id hoặc đúng tên đầy đủ.",
        },
        code: { lang: "bash", text: `muse4ai employees\nmuse4ai tasks --employee ${S.sampleHandle} --status running\nmuse4ai task ${S.taskCodeExample}` },
      },
      {
        title: { en: "Assign a task and wait", vi: "Giao việc và chờ" },
        body: {
          en: "`assign` gives the employee a task and prints its code. With `--wait` it stays until the task ends and prints the answer. `--request-id` makes a repeated assign safe: the same id returns the same task, never a second one — use it in any script that may run twice.\n\n`wait <code>` waits for a task you assigned earlier; `--timeout <seconds>` gives up waiting after that long while the task keeps running (exit code 4). Ctrl+C stops the waiting, not the task. Write `-` as the task to read it from standard input.",
          vi: "`assign` giao việc cho nhân viên và in mã việc. Thêm `--wait` thì lệnh ở lại tới khi việc kết thúc rồi in câu trả lời. `--request-id` giúp giao lại an toàn: cùng id thì nhận lại đúng việc đó, không tạo việc thứ hai — hãy dùng trong mọi script có thể chạy hai lần.\n\n`wait <mã>` chờ một việc đã giao trước đó; `--timeout <giây>` thôi chờ sau khoảng đó trong khi việc vẫn chạy (mã thoát 4). Ctrl+C thôi chờ, việc vẫn chạy. Viết `-` ở chỗ nội dung việc để đọc từ đầu vào chuẩn.",
        },
        code: {
          lang: "bash",
          text: `muse4ai assign ${S.sampleHandle} "Write three opening lines for the launch video" --request-id launch-01 --wait\nmuse4ai wait ${S.taskCodeExample} --timeout 300`,
        },
      },
      {
        title: { en: "Follow up, cancel, run again", vi: "Nhắn tiếp, huỷ, chạy lại" },
        body: {
          en: "`reply <code> \"<message>\"` sends a follow-up, `cancel <code>` cancels, and `rerun <code>` sends the last message of a failed or cancelled task again. `reply` and `rerun` also take `--wait`.\n\nNothing is resent on its own. If a task failed after its message had already reached Muse, read `task <code>` first: `rerun` sends the message once more and uses the account’s usage again.",
          vi: "`reply <mã> \"<lời>\"` nhắn tiếp, `cancel <mã>` huỷ, còn `rerun <mã>` gửi lại lời nhắn cuối của một việc đã lỗi hoặc đã huỷ. `reply` và `rerun` cũng nhận `--wait`.\n\nKhông có gì tự gửi lại. Nếu một việc lỗi sau khi tin đã tới Muse, hãy đọc `task <mã>` trước: `rerun` gửi tin thêm một lần và tốn thêm lượt của tài khoản.",
        },
        code: { lang: "bash", text: `muse4ai reply ${S.taskCodeExample} "Make the second line shorter" --wait\nmuse4ai cancel ${S.taskCodeExample}` },
      },
      {
        title: { en: "Work with the profile", vi: "Làm việc với hồ sơ" },
        body: {
          en: "These need a “Manage employees” key:\n- `sync <name>` backs up the employee’s files from its account now.\n- `files <name>` lists the profile files; `cat <name> <path>` prints one.\n- `export <name> -o <file>` saves the profile as a ZIP; `import <file>` creates an employee from one.\n- `accounts` lists the Muse accounts and who they work for.\n- `swap <name> --to <account>` moves the employee to another account. It loads on top unless you add `--clean`; see [Switch an employee’s account](/docs/switch-account). It exits with code 3 if the change did not finish.",
          vi: "Các lệnh này cần khoá “Quản lý nhân viên”:\n- `sync <tên>` sao lưu ngay các tệp của nhân viên từ tài khoản.\n- `files <tên>` liệt kê tệp hồ sơ; `cat <tên> <đường dẫn>` in một tệp.\n- `export <tên> -o <tệp>` lưu hồ sơ thành ZIP; `import <tệp>` tạo nhân viên từ một gói ZIP.\n- `accounts` liệt kê các tài khoản Muse và đang làm cho ai.\n- `swap <tên> --to <tài khoản>` chuyển nhân viên sang tài khoản khác. Mặc định là nạp thêm, trừ khi bạn thêm `--clean`; xem [Đổi tài khoản cho nhân viên](/docs/switch-account). Lệnh thoát với mã 3 nếu lần đổi chưa xong.",
        },
        code: { lang: "bash", text: `muse4ai cat ${S.sampleHandle} IDENTITY.md\nmuse4ai export ${S.sampleHandle} -o ${S.sampleHandle}.zip` },
      },
      {
        title: { en: "Use it from scripts and agents", vi: "Dùng từ script và agent" },
        body: {
          en: "Add `--json` to print exactly what the app answered, as JSON on standard output. Check the exit code:\n- `0` — done.\n- `1` — wrong use, or the app refused the request.\n- `2` — the app could not be reached or failed.\n- `3` — the task (or the account change) ended unsuccessfully.\n- `4` — `--timeout` ran out; the task is still going.\n\nAn AI agent that can run commands can use this instead of MCP. For the same operations over HTTP or MCP, see [Employees over REST and MCP](/docs/employee-api).",
          vi: "Thêm `--json` để in đúng những gì app trả lời, dạng JSON ở đầu ra chuẩn. Kiểm mã thoát:\n- `0` — xong.\n- `1` — dùng sai, hoặc app từ chối yêu cầu.\n- `2` — không nối được tới app hoặc app gặp lỗi.\n- `3` — việc (hoặc lần đổi tài khoản) kết thúc không thành công.\n- `4` — hết `--timeout`; việc vẫn đang chạy.\n\nAI agent chạy được lệnh có thể dùng cách này thay cho MCP. Cùng các thao tác đó qua HTTP hoặc MCP, xem [Nhân viên qua REST và MCP](/docs/employee-api).",
        },
        code: { lang: "bash", text: `muse4ai assign ${S.sampleHandle} "Summarise this week" --request-id weekly-49 --wait --timeout 600 --json` },
      },
    ],
    success: {
      en: "muse4ai status prints the app version and your employees, and muse4ai assign … --wait prints a task code followed by Muse’s answer.",
      vi: "muse4ai status in ra phiên bản app và các nhân viên của bạn, còn muse4ai assign … --wait in mã việc rồi tới câu trả lời của Muse.",
    },
    troubleshoot: [
      {
        q: { en: "“muse4ai” is not recognised as a command.", vi: "Máy báo không nhận ra lệnh “muse4ai”." },
        a: {
          en: "On Windows, open a new terminal window: PATH is read when the window opens. A custom install folder does not change PATH; run bin\\muse4ai.cmd from that folder. On Linux, make sure ~/.local/bin is on your PATH or run bin/muse4ai from the Muse4AI folder.",
          vi: "Trên Windows, mở một cửa sổ dòng lệnh mới: PATH chỉ được đọc lúc mở cửa sổ. Thư mục cài tuỳ chọn không đổi PATH; hãy chạy bin\\muse4ai.cmd trong thư mục đó. Trên Linux, kiểm ~/.local/bin đã có trong PATH hoặc chạy bin/muse4ai trong thư mục Muse4AI.",
        },
      },
      {
        q: { en: "It exits with code 2 and says the app could not be reached.", vi: "Lệnh thoát với mã 2 và báo không nối được tới app." },
        a: {
          en: "Open Muse4AI and check that the API is on under Settings › API & agent. If you changed the port, pass --url or run muse4ai login --url with the address shown there.",
          vi: "Mở Muse4AI và kiểm API đang bật ở Cài đặt › API & agent. Nếu bạn đã đổi cổng, truyền --url hoặc chạy muse4ai login --url với địa chỉ hiện ở đó.",
        },
      },
      {
        q: { en: "A profile command says the key may not manage employees.", vi: "Lệnh về hồ sơ báo khoá không có quyền quản lý nhân viên." },
        a: {
          en: "sync, files, cat, export, import, accounts and swap need a key with the “Manage employees” scope. Create one under Settings › API & agent and run muse4ai login again. Give that scope only to tools you trust as yourself.",
          vi: "sync, files, cat, export, import, accounts và swap cần khoá có quyền “Quản lý nhân viên”. Tạo khoá ở Cài đặt › API & agent rồi chạy lại muse4ai login. Chỉ cấp quyền đó cho công cụ bạn tin như chính mình.",
        },
      },
      {
        q: { en: "task says the code does not exist, but I see it in the app.", vi: "task báo mã việc không tồn tại, nhưng tôi thấy nó trong app." },
        a: {
          en: "A key sees only the tasks it assigned. A task assigned in the app or by another key looks like a code that does not exist, unless your key has the “Manage employees” scope.",
          vi: "Mỗi khoá chỉ thấy việc do chính nó giao. Việc giao trong app hoặc bằng khoá khác trông như mã không tồn tại, trừ khi khoá của bạn có quyền “Quản lý nhân viên”.",
        },
      },
    ],
    related: ["tasks-and-codes", "employee-api", "api-keys", "install-linux"],
    appRoute: "/employees",
    updated: "2026-12-05",
  },
];
