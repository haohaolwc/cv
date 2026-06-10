<template>
  <div
    class="flex flex-col gap-4 min-h-screen text-[14px] text-kaze-950 leading-[1.8]"
  >
    <div class="flex flex-col gap-8 w-full max-w-[1200px] mx-auto p-8 relative">
      <div class="absolute top-2 right-2 flex gap-2">
        <template
          v-for="(item, index) in [
            { name: 'EN', value: 'en' },
            { name: 'TW', value: 'tw' },
          ]"
          :key="index"
        >
          <label>
            <input
              type="radio"
              class="peer hidden"
              :value="item.value"
              v-model="lang"
            />
            <div class="transition peer-checked:underline">
              {{ item.name }}
            </div>
          </label>
        </template>
      </div>
      <div class="flex gap-8 items-center">
        <div class="aspect-4/5 w-[200px]">
          <img
            src="/img/avatar.jpg"
            class="object-center object-cover w-full h-full"
          />
        </div>
        <div class="flex flex-col gap-4">
          <div class="font-bold text-xl">{{ data[lang].name }}</div>
          <div class="flex flex-col gap-2">
            <div>Phone: {{ data[lang].phone }}</div>
            <div>Mail: {{ data[lang].mail }}</div>
            <div>{{ data[lang].location }}</div>
          </div>
        </div>
      </div>

      <div class="flex flex-col gap-4">
        <div class="font-bold text-base">Employment</div>
        <template v-for="(item, index) in data[lang].employments" :key="index">
          <div class="flex flex-col gap-2">
            <div class="flex gap-4 justify-between">
              <div class="font-bold">{{ item.company }}</div>
              <div>{{ item.location }}</div>
            </div>
            <div>{{ item.role }}</div>

            <ul class="list-disc pl-4 flex flex-col gap-2">
              <template v-for="(it, ind) in item.roles" :key="ind">
                <li>{{ it }}</li>
              </template>
            </ul>
            <div class="flex gap-2" v-if="item.url">
              <div>Live:</div>
              <NuxtLink
                :to="`https://www.walk-in-house.com/`"
                class="underline"
              >
                {{ item.url }}
              </NuxtLink>
            </div>
          </div>
        </template>
      </div>

      <div class="flex flex-col gap-4">
        <div class="font-bold text-base">Education</div>
        <template v-for="(item, index) in data[lang].educations" :key="index">
          <div class="flex gap-4 justify-between">
            <div class="flex flex-col gap-1">
              <div class="font-bold">
                {{ item.school }}
              </div>
              <div>{{ item.major }}</div>
            </div>
            <div>{{ item.location }}</div>
          </div>
        </template>
      </div>

      <div class="flex flex-col gap-4">
        <div class="font-bold text-base">Skills</div>
        <ul class="list-disc pl-4 flex flex-col gap-2">
          <template v-for="(item, index) in data[lang].skills" :key="index">
            <li>
              <div class="flex flex-col gap-1">
                <div class="font-bold">{{ item.title }}</div>
                <div>{{ item.values.join("・") }}</div>
              </div>
            </li>
          </template>
        </ul>
      </div>

      <div class="flex flex-col gap-4">
        <div class="font-bold text-base">Projects & Experiences</div>
        <ul class="list-disc pl-4 flex flex-col gap-2">
          <template
            v-for="(item, index) in data[lang].experiences"
            :key="index"
          >
            <li>
              <div class="flex flex-col gap-1">
                <div class="flex gap-2 max-sm:flex-col max-sm:gap-1">
                  <div class="font-bold">{{ item.project_name }}</div>
                  <!-- <NuxtLink
                    :to="`https://www.walk-in-house.com/`"
                    class="underline"
                    v-if="item.url"
                  >
                    {{ item.url }}
                  </NuxtLink> -->
                  <div>[{{ item.role }}]</div>
                </div>
                <div class="flex gap-2" v-if="item.url">
                  <div>Live:</div>
                  <NuxtLink
                    :to="`https://www.walk-in-house.com/`"
                    class="underline"
                  >
                    {{ item.url }}
                  </NuxtLink>
                </div>
                <div class="italic">{{ item.description }}</div>
              </div>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {
      data: {
        tw: {
          name: "廖維誠 Liao Weicheng",
          phone: "+886 0988 082 002",
          mail: "liaohaohao1017@gmail.com",
          location: "Tokyo・Japan",
          employments: [
            {
              company: "株式会社良品計画（MUJI）",
              location: "Tokyo・Japan",
              url: "",
              role: "情報デザイナー / ソフトウェアエンジニア",
              roles: [
                "情報デザイナー：負責企業級資料的資訊架構與使用者流程設計，將複雜後台資料轉化為直覺的前端資訊結構與互動體驗，提升資訊傳達效率，並串接商業需求、設計與前端實作。",
                "ソフトウェアエンジニア：負責 Nuxt.js / Vue.js 前端開發與電商平台整合，實作 Design System 元件化設計，並優化 SSR、效能與 SEO，提升網站穩定性與使用體驗。",
              ],
            },
            {
              company: "有理百物有限公司（UNIPAPA）",
              location: "Taipei・Taiwan",
              url: "www.unipapa.com",
              role: "設計師",
              roles: [
                "負責電商平台（www.unipapa.com）UI/UX 與資訊架構設計，建立結構化資料模型與設計系統，並透過使用者行為分析與產品指標持續優化介面與互動體驗，提升設計與前端實作的一致性。",
              ],
            },
            {
              company: "株式会社 AtomNet",
              location: "Tokyo・Japan",
              url: "",
              role: "アプリケーション開発エンジニア",
              roles: [
                "負責 Web 應用與企業內部系統的全端開發與維運，涵蓋需求實作、部署與生產環境維護，確保系統穩定性與可用性。",
              ],
            },
          ],
          educations: [
            {
              school: "國立台中科技大學",
              major: "多媒體設計系",
              location: "Taichung・Taiwan",
            },
          ],
          skills: [
            {
              title: "前端開發",
              values: [
                "Nuxt 4 / Vue.js",
                "Nuxt UI",
                "Tailwind CSS",
                "Bootstrap",
                "HTML5",
                "CSS3 (SCSS)",
                "JavaScript (ES6+)",
              ],
            },
            {
              title: "後端與資料庫",
              values: [
                "Nuxt Nitro Server API",
                "RESTful API Design & Integration",
                "Amazon DynamoDB",
                "Firebase (Firestore / Realtime Database)",
                "SQLite",
                "Cloudflare (D1 / KV / R2 / Durable Objects)",
              ],
            },
            {
              title: "設計與架構",
              values: [
                "Adobe XD",
                "資訊架構 (IA)",
                "使用者流程 (User Flow)",
                "UI/UX 設計",
              ],
            },
          ],
          experiences: [
            {
              project_name: "Walk In House 訂房系統",
              url: "www.walk-in-house.com",
              role: "EN / PM",
              description:
                "獨立開發全端網站（www.walk-in-house.com），使用 Nuxt 4 串接 AWS DynamoDB，實現訂房與內容管理功能。負責資訊架構（IA）與使用者流程設計，規劃訂房轉換路徑與網站結構，並協調跨團隊合作以確保產品穩定性與轉換效率。",
            },
            {
              project_name: "飯店訂房系統",
              url: "",
              role: "EN / PM・MVP Project in Company",
              description:
                "負責全端開發與專案管理，使用 Nuxt 4 與 Cloudflare D1 建構飯店預約系統。功能包含客房搜尋、房型管理、線上訂房與內容管理，並設計可擴充架構。支援依入住／退房日期、房型與人數的空房查詢，優化搜尋效率。負責 IA 與訂房流程設計，涵蓋從搜尋到結帳的完整使用者體驗，並確保系統可維護性與順利上線。",
            },
            {
              project_name: "企業內部即時會話系統",
              url: "",
              role: "EN，MVP Project in Company",
              description:
                "使用 Firebase 生態系開發即時通訊與庫存同步系統，實現低延遲雙向資料更新以支援跨部門溝通與資訊同步。設計資料同步與儲存架構，提升系統效能與擴充性，負責前端介面、即時通訊流程與資料結構設計之全端開發。",
            },
            {
              project_name: "電商購物系統",
              url: "",
              role: "EN / PM",
              description:
                "基於 Cloudflare（Workers / Pages / D1）打造 Edge-first 電商系統，負責商品、購物車、訂單與後台管理功能開發。透過邊緣運算與快取機制提升效能與回應速度。整合第三方支付金流並設計訂單狀態流程（處理中／已付款／失敗），以 Webhook 處理非同步支付結果，並以 SHA256 / HMAC-SHA256 進行簽章驗證確保交易安全。針對 Webhook 重送與重複請求，實作冪等性機制以避免重複扣款與資料不一致。",
            },
          ],
        },
        en: {
          name: "廖維誠 Liao Weicheng",
          phone: "+886 0988 082 002",
          mail: "liaohaohao1017@gmail.com",
          location: "Tokyo・Japan",

          employments: [
            {
              company: "株式会社良品計画（MUJI）",
              location: "Tokyo・Japan",
              url: "",
              role: "情報デザイナー / ソフトウェアエンジニア",
              roles: [
                "情報デザイナー: Responsible for information architecture and user flow design for enterprise-level systems. Transformed complex backend data into intuitive frontend information structures and interaction experiences, improving information delivery efficiency while bridging business requirements, design, and frontend implementation.",
                "ソフトウェアエンジニア: Responsible for frontend development using Nuxt.js / Vue.js and e-commerce platform integration. Implemented component-based Design System architecture and optimized SSR, performance, and SEO to improve system stability and user experience.",
              ],
            },
            {
              company: "有理百物有限公司（UNIPAPA）",
              location: "Taipei・Taiwan",
              url: "www.unipapa.com",
              role: "UI/UX Designer",
              roles: [
                "Responsible for UI/UX and information architecture design for the e-commerce platform (www.unipapa.com). Built structured data models and design systems, and continuously improved interface and interaction experience through user behavior analysis and product metrics, ensuring consistency between design and frontend implementation.",
              ],
            },
            {
              company: "株式会社 AtomNet",
              location: "Tokyo・Japan",
              url: "",
              role: "アプリケーション開発エンジニア",
              roles: [
                "Responsible for full-stack development and maintenance of web applications and internal enterprise systems, including requirement implementation, deployment, and production environment maintenance to ensure system stability and availability.",
              ],
            },
          ],

          educations: [
            {
              school: "National Taichung University of Science and Technology",
              major: "Department of Multimedia Design",
              location: "Taichung・Taiwan",
            },
          ],

          skills: [
            {
              title: "Frontend Development",
              values: [
                "Nuxt 4 / Vue.js",
                "Nuxt UI",
                "Tailwind CSS",
                "Bootstrap",
                "HTML5",
                "CSS3 (SCSS)",
                "JavaScript (ES6+)",
              ],
            },
            {
              title: "Backend & Database",
              values: [
                "Nuxt Nitro Server API",
                "RESTful API Design & Integration",
                "Amazon DynamoDB",
                "Firebase (Firestore / Realtime Database)",
                "SQLite",
                "Cloudflare (D1 / KV / R2 / Durable Objects)",
              ],
            },
            {
              title: "Design & Architecture",
              values: [
                "Adobe XD",
                "Information Architecture (IA)",
                "User Flow Design",
                "UI/UX Design",
              ],
            },
          ],

          experiences: [
            {
              project_name: "Walk In House Booking System",
              url: "www.walk-in-house.com",
              role: "EN / PM",
              description:
                "Independently developed a full-stack website (www.walk-in-house.com) using Nuxt 4 integrated with AWS DynamoDB to implement booking and content management features. Responsible for information architecture and user flow design, including planning booking conversion paths and site structure, while coordinating cross-functional collaboration to ensure product stability and conversion efficiency.",
            },
            {
              project_name: "Hotel Reservation System",
              url: "",
              role: "EN / PM・MVP Project in Company",
              description:
                "Led full-stack development and project management using Nuxt 4 and Cloudflare D1 to build a hotel reservation system. Features include room search, room type management, online booking, and content management with a scalable architecture. Implemented availability search based on check-in/check-out dates, room type, and guest count to optimize search efficiency. Designed IA and booking flows covering the full user journey from search to checkout, ensuring maintainability and successful deployment.",
            },
            {
              project_name: "Internal Real-time Messaging System",
              url: "",
              role: "EN / PM・MVP Project in Company",
              description:
                "Developed using Firebase ecosystem to build a real-time messaging and inventory synchronization system, enabling low-latency bidirectional data updates for cross-department communication and information synchronization. Designed data synchronization and storage architecture to improve system performance and scalability, responsible for frontend interface, real-time communication flow, and data structure design.",
            },
            {
              project_name: "E-commerce System",
              url: "",
              role: "EN / PM",
              description:
                "Built an Edge-first e-commerce system using Cloudflare (Workers / Pages / D1), responsible for product, cart, order, and admin system development. Improved performance and response speed through edge computing and caching strategies. Integrated third-party payment systems and designed order status workflow (processing / paid / failed). Implemented webhook handling for asynchronous payment results and ensured transaction security using SHA256 / HMAC-SHA256 signature verification. Added idempotency handling for webhook retries and duplicate requests to prevent double charging and data inconsistency.",
            },
          ],
        },
      },
      lang: "en",
    };
  },
};
</script>
