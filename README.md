# QSet — Nuxt Migration (Learning Project)

One feature of the Angular client (`qset-client/QSet`) migrated to **Nuxt 4 + Vue 3 + Tailwind CSS** for learning purposes: **Login → Question Set list → Question detail**, talking to the same .NET API (`qset-web/QSet`).

Bootstrap/Angular Material were replaced with Tailwind CSS. Pixel-perfect parity was not a goal — the implementation and framework concepts were.

## Run it

```bash
# 1. Start the .NET API (in qset-web/QSet)
dotnet run --project QSet.csproj        # -> http://localhost:5213

# 2. Start Nuxt (in this folder)
npm install
npm run dev                             # -> http://localhost:3000
```

The API base URL defaults to `http://localhost:5213/api/` (see `nuxt.config.ts`). Override without touching code:

```bash
# e.g. use the https profile of the .NET app
set NUXT_PUBLIC_API_BASE=https://localhost:7111/api/
```

Log in with any user that exists in the API's SQLite DB (`qset.db`). Admins (`role_type = 1`) land on `/set/questions`.

## What was migrated

| Angular (qset-client) | Nuxt (this project) |
|---|---|
| `user/login` component | `app/pages/user/login.vue` |
| `set/question-set` list (filters + infinite scroll) | `app/pages/set/questions/index.vue` |
| edit/view question (query-param based) | `app/pages/set/questions/[id].vue` (dynamic route) |
| `page-not-found` + wildcard route | `app/error.vue` |

Same .NET endpoints: `POST User/login`, `GET Set/getFoundationalInfos`, `GET Set/getSetQuestions/{idUser}`, `GET Set/getSetQuestion/{idUser}/{id}`.

## Angular → Nuxt concept map

| Angular concept | Nuxt / Vue equivalent | Where to look |
|---|---|---|
| `*-routing.module.ts`, `RouterModule` | **File-based routing** — a file in `app/pages/` *is* a route | `app/pages/**` |
| Route params via `ActivatedRoute` | **Dynamic route** `[id].vue` + `useRoute()` | `pages/set/questions/[id].vue` |
| `<router-outlet>` | `<NuxtPage>` inside `<NuxtLayout>` | `app/app.vue` |
| `routerLink` | `<NuxtLink>` | `SideBar.vue`, detail page |
| Repeated header/sidebar/footer per template | **Layouts** (`definePageMeta({ layout })`) | `app/layouts/dashboard.vue` |
| `canActivate` guards | **Route middleware** (named + inline) | `app/middleware/auth.ts`, `guest.ts`, `pages/index.vue` |
| `CommonHttpService` (HttpClient wrapper + interceptor logic) | **Plugin** providing a configured `$fetch` instance (`$api`) | `app/plugins/api.ts` |
| Injectable services holding state (`AlertService`, `LoaderService`, `MainService`) | **Composables** + `useState()` (SSR-safe shared state) | `app/composables/*` |
| `localStorage` session | `useCookie()` (works during SSR too) | `composables/useAuth.ts` |
| `environment.ts` | **Runtime config** (`runtimeConfig` + `NUXT_PUBLIC_*` env overrides) | `nuxt.config.ts` |
| `ngOnInit` HTTP calls | `useAsyncData` (declarative, SSR-aware) & `$fetch` (imperative) | `pages/set/questions/*` |
| `FormBuilder` + `Validators` | `reactive()` form + `computed()` validation + `v-model` | `pages/user/login.vue` |
| `@Input()` / `@Output()` | `defineProps` / `defineEmits` / `defineModel` (v-model on a component) | `components/question/FilterForm.vue` |
| `(change)` handler resetting dependent select | `watch()` | `FilterForm.vue` |
| `slice` pipe, `getQuestionType()` | Auto-imported **utils** | `app/utils/questions.ts` |
| MatDialog | Component with **named slots** + `<Teleport>` + `<Transition>` | `components/BaseModal.vue` |
| `ngx-infinite-scroll` directive | Template ref + `IntersectionObserver` + lifecycle hooks | `pages/set/questions/index.vue` |
| `Title` service / meta | `useHead()` | every page |
| — (no equivalent) | **Nitro server route** (`server/api/health.get.ts` → `GET /api/health`) | `server/api/` |
| — (no equivalent) | **SSR/universal rendering** — first paint is server-rendered, then hydrates | everywhere |
| Bootstrap classes + SCSS | **Tailwind CSS** utilities + `@apply` component classes | `app/assets/css/tailwind.css` |

### Vue 3 concepts used

`ref`, `reactive`, `computed`, `watch`, lifecycle hooks (`onMounted`, `onBeforeUnmount`), `v-model` (incl. `defineModel` on a component), `v-if/v-else`, `v-for` with `:key`, event modifiers (`@submit.prevent`, `@click.self`), template refs, `<Teleport>`, `<Transition>`, named slots + slot fallbacks, `v-html`, scoped component design (props down / events up).

### Nuxt auto-imports

Note that nothing imports `ref`, `useState`, `useCookie`, or components like `<BaseModal>` — Nuxt auto-imports Vue APIs, everything in `composables/` and `utils/`, and registers components from `components/` (folder name becomes a prefix: `components/question/FilterForm.vue` → `<QuestionFilterForm>`).
