import type { DocArticle, L } from "../types";
import { FACTS, type StaffOperation } from "../facts";
import { RESEARCH, SINCE } from "./employees";

// Build 4.0 (AC-DOC-01) — employees and tasks for agents: the REST routes with their MCP tools. The table is built
// from FACTS.staff.operations, which `desktop/test/staff-docs.test.ts` checks against the app's own route list, tool
// list and permissions, so a route or tool can never be documented that the app does not have.

const S = FACTS.staff;
const HOST = `127.0.0.1:${FACTS.apiDefaultPort}`;

/** A cell that reads the same in both languages (a route, a tool name). */
const same = (v: string): L => ({ en: v, vi: v });

/** The three permissions as Settings › API & agent names them. */
export const SCOPE_LABEL: Record<StaffOperation["scope"], L> = {
  read: { en: "View status only", vi: "Chỉ xem tình trạng" },
  generate: { en: "Create and cancel", vi: "Tạo và huỷ" },
  staff: { en: "Manage employees", vi: "Quản lý nhân viên" },
};

const REST_ONLY: L = { en: "REST only", vi: "Chỉ REST" };

export const DOCS_AGENTS_STAFF: DocArticle[] = [
  {
    slug: "employee-api",
    chapter: "agents",
    order: 7,
    advanced: true,
    title: { en: "Employees and tasks: REST and MCP reference", vi: "Nhân viên và việc: tra cứu REST và MCP" },
    summary: {
      en: "Let an AI agent call a Muse employee by its handle, assign a task once, wait by its task code and read the answer, over REST or MCP.",
      vi: "Cho AI agent gọi nhân viên Muse bằng tên gọi, giao việc một lần, chờ bằng mã việc và đọc câu trả lời, qua REST hoặc MCP.",
    },
    before: [
      RESEARCH,
      SINCE,
      {
        en: `Connect your agent first: see [Connect your AI agent](/docs/connect-overview). Unless you changed the port, REST is at \`${FACTS.localRestUrl}\` and MCP at \`${FACTS.localMcpUrl}\`.`,
        vi: `Hãy kết nối agent trước: xem [Kết nối AI agent của bạn](/docs/connect-overview). Nếu bạn chưa đổi cổng, REST ở \`${FACTS.localRestUrl}\` và MCP ở \`${FACTS.localMcpUrl}\`.`,
      },
      {
        en: "At least one employee must exist. See [Muse employees](/docs/employees).",
        vi: "Cần có ít nhất một nhân viên. Xem [Nhân viên Muse](/docs/employees).",
      },
    ],
    steps: [
      {
        title: { en: "Give the key the right permission", vi: "Cấp đúng quyền cho khoá" },
        body: {
          en: "Open **Settings › API & agent** and create a key for the agent, or connect the app with OAuth. Each key or connected app holds one of three permissions, and each includes the one before it:\n- **View status only** — list employees and see their status.\n- **Create and cancel** — also assign tasks, then follow, follow up, cancel or run again the tasks this key assigned.\n- **Manage employees** — also create, edit and delete employees, read and write their profile files, back up, restore and export them, and attach or switch their accounts. It sees every task, whoever assigned it.\n\nWithout **Manage employees** an agent never learns account names or file contents, and the management tools are not listed to it at all. Give that permission only to an agent you would trust with an employee’s memory.",
          vi: "Mở **Cài đặt › API & agent** và tạo một khoá cho agent, hoặc kết nối app bằng OAuth. Mỗi khoá hay app đã kết nối giữ một trong ba quyền, quyền sau gồm cả quyền trước:\n- **Chỉ xem tình trạng** — xem danh sách nhân viên và trạng thái của họ.\n- **Tạo và huỷ** — thêm quyền giao việc, rồi theo dõi, nhắn tiếp, huỷ hoặc chạy lại các việc do chính khoá này giao.\n- **Quản lý nhân viên** — thêm quyền tạo, sửa, xoá nhân viên, đọc và ghi tệp hồ sơ, sao lưu, khôi phục, xuất hồ sơ, gắn hoặc đổi tài khoản. Quyền này thấy mọi việc, bất kể ai giao.\n\nKhông có **Quản lý nhân viên** thì agent không bao giờ biết tên tài khoản hay nội dung tệp, và các công cụ quản lý hoàn toàn không hiện ra với nó. Chỉ cấp quyền này cho agent mà bạn dám giao cả bộ nhớ của nhân viên.",
        },
        shot: "settings-api-staff",
      },
      {
        title: { en: "Find the employee by its handle", vi: "Tìm nhân viên bằng tên gọi" },
        body: {
          en: `Call \`employee_list\` (REST: \`GET /v1/employees\`). Each employee comes with a \`handle\` such as \`${S.sampleHandle}\`, a \`name\`, a \`description\` of what it is for, a \`status\`, and \`open_tasks\` and \`running_tasks\`. Choose by the description and address the employee by its handle. Wherever a call takes an employee, the handle, the id (\`em_…\`) or the exact name all work.\n\n\`status\` is \`idle\`, \`working\`, \`syncing\`, \`swapping\` or \`needs_account\`. You may assign a task in any of them: while the employee is changing account or has none, the task waits and starts by itself once an account is ready.`,
          vi: `Gọi \`employee_list\` (REST: \`GET /v1/employees\`). Mỗi nhân viên có \`handle\` (tên gọi) như \`${S.sampleHandle}\`, \`name\`, \`description\` cho biết người này lo việc gì, \`status\`, cùng \`open_tasks\` và \`running_tasks\`. Chọn theo phần mô tả và gọi nhân viên bằng tên gọi. Chỗ nào lời gọi cần một nhân viên thì tên gọi, id (\`em_…\`) hoặc đúng tên đầy đủ đều dùng được.\n\n\`status\` là \`idle\`, \`working\`, \`syncing\`, \`swapping\` hoặc \`needs_account\`. Trạng thái nào cũng giao việc được: khi nhân viên đang đổi tài khoản hoặc chưa có tài khoản, việc sẽ chờ và tự chạy khi có tài khoản sẵn sàng.`,
        },
      },
      {
        title: { en: "Assign once, with a request id", vi: "Giao một lần, kèm mã yêu cầu" },
        body: {
          en: `Call \`task_create\` with \`employee\`, \`prompt\` (1–${S.promptMax.toLocaleString("en-US")} characters), an optional \`title\` (up to ${S.titleMax}) and a \`request_id\` you make up for this one assignment (up to ${S.requestIdMax} characters). Over REST the same id goes in the \`Idempotency-Key\` header of \`POST /v1/tasks\`, or as \`request_id\` in the body. The answer carries the task code in \`task.id\`, for example \`${S.taskCodeExample}\`.\n\nIf the call is cut off and you cannot tell whether it arrived, send exactly the same request with the same id. You get the same task back — REST answers 200 with the header \`Idempotent-Replayed: true\` instead of 201 — and nothing is sent to Muse twice. The same id with a different employee, prompt or title is refused with \`idempotency_conflict\`.\n\nNever assign the work again under a new id “to be sure”: that is a second task and a second use of the account’s usage.`,
          vi: `Gọi \`task_create\` với \`employee\`, \`prompt\` (1–${S.promptMax.toLocaleString("vi-VN")} ký tự), \`title\` nếu muốn (tối đa ${S.titleMax}) và một \`request_id\` bạn tự đặt cho đúng lần giao này (tối đa ${S.requestIdMax} ký tự). Qua REST, cùng mã đó nằm ở header \`Idempotency-Key\` của \`POST /v1/tasks\`, hoặc ở \`request_id\` trong thân yêu cầu. Câu trả lời mang mã việc trong \`task.id\`, ví dụ \`${S.taskCodeExample}\`.\n\nNếu lời gọi bị đứt và bạn không biết nó đã tới chưa, hãy gửi lại đúng yêu cầu đó với đúng mã đó. Bạn nhận lại chính việc cũ — REST trả 200 kèm header \`Idempotent-Replayed: true\` thay vì 201 — và không có gì được gửi tới Muse hai lần. Cùng mã mà khác nhân viên, khác nội dung hoặc khác tiêu đề thì bị từ chối với \`idempotency_conflict\`.\n\nĐừng bao giờ giao lại việc bằng một mã mới “cho chắc”: đó là việc thứ hai và là lần thứ hai dùng lượt của tài khoản.`,
        },
        code: {
          lang: "http",
          text: `POST /v1/tasks HTTP/1.1\nHost: ${HOST}\nAuthorization: Bearer ${FACTS.placeholderKey}\nContent-Type: application/json\nIdempotency-Key: launch-script-001\n\n{"employee": "${S.sampleHandle}", "prompt": "Write three opening lines for the launch video."}`,
        },
      },
      {
        title: { en: "Wait by the task code", vi: "Chờ bằng mã việc" },
        body: {
          en: `Call \`task_wait\` with the code (REST: \`GET /v1/tasks/{code}/wait?timeout=…\`). It answers as soon as the task ends, or after the time you gave — ${S.waitDefaultSeconds} seconds unless you say otherwise, ${S.waitMaxSeconds} at most — with the task as it is and \`timed_out: true\`. Running out of time is not an error and the task keeps running: call \`task_wait\` again with the same code. \`task_create\` and \`task_reply\` take \`wait_seconds\` to wait in the same call.\n\nA task’s \`status\` is \`queued\`, \`running\`, \`waiting_account\`, \`done\`, \`failed\` or \`cancelled\`. One employee works on several tasks at once — up to the parallel-jobs setting of its account, ${S.concurrentDefault} by default and ${S.concurrentMax} at most — so you may assign several and wait for each by its own code.`,
          vi: `Gọi \`task_wait\` với mã việc (REST: \`GET /v1/tasks/{code}/wait?timeout=…\`). Lời gọi trả về ngay khi việc kết thúc, hoặc sau khoảng thời gian bạn đưa — ${S.waitDefaultSeconds} giây nếu không ghi, tối đa ${S.waitMaxSeconds} giây — kèm việc ở đúng tình trạng lúc đó và \`timed_out: true\`. Hết thời gian chờ không phải là lỗi và việc vẫn chạy: gọi lại \`task_wait\` với cùng mã. \`task_create\` và \`task_reply\` nhận \`wait_seconds\` để chờ ngay trong cùng lời gọi.\n\n\`status\` của một việc là \`queued\`, \`running\`, \`waiting_account\`, \`done\`, \`failed\` hoặc \`cancelled\`. Một nhân viên làm nhiều việc cùng lúc — nhiều nhất bằng số việc song song của tài khoản đang gắn, mặc định ${S.concurrentDefault} và tối đa ${S.concurrentMax} — nên bạn có thể giao nhiều việc rồi chờ từng việc bằng mã riêng của nó.`,
        },
        code: {
          lang: "http",
          text: `GET /v1/tasks/${S.sampleTask}/wait?timeout=${S.waitDefaultSeconds} HTTP/1.1\nHost: ${HOST}\nAuthorization: Bearer ${FACTS.placeholderKey}`,
        },
      },
      {
        title: { en: "Read the answer and its files", vi: "Đọc câu trả lời và tệp" },
        body: {
          en: "`task_get` (REST: `GET /v1/tasks/{code}`) returns the task with every turn and its log. `result` holds what the newest message got back: `text` is Muse’s answer exactly as written, and `files` lists what Muse returned, each with a `download_url` and the time that link expires — read the task again for a fresh link. `result` is `null` while that message is still waiting or running. When `truncated` is true the answer was cut and the full text is among the task’s files.\n\nMuse4AI does not check what Muse wrote. Verify anything that matters before you use it.",
          vi: "`task_get` (REST: `GET /v1/tasks/{code}`) trả về việc cùng mọi lượt và dòng việc. `result` chứa những gì lời nhắn mới nhất nhận lại: `text` là câu trả lời của Muse đúng như Muse viết, còn `files` liệt kê các tệp Muse trả về, mỗi tệp có `download_url` và thời điểm link đó hết hạn — đọc lại việc để lấy link mới. `result` là `null` khi lời nhắn đó còn đang chờ hoặc đang chạy. Khi `truncated` là true thì câu trả lời đã bị cắt và bản đầy đủ nằm trong các tệp của việc.\n\nMuse4AI không kiểm chứng điều Muse viết. Hãy tự kiểm những gì quan trọng trước khi dùng.",
        },
      },
      {
        title: { en: "Follow up, cancel, run again", vi: "Nhắn tiếp, huỷ, chạy lại" },
        body: {
          en: "`task_reply` sends a further message to a task that is done. It continues the same Muse conversation while the employee is still on the account that ran it. After a change of account the earlier conversation does not move, so the app opens a new one and sends a short summary of the request and the last answer along. `task_cancel` cancels a task that waits or runs. `task_rerun` sends the last message of a failed or cancelled task once more. The `actions` field of a task lists what it accepts right now.\n\nRules for an agent:\n- Do not create a second task because the first is slow, waits for an account or failed. Wait, or tell the user.\n- Do not call `task_rerun` on your own. A task that failed after its message reached Muse may already be answered there; ask the user first.\n- Every turn uses the usage limit of the employee’s Muse account, so do not loop tasks. Switching accounts gives no extra usage beyond what Muse sets for each account: work only on accounts that are the user’s own and follow Muse’s terms.",
          vi: "`task_reply` gửi thêm một lời nhắn vào việc đã xong. Lời nhắn tiếp tục đúng hội thoại Muse cũ khi nhân viên vẫn ở tài khoản đã chạy việc đó. Sau khi đổi tài khoản, hội thoại cũ không đi theo, nên app mở hội thoại mới và gửi kèm phần tóm lược yêu cầu cùng câu trả lời gần nhất. `task_cancel` huỷ một việc đang chờ hoặc đang chạy. `task_rerun` gửi lại lời nhắn cuối của một việc đã lỗi hoặc đã huỷ. Trường `actions` của việc cho biết ngay lúc này việc nhận những thao tác nào.\n\nLuật cho agent:\n- Không tạo việc thứ hai chỉ vì việc đầu chậm, đang chờ tài khoản hoặc bị lỗi. Hãy chờ, hoặc báo cho người dùng.\n- Không tự gọi `task_rerun`. Việc lỗi sau khi tin đã tới Muse có thể đã được trả lời ở đó; hãy hỏi người dùng trước.\n- Mỗi lượt đều tính vào hạn mức của tài khoản Muse mà nhân viên đang dùng, nên không chạy việc lặp vòng. Đổi tài khoản không cho thêm lượt ngoài mức Muse đặt cho từng tài khoản: chỉ làm việc trên tài khoản của chính người dùng và tuân theo điều khoản của Muse.",
        },
      },
      {
        title: { en: "All routes and tools", vi: "Toàn bộ tuyến và công cụ" },
        body: {
          en: `A REST route and its MCP tool do the same thing, because both run the same code in the app. The live description of the routes is \`GET /v1/openapi.json\` (no key needed), and an MCP client sees in \`tools/list\` exactly the tools its permission allows.\n\nReading a task (\`task_get\`, \`task_wait\`, \`task_list\`) needs only **View status only**, but a key is still shown only the tasks it gave itself; **Manage employees** is shown all of them.\n\nTwo routes have no tool because they carry a ZIP file: importing an employee (up to ${S.importMaxMB} MB) and downloading an export. \`employee_export\` returns a signed download link instead, valid for ${S.exportLinkMinutes} minutes.\n\nLimits per key: ${S.openTasksPerKey} unfinished tasks (then \`queue_full\`, HTTP 429) and ${S.waitsPerKey} waits at the same time (then \`too_many_waits\`).`,
          vi: `Một tuyến REST và công cụ MCP tương ứng làm đúng một việc, vì cả hai chạy cùng một đoạn mã trong app. Mô tả đang chạy của các tuyến nằm ở \`GET /v1/openapi.json\` (không cần khoá), còn MCP client thấy trong \`tools/list\` đúng những công cụ mà quyền của nó cho phép.\n\nĐọc một việc (\`task_get\`, \`task_wait\`, \`task_list\`) chỉ cần quyền **Chỉ xem tình trạng**, nhưng khoá vẫn chỉ thấy những việc do chính nó giao; quyền **Quản lý nhân viên** thấy tất cả.\n\nHai tuyến không có công cụ vì chúng mang theo tệp ZIP: nhập một nhân viên (tối đa ${S.importMaxMB} MB) và tải bản xuất. Thay vào đó, \`employee_export\` trả về một link tải có chữ ký, dùng được trong ${S.exportLinkMinutes} phút.\n\nGiới hạn cho mỗi khoá: ${S.openTasksPerKey} việc chưa xong (vượt thì nhận \`queue_full\`, HTTP 429) và ${S.waitsPerKey} lần chờ cùng lúc (vượt thì nhận \`too_many_waits\`).`,
        },
        table: {
          caption: {
            en: "REST routes of employees and tasks, with the MCP tool and the permission each one needs",
            vi: "Các tuyến REST của nhân viên và việc, kèm công cụ MCP và quyền cần có",
          },
          head: [
            { en: "REST route", vi: "Tuyến REST" },
            { en: "MCP tool", vi: "Công cụ MCP" },
            { en: "Permission", vi: "Quyền" },
          ],
          rows: S.operations.map((op) => [same(`\`${op.rest}\``), op.tool ? same(`\`${op.tool}\``) : REST_ONLY, SCOPE_LABEL[op.scope]]),
        },
      },
    ],
    success: {
      en: "Your agent lists the employees, assigns one task with a request id and gets it back from task_wait with status done and Muse’s answer.",
      vi: "Agent liệt kê được nhân viên, giao một việc kèm mã yêu cầu và nhận lại việc đó từ task_wait với trạng thái done cùng câu trả lời của Muse.",
    },
    troubleshoot: [
      {
        q: { en: "I get 403 insufficient_scope.", vi: "Tôi nhận 403 insufficient_scope." },
        a: {
          en: "The key or connected app does not hold the permission the table lists for that call. Create a key with that permission, or reconnect the app and allow it on the consent page.",
          vi: "Khoá hoặc app đã kết nối không có quyền mà bảng ghi cho lời gọi đó. Tạo một khoá có quyền ấy, hoặc kết nối lại app và cho phép quyền đó ở trang xác nhận.",
        },
      },
      {
        q: { en: "A task code I can see in the app answers 404 not_found.", vi: "Mã việc tôi thấy trong app lại trả 404 not_found." },
        a: {
          en: "Each key sees only the tasks it assigned; someone else’s code looks exactly like one that does not exist. A Manage employees key sees every task.",
          vi: "Mỗi khoá chỉ thấy việc do chính nó giao; mã việc của người khác trông giống hệt mã không tồn tại. Khoá Quản lý nhân viên thì thấy mọi việc.",
        },
      },
      {
        q: { en: "I get 409 employee_busy.", vi: "Tôi nhận 409 employee_busy." },
        a: {
          en: "The employee is changing account, or the account you named is in the middle of another change. Wait the seconds in the Retry-After header, then send the same call again.",
          vi: "Nhân viên đang đổi tài khoản, hoặc tài khoản bạn nêu đang nằm trong một lần đổi khác. Chờ đủ số giây ở header Retry-After rồi gửi lại đúng lời gọi đó.",
        },
      },
      {
        q: { en: "The task stays on waiting_account.", vi: "Việc cứ ở waiting_account." },
        a: {
          en: "The employee’s account cannot be used: it is signed out, out of usage or not attached. The user signs it in again or switches the employee to another account in Muse4AI, and the task then runs by itself. Do not assign it a second time.",
          vi: "Tài khoản của nhân viên không dùng được: đã thoát đăng nhập, hết lượt hoặc chưa gắn. Người dùng đăng nhập lại hoặc đổi nhân viên sang tài khoản khác trong Muse4AI, rồi việc sẽ tự chạy. Đừng giao lại lần hai.",
        },
      },
      {
        q: { en: "I get 429 queue_full or too_many_waits.", vi: "Tôi nhận 429 queue_full hoặc too_many_waits." },
        a: {
          en: "The key has reached its number of unfinished tasks or of waits held at once. Let some tasks end, or wait less in parallel, and retry after the seconds in Retry-After.",
          vi: "Khoá đã chạm số việc chưa xong hoặc số lần chờ cùng lúc được phép. Để bớt việc kết thúc, hoặc giảm số lần chờ song song, rồi thử lại sau số giây ở Retry-After.",
        },
      },
    ],
    related: ["employees", "tasks-and-codes", "cli", "api-keys", "mcp-tools", "rest-api"],
    appRoute: "/settings/api",
    updated: "2026-12-05",
  },
];
