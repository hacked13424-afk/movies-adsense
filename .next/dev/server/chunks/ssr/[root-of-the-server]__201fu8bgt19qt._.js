module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[project]/src/components/Toast.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ToastHost,
    "toast",
    ()=>toast
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function toast(message, type = "ok") {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
}
function ToastHost() {
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const h = (e)=>{
            const { message, type } = e.detail;
            const id = Date.now() + Math.random();
            setItems((s)=>[
                    ...s.slice(-3),
                    {
                        id,
                        message,
                        type
                    }
                ]);
            setTimeout(()=>setItems((s)=>s.filter((x)=>x.id !== id)), 3200);
        };
        window.addEventListener("cv-toast", h);
        return ()=>window.removeEventListener("cv-toast", h);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4",
        "aria-live": "polite",
        children: items.map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `fade-in glass-dark pointer-events-auto max-w-md rounded-xl border px-4 py-2.5 text-sm font-medium shadow-2xl ${i.type === "err" ? "border-red-500/50 text-red-200" : "border-white/15 text-white"}`,
                children: i.message
            }, i.id, false, {
                fileName: "[project]/src/components/Toast.tsx",
                lineNumber: 23,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/Toast.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/site/Drawer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Drawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/queries.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/Logo.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/icons.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function Drawer({ db, open, onClose, trail }) {
    const [expanded, setExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const esc = (e)=>e.key === "Escape" && onClose();
        window.addEventListener("keydown", esc);
        return ()=>{
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", esc);
        };
    }, [
        open,
        onClose
    ]);
    const cats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["drawerCategories"])(db);
    const pages = db.pages.filter((p)=>p.showInDrawer).sort(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byOrder"]);
    const toggle = (id)=>setExpanded((e)=>e.includes(id) ? e.filter((x)=>x !== id) : [
                ...e,
                id
            ]);
    const item = "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onClick: onClose,
                className: `fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`,
                "aria-hidden": true
            }, void 0, false, {
                fileName: "[project]/src/components/site/Drawer.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: `glass-dark fixed right-0 top-0 z-50 flex h-dvh w-[min(88vw,22rem)] flex-col border-l border-white/10 shadow-2xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`,
                "aria-label": "Menu",
                "aria-hidden": !open,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-16 shrink-0 items-center justify-between px-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                settings: db.settings
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onClose,
                                "aria-label": "Close menu",
                                className: "glass grid h-10 w-10 place-items-center rounded-full",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CloseIcon"], {}, void 0, false, {
                                    fileName: "[project]/src/components/site/Drawer.tsx",
                                    lineNumber: 35,
                                    columnNumber: 126
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Drawer.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto overscroll-contain px-3 pb-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: item,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["HomeIcon"], {
                                        width: 18,
                                        height: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/site/Drawer.tsx",
                                        lineNumber: 38,
                                        columnNumber: 43
                                    }, this),
                                    " Home"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/watchlist",
                                className: item,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BookmarkIcon"], {
                                        width: 18,
                                        height: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/site/Drawer.tsx",
                                        lineNumber: 39,
                                        columnNumber: 52
                                    }, this),
                                    " My List"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-5 px-3 text-[11px] font-bold uppercase tracking-widest text-white/35",
                                children: "Browse"
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            cats.map((c)=>{
                                const subs = db.categories.filter((s)=>s.parentId === c.id).sort(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byOrder"]);
                                const isOpen = expanded.includes(c.id) || trail.includes(c.id);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: `/c/${c.slug}`,
                                                    className: `${item} flex-1 ${trail[0] === c.id ? "!text-white" : ""}`,
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "h-2.5 w-2.5 rounded-full",
                                                            style: {
                                                                background: c.accentColor,
                                                                boxShadow: `0 0 10px ${c.accentColor}`
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/site/Drawer.tsx",
                                                            lineNumber: 49,
                                                            columnNumber: 21
                                                        }, this),
                                                        c.name
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/site/Drawer.tsx",
                                                    lineNumber: 48,
                                                    columnNumber: 19
                                                }, this),
                                                subs.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>toggle(c.id),
                                                    "aria-label": `Toggle ${c.name}`,
                                                    className: "grid h-9 w-9 place-items-center rounded-lg text-white/60 hover:bg-white/10",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ChevronDown"], {
                                                        className: `transition-transform ${isOpen ? "rotate-180" : ""}`,
                                                        width: 16,
                                                        height: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/site/Drawer.tsx",
                                                        lineNumber: 54,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/site/Drawer.tsx",
                                                    lineNumber: 53,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/site/Drawer.tsx",
                                            lineNumber: 47,
                                            columnNumber: 17
                                        }, this),
                                        isOpen && subs.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "ml-6 border-l border-white/10 pl-2",
                                            children: subs.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    href: `/c/${s.slug}`,
                                                    className: `block rounded-lg px-3 py-2 text-[13px] transition hover:bg-white/10 ${trail.includes(s.id) ? "font-semibold text-white" : "text-white/65"}`,
                                                    children: s.name
                                                }, s.id, false, {
                                                    fileName: "[project]/src/components/site/Drawer.tsx",
                                                    lineNumber: 61,
                                                    columnNumber: 23
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/site/Drawer.tsx",
                                            lineNumber: 59,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, c.id, true, {
                                    fileName: "[project]/src/components/site/Drawer.tsx",
                                    lineNumber: 46,
                                    columnNumber: 15
                                }, this);
                            }),
                            pages.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-5 px-3 text-[11px] font-bold uppercase tracking-widest text-white/35",
                                        children: "More"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/site/Drawer.tsx",
                                        lineNumber: 73,
                                        columnNumber: 15
                                    }, this),
                                    pages.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: `/p/${p.slug}`,
                                            className: item,
                                            children: p.title
                                        }, p.id, false, {
                                            fileName: "[project]/src/components/site/Drawer.tsx",
                                            lineNumber: 75,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 72,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Drawer.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "shrink-0 border-t border-white/10 px-5 py-4 text-xs text-white/45",
                        children: [
                            db.settings.contactEmail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "truncate",
                                children: db.settings.contactEmail
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 81,
                                columnNumber: 40
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-1",
                                children: db.settings.tagline
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Drawer.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Drawer.tsx",
                        lineNumber: 80,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/site/Drawer.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/Drawer.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/site/Footer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/queries.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/Logo.tsx [app-ssr] (ecmascript)");
;
;
;
;
function Footer({ db }) {
    const s = db.settings;
    const pages = db.pages.filter((p)=>p.showInFooter).sort(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byOrder"]);
    const cats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["navbarCategories"])(db).slice(0, 8);
    const socials = Object.entries(s.social).filter(([, v])=>v);
    const h = "mb-3 text-xs font-bold uppercase tracking-widest text-white/40";
    const l = "block py-1 text-sm text-white/65 transition hover:text-white";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "relative z-10 mt-16 border-t border-white/10 bg-black/30 backdrop-blur",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "page-pad grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sm:col-span-2 lg:col-span-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                settings: s
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 17,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mt-4 max-w-sm text-sm leading-relaxed text-white/50",
                                children: s.footerText
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 18,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Footer.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: h,
                                children: "Browse"
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 21,
                                columnNumber: 11
                            }, this),
                            cats.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/c/${c.slug}`,
                                    className: l,
                                    children: c.name
                                }, c.id, false, {
                                    fileName: "[project]/src/components/site/Footer.tsx",
                                    lineNumber: 22,
                                    columnNumber: 28
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Footer.tsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: h,
                                children: "Pages"
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 25,
                                columnNumber: 11
                            }, this),
                            pages.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-white/40",
                                children: "—"
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 26,
                                columnNumber: 34
                            }, this),
                            pages.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/p/${p.slug}`,
                                    className: l,
                                    children: p.title
                                }, p.id, false, {
                                    fileName: "[project]/src/components/site/Footer.tsx",
                                    lineNumber: 27,
                                    columnNumber: 29
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Footer.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: h,
                                children: "Contact"
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this),
                            s.contactEmail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `mailto:${s.contactEmail}`,
                                className: l,
                                children: s.contactEmail
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 31,
                                columnNumber: 30
                            }, this),
                            s.contactPhone && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `tel:${s.contactPhone.replace(/\s/g, "")}`,
                                className: l,
                                children: s.contactPhone
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 32,
                                columnNumber: 30
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-3 flex flex-wrap gap-2",
                                children: socials.map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: v,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "glass rounded-full px-3 py-1.5 text-xs font-medium capitalize text-white/75 transition hover:bg-white/15 hover:text-white",
                                        children: k
                                    }, k, false, {
                                        fileName: "[project]/src/components/site/Footer.tsx",
                                        lineNumber: 35,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Footer.tsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Footer.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/site/Footer.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-white/5 py-4 text-center text-xs text-white/35",
                children: [
                    "© ",
                    new Date().getFullYear(),
                    " ",
                    s.siteName
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/site/Footer.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/Footer.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/site/Img.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Img
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function Img({ src, alt = "", fit = "cover", kind = "poster", className = "", style, eager }) {
    const fallback = `/assets/${kind === "poster" ? "posters" : "banners"}/placeholder.svg`;
    const [failed, setFailed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const bad = failed === src || !src;
    return(// eslint-disable-next-line @next/next/no-img-element
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: bad ? fallback : src,
        alt: alt,
        loading: eager ? "eager" : "lazy",
        decoding: "async",
        draggable: false,
        onError: ()=>setFailed(src),
        className: className,
        style: {
            width: "100%",
            height: "100%",
            objectFit: fit,
            ...style
        }
    }, void 0, false, {
        fileName: "[project]/src/components/site/Img.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this));
}
}),
"[project]/src/components/site/Logo.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Logo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
;
;
function Logo({ settings, className = "" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: "/",
        className: `flex shrink-0 items-center ${className}`,
        "aria-label": settings.siteName,
        children: settings.logo ? // eslint-disable-next-line @next/next/no-img-element
        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: settings.logo,
            alt: settings.siteName,
            style: {
                height: settings.logoHeight,
                maxWidth: settings.logoMaxWidth,
                width: "auto",
                objectFit: "contain",
                objectPosition: "left center"
            }
        }, void 0, false, {
            fileName: "[project]/src/components/site/Logo.tsx",
            lineNumber: 9,
            columnNumber: 9
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "text-xl font-black tracking-wide accent-text",
            children: settings.siteName
        }, void 0, false, {
            fileName: "[project]/src/components/site/Logo.tsx",
            lineNumber: 15,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/site/Logo.tsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/site/Navbar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/queries.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/Logo.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$SearchBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/SearchBox.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/icons.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function Navbar({ db, trail, onMenu }) {
    const links = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["navbarCategories"])(db);
    const linkCls = (active)=>`relative whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors ${active ? "text-white" : "text-white/65 hover:text-white"}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "glass-dark sticky top-0 z-40 border-b border-white/5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "page-pad flex h-14 items-center gap-3 sm:h-16 sm:gap-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Logo$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        settings: db.settings
                    }, void 0, false, {
                        fileName: "[project]/src/components/site/Navbar.tsx",
                        lineNumber: 16,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "no-scrollbar ml-2 hidden min-w-0 flex-1 items-center gap-0.5 overflow-x-auto xl:flex",
                        "aria-label": "Primary",
                        children: links.map((c)=>{
                            const active = trail.includes(c.id);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/c/${c.slug}`,
                                className: linkCls(active),
                                children: [
                                    c.name,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `absolute inset-x-3 -bottom-0.5 h-0.5 rounded accent-bg transition-opacity ${active ? "opacity-100" : "opacity-0"}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/site/Navbar.tsx",
                                        lineNumber: 23,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, c.id, true, {
                                fileName: "[project]/src/components/site/Navbar.tsx",
                                lineNumber: 21,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/site/Navbar.tsx",
                        lineNumber: 17,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ml-auto flex items-center gap-2 xl:ml-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$SearchBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                db: db
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Navbar.tsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onMenu,
                                "aria-label": "Open menu",
                                className: "glass grid h-10 w-10 place-items-center rounded-full transition hover:bg-white/15",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MenuIcon"], {}, void 0, false, {
                                    fileName: "[project]/src/components/site/Navbar.tsx",
                                    lineNumber: 31,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/site/Navbar.tsx",
                                lineNumber: 30,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/site/Navbar.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/site/Navbar.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2.5 md:px-8 xl:hidden",
                "aria-label": "Primary mobile",
                children: links.map((c)=>{
                    const active = trail.includes(c.id);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: `/c/${c.slug}`,
                        className: `shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${active ? "accent-bg border-transparent text-white" : "border-white/10 bg-white/5 text-white/75 hover:bg-white/10"}`,
                        children: c.name
                    }, c.id, false, {
                        fileName: "[project]/src/components/site/Navbar.tsx",
                        lineNumber: 40,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/site/Navbar.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/Navbar.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/site/SearchBox.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SearchBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/queries.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/icons.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Img$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/Img.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function SearchBox({ db }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false); // mobile expanded
    const [focus, setFocus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const wrap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const input = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>q.trim().length < 1 ? [] : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["applyFilters"])(db.titles, {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["emptyFilters"],
            q,
            sort: "trending"
        }).slice(0, 7), [
        db.titles,
        q
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const h = (e)=>{
            if (!wrap.current?.contains(e.target)) {
                setFocus(false);
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", h);
        return ()=>document.removeEventListener("mousedown", h);
    }, []);
    const submit = ()=>{
        if (!q.trim()) return;
        setFocus(false);
        setOpen(false);
        router.push(`/search?q=${encodeURIComponent(q.trim())}`);
    };
    const reset = ()=>{
        setQ("");
        setFocus(false);
        setOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: wrap,
        className: open ? "absolute inset-x-0 top-0 z-50 flex h-14 items-center bg-[#0b0b10] px-4 sm:h-16 md:static md:z-auto md:h-auto md:bg-transparent md:p-0" : "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>{
                    setOpen(true);
                    setTimeout(()=>input.current?.focus(), 30);
                },
                "aria-label": "Search",
                className: `glass grid h-10 w-10 place-items-center rounded-full md:hidden ${open ? "hidden" : ""}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SearchIcon"], {}, void 0, false, {
                    fileName: "[project]/src/components/site/SearchBox.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/site/SearchBox.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: (e)=>{
                    e.preventDefault();
                    submit();
                },
                className: `${open ? "flex" : "hidden"} w-full items-center gap-2 rounded-full border border-white/10 bg-white/8 px-3.5 py-2 backdrop-blur transition focus-within:border-white/30 focus-within:bg-white/12 md:flex md:w-60 lg:w-72 xl:w-80`,
                role: "search",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SearchIcon"], {
                        className: "shrink-0 text-white/60",
                        width: 17,
                        height: 17
                    }, void 0, false, {
                        fileName: "[project]/src/components/site/SearchBox.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: input,
                        value: q,
                        onChange: (e)=>setQ(e.target.value),
                        onFocus: ()=>setFocus(true),
                        placeholder: "Search titles, cast, genres…",
                        className: "min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/40",
                        "aria-label": "Search titles"
                    }, void 0, false, {
                        fileName: "[project]/src/components/site/SearchBox.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    (q || open) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: reset,
                        "aria-label": "Clear",
                        className: "text-white/60 hover:text-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$icons$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CloseIcon"], {
                            width: 16,
                            height: 16
                        }, void 0, false, {
                            fileName: "[project]/src/components/site/SearchBox.tsx",
                            lineNumber: 59,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/site/SearchBox.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/site/SearchBox.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            focus && q.trim() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "glass-dark absolute left-0 right-0 top-full mt-2 max-h-[70vh] overflow-y-auto rounded-2xl border border-white/10 p-2 shadow-2xl md:left-auto md:right-0 md:w-[26rem]",
                style: open ? {
                    top: "calc(100% - 0.25rem)",
                    left: "1rem",
                    right: "1rem"
                } : undefined,
                children: results.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "px-3 py-6 text-center text-sm text-white/50",
                    children: [
                        "No results for “",
                        q,
                        "”"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/site/SearchBox.tsx",
                    lineNumber: 66,
                    columnNumber: 13
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        results.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: `/title/${t.id}`,
                                onClick: reset,
                                className: "flex items-center gap-3 rounded-xl p-2 transition hover:bg-white/10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-16 w-11 shrink-0 overflow-hidden rounded-md bg-white/5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Img$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            src: t.poster,
                                            alt: "",
                                            fit: t.posterFit
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/site/SearchBox.tsx",
                                            lineNumber: 71,
                                            columnNumber: 93
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/site/SearchBox.tsx",
                                        lineNumber: 71,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-sm font-semibold",
                                                children: t.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/site/SearchBox.tsx",
                                                lineNumber: 73,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "truncate text-xs text-white/55",
                                                children: [
                                                    t.year,
                                                    " · ",
                                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categoryName"])(db, t.sub || t.category),
                                                    " · ★ ",
                                                    t.rating.toFixed(1)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/site/SearchBox.tsx",
                                                lineNumber: 74,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/site/SearchBox.tsx",
                                        lineNumber: 72,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, t.id, true, {
                                fileName: "[project]/src/components/site/SearchBox.tsx",
                                lineNumber: 70,
                                columnNumber: 17
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: submit,
                            className: "mt-1 w-full rounded-xl py-2.5 text-center text-xs font-semibold accent-text hover:bg-white/5",
                            children: "See all results →"
                        }, void 0, false, {
                            fileName: "[project]/src/components/site/SearchBox.tsx",
                            lineNumber: 78,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/site/SearchBox.tsx",
                    lineNumber: 68,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/site/SearchBox.tsx",
                lineNumber: 64,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/SearchBox.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/site/SiteShell.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SiteShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/store.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/queries.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/Navbar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Drawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/Drawer.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/site/Footer.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
function SiteShell({ children }) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useDB"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])() || "/";
    const [drawerPath, setDrawerPath] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const drawerOpen = drawerPath === pathname; // auto-closes on navigation
    const isAdmin = pathname.startsWith("/admin");
    const theme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!db) return {
            accent: "#e50914",
            bg: "#0a0a0f",
            trail: []
        };
        let catId = "";
        const m = pathname.match(/^\/c\/([^/]+)/);
        if (m) catId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$queries$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["findCategory"])(db, decodeURIComponent(m[1]))?.id ?? "";
        const t = pathname.match(/^\/title\/([^/]+)/);
        if (t) {
            const title = db.titles.find((x)=>x.id === decodeURIComponent(t[1]));
            if (title) catId = title.sub || title.category;
        }
        const trail = catId ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["categoryTrail"])(db.categories, catId) : [];
        const cat = trail[trail.length - 1];
        return {
            accent: cat?.accentColor ?? db.settings.accentColor,
            bg: cat?.pageBgColor ?? db.settings.pageBgColor,
            trail: trail.map((c)=>c.id),
            catName: cat?.name
        };
    }, [
        db,
        pathname
    ]);
    // document title / favicon / meta description driven by settings
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!db) return;
        const s = db.settings;
        if (isAdmin) {
            document.title = `Admin • ${s.siteName}`;
        } else {
            const m = pathname.match(/^\/title\/([^/]+)/);
            const tt = m ? db.titles.find((x)=>x.id === decodeURIComponent(m[1])) : null;
            const pm = pathname.match(/^\/p\/([^/]+)/);
            const pg = pm ? db.pages.find((x)=>x.slug === decodeURIComponent(pm[1])) : null;
            document.title = tt ? `${tt.title} (${tt.year}) • ${s.siteName}` : pg ? `${pg.title} • ${s.siteName}` : theme.catName && pathname.startsWith("/c/") ? `${theme.catName} • ${s.siteName}` : s.seoTitle || s.siteName;
            let md = document.querySelector('meta[name="description"]');
            if (!md) {
                md = document.createElement("meta");
                md.setAttribute("name", "description");
                document.head.appendChild(md);
            }
            md.setAttribute("content", tt ? tt.description.slice(0, 160) : s.seoDescription);
        }
        if (s.favicon) {
            let l = document.querySelector('link[rel="icon"]');
            if (!l) {
                l = document.createElement("link");
                l.rel = "icon";
                document.head.appendChild(l);
            }
            if (l.getAttribute("href") !== s.favicon) l.setAttribute("href", s.favicon);
        }
    }, [
        db,
        pathname,
        isAdmin,
        theme.catName
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        window.scrollTo({
            top: 0
        });
    }, [
        pathname
    ]);
    if (isAdmin) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/site/SiteShell.tsx",
        lineNumber: 63,
        columnNumber: 23
    }, this);
    if (!db) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "site-bg grid place-items-center",
            "aria-busy": "true",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/assets/logo/logo.svg",
                alt: "Loading",
                className: "h-9 w-auto animate-pulse"
            }, void 0, false, {
                fileName: "[project]/src/components/site/SiteShell.tsx",
                lineNumber: 69,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/site/SiteShell.tsx",
            lineNumber: 67,
            columnNumber: 7
        }, this);
    }
    const style = {
        "--accent": theme.accent,
        "--bg": theme.bg,
        "--hero-h": db.settings.heroHeightVh
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "site-bg flex flex-col text-white",
        style: style,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "site-glow"
            }, void 0, false, {
                fileName: "[project]/src/components/site/SiteShell.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                db: db,
                trail: theme.trail,
                onMenu: ()=>setDrawerPath(pathname)
            }, void 0, false, {
                fileName: "[project]/src/components/site/SiteShell.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Drawer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                db: db,
                open: drawerOpen,
                onClose: ()=>setDrawerPath(null),
                trail: theme.trail
            }, void 0, false, {
                fileName: "[project]/src/components/site/SiteShell.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "relative z-10 flex-1",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/site/SiteShell.tsx",
                lineNumber: 85,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$site$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                db: db
            }, void 0, false, {
                fileName: "[project]/src/components/site/SiteShell.tsx",
                lineNumber: 86,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/SiteShell.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/site/icons.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ArrowDown",
    ()=>ArrowDown,
    "ArrowUp",
    ()=>ArrowUp,
    "BookmarkIcon",
    ()=>BookmarkIcon,
    "CheckIcon",
    ()=>CheckIcon,
    "ChevronDown",
    ()=>ChevronDown,
    "ChevronLeft",
    ()=>ChevronLeft,
    "ChevronRight",
    ()=>ChevronRight,
    "CloseIcon",
    ()=>CloseIcon,
    "CopyIcon",
    ()=>CopyIcon,
    "EditIcon",
    ()=>EditIcon,
    "ExternalIcon",
    ()=>ExternalIcon,
    "FilterIcon",
    ()=>FilterIcon,
    "HomeIcon",
    ()=>HomeIcon,
    "MenuIcon",
    ()=>MenuIcon,
    "PlayIcon",
    ()=>PlayIcon,
    "PlusIcon",
    ()=>PlusIcon,
    "SearchIcon",
    ()=>SearchIcon,
    "ShareIcon",
    ()=>ShareIcon,
    "StarIcon",
    ()=>StarIcon,
    "TrashIcon",
    ()=>TrashIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const base = (p)=>({
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
        ...p
    });
const MenuIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 6h18M3 12h18M3 18h18"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 6,
            columnNumber: 54
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 6,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
const SearchIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "7"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 7,
                columnNumber: 56
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m20 20-3.5-3.5"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 7,
                columnNumber: 88
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 7,
        columnNumber: 38
    }, ("TURBOPACK compile-time value", void 0));
const CloseIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M18 6 6 18M6 6l12 12"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 8,
            columnNumber: 55
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 8,
        columnNumber: 37
    }, ("TURBOPACK compile-time value", void 0));
const PlayIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base({
            fill: "currentColor",
            stroke: "none",
            ...p
        }),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 9,
            columnNumber: 99
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 9,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
const PlusIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 5v14M5 12h14"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 10,
            columnNumber: 54
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 10,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
const CheckIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m5 12 5 5L20 7"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 11,
            columnNumber: 55
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 11,
        columnNumber: 37
    }, ("TURBOPACK compile-time value", void 0));
const ShareIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "18",
                cy: "5",
                r: "3"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 12,
                columnNumber: 55
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "6",
                cy: "12",
                r: "3"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 12,
                columnNumber: 86
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "18",
                cy: "19",
                r: "3"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 12,
                columnNumber: 117
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 12,
                columnNumber: 149
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 12,
        columnNumber: 37
    }, ("TURBOPACK compile-time value", void 0));
const ChevronLeft = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m15 18-6-6 6-6"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 13,
            columnNumber: 57
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 13,
        columnNumber: 39
    }, ("TURBOPACK compile-time value", void 0));
const ChevronRight = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m9 18 6-6-6-6"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 14,
            columnNumber: 58
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 14,
        columnNumber: 40
    }, ("TURBOPACK compile-time value", void 0));
const ChevronDown = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m6 9 6 6 6-6"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 15,
            columnNumber: 57
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 15,
        columnNumber: 39
    }, ("TURBOPACK compile-time value", void 0));
const StarIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base({
            fill: "currentColor",
            stroke: "none",
            ...p
        }),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 16,
            columnNumber: 99
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 16,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
const ExternalIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M14 4h6v6M20 4 10 14M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 17,
            columnNumber: 58
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 17,
        columnNumber: 40
    }, ("TURBOPACK compile-time value", void 0));
const HomeIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9Z"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 18,
            columnNumber: 54
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 18,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
const BookmarkIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 19,
            columnNumber: 58
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 19,
        columnNumber: 40
    }, ("TURBOPACK compile-time value", void 0));
const FilterIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 5h18l-7 8v6l-4 2v-8L3 5Z"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 20,
            columnNumber: 56
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 20,
        columnNumber: 38
    }, ("TURBOPACK compile-time value", void 0));
const TrashIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 21,
            columnNumber: 55
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 21,
        columnNumber: 37
    }, ("TURBOPACK compile-time value", void 0));
const EditIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 22,
            columnNumber: 54
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 22,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
const CopyIcon = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "9",
                y: "9",
                width: "12",
                height: "12",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 23,
                columnNumber: 54
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"
            }, void 0, false, {
                fileName: "[project]/src/components/site/icons.tsx",
                lineNumber: 23,
                columnNumber: 104
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 23,
        columnNumber: 36
    }, ("TURBOPACK compile-time value", void 0));
const ArrowUp = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m12 19V5M5 12l7-7 7 7"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 24,
            columnNumber: 53
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 24,
        columnNumber: 35
    }, ("TURBOPACK compile-time value", void 0));
const ArrowDown = (p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        ...base(p),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 5v14M19 12l-7 7-7-7"
        }, void 0, false, {
            fileName: "[project]/src/components/site/icons.tsx",
            lineNumber: 25,
            columnNumber: 55
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/site/icons.tsx",
        lineNumber: 25,
        columnNumber: 37
    }, ("TURBOPACK compile-time value", void 0));
}),
"[project]/src/data/catalog.json.[json].cjs [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"categories\":[{\"id\":\"movies\",\"slug\":\"movies\",\"name\":\"Movies\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#ee2f3f\",\"pageBgColor\":\"#220c0e\",\"order\":0,\"description\":\"Browse all Movies\"},{\"id\":\"webseries\",\"slug\":\"webseries\",\"name\":\"Webseries\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#7f2fee\",\"pageBgColor\":\"#150c22\",\"order\":1,\"description\":\"Browse all Webseries\"},{\"id\":\"cartoons\",\"slug\":\"cartoons\",\"name\":\"Cartoons\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#ee952f\",\"pageBgColor\":\"#22180c\",\"order\":2,\"description\":\"Browse all Cartoons\"},{\"id\":\"cartoon-movies\",\"slug\":\"cartoon-movies\",\"name\":\"Cartoon Movies\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#2fceee\",\"pageBgColor\":\"#0c1e22\",\"order\":3,\"description\":\"Browse all Cartoon Movies\"},{\"id\":\"animation-movies\",\"slug\":\"animation-movies\",\"name\":\"Animation Movies\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#2feebe\",\"pageBgColor\":\"#0c221c\",\"order\":4,\"description\":\"Browse all Animation Movies\"},{\"id\":\"anime-movies\",\"slug\":\"anime-movies\",\"name\":\"Anime Movies\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#ee2f7f\",\"pageBgColor\":\"#220c15\",\"order\":5,\"description\":\"Browse all Anime Movies\"},{\"id\":\"anime-series\",\"slug\":\"anime-series\",\"name\":\"Anime Series\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#be2fee\",\"pageBgColor\":\"#1c0c22\",\"order\":6,\"description\":\"Browse all Anime Series\"},{\"id\":\"dramas\",\"slug\":\"dramas\",\"name\":\"Dramas\",\"parentId\":null,\"placement\":\"navbar\",\"accentColor\":\"#ee562f\",\"pageBgColor\":\"#22100c\",\"order\":7,\"description\":\"Browse all Dramas\"},{\"id\":\"documentaries\",\"slug\":\"documentaries\",\"name\":\"Documentaries\",\"parentId\":null,\"placement\":\"drawer\",\"accentColor\":\"#7fee2f\",\"pageBgColor\":\"#15220c\",\"order\":8,\"description\":\"Browse all Documentaries\"},{\"id\":\"hollywood\",\"slug\":\"hollywood\",\"name\":\"Hollywood\",\"parentId\":\"movies\",\"placement\":\"hidden\",\"accentColor\":\"#3482ef\",\"pageBgColor\":\"#0c1625\",\"order\":0,\"description\":\"Hollywood collection\"},{\"id\":\"bollywood\",\"slug\":\"bollywood\",\"name\":\"Bollywood\",\"parentId\":\"movies\",\"placement\":\"hidden\",\"accentColor\":\"#ef3491\",\"pageBgColor\":\"#250c18\",\"order\":1,\"description\":\"Bollywood collection\"},{\"id\":\"pollywood\",\"slug\":\"pollywood\",\"name\":\"Pollywood\",\"parentId\":\"movies\",\"placement\":\"hidden\",\"accentColor\":\"#efb734\",\"pageBgColor\":\"#251d0c\",\"order\":2,\"description\":\"Pollywood collection\"},{\"id\":\"lollywood\",\"slug\":\"lollywood\",\"name\":\"Lollywood\",\"parentId\":\"movies\",\"placement\":\"hidden\",\"accentColor\":\"#34ef91\",\"pageBgColor\":\"#0c2518\",\"order\":3,\"description\":\"Lollywood collection\"},{\"id\":\"korean-movies\",\"slug\":\"korean-movies\",\"name\":\"Korean Movies\",\"parentId\":\"movies\",\"placement\":\"hidden\",\"accentColor\":\"#b034ef\",\"pageBgColor\":\"#1c0c25\",\"order\":4,\"description\":\"Korean Movies collection\"},{\"id\":\"indian-webseries\",\"slug\":\"indian-webseries\",\"name\":\"Indian Webseries\",\"parentId\":\"webseries\",\"placement\":\"hidden\",\"accentColor\":\"#ef4d34\",\"pageBgColor\":\"#250f0c\",\"order\":5,\"description\":\"Indian Webseries collection\"},{\"id\":\"hollywood-webseries\",\"slug\":\"hollywood-webseries\",\"name\":\"Hollywood Webseries\",\"parentId\":\"webseries\",\"placement\":\"hidden\",\"accentColor\":\"#3444ef\",\"pageBgColor\":\"#0c0e25\",\"order\":6,\"description\":\"Hollywood Webseries collection\"},{\"id\":\"classic-cartoons\",\"slug\":\"classic-cartoons\",\"name\":\"Classic Cartoons\",\"parentId\":\"cartoons\",\"placement\":\"hidden\",\"accentColor\":\"#efc934\",\"pageBgColor\":\"#25200c\",\"order\":7,\"description\":\"Classic Cartoons collection\"},{\"id\":\"kids-cartoons\",\"slug\":\"kids-cartoons\",\"name\":\"Kids Cartoons\",\"parentId\":\"cartoons\",\"placement\":\"hidden\",\"accentColor\":\"#72ef34\",\"pageBgColor\":\"#14250c\",\"order\":8,\"description\":\"Kids Cartoons collection\"},{\"id\":\"family-cartoon-movies\",\"slug\":\"family-cartoon-movies\",\"name\":\"Family Cartoon Movies\",\"parentId\":\"cartoon-movies\",\"placement\":\"hidden\",\"accentColor\":\"#34cfef\",\"pageBgColor\":\"#0c2125\",\"order\":9,\"description\":\"Family Cartoon Movies collection\"},{\"id\":\"adventure-cartoon-movies\",\"slug\":\"adventure-cartoon-movies\",\"name\":\"Adventure Cartoon Movies\",\"parentId\":\"cartoon-movies\",\"placement\":\"hidden\",\"accentColor\":\"#34a1ef\",\"pageBgColor\":\"#0c1a25\",\"order\":10,\"description\":\"Adventure Cartoon Movies collection\"},{\"id\":\"3d-animation\",\"slug\":\"3d-animation\",\"name\":\"3D Animation\",\"parentId\":\"animation-movies\",\"placement\":\"hidden\",\"accentColor\":\"#34efcf\",\"pageBgColor\":\"#0c2521\",\"order\":11,\"description\":\"3D Animation collection\"},{\"id\":\"2d-animation\",\"slug\":\"2d-animation\",\"name\":\"2D Animation\",\"parentId\":\"animation-movies\",\"placement\":\"hidden\",\"accentColor\":\"#34ef44\",\"pageBgColor\":\"#0c250e\",\"order\":12,\"description\":\"2D Animation collection\"},{\"id\":\"shonen-anime-movies\",\"slug\":\"shonen-anime-movies\",\"name\":\"Shonen Anime Movies\",\"parentId\":\"anime-movies\",\"placement\":\"hidden\",\"accentColor\":\"#ef3463\",\"pageBgColor\":\"#250c12\",\"order\":13,\"description\":\"Shonen Anime Movies collection\"},{\"id\":\"fantasy-anime-movies\",\"slug\":\"fantasy-anime-movies\",\"name\":\"Fantasy Anime Movies\",\"parentId\":\"anime-movies\",\"placement\":\"hidden\",\"accentColor\":\"#ef34df\",\"pageBgColor\":\"#250c23\",\"order\":14,\"description\":\"Fantasy Anime Movies collection\"},{\"id\":\"shonen-series\",\"slug\":\"shonen-series\",\"name\":\"Shonen Series\",\"parentId\":\"anime-series\",\"placement\":\"hidden\",\"accentColor\":\"#a134ef\",\"pageBgColor\":\"#1a0c25\",\"order\":15,\"description\":\"Shonen Series collection\"},{\"id\":\"slice-of-life-series\",\"slug\":\"slice-of-life-series\",\"name\":\"Slice of Life Series\",\"parentId\":\"anime-series\",\"placement\":\"hidden\",\"accentColor\":\"#ef34b0\",\"pageBgColor\":\"#250c1c\",\"order\":16,\"description\":\"Slice of Life Series collection\"},{\"id\":\"pakistani-dramas\",\"slug\":\"pakistani-dramas\",\"name\":\"Pakistani Dramas\",\"parentId\":\"dramas\",\"placement\":\"hidden\",\"accentColor\":\"#34efb0\",\"pageBgColor\":\"#0c251c\",\"order\":17,\"description\":\"Pakistani Dramas collection\"},{\"id\":\"indian-dramas\",\"slug\":\"indian-dramas\",\"name\":\"Indian Dramas\",\"parentId\":\"dramas\",\"placement\":\"hidden\",\"accentColor\":\"#ef7834\",\"pageBgColor\":\"#25150c\",\"order\":18,\"description\":\"Indian Dramas collection\"},{\"id\":\"korean-dramas\",\"slug\":\"korean-dramas\",\"name\":\"Korean Dramas\",\"parentId\":\"dramas\",\"placement\":\"hidden\",\"accentColor\":\"#df34ef\",\"pageBgColor\":\"#230c25\",\"order\":19,\"description\":\"Korean Dramas collection\"},{\"id\":\"turkish-dramas\",\"slug\":\"turkish-dramas\",\"name\":\"Turkish Dramas\",\"parentId\":\"dramas\",\"placement\":\"hidden\",\"accentColor\":\"#ef3434\",\"pageBgColor\":\"#250c0c\",\"order\":20,\"description\":\"Turkish Dramas collection\"},{\"id\":\"nature-docs\",\"slug\":\"nature-docs\",\"name\":\"Nature Documentaries\",\"parentId\":\"documentaries\",\"placement\":\"hidden\",\"accentColor\":\"#34ef53\",\"pageBgColor\":\"#0c2510\",\"order\":21,\"description\":\"Nature Documentaries collection\"},{\"id\":\"true-crime-docs\",\"slug\":\"true-crime-docs\",\"name\":\"True Crime Docs\",\"parentId\":\"documentaries\",\"placement\":\"hidden\",\"accentColor\":\"#5334ef\",\"pageBgColor\":\"#100c25\",\"order\":22,\"description\":\"True Crime Docs collection\"}],\"titles\":[{\"id\":\"neon-horizon\",\"title\":\"Neon Horizon\",\"category\":\"movies\",\"sub\":\"hollywood\",\"subName\":\"Hollywood\",\"genres\":[\"Sci-Fi\",\"Action\"],\"year\":2021,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"English\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":8.9,\"duration\":\"1h 53m\",\"episodes\":\"\",\"releaseDate\":\"2021-08-26\",\"ageRating\":\"U/A 16+\",\"description\":\"A rogue pilot uncovers a corporate conspiracy hidden inside a floating megacity. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Olivia Carter\",\"Olivia Carter\",\"Hannah Novak\",\"James Bennett\"],\"director\":\"Sophie Mercer\",\"trending\":true,\"views\":34603},{\"id\":\"the-last-lighthouse\",\"title\":\"The Last Lighthouse\",\"category\":\"movies\",\"sub\":\"hollywood\",\"subName\":\"Hollywood\",\"genres\":[\"Thriller\",\"Mystery\"],\"year\":2024,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Urdu\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":7.6,\"duration\":\"2h 21m\",\"episodes\":\"\",\"releaseDate\":\"2024-03-09\",\"ageRating\":\"U/A 16+\",\"description\":\"A storm-bound keeper discovers his lighthouse has been signalling something far worse than ships. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Elena Sterling\",\"Marcus Quinn\",\"Hannah Novak\",\"Sophie Mercer\"],\"director\":\"Victor Reyes\",\"trending\":false,\"views\":30006},{\"id\":\"crimson-protocol\",\"title\":\"Crimson Protocol\",\"category\":\"movies\",\"sub\":\"hollywood\",\"subName\":\"Hollywood\",\"genres\":[\"Action\",\"Thriller\"],\"year\":2019,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Hindi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.3,\"duration\":\"1h 41m\",\"episodes\":\"\",\"releaseDate\":\"2019-02-26\",\"ageRating\":\"U/A 16+\",\"description\":\"A disgraced agent has 48 hours to stop a cyber-weapon from leaving Berlin. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"James Bennett\",\"Olivia Carter\",\"Marcus Quinn\",\"Elena Sterling\"],\"director\":\"Sophie Mercer\",\"trending\":false,\"views\":98241},{\"id\":\"echoes-of-atlas\",\"title\":\"Echoes of Atlas\",\"category\":\"movies\",\"sub\":\"hollywood\",\"subName\":\"Hollywood\",\"genres\":[\"Adventure\",\"Fantasy\"],\"year\":2022,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Urdu\",\"Dual Audio\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":7.4,\"duration\":\"1h 46m\",\"episodes\":\"\",\"releaseDate\":\"2022-01-16\",\"ageRating\":\"U/A 13+\",\"description\":\"Cartographers race to map a lost continent that only appears during eclipses. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Ethan Vance\",\"James Bennett\",\"Olivia Carter\",\"Hannah Novak\"],\"director\":\"Daniel Hughes\",\"trending\":true,\"views\":81196},{\"id\":\"dil-ki-dastaan\",\"title\":\"Dil Ki Dastaan\",\"category\":\"movies\",\"sub\":\"bollywood\",\"subName\":\"Bollywood\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2018,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Hindi\",\"Urdu\",\"Dual Audio\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":7,\"duration\":\"2h 23m\",\"episodes\":\"\",\"releaseDate\":\"2018-05-20\",\"ageRating\":\"U/A 13+\",\"description\":\"Two rival wedding planners in Jaipur discover their families share a hidden past. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Vikram Sharma\",\"Ananya Khanna\",\"Ananya Khanna\",\"Ananya Khanna\"],\"director\":\"Meera Malhotra\",\"trending\":true,\"views\":48208},{\"id\":\"sher-e-mumbai\",\"title\":\"Sher-e-Mumbai\",\"category\":\"movies\",\"sub\":\"bollywood\",\"subName\":\"Bollywood\",\"genres\":[\"Action\",\"Crime\"],\"year\":2019,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Hindi\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":6.3,\"duration\":\"2h 17m\",\"episodes\":\"\",\"releaseDate\":\"2019-02-02\",\"ageRating\":\"U/A 16+\",\"description\":\"A street-smart inspector takes on the syndicate that controls Mumbai's docks. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Aditya Singh\",\"Neha Rao\",\"Vikram Sharma\",\"Sanya Mehra\"],\"director\":\"Sanya Mehra\",\"trending\":false,\"views\":6377},{\"id\":\"monsoon-diaries\",\"title\":\"Monsoon Diaries\",\"category\":\"movies\",\"sub\":\"bollywood\",\"subName\":\"Bollywood\",\"genres\":[\"Romance\",\"Musical\"],\"year\":2022,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"Hindi\",\"Urdu\",\"Punjabi\",\"Dual Audio\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":7.4,\"duration\":\"1h 49m\",\"episodes\":\"\",\"releaseDate\":\"2022-01-04\",\"ageRating\":\"U/A 13+\",\"description\":\"Three friends, one rain-soaked road trip, and a love letter twenty years late. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Rohan Bhatia\",\"Rohan Bhatia\",\"Meera Malhotra\",\"Neha Rao\"],\"director\":\"Kabir Iyer\",\"trending\":true,\"views\":35724},{\"id\":\"chakravyuh-returns\",\"title\":\"Chakravyuh Returns\",\"category\":\"movies\",\"sub\":\"bollywood\",\"subName\":\"Bollywood\",\"genres\":[\"Action\",\"Drama\"],\"year\":2019,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"Hindi\",\"Punjabi\",\"English\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":7.9,\"duration\":\"2h 19m\",\"episodes\":\"\",\"releaseDate\":\"2019-10-25\",\"ageRating\":\"U/A 16+\",\"description\":\"A retired commando re-enters the fight to save his village from a ruthless builder. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Vikram Sharma\",\"Ananya Khanna\",\"Aditya Singh\",\"Kabir Iyer\"],\"director\":\"Meera Malhotra\",\"trending\":true,\"views\":83129},{\"id\":\"jatt-da-junoon\",\"title\":\"Jatt Da Junoon\",\"category\":\"movies\",\"sub\":\"pollywood\",\"subName\":\"Pollywood\",\"genres\":[\"Action\",\"Drama\"],\"year\":2022,\"quality\":[\"1080p\"],\"languages\":[\"Punjabi\",\"Hindi\",\"Dual Audio\"],\"language\":\"Punjabi\",\"status\":\"Released\",\"rating\":6.6,\"duration\":\"1h 41m\",\"episodes\":\"\",\"releaseDate\":\"2022-05-26\",\"ageRating\":\"U/A 16+\",\"description\":\"A fearless farmer's son takes on a land mafia to protect his village harvest. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Harjit Sidhu\",\"Harjit Sidhu\",\"Harjit Sidhu\",\"Jasleen Gill\"],\"director\":\"Balwinder Randhawa\",\"trending\":true,\"views\":95116},{\"id\":\"pind-di-mitti\",\"title\":\"Pind Di Mitti\",\"category\":\"movies\",\"sub\":\"pollywood\",\"subName\":\"Pollywood\",\"genres\":[\"Drama\",\"Family\"],\"year\":2022,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"Punjabi\",\"Hindi\",\"Dual Audio\"],\"language\":\"Punjabi\",\"status\":\"Released\",\"rating\":6.6,\"duration\":\"2h 29m\",\"episodes\":\"\",\"releaseDate\":\"2022-05-11\",\"ageRating\":\"U/A 13+\",\"description\":\"An NRI returns to his ancestral village and rediscovers what home truly means. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Harjit Sidhu\",\"Harjit Sidhu\",\"Harjit Sidhu\",\"Jasleen Gill\"],\"director\":\"Balwinder Randhawa\",\"trending\":false,\"views\":28364},{\"id\":\"ishq-punjab\",\"title\":\"Ishq Punjab\",\"category\":\"movies\",\"sub\":\"pollywood\",\"subName\":\"Pollywood\",\"genres\":[\"Romance\",\"Comedy\"],\"year\":2023,\"quality\":[\"1080p\"],\"languages\":[\"Punjabi\"],\"language\":\"Punjabi\",\"status\":\"Released\",\"rating\":8.3,\"duration\":\"2h 21m\",\"episodes\":\"\",\"releaseDate\":\"2023-06-24\",\"ageRating\":\"U/A 13+\",\"description\":\"A Canadian wedding crasher and a Ludhiana girl collide in a fast-talking romantic comedy. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Harjit Sidhu\",\"Balwinder Randhawa\",\"Gurpreet Brar\",\"Balwinder Randhawa\"],\"director\":\"Harjit Sidhu\",\"trending\":false,\"views\":93181},{\"id\":\"lahore-nights\",\"title\":\"Lahore Nights\",\"category\":\"movies\",\"sub\":\"lollywood\",\"subName\":\"Lollywood\",\"genres\":[\"Crime\",\"Thriller\"],\"year\":2020,\"quality\":[\"1080p\"],\"languages\":[\"Urdu\",\"Hindi\",\"Punjabi\"],\"language\":\"Urdu\",\"status\":\"Released\",\"rating\":6.4,\"duration\":\"2h 31m\",\"episodes\":\"\",\"releaseDate\":\"2020-07-16\",\"ageRating\":\"U/A 16+\",\"description\":\"A taxi driver witnesses a crime that pulls him through the secret side of Lahore. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Hira Qureshi\",\"Areeba Qureshi\",\"Ahsan Chaudhry\",\"Areeba Raza\"],\"director\":\"Sana Hashmi\",\"trending\":true,\"views\":97666},{\"id\":\"raah-e-wafa\",\"title\":\"Raah-e-Wafa\",\"category\":\"movies\",\"sub\":\"lollywood\",\"subName\":\"Lollywood\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2021,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"Urdu\",\"Punjabi\"],\"language\":\"Urdu\",\"status\":\"Released\",\"rating\":8.1,\"duration\":\"1h 44m\",\"episodes\":\"\",\"releaseDate\":\"2021-08-11\",\"ageRating\":\"U/A 13+\",\"description\":\"A poetic love story stretching from Karachi to the northern valleys. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Iqra Qureshi\",\"Mahnoor Hashmi\",\"Zain Siddiqui\",\"Zain Chaudhry\"],\"director\":\"Iqra Qureshi\",\"trending\":false,\"views\":22219},{\"id\":\"shehzada-express\",\"title\":\"Shehzada Express\",\"category\":\"movies\",\"sub\":\"lollywood\",\"subName\":\"Lollywood\",\"genres\":[\"Comedy\",\"Family\"],\"year\":2022,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Urdu\",\"Dual Audio\"],\"language\":\"Urdu\",\"status\":\"Released\",\"rating\":7.4,\"duration\":\"1h 52m\",\"episodes\":\"\",\"releaseDate\":\"2022-01-16\",\"ageRating\":\"U/A 13+\",\"description\":\"A chaotic train journey turns into a family's most unforgettable adventure. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Hamza Khan\",\"Zain Ansari\",\"Hira Raza\",\"Hira Hashmi\"],\"director\":\"Danish Siddiqui\",\"trending\":true,\"views\":61452},{\"id\":\"midnight-seoul\",\"title\":\"Midnight Seoul\",\"category\":\"movies\",\"sub\":\"korean-movies\",\"subName\":\"Korean Movies\",\"genres\":[\"Thriller\",\"Mystery\"],\"year\":2022,\"quality\":[\"1080p\"],\"languages\":[\"Urdu\",\"Dual Audio\"],\"language\":\"Korean\",\"status\":\"Released\",\"rating\":7.4,\"duration\":\"2h 11m\",\"episodes\":\"\",\"releaseDate\":\"2022-05-14\",\"ageRating\":\"U/A 16+\",\"description\":\"A night-shift detective follows a trail of vanishing subway passengers. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Hyun-woo Han\",\"Do-yoon Kang\",\"Yuna Jung\",\"Seo-yeon Lee\"],\"director\":\"Min-jun Choi\",\"trending\":true,\"views\":44996},{\"id\":\"blossom-letters\",\"title\":\"Blossom Letters\",\"category\":\"movies\",\"sub\":\"korean-movies\",\"subName\":\"Korean Movies\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2024,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Hindi\"],\"language\":\"Korean\",\"status\":\"Released\",\"rating\":6.8,\"duration\":\"1h 33m\",\"episodes\":\"\",\"releaseDate\":\"2024-03-06\",\"ageRating\":\"U/A 13+\",\"description\":\"Letters found in an old hanok bookstore connect two strangers across decades. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Ha-eun Kim\",\"Ji-ho Park\",\"Hyun-woo Han\",\"Soo-ah Yoon\"],\"director\":\"Hyun-woo Han\",\"trending\":false,\"views\":30758},{\"id\":\"iron-peninsula\",\"title\":\"Iron Peninsula\",\"category\":\"movies\",\"sub\":\"korean-movies\",\"subName\":\"Korean Movies\",\"genres\":[\"Action\",\"War\"],\"year\":2023,\"quality\":[\"1080p\"],\"languages\":[\"Urdu\",\"Hindi\"],\"language\":\"Korean\",\"status\":\"Released\",\"rating\":7.5,\"duration\":\"1h 31m\",\"episodes\":\"\",\"releaseDate\":\"2023-10-22\",\"ageRating\":\"U/A 16+\",\"description\":\"A special unit crosses the border on a mission that was never meant to succeed. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Hyun-woo Han\",\"Do-yoon Kang\",\"Ha-eun Kim\",\"Ha-eun Kim\"],\"director\":\"Min-jun Choi\",\"trending\":true,\"views\":98981},{\"id\":\"raja-ka-raaj\",\"title\":\"Raja Ka Raaj\",\"category\":\"webseries\",\"sub\":\"indian-webseries\",\"subName\":\"Indian Webseries\",\"genres\":[\"Crime\",\"Drama\"],\"year\":2023,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Hindi\",\"English\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":9.1,\"duration\":\"48m / ep\",\"episodes\":\"3 Seasons · 11 Episodes\",\"releaseDate\":\"2023-06-24\",\"ageRating\":\"U/A 16+\",\"description\":\"The rise and fall of a small-town political kingpin and the family that fuels him. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Kabir Iyer\",\"Vikram Sharma\",\"Ananya Khanna\",\"Aditya Singh\"],\"director\":\"Aditya Singh\",\"trending\":true,\"views\":10013},{\"id\":\"cyber-thana\",\"title\":\"Cyber Thana\",\"category\":\"webseries\",\"sub\":\"indian-webseries\",\"subName\":\"Indian Webseries\",\"genres\":[\"Crime\",\"Thriller\"],\"year\":2019,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Hindi\",\"Urdu\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":7.1,\"duration\":\"47m / ep\",\"episodes\":\"3 Seasons · 19 Episodes\",\"releaseDate\":\"2019-06-21\",\"ageRating\":\"U/A 16+\",\"description\":\"A cyber-cell in Pune hunts a hacker who leaks politicians' darkest secrets. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Aditya Singh\",\"Neha Rao\",\"Sanya Mehra\",\"Priya Kapoor\"],\"director\":\"Sanya Mehra\",\"trending\":false,\"views\":54137},{\"id\":\"startup-gully\",\"title\":\"Startup Gully\",\"category\":\"webseries\",\"sub\":\"indian-webseries\",\"subName\":\"Indian Webseries\",\"genres\":[\"Comedy\",\"Drama\"],\"year\":2026,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Hindi\",\"Punjabi\",\"English\",\"Dual Audio\"],\"language\":\"Hindi\",\"status\":\"Upcoming\",\"rating\":7.8,\"duration\":\"52m / ep\",\"episodes\":\"1 Season · 22 Episodes\",\"releaseDate\":\"2026-01-10\",\"ageRating\":\"U/A 13+\",\"description\":\"Four college friends launch a startup from a roadside tea stall. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Kabir Iyer\",\"Sanya Mehra\",\"Kabir Iyer\",\"Arjun Verma\"],\"director\":\"Ananya Khanna\",\"trending\":true,\"views\":12792},{\"id\":\"dark-meridian\",\"title\":\"Dark Meridian\",\"category\":\"webseries\",\"sub\":\"hollywood-webseries\",\"subName\":\"Hollywood Webseries\",\"genres\":[\"Sci-Fi\",\"Mystery\"],\"year\":2026,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"English\",\"Hindi\"],\"language\":\"English\",\"status\":\"Ongoing\",\"rating\":6.9,\"duration\":\"48m / ep\",\"episodes\":\"2 Seasons · 20 Episodes\",\"releaseDate\":\"2026-08-11\",\"ageRating\":\"U/A 16+\",\"description\":\"An Arctic research crew receives a signal that appears to come from their own future. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Olivia Carter\",\"Victor Reyes\",\"Daniel Hughes\",\"Maya Holloway\"],\"director\":\"James Bennett\",\"trending\":true,\"views\":53463},{\"id\":\"house-of-ashford\",\"title\":\"House of Ashford\",\"category\":\"webseries\",\"sub\":\"hollywood-webseries\",\"subName\":\"Hollywood Webseries\",\"genres\":[\"Drama\",\"Thriller\"],\"year\":2027,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\",\"Hindi\",\"Urdu\"],\"language\":\"English\",\"status\":\"Upcoming\",\"rating\":6.9,\"duration\":\"50m / ep\",\"episodes\":\"1 Season · 22 Episodes\",\"releaseDate\":\"2027-04-01\",\"ageRating\":\"U/A 16+\",\"description\":\"A dynasty of shipping tycoons fractures after the patriarch's will is read. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Hannah Novak\",\"Daniel Hughes\",\"Ethan Vance\",\"Olivia Carter\"],\"director\":\"Ethan Vance\",\"trending\":true,\"views\":98415},{\"id\":\"frontier-code\",\"title\":\"Frontier Code\",\"category\":\"webseries\",\"sub\":\"hollywood-webseries\",\"subName\":\"Hollywood Webseries\",\"genres\":[\"Action\",\"Adventure\"],\"year\":2024,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"English\",\"Punjabi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":8.4,\"duration\":\"54m / ep\",\"episodes\":\"1 Season · 18 Episodes\",\"releaseDate\":\"2024-07-22\",\"ageRating\":\"U/A 16+\",\"description\":\"Two marshals and one stolen algorithm cross a lawless digital frontier. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Hannah Novak\",\"Daniel Hughes\",\"Ethan Vance\",\"Victor Reyes\"],\"director\":\"Ethan Vance\",\"trending\":true,\"views\":28094},{\"id\":\"captain-whiskers\",\"title\":\"Captain Whiskers\",\"category\":\"cartoons\",\"sub\":\"classic-cartoons\",\"subName\":\"Classic Cartoons\",\"genres\":[\"Comedy\",\"Family\"],\"year\":2025,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Urdu\"],\"language\":\"English\",\"status\":\"Ongoing\",\"rating\":7.2,\"duration\":\"56m / ep\",\"episodes\":\"2 Seasons · 12 Episodes\",\"releaseDate\":\"2025-11-02\",\"ageRating\":\"U\",\"description\":\"A heroic cat and his clumsy crew protect Pawport harbor from mischievous seagulls. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Elena Sterling\",\"Hannah Novak\",\"Sophie Mercer\"],\"director\":\"Olivia Carter\",\"trending\":true,\"views\":71546},{\"id\":\"professor-pickle\",\"title\":\"Professor Pickle\",\"category\":\"cartoons\",\"sub\":\"classic-cartoons\",\"subName\":\"Classic Cartoons\",\"genres\":[\"Comedy\",\"Adventure\"],\"year\":2021,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\",\"Urdu\",\"Punjabi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":7.3,\"duration\":\"35m / ep\",\"episodes\":\"1 Season · 21 Episodes\",\"releaseDate\":\"2021-04-13\",\"ageRating\":\"U\",\"description\":\"A talking pickle and his inventor friend turn kitchen experiments into time travel. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Hannah Novak\",\"Maya Holloway\",\"Olivia Carter\"],\"director\":\"Elena Sterling\",\"trending\":true,\"views\":90075},{\"id\":\"turbo-turtles\",\"title\":\"Turbo Turtles\",\"category\":\"cartoons\",\"sub\":\"classic-cartoons\",\"subName\":\"Classic Cartoons\",\"genres\":[\"Action\",\"Comedy\"],\"year\":2019,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"English\",\"Hindi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.3,\"duration\":\"43m / ep\",\"episodes\":\"3 Seasons · 21 Episodes\",\"releaseDate\":\"2019-06-12\",\"ageRating\":\"U\",\"description\":\"Four speedy turtles race through the city to save the day, one shell-slide at a time. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Victor Reyes\",\"Maya Holloway\",\"Victor Reyes\"],\"director\":\"Elena Sterling\",\"trending\":false,\"views\":48633},{\"id\":\"rainbow-rangers\",\"title\":\"Rainbow Rangers\",\"category\":\"cartoons\",\"sub\":\"kids-cartoons\",\"subName\":\"Kids Cartoons\",\"genres\":[\"Family\",\"Adventure\"],\"year\":2025,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"English\"],\"language\":\"English\",\"status\":\"Ongoing\",\"rating\":9.2,\"duration\":\"58m / ep\",\"episodes\":\"2 Seasons · 21 Episodes\",\"releaseDate\":\"2025-11-08\",\"ageRating\":\"U\",\"description\":\"Seven colourful friends use teamwork and imagination to fix problems across Rainbow Valley. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Maya Holloway\",\"James Bennett\",\"Olivia Carter\"],\"director\":\"Daniel Hughes\",\"trending\":true,\"views\":47198},{\"id\":\"little-planet-pals\",\"title\":\"Little Planet Pals\",\"category\":\"cartoons\",\"sub\":\"kids-cartoons\",\"subName\":\"Kids Cartoons\",\"genres\":[\"Family\",\"Comedy\"],\"year\":2025,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"English\",\"Hindi\",\"Urdu\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.9,\"duration\":\"49m / ep\",\"episodes\":\"1 Season · 21 Episodes\",\"releaseDate\":\"2025-04-13\",\"ageRating\":\"U\",\"description\":\"Tiny aliens learn about Earth, friendship and snacks. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Maya Holloway\",\"James Bennett\",\"Victor Reyes\"],\"director\":\"Daniel Hughes\",\"trending\":true,\"views\":18439},{\"id\":\"baby-dino-club\",\"title\":\"Baby Dino Club\",\"category\":\"cartoons\",\"sub\":\"kids-cartoons\",\"subName\":\"Kids Cartoons\",\"genres\":[\"Family\",\"Comedy\"],\"year\":2026,\"quality\":[\"1080p\"],\"languages\":[\"English\"],\"language\":\"English\",\"status\":\"Ongoing\",\"rating\":9.3,\"duration\":\"56m / ep\",\"episodes\":\"2 Seasons · 20 Episodes\",\"releaseDate\":\"2026-08-14\",\"ageRating\":\"U\",\"description\":\"A hatchling club explores the prehistoric playground with songs and giggles. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Sophie Mercer\",\"Ethan Vance\",\"Sophie Mercer\"],\"director\":\"Marcus Quinn\",\"trending\":false,\"views\":41671},{\"id\":\"the-great-cookie-heist\",\"title\":\"The Great Cookie Heist\",\"category\":\"cartoon-movies\",\"sub\":\"family-cartoon-movies\",\"subName\":\"Family Cartoon Movies\",\"genres\":[\"Comedy\",\"Family\"],\"year\":2019,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"English\",\"Punjabi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":7.9,\"duration\":\"1h 29m\",\"episodes\":\"\",\"releaseDate\":\"2019-02-05\",\"ageRating\":\"U\",\"description\":\"A squad of kitchen toys plans the sweetest heist in bakery history. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Daniel Hughes\",\"Elena Sterling\",\"Ethan Vance\"],\"director\":\"Hannah Novak\",\"trending\":true,\"views\":95329},{\"id\":\"moonlight-zoo\",\"title\":\"Moonlight Zoo\",\"category\":\"cartoon-movies\",\"sub\":\"family-cartoon-movies\",\"subName\":\"Family Cartoon Movies\",\"genres\":[\"Family\",\"Fantasy\"],\"year\":2019,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Hindi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.3,\"duration\":\"2h 31m\",\"episodes\":\"\",\"releaseDate\":\"2019-10-22\",\"ageRating\":\"U\",\"description\":\"When the zoo closes, the animals throw a midnight carnival that humans must never see. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"James Bennett\",\"Olivia Carter\",\"Marcus Quinn\"],\"director\":\"Sophie Mercer\",\"trending\":true,\"views\":5641},{\"id\":\"penny-and-the-paper-dragon\",\"title\":\"Penny and the Paper Dragon\",\"category\":\"cartoon-movies\",\"sub\":\"family-cartoon-movies\",\"subName\":\"Family Cartoon Movies\",\"genres\":[\"Family\",\"Adventure\"],\"year\":2022,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"English\",\"Punjabi\",\"Dual Audio\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":8.2,\"duration\":\"2h 3m\",\"episodes\":\"\",\"releaseDate\":\"2022-09-06\",\"ageRating\":\"U\",\"description\":\"A girl's origami dragon comes alive and takes her on a journey through her own drawings. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Daniel Hughes\",\"Ethan Vance\",\"James Bennett\"],\"director\":\"Marcus Quinn\",\"trending\":false,\"views\":21788},{\"id\":\"treasure-of-tiny-island\",\"title\":\"Treasure of Tiny Island\",\"category\":\"cartoon-movies\",\"sub\":\"adventure-cartoon-movies\",\"subName\":\"Adventure Cartoon Movies\",\"genres\":[\"Adventure\",\"Family\"],\"year\":2021,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Punjabi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":8.1,\"duration\":\"1h 46m\",\"episodes\":\"\",\"releaseDate\":\"2021-04-04\",\"ageRating\":\"U\",\"description\":\"A pint-sized crew of pirates hunts for a treasure bigger than their island. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Sophie Mercer\",\"Elena Sterling\",\"Ethan Vance\"],\"director\":\"Hannah Novak\",\"trending\":true,\"views\":78771},{\"id\":\"rocket-rabbits\",\"title\":\"Rocket Rabbits\",\"category\":\"cartoon-movies\",\"sub\":\"adventure-cartoon-movies\",\"subName\":\"Adventure Cartoon Movies\",\"genres\":[\"Adventure\",\"Sci-Fi\"],\"year\":2027,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\",\"Punjabi\",\"Hindi\"],\"language\":\"English\",\"status\":\"Upcoming\",\"rating\":7.9,\"duration\":\"2h 25m\",\"episodes\":\"\",\"releaseDate\":\"2027-10-01\",\"ageRating\":\"U\",\"description\":\"Three rabbits launch a carrot-powered rocket to rescue their moon-bound grandma. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Marcus Quinn\",\"Hannah Novak\",\"James Bennett\"],\"director\":\"Olivia Carter\",\"trending\":true,\"views\":93785},{\"id\":\"jungle-beat\",\"title\":\"Jungle Beat\",\"category\":\"cartoon-movies\",\"sub\":\"adventure-cartoon-movies\",\"subName\":\"Adventure Cartoon Movies\",\"genres\":[\"Musical\",\"Adventure\"],\"year\":2025,\"quality\":[\"1080p\"],\"languages\":[\"English\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":9.3,\"duration\":\"2h 6m\",\"episodes\":\"\",\"releaseDate\":\"2025-12-12\",\"ageRating\":\"U\",\"description\":\"A shy drummer monkey unites the jungle with the rhythm of a lifetime. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Sophie Mercer\",\"Ethan Vance\",\"Sophie Mercer\"],\"director\":\"Marcus Quinn\",\"trending\":false,\"views\":57191},{\"id\":\"skybound-sparrow\",\"title\":\"Skybound Sparrow\",\"category\":\"animation-movies\",\"sub\":\"3d-animation\",\"subName\":\"3D Animation\",\"genres\":[\"Adventure\",\"Family\"],\"year\":2025,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"English\",\"Hindi\",\"Urdu\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.9,\"duration\":\"2h 34m\",\"episodes\":\"\",\"releaseDate\":\"2025-04-04\",\"ageRating\":\"U/A 7+\",\"description\":\"A small sparrow with big dreams attempts the longest migration ever flown. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Maya Holloway\",\"James Bennett\",\"Victor Reyes\"],\"director\":\"Daniel Hughes\",\"trending\":true,\"views\":96519},{\"id\":\"robot-orchard\",\"title\":\"Robot Orchard\",\"category\":\"animation-movies\",\"sub\":\"3d-animation\",\"subName\":\"3D Animation\",\"genres\":[\"Sci-Fi\",\"Family\"],\"year\":2023,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"English\",\"Hindi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.7,\"duration\":\"1h 33m\",\"episodes\":\"\",\"releaseDate\":\"2023-06-24\",\"ageRating\":\"U/A 7+\",\"description\":\"A lonely farm robot tends the last orchard on a dying planet. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Victor Reyes\",\"Daniel Hughes\",\"Ethan Vance\"],\"director\":\"Ethan Vance\",\"trending\":false,\"views\":35733},{\"id\":\"frost-kingdom-quest\",\"title\":\"Frost Kingdom Quest\",\"category\":\"animation-movies\",\"sub\":\"3d-animation\",\"subName\":\"3D Animation\",\"genres\":[\"Fantasy\",\"Adventure\"],\"year\":2026,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"English\",\"Hindi\"],\"language\":\"English\",\"status\":\"Upcoming\",\"rating\":8.8,\"duration\":\"2h 4m\",\"episodes\":\"\",\"releaseDate\":\"2026-07-19\",\"ageRating\":\"U/A 7+\",\"description\":\"A young ice-mage must thaw her kingdom's frozen heart before spring never returns. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Hannah Novak\",\"Maya Holloway\",\"Olivia Carter\"],\"director\":\"Elena Sterling\",\"trending\":true,\"views\":33914},{\"id\":\"paper-moon\",\"title\":\"Paper Moon\",\"category\":\"animation-movies\",\"sub\":\"2d-animation\",\"subName\":\"2D Animation\",\"genres\":[\"Fantasy\",\"Drama\"],\"year\":2023,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\",\"Urdu\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":7.5,\"duration\":\"1h 30m\",\"episodes\":\"\",\"releaseDate\":\"2023-06-03\",\"ageRating\":\"U/A 7+\",\"description\":\"A hand-drawn fable about a lamplighter who tries to rescue a fallen moon. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Marcus Quinn\",\"Marcus Quinn\",\"Hannah Novak\"],\"director\":\"Victor Reyes\",\"trending\":true,\"views\":73805},{\"id\":\"the-inkwell-detective\",\"title\":\"The Inkwell Detective\",\"category\":\"animation-movies\",\"sub\":\"2d-animation\",\"subName\":\"2D Animation\",\"genres\":[\"Mystery\",\"Comedy\"],\"year\":2021,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\",\"Hindi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.5,\"duration\":\"1h 45m\",\"episodes\":\"\",\"releaseDate\":\"2021-12-09\",\"ageRating\":\"U/A 7+\",\"description\":\"A cartoon detective solves crimes inside the pages of a forgotten sketchbook. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Hannah Novak\",\"Maya Holloway\",\"Victor Reyes\"],\"director\":\"Elena Sterling\",\"trending\":false,\"views\":59795},{\"id\":\"wind-painter\",\"title\":\"Wind Painter\",\"category\":\"animation-movies\",\"sub\":\"2d-animation\",\"subName\":\"2D Animation\",\"genres\":[\"Fantasy\",\"Adventure\"],\"year\":2027,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Hindi\",\"Punjabi\"],\"language\":\"English\",\"status\":\"Upcoming\",\"rating\":6.7,\"duration\":\"1h 31m\",\"episodes\":\"\",\"releaseDate\":\"2027-10-19\",\"ageRating\":\"U/A 7+\",\"description\":\"A boy discovers his brush can paint the wind and the storms that follow. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"James Bennett\",\"Victor Reyes\",\"Daniel Hughes\"],\"director\":\"James Bennett\",\"trending\":true,\"views\":59581},{\"id\":\"blade-of-daybreak\",\"title\":\"Blade of Daybreak\",\"category\":\"anime-movies\",\"sub\":\"shonen-anime-movies\",\"subName\":\"Shonen Anime Movies\",\"genres\":[\"Action\",\"Fantasy\"],\"year\":2019,\"quality\":[\"1080p\"],\"languages\":[\"Urdu\",\"English\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":7.1,\"duration\":\"1h 46m\",\"episodes\":\"\",\"releaseDate\":\"2019-10-25\",\"ageRating\":\"U/A 16+\",\"description\":\"A young swordsman faces the demon general who swallowed the sun. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Kaito Fujita\",\"Sakura Tanaka\",\"Aoi Kobayashi\",\"Yui Mori\"],\"director\":\"Aoi Kobayashi\",\"trending\":true,\"views\":28921},{\"id\":\"spirit-fist-final-arena\",\"title\":\"Spirit Fist: Final Arena\",\"category\":\"anime-movies\",\"sub\":\"shonen-anime-movies\",\"subName\":\"Shonen Anime Movies\",\"genres\":[\"Action\",\"Supernatural\"],\"year\":2020,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"English\",\"Urdu\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":8.8,\"duration\":\"2h 22m\",\"episodes\":\"\",\"releaseDate\":\"2020-07-25\",\"ageRating\":\"U/A 16+\",\"description\":\"The strongest fighters in three worlds gather for one last tournament. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Mio Nakamura\",\"Aoi Kobayashi\",\"Yui Mori\",\"Sora Ito\"],\"director\":\"Sakura Tanaka\",\"trending\":true,\"views\":60482},{\"id\":\"celestial-hunters-rebirth\",\"title\":\"Celestial Hunters: Rebirth\",\"category\":\"anime-movies\",\"sub\":\"shonen-anime-movies\",\"subName\":\"Shonen Anime Movies\",\"genres\":[\"Action\",\"Sci-Fi\"],\"year\":2022,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Urdu\",\"Dual Audio\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":7.4,\"duration\":\"2h 33m\",\"episodes\":\"\",\"releaseDate\":\"2022-09-21\",\"ageRating\":\"U/A 16+\",\"description\":\"Star-hunters race to stop a dying galaxy from collapsing into a singularity. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Sora Ito\",\"Kaito Fujita\",\"Aoi Kobayashi\",\"Yui Mori\"],\"director\":\"Haruto Hayashi\",\"trending\":false,\"views\":9668},{\"id\":\"garden-of-floating-stars\",\"title\":\"Garden of Floating Stars\",\"category\":\"anime-movies\",\"sub\":\"fantasy-anime-movies\",\"subName\":\"Fantasy Anime Movies\",\"genres\":[\"Fantasy\",\"Romance\"],\"year\":2027,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Urdu\"],\"language\":\"Japanese\",\"status\":\"Upcoming\",\"rating\":7.7,\"duration\":\"2h 7m\",\"episodes\":\"\",\"releaseDate\":\"2027-04-01\",\"ageRating\":\"U/A 13+\",\"description\":\"A florist and a star-keeper fall in love in a garden that drifts above the clouds. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Aoi Kobayashi\",\"Kaito Fujita\",\"Aoi Kobayashi\",\"Mio Nakamura\"],\"director\":\"Haruto Hayashi\",\"trending\":true,\"views\":46367},{\"id\":\"whisper-of-the-fox-shrine\",\"title\":\"Whisper of the Fox Shrine\",\"category\":\"anime-movies\",\"sub\":\"fantasy-anime-movies\",\"subName\":\"Fantasy Anime Movies\",\"genres\":[\"Fantasy\",\"Supernatural\"],\"year\":2019,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Urdu\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":7.1,\"duration\":\"2h 12m\",\"episodes\":\"\",\"releaseDate\":\"2019-06-21\",\"ageRating\":\"U/A 13+\",\"description\":\"A shrine maiden strikes a bargain with a nine-tailed fox to save her village. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Kaito Fujita\",\"Sakura Tanaka\",\"Aoi Kobayashi\",\"Mio Nakamura\"],\"director\":\"Aoi Kobayashi\",\"trending\":false,\"views\":75497},{\"id\":\"tidewalker\",\"title\":\"Tidewalker\",\"category\":\"anime-movies\",\"sub\":\"fantasy-anime-movies\",\"subName\":\"Fantasy Anime Movies\",\"genres\":[\"Fantasy\",\"Adventure\"],\"year\":2021,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Urdu\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":7.3,\"duration\":\"1h 38m\",\"episodes\":\"\",\"releaseDate\":\"2021-08-14\",\"ageRating\":\"U/A 13+\",\"description\":\"A girl who can walk on the sea follows the tide to a drowned empire. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Mio Nakamura\",\"Sakura Tanaka\",\"Sakura Tanaka\",\"Aoi Kobayashi\"],\"director\":\"Aoi Kobayashi\",\"trending\":false,\"views\":63763},{\"id\":\"dragon-ember-academy\",\"title\":\"Dragon Ember Academy\",\"category\":\"anime-series\",\"sub\":\"shonen-series\",\"subName\":\"Shonen Series\",\"genres\":[\"Action\",\"Fantasy\"],\"year\":2025,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Hindi\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":6.9,\"duration\":\"52m / ep\",\"episodes\":\"3 Seasons · 18 Episodes\",\"releaseDate\":\"2025-12-27\",\"ageRating\":\"U/A 16+\",\"description\":\"Students with dragon-fire bloodlines train to defend the realm from the ash legion. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Sakura Tanaka\",\"Ren Sato\",\"Sora Ito\",\"Mio Nakamura\"],\"director\":\"Sora Ito\",\"trending\":true,\"views\":96967},{\"id\":\"zero-gravity-fist\",\"title\":\"Zero Gravity Fist\",\"category\":\"anime-series\",\"sub\":\"shonen-series\",\"subName\":\"Shonen Series\",\"genres\":[\"Action\",\"Sci-Fi\"],\"year\":2019,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"English\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":8.7,\"duration\":\"54m / ep\",\"episodes\":\"3 Seasons · 23 Episodes\",\"releaseDate\":\"2019-06-27\",\"ageRating\":\"U/A 16+\",\"description\":\"In zero-g colonies, street fighters use momentum to climb the galactic leagues. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Kaito Fujita\",\"Aoi Kobayashi\",\"Yui Mori\",\"Ren Sato\"],\"director\":\"Sakura Tanaka\",\"trending\":false,\"views\":52569},{\"id\":\"phantom-ronin\",\"title\":\"Phantom Ronin\",\"category\":\"anime-series\",\"sub\":\"shonen-series\",\"subName\":\"Shonen Series\",\"genres\":[\"Action\",\"Supernatural\"],\"year\":2027,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"Hindi\",\"Punjabi\"],\"language\":\"Japanese\",\"status\":\"Upcoming\",\"rating\":6.9,\"duration\":\"55m / ep\",\"episodes\":\"1 Season · 18 Episodes\",\"releaseDate\":\"2027-04-01\",\"ageRating\":\"U/A 16+\",\"description\":\"A wandering swordsman bound to a ghost blade hunts demons across feudal Japan. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Sakura Tanaka\",\"Ren Sato\",\"Ren Sato\",\"Aoi Kobayashi\"],\"director\":\"Sora Ito\",\"trending\":true,\"views\":9695},{\"id\":\"cafe-at-the-end-of-spring\",\"title\":\"Cafe at the End of Spring\",\"category\":\"anime-series\",\"sub\":\"slice-of-life-series\",\"subName\":\"Slice of Life Series\",\"genres\":[\"Slice of Life\",\"Romance\"],\"year\":2026,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\",\"Punjabi\",\"Dual Audio\"],\"language\":\"Japanese\",\"status\":\"Upcoming\",\"rating\":9,\"duration\":\"50m / ep\",\"episodes\":\"1 Season · 18 Episodes\",\"releaseDate\":\"2026-01-10\",\"ageRating\":\"U/A 13+\",\"description\":\"A tiny cafe, a quiet barista and the regulars who change his life. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Sora Ito\",\"Haruto Hayashi\",\"Mio Nakamura\",\"Haruto Hayashi\"],\"director\":\"Kaito Fujita\",\"trending\":true,\"views\":57940},{\"id\":\"tuesday-club\",\"title\":\"Tuesday Club\",\"category\":\"anime-series\",\"sub\":\"slice-of-life-series\",\"subName\":\"Slice of Life Series\",\"genres\":[\"Slice of Life\",\"Comedy\"],\"year\":2025,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Punjabi\"],\"language\":\"Japanese\",\"status\":\"Released\",\"rating\":8.5,\"duration\":\"58m / ep\",\"episodes\":\"3 Seasons · 11 Episodes\",\"releaseDate\":\"2025-12-27\",\"ageRating\":\"U/A 13+\",\"description\":\"Five misfit students start a club whose only rule is to meet every Tuesday. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Sakura Tanaka\",\"Sora Ito\",\"Haruto Hayashi\",\"Sora Ito\"],\"director\":\"Ren Sato\",\"trending\":false,\"views\":71823},{\"id\":\"seaside-notebook\",\"title\":\"Seaside Notebook\",\"category\":\"anime-series\",\"sub\":\"slice-of-life-series\",\"subName\":\"Slice of Life Series\",\"genres\":[\"Slice of Life\",\"Drama\"],\"year\":2026,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"Urdu\"],\"language\":\"Japanese\",\"status\":\"Ongoing\",\"rating\":7.7,\"duration\":\"40m / ep\",\"episodes\":\"2 Seasons · 23 Episodes\",\"releaseDate\":\"2026-08-11\",\"ageRating\":\"U/A 13+\",\"description\":\"A transfer student records the small wonders of a sleepy fishing town. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Aoi Kobayashi\",\"Kaito Fujita\",\"Sakura Tanaka\",\"Aoi Kobayashi\"],\"director\":\"Haruto Hayashi\",\"trending\":false,\"views\":93255},{\"id\":\"saaya-e-dil\",\"title\":\"Saaya-e-Dil\",\"category\":\"dramas\",\"sub\":\"pakistani-dramas\",\"subName\":\"Pakistani Dramas\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2018,\"quality\":[\"1080p\"],\"languages\":[\"Urdu\",\"English\",\"Punjabi\",\"Dual Audio\"],\"language\":\"Urdu\",\"status\":\"Released\",\"rating\":8.6,\"duration\":\"56m / ep\",\"episodes\":\"1 Season · 14 Episodes\",\"releaseDate\":\"2018-01-16\",\"ageRating\":\"U/A 13+\",\"description\":\"A reluctant marriage of convenience slowly turns into an unbreakable bond. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Danish Ansari\",\"Mahnoor Raza\",\"Iqra Hashmi\",\"Hamza Siddiqui\"],\"director\":\"Iqra Malik\",\"trending\":true,\"views\":67296},{\"id\":\"mera-aangan-soona\",\"title\":\"Mera Aangan Soona\",\"category\":\"dramas\",\"sub\":\"pakistani-dramas\",\"subName\":\"Pakistani Dramas\",\"genres\":[\"Family\",\"Drama\"],\"year\":2025,\"quality\":[\"1080p\"],\"languages\":[\"Urdu\",\"English\",\"Dual Audio\"],\"language\":\"Urdu\",\"status\":\"Ongoing\",\"rating\":9,\"duration\":\"51m / ep\",\"episodes\":\"2 Seasons · 22 Episodes\",\"releaseDate\":\"2025-05-11\",\"ageRating\":\"U/A 13+\",\"description\":\"Three generations under one roof face a secret that threatens to divide them. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Danish Khan\",\"Ahsan Siddiqui\",\"Sana Hashmi\",\"Bilal Ansari\"],\"director\":\"Zain Ansari\",\"trending\":false,\"views\":19116},{\"id\":\"bandish\",\"title\":\"Bandish\",\"category\":\"dramas\",\"sub\":\"pakistani-dramas\",\"subName\":\"Pakistani Dramas\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2025,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"Urdu\",\"Hindi\"],\"language\":\"Urdu\",\"status\":\"Ongoing\",\"rating\":6.8,\"duration\":\"45m / ep\",\"episodes\":\"2 Seasons · 24 Episodes\",\"releaseDate\":\"2025-11-11\",\"ageRating\":\"U/A 13+\",\"description\":\"Two childhood friends are separated by class and reunited by fate. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Mahnoor Malik\",\"Danish Chaudhry\",\"Ahsan Chaudhry\",\"Areeba Raza\"],\"director\":\"Bilal Khan\",\"trending\":false,\"views\":55910},{\"id\":\"gul-e-rana\",\"title\":\"Gul-e-Rana\",\"category\":\"dramas\",\"sub\":\"pakistani-dramas\",\"subName\":\"Pakistani Dramas\",\"genres\":[\"Drama\",\"Mystery\"],\"year\":2022,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Urdu\",\"Punjabi\",\"Dual Audio\"],\"language\":\"Urdu\",\"status\":\"Released\",\"rating\":8.2,\"duration\":\"43m / ep\",\"episodes\":\"3 Seasons · 21 Episodes\",\"releaseDate\":\"2022-09-09\",\"ageRating\":\"U/A 16+\",\"description\":\"A young teacher in a small town uncovers the truth behind a decades-old disappearance. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Zain Chaudhry\",\"Danish Khan\",\"Ahsan Ansari\",\"Bilal Siddiqui\"],\"director\":\"Bilal Chaudhry\",\"trending\":false,\"views\":86308},{\"id\":\"ghar-ki-roshni\",\"title\":\"Ghar Ki Roshni\",\"category\":\"dramas\",\"sub\":\"indian-dramas\",\"subName\":\"Indian Dramas\",\"genres\":[\"Family\",\"Drama\"],\"year\":2024,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"Hindi\",\"English\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":9.2,\"duration\":\"37m / ep\",\"episodes\":\"3 Seasons · 15 Episodes\",\"releaseDate\":\"2024-03-12\",\"ageRating\":\"U/A 13+\",\"description\":\"A daughter-in-law holds a fractured joint family together against all odds. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Priya Kapoor\",\"Kabir Iyer\",\"Sanya Mehra\",\"Kabir Iyer\"],\"director\":\"Arjun Verma\",\"trending\":true,\"views\":9502},{\"id\":\"rishton-ka-safar\",\"title\":\"Rishton Ka Safar\",\"category\":\"dramas\",\"sub\":\"indian-dramas\",\"subName\":\"Indian Dramas\",\"genres\":[\"Family\",\"Drama\"],\"year\":2021,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"Hindi\",\"English\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":8.9,\"duration\":\"50m / ep\",\"episodes\":\"3 Seasons · 14 Episodes\",\"releaseDate\":\"2021-12-27\",\"ageRating\":\"U/A 13+\",\"description\":\"A journey through love, loss and the relationships that define us. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Meera Malhotra\",\"Sanya Mehra\",\"Priya Kapoor\",\"Rohan Bhatia\"],\"director\":\"Ananya Khanna\",\"trending\":false,\"views\":38115},{\"id\":\"mehendi-wali-kahani\",\"title\":\"Mehendi Wali Kahani\",\"category\":\"dramas\",\"sub\":\"indian-dramas\",\"subName\":\"Indian Dramas\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2018,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"Hindi\",\"Dual Audio\"],\"language\":\"Hindi\",\"status\":\"Released\",\"rating\":6.2,\"duration\":\"49m / ep\",\"episodes\":\"3 Seasons · 15 Episodes\",\"releaseDate\":\"2018-09-03\",\"ageRating\":\"U/A 13+\",\"description\":\"A mehendi artist's designs unlock a love story spanning two cities. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Rohan Bhatia\",\"Meera Malhotra\",\"Arjun Verma\",\"Meera Malhotra\"],\"director\":\"Priya Kapoor\",\"trending\":false,\"views\":72664},{\"id\":\"moonlit-palace\",\"title\":\"Moonlit Palace\",\"category\":\"dramas\",\"sub\":\"korean-dramas\",\"subName\":\"Korean Dramas\",\"genres\":[\"Historical\",\"Romance\"],\"year\":2025,\"quality\":[\"1080p\"],\"languages\":[\"Urdu\",\"Dual Audio\"],\"language\":\"Korean\",\"status\":\"Ongoing\",\"rating\":7.4,\"duration\":\"56m / ep\",\"episodes\":\"2 Seasons · 15 Episodes\",\"releaseDate\":\"2025-05-14\",\"ageRating\":\"U/A 13+\",\"description\":\"A court physician and a hidden prince defy palace politics under the moonlit sky. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Hyun-woo Han\",\"Do-yoon Kang\",\"Ha-eun Kim\",\"Yuna Jung\"],\"director\":\"Min-jun Choi\",\"trending\":true,\"views\":84196},{\"id\":\"seoul-rookies\",\"title\":\"Seoul Rookies\",\"category\":\"dramas\",\"sub\":\"korean-dramas\",\"subName\":\"Korean Dramas\",\"genres\":[\"Drama\",\"Comedy\"],\"year\":2024,\"quality\":[\"1080p\"],\"languages\":[\"Punjabi\"],\"language\":\"Korean\",\"status\":\"Released\",\"rating\":8.4,\"duration\":\"51m / ep\",\"episodes\":\"3 Seasons · 15 Episodes\",\"releaseDate\":\"2024-03-27\",\"ageRating\":\"U/A 13+\",\"description\":\"Five interns survive office politics, deadlines and unexpected romance. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Ha-eun Kim\",\"Hyun-woo Han\",\"Do-yoon Kang\",\"Min-jun Choi\"],\"director\":\"Ji-ho Park\",\"trending\":false,\"views\":8366},{\"id\":\"snowfall-promise\",\"title\":\"Snowfall Promise\",\"category\":\"dramas\",\"sub\":\"korean-dramas\",\"subName\":\"Korean Dramas\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2025,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"Urdu\",\"Punjabi\"],\"language\":\"Korean\",\"status\":\"Released\",\"rating\":7.7,\"duration\":\"50m / ep\",\"episodes\":\"1 Season · 8 Episodes\",\"releaseDate\":\"2025-04-04\",\"ageRating\":\"U/A 13+\",\"description\":\"A promise made during a first snowfall brings two souls together a decade later. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Yuna Jung\",\"Do-yoon Kang\",\"Ha-eun Kim\",\"Yuna Jung\"],\"director\":\"Min-jun Choi\",\"trending\":true,\"views\":41215},{\"id\":\"bosphorus-secrets\",\"title\":\"Bosphorus Secrets\",\"category\":\"dramas\",\"sub\":\"turkish-dramas\",\"subName\":\"Turkish Dramas\",\"genres\":[\"Drama\",\"Mystery\"],\"year\":2020,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"Hindi\"],\"language\":\"Turkish\",\"status\":\"Released\",\"rating\":6.4,\"duration\":\"35m / ep\",\"episodes\":\"3 Seasons · 24 Episodes\",\"releaseDate\":\"2020-03-27\",\"ageRating\":\"U/A 16+\",\"description\":\"An architect inherits a waterfront mansion and the secrets buried in its walls. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Elif Kaya\",\"Elif Kaya\",\"Mert Arslan\",\"Defne Polat\"],\"director\":\"Defne Polat\",\"trending\":true,\"views\":68650},{\"id\":\"golden-anatolia\",\"title\":\"Golden Anatolia\",\"category\":\"dramas\",\"sub\":\"turkish-dramas\",\"subName\":\"Turkish Dramas\",\"genres\":[\"Drama\",\"Historical\"],\"year\":2026,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"Punjabi\",\"English\",\"Dual Audio\"],\"language\":\"Turkish\",\"status\":\"Upcoming\",\"rating\":8.2,\"duration\":\"50m / ep\",\"episodes\":\"1 Season · 16 Episodes\",\"releaseDate\":\"2026-01-01\",\"ageRating\":\"U/A 13+\",\"description\":\"A sweeping saga of two families across the changing landscapes of Anatolia. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Kerem Demir\",\"Mert Arslan\",\"Emre Aydin\",\"Kerem Demir\"],\"director\":\"Kerem Demir\",\"trending\":true,\"views\":40540},{\"id\":\"fire-and-silk\",\"title\":\"Fire & Silk\",\"category\":\"dramas\",\"sub\":\"turkish-dramas\",\"subName\":\"Turkish Dramas\",\"genres\":[\"Romance\",\"Drama\"],\"year\":2026,\"quality\":[\"720p\",\"1080p\",\"4K\"],\"languages\":[\"Urdu\"],\"language\":\"Turkish\",\"status\":\"Ongoing\",\"rating\":7.5,\"duration\":\"38m / ep\",\"episodes\":\"2 Seasons · 24 Episodes\",\"releaseDate\":\"2026-02-20\",\"ageRating\":\"U/A 13+\",\"description\":\"A silk merchant's daughter and a rebel jeweller are bound by a dangerous love. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Mert Arslan\",\"Burak Sahin\",\"Selin Celik\",\"Defne Polat\"],\"director\":\"Emre Aydin\",\"trending\":false,\"views\":82653},{\"id\":\"planet-pulse\",\"title\":\"Planet Pulse\",\"category\":\"documentaries\",\"sub\":\"nature-docs\",\"subName\":\"Nature Documentaries\",\"genres\":[\"Documentary\",\"Adventure\"],\"year\":2026,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\"],\"language\":\"English\",\"status\":\"Ongoing\",\"rating\":8.9,\"duration\":\"35m / ep\",\"episodes\":\"2 Seasons · 11 Episodes\",\"releaseDate\":\"2026-08-08\",\"ageRating\":\"U/A 13+\",\"description\":\"A cinematic journey through the rhythms that keep our planet alive. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Hannah Novak\",\"Maya Holloway\",\"Olivia Carter\",\"Marcus Quinn\"],\"director\":\"Elena Sterling\",\"trending\":true,\"views\":58875},{\"id\":\"deep-blue-frontier\",\"title\":\"Deep Blue Frontier\",\"category\":\"documentaries\",\"sub\":\"nature-docs\",\"subName\":\"Nature Documentaries\",\"genres\":[\"Documentary\",\"Adventure\"],\"year\":2022,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Urdu\",\"Dual Audio\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":9,\"duration\":\"46m / ep\",\"episodes\":\"1 Season · 11 Episodes\",\"releaseDate\":\"2022-01-13\",\"ageRating\":\"U/A 13+\",\"description\":\"Explorers descend into the unmapped trenches of the deep ocean. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Ethan Vance\",\"James Bennett\",\"Olivia Carter\",\"Marcus Quinn\"],\"director\":\"Daniel Hughes\",\"trending\":true,\"views\":6036},{\"id\":\"wild-highlands\",\"title\":\"Wild Highlands\",\"category\":\"documentaries\",\"sub\":\"nature-docs\",\"subName\":\"Nature Documentaries\",\"genres\":[\"Documentary\"],\"year\":2026,\"quality\":[\"1080p\",\"4K\"],\"languages\":[\"English\",\"Hindi\",\"Urdu\"],\"language\":\"English\",\"status\":\"Upcoming\",\"rating\":6.8,\"duration\":\"59m / ep\",\"episodes\":\"1 Season · 8 Episodes\",\"releaseDate\":\"2026-07-19\",\"ageRating\":\"U/A 13+\",\"description\":\"A year in the life of the mountain wildlife that thrives above the clouds. Every episode deepens the mystery, the emotion and the stakes.\",\"cast\":[\"Hannah Novak\",\"Daniel Hughes\",\"Ethan Vance\",\"Olivia Carter\"],\"director\":\"Ethan Vance\",\"trending\":true,\"views\":29374},{\"id\":\"cold-case-files-harbor\",\"title\":\"Cold Case Files: Harbor\",\"category\":\"documentaries\",\"sub\":\"true-crime-docs\",\"subName\":\"True Crime Docs\",\"genres\":[\"Documentary\",\"Crime\"],\"year\":2023,\"quality\":[\"1080p\"],\"languages\":[\"English\",\"Urdu\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":7.5,\"duration\":\"1h 56m\",\"episodes\":\"\",\"releaseDate\":\"2023-02-08\",\"ageRating\":\"U/A 16+\",\"description\":\"Investigators reopen a thirty-year-old harbor disappearance. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"James Bennett\",\"Victor Reyes\",\"Maya Holloway\",\"Olivia Carter\"],\"director\":\"James Bennett\",\"trending\":true,\"views\":12181},{\"id\":\"the-vanishing-bridge\",\"title\":\"The Vanishing Bridge\",\"category\":\"documentaries\",\"sub\":\"true-crime-docs\",\"subName\":\"True Crime Docs\",\"genres\":[\"Documentary\",\"Mystery\"],\"year\":2020,\"quality\":[\"480p\",\"720p\",\"1080p\"],\"languages\":[\"English\",\"Hindi\",\"Punjabi\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":6.4,\"duration\":\"2h 7m\",\"episodes\":\"\",\"releaseDate\":\"2020-07-13\",\"ageRating\":\"U/A 16+\",\"description\":\"Witnesses recount the night an entire bridge crew vanished. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Olivia Carter\",\"Olivia Carter\",\"Marcus Quinn\",\"Elena Sterling\"],\"director\":\"Sophie Mercer\",\"trending\":true,\"views\":60042},{\"id\":\"inside-the-heist\",\"title\":\"Inside the Heist\",\"category\":\"documentaries\",\"sub\":\"true-crime-docs\",\"subName\":\"True Crime Docs\",\"genres\":[\"Documentary\",\"Crime\"],\"year\":2025,\"quality\":[\"720p\",\"1080p\"],\"languages\":[\"English\"],\"language\":\"English\",\"status\":\"Released\",\"rating\":9.3,\"duration\":\"1h 55m\",\"episodes\":\"\",\"releaseDate\":\"2025-04-16\",\"ageRating\":\"U/A 16+\",\"description\":\"The masterminds, the plan and the aftermath of a record-breaking robbery. A visually rich story told with heart, humour and unforgettable moments.\",\"cast\":[\"Hannah Novak\",\"Daniel Hughes\",\"Elena Sterling\",\"Ethan Vance\"],\"director\":\"Ethan Vance\",\"trending\":true,\"views\":45655}]}");
}),
"[project]/src/lib/queries.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyFilters",
    ()=>applyFilters,
    "byOrder",
    ()=>byOrder,
    "categoryName",
    ()=>categoryName,
    "childrenOf",
    ()=>childrenOf,
    "descendantIds",
    ()=>descendantIds,
    "drawerCategories",
    ()=>drawerCategories,
    "emptyFilters",
    ()=>emptyFilters,
    "fallbackSlides",
    ()=>fallbackSlides,
    "findCategory",
    ()=>findCategory,
    "mainCategories",
    ()=>mainCategories,
    "navbarCategories",
    ()=>navbarCategories,
    "relatedTitles",
    ()=>relatedTitles,
    "slidesFor",
    ()=>slidesFor,
    "titlesInCategory",
    ()=>titlesInCategory
]);
const byOrder = (a, b)=>a.order - b.order;
const mainCategories = (db)=>db.categories.filter((c)=>!c.parentId).sort(byOrder);
const childrenOf = (db, id)=>db.categories.filter((c)=>c.parentId === id).sort(byOrder);
const navbarCategories = (db)=>mainCategories(db).filter((c)=>c.placement === "navbar" || c.placement === "both");
const drawerCategories = (db)=>mainCategories(db).filter((c)=>c.placement !== "hidden");
const findCategory = (db, slugOrId)=>db.categories.find((c)=>c.slug === slugOrId || c.id === slugOrId);
const categoryName = (db, id)=>db.categories.find((c)=>c.id === id)?.name ?? "";
function descendantIds(db, id) {
    const ids = new Set([
        id
    ]);
    let grew = true;
    while(grew){
        grew = false;
        for (const c of db.categories)if (c.parentId && ids.has(c.parentId) && !ids.has(c.id)) {
            ids.add(c.id);
            grew = true;
        }
    }
    return ids;
}
function titlesInCategory(db, cat) {
    const ids = descendantIds(db, cat.id);
    return db.titles.filter((t)=>ids.has(t.category) || ids.has(t.sub));
}
const emptyFilters = {
    year: "",
    genre: "",
    quality: "",
    language: "",
    status: "",
    sort: "latest"
};
function applyFilters(list, f) {
    const q = f.q?.trim().toLowerCase();
    const out = list.filter((t)=>(!f.year || String(t.year) === f.year) && (!f.genre || t.genres.includes(f.genre)) && (!f.quality || t.quality.includes(f.quality)) && (!f.language || t.languages.includes(f.language)) && (!f.status || t.status === f.status) && (!q || [
            t.title,
            t.description,
            t.cast.join(" "),
            t.genres.join(" "),
            t.director,
            t.language
        ].join(" ").toLowerCase().includes(q)));
    const sorters = {
        latest: (a, b)=>(b.releaseDate || "").localeCompare(a.releaseDate || ""),
        trending: (a, b)=>b.views - a.views,
        rating: (a, b)=>b.rating - a.rating
    };
    return [
        ...out
    ].sort(sorters[f.sort]);
}
function slidesFor(db, target) {
    return db.slides.filter((s)=>s.target === target && s.active).sort(byOrder);
}
function fallbackSlides(titles, target) {
    return [
        ...titles
    ].sort((a, b)=>Number(b.trending) - Number(a.trending) || b.views - a.views).slice(0, 4).map((t, i)=>({
            id: `auto_${t.id}`,
            target,
            title: t.title,
            description: t.description,
            image: t.banner,
            fit: "cover",
            heightVh: 0,
            tag: i === 0 ? "Featured" : "Trending",
            rating: t.rating,
            duration: t.episodes || t.duration,
            year: t.year,
            quality: t.quality.includes("4K") ? "4K" : "HD",
            ageRating: t.ageRating,
            genres: t.genres,
            titleId: t.id,
            actionLabel: "Watch",
            actionUrl: "",
            active: true,
            order: i
        }));
}
function relatedTitles(db, t, n = 12) {
    return db.titles.filter((x)=>x.id !== t.id).map((x)=>({
            x,
            score: (x.sub && x.sub === t.sub ? 4 : 0) + (x.category === t.category ? 2 : 0) + x.genres.filter((g)=>t.genres.includes(g)).length
        })).filter((r)=>r.score > 0).sort((a, b)=>b.score - a.score || b.x.rating - a.x.rating).slice(0, n).map((r)=>r.x);
}
}),
"[project]/src/lib/seed.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DB_VERSION",
    ()=>DB_VERSION,
    "buildSeed",
    ()=>buildSeed,
    "defaultFilters",
    ()=>defaultFilters,
    "defaultSettings",
    ()=>defaultSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalog.json.[json].cjs [app-ssr] (ecmascript)");
;
const DB_VERSION = 1;
const defaultSettings = {
    siteName: "CineVerse",
    tagline: "Worldwide entertainment & media discovery",
    logo: "/assets/logo/logo.svg",
    logoHeight: 34,
    logoMaxWidth: 190,
    favicon: "/assets/icons/favicon.svg",
    contactEmail: "hello@cineverse.example",
    contactPhone: "+1 (555) 010-2030",
    social: {
        facebook: "https://facebook.com",
        twitter: "https://x.com",
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
        telegram: "https://t.me"
    },
    footerText: "© CineVerse. All titles shown are fictional demo content. Discover movies, series, anime, cartoons & dramas from around the world.",
    seoTitle: "CineVerse — Movies, Webseries, Anime, Cartoons & Dramas",
    seoDescription: "Discover trending movies, webseries, cartoons, anime and dramas from Hollywood, Bollywood, Pollywood, Lollywood and beyond.",
    accentColor: "#e50914",
    pageBgColor: "#0a0a0f",
    posterFit: "cover",
    posterAspect: "2/3",
    heroHeightVh: 82,
    heroFit: "cover",
    heroInterval: 3500
};
const defaultFilters = {
    years: Array.from({
        length: 19
    }, (_, i)=>String(2027 - i)),
    genres: [
        "Action",
        "Adventure",
        "Comedy",
        "Crime",
        "Documentary",
        "Drama",
        "Family",
        "Fantasy",
        "Historical",
        "Horror",
        "Musical",
        "Mystery",
        "Romance",
        "Sci-Fi",
        "Slice of Life",
        "Supernatural",
        "Thriller",
        "War"
    ],
    qualities: [
        "480p",
        "720p",
        "1080p",
        "4K"
    ],
    languages: [
        "Hindi",
        "Urdu",
        "Punjabi",
        "English",
        "Dual Audio"
    ],
    statuses: [
        "Released",
        "Ongoing",
        "Upcoming"
    ],
    ageRatings: [
        "U",
        "U/A 7+",
        "U/A 13+",
        "U/A 16+",
        "A"
    ]
};
function buildTitle(r, i) {
    const id = r.id;
    return {
        id,
        title: r.title,
        category: r.category,
        sub: r.sub,
        genres: r.genres,
        year: r.year,
        quality: r.quality,
        languages: r.languages,
        language: r.language,
        status: r.status,
        rating: r.rating,
        duration: r.duration,
        episodes: r.episodes,
        releaseDate: r.releaseDate,
        ageRating: r.ageRating,
        description: r.description,
        cast: r.cast,
        director: r.director,
        poster: `/assets/posters/${id}.svg`,
        banner: `/assets/banners/${id}.svg`,
        gallery: [
            `/assets/gallery/${id}-1.svg`,
            `/assets/gallery/${id}-2.svg`
        ],
        videos: [
            {
                id: `v_${id}`,
                label: "Official Trailer",
                url: "https://www.w3schools.com/html/mov_bbb.mp4"
            }
        ],
        links: [
            {
                id: `l1_${id}`,
                label: "Watch Now",
                url: `https://example.com/watch/${id}`
            },
            {
                id: `l2_${id}`,
                label: "Mirror 1",
                url: `https://example.com/mirror1/${id}`
            },
            ...r.quality.includes("720p") ? [
                {
                    id: `l3_${id}`,
                    label: "720p Download",
                    url: `https://example.com/dl/${id}-720p`
                }
            ] : [],
            ...r.quality.includes("1080p") ? [
                {
                    id: `l4_${id}`,
                    label: "1080p Download",
                    url: `https://example.com/dl/${id}-1080p`
                }
            ] : []
        ],
        trending: r.trending,
        views: r.views,
        posterFit: "cover",
        createdAt: new Date(Date.UTC(2025, 0, 1) + i * 86400000 * 3).toISOString()
    };
}
function buildSlides(titles, cats) {
    const slides = [];
    const mk = (t, target, tag, order)=>({
            id: `s_${target}_${t.id}`,
            target,
            title: t.title,
            description: t.description,
            image: t.banner,
            fit: "cover",
            heightVh: 0,
            tag,
            rating: t.rating,
            duration: t.episodes || t.duration,
            year: t.year,
            quality: t.quality.includes("4K") ? "4K" : "HD",
            ageRating: t.ageRating,
            genres: t.genres,
            titleId: t.id,
            actionLabel: "Watch",
            actionUrl: "",
            active: true,
            order
        });
    const homePicks = [
        "neon-horizon",
        "sher-e-mumbai",
        "dragon-ember-academy",
        "saaya-e-dil",
        "dark-meridian",
        "moonlight-zoo"
    ];
    homePicks.forEach((id, i)=>{
        const t = titles.find((x)=>x.id === id);
        if (t) slides.push(mk(t, "home", i === 0 ? "#1 Trending" : t.status === "Upcoming" ? "Upcoming" : "Trending Now", i));
    });
    cats.filter((c)=>!c.parentId).forEach((c)=>{
        const pool = titles.filter((t)=>t.category === c.id).sort((a, b)=>Number(b.trending) - Number(a.trending) || b.views - a.views).slice(0, 3);
        pool.forEach((t, i)=>slides.push(mk(t, c.id, i === 0 ? "Featured" : t.status === "Upcoming" ? "Upcoming" : "Trending", i)));
    });
    return slides;
}
const page = (o, order)=>({
        id: `p_${o.slug}`,
        banner: "/assets/banners/neon-horizon.svg",
        bannerFit: "cover",
        showInDrawer: true,
        showInFooter: true,
        order,
        ...o
    });
function buildPages() {
    return [
        page({
            slug: "about-us",
            title: "About Us",
            banner: "/assets/banners/planet-pulse.svg",
            content: "<h2>Welcome to CineVerse</h2><p>CineVerse is a worldwide entertainment discovery platform covering movies, webseries, cartoons, anime and dramas from Hollywood, Bollywood, Pollywood, Lollywood and beyond.</p><p>Everything you see here — categories, colors, slides, titles and pages — is fully manageable from the hidden admin panel.</p>"
        }, 0),
        page({
            slug: "contact",
            title: "Contact",
            banner: "/assets/banners/midnight-seoul.svg",
            content: "<h2>Get in touch</h2><p>Have a request or feedback? Reach us using the email and phone listed in the footer, or through our social channels.</p>",
            showInDrawer: true
        }, 1),
        page({
            slug: "privacy-policy",
            title: "Privacy Policy",
            banner: "/assets/banners/the-last-lighthouse.svg",
            content: "<h2>Privacy Policy</h2><p>We respect your privacy. This demo stores your watchlist locally in your browser and does not send personal data to any server.</p><ul><li>No tracking cookies</li><li>No account required</li><li>Local watchlist only</li></ul>",
            showInDrawer: false
        }, 2),
        page({
            slug: "dmca",
            title: "DMCA",
            banner: "/assets/banners/crimson-protocol.svg",
            content: "<h2>DMCA Notice</h2><p>All titles in this demo are fictional. If you believe content infringes your copyright, please contact us with the details and we will respond promptly.</p>",
            showInDrawer: false
        }, 3),
        page({
            slug: "upcoming-schedule",
            title: "Upcoming Schedule",
            banner: "/assets/banners/dark-meridian.svg",
            content: "<h2>Upcoming Schedule</h2><p>Stay tuned for the next wave of releases. Use the <strong>Upcoming</strong> status filter in any category to see what's coming soon.</p><ul><li>New Hollywood sci-fi premieres</li><li>Fresh Pakistani &amp; Indian drama seasons</li><li>Anime season launches</li></ul>",
            showInFooter: false
        }, 4),
        page({
            slug: "announcements",
            title: "Announcements",
            banner: "/assets/banners/dragon-ember-academy.svg",
            content: "<h2>Latest Announcements</h2><p>We just launched a brand-new look with category-based color themes. Explore every category to see the background and glow change!</p>",
            showInFooter: false
        }, 5)
    ];
}
function buildSeed() {
    const categories = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].categories;
    const titles = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].titles.map(buildTitle);
    return {
        version: DB_VERSION,
        settings: structuredClone(defaultSettings),
        filters: structuredClone(defaultFilters),
        categories,
        titles,
        slides: buildSlides(titles, categories),
        pages: buildPages()
    };
}
}),
"[project]/src/lib/services/dataService.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STORAGE_KEY",
    ()=>STORAGE_KEY,
    "dataService",
    ()=>dataService
]);
/**
 * Data service layer.
 * The UI only talks to the `DataService` interface. The default implementation persists
 * the whole database as structured JSON in localStorage. To move to Supabase / Firebase /
 * a REST API later, implement `DataService` (load / save / reset) and export it as `dataService`.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seed.ts [app-ssr] (ecmascript)");
;
const KEY = "cineverse_db_v1";
function normalize(raw) {
    const seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSeed"])();
    return {
        version: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DB_VERSION"],
        settings: {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultSettings"],
            ...raw.settings ?? {},
            social: {
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultSettings"].social,
                ...raw.settings?.social ?? {}
            }
        },
        filters: {
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["defaultFilters"],
            ...raw.filters ?? {}
        },
        categories: raw.categories ?? seed.categories,
        titles: raw.titles ?? seed.titles,
        slides: raw.slides ?? seed.slides,
        pages: raw.pages ?? seed.pages
    };
}
class LocalStorageService {
    async load() {
        try {
            const txt = localStorage.getItem(KEY);
            if (txt) return normalize(JSON.parse(txt));
        } catch  {
        /* corrupted -> reseed */ }
        const seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSeed"])();
        try {
            localStorage.setItem(KEY, JSON.stringify(seed));
        } catch  {
        /* ignore */ }
        return seed;
    }
    async save(db) {
        localStorage.setItem(KEY, JSON.stringify(db)); // may throw QuotaExceededError -> handled by caller
    }
    async reset() {
        const seed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seed$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildSeed"])();
        localStorage.setItem(KEY, JSON.stringify(seed));
        return seed;
    }
    exportJSON(db) {
        return JSON.stringify({
            ...db,
            exportedAt: new Date().toISOString()
        }, null, 2);
    }
    importJSON(json) {
        const data = JSON.parse(json);
        if (!data || typeof data !== "object" || !Array.isArray(data.titles) || !Array.isArray(data.categories)) {
            throw new Error("Invalid backup file: missing titles or categories.");
        }
        return normalize(data);
    }
}
const dataService = new LocalStorageService();
const STORAGE_KEY = KEY;
}),
"[project]/src/lib/store.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "commit",
    ()=>commit,
    "getDB",
    ()=>getDB,
    "move",
    ()=>move,
    "remove",
    ()=>remove,
    "replaceDB",
    ()=>replaceDB,
    "resetDB",
    ()=>resetDB,
    "upsert",
    ()=>upsert,
    "useDB",
    ()=>useDB,
    "useWatchlist",
    ()=>useWatchlist
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$dataService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/dataService.ts [app-ssr] (ecmascript)");
"use client";
;
;
let state = null;
let started = false;
const listeners = new Set();
const emit = ()=>listeners.forEach((l)=>l());
async function start() {
    if (started) return;
    started = true;
    state = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$dataService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dataService"].load();
    emit();
    window.addEventListener("storage", async (e)=>{
        if (e.key === __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$dataService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["STORAGE_KEY"]) {
            state = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$dataService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dataService"].load();
            emit();
        }
    });
}
function subscribe(l) {
    listeners.add(l);
    start();
    return ()=>listeners.delete(l);
}
function useDB() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(subscribe, ()=>state, ()=>null);
}
async function commit(updater) {
    if (!state) return;
    const prev = state;
    state = updater(prev);
    emit();
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$dataService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dataService"].save(state);
    } catch (e) {
        state = prev;
        emit();
        throw new Error("Storage is full — could not save. Use smaller images/videos, or paste a URL instead of uploading.");
    }
}
async function replaceDB(db) {
    const prev = state;
    state = db;
    emit();
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$dataService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dataService"].save(db);
    } catch  {
        state = prev;
        emit();
        throw new Error("Backup is too large for browser storage.");
    }
}
async function resetDB() {
    state = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$dataService$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dataService"].reset();
    emit();
}
function getDB() {
    return state;
}
function upsert(key, item) {
    return commit((db)=>{
        const list = db[key];
        const exists = list.some((x)=>x.id === item.id);
        const next = exists ? list.map((x)=>x.id === item.id ? item : x) : [
            ...list,
            item
        ];
        return {
            ...db,
            [key]: next
        };
    });
}
function remove(key, id) {
    return commit((db)=>{
        const next = {
            ...db,
            [key]: db[key].filter((x)=>x.id !== id)
        };
        if (key === "categories") {
            // cascade: remove children, detach titles
            const ids = new Set([
                id
            ]);
            let grew = true;
            while(grew){
                grew = false;
                for (const c of next.categories)if (c.parentId && ids.has(c.parentId) && !ids.has(c.id)) {
                    ids.add(c.id);
                    grew = true;
                }
            }
            next.categories = next.categories.filter((c)=>!ids.has(c.id));
            next.slides = next.slides.filter((s)=>!ids.has(s.target));
            next.titles = next.titles.map((t)=>({
                    ...t,
                    category: ids.has(t.category) ? "" : t.category,
                    sub: ids.has(t.sub) ? "" : t.sub
                }));
        }
        return next;
    });
}
function move(key, orderedIds, id, dir) {
    const i = orderedIds.indexOf(id);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= orderedIds.length) return Promise.resolve();
    const ids = [
        ...orderedIds
    ];
    [ids[i], ids[j]] = [
        ids[j],
        ids[i]
    ];
    return commit((db)=>({
            ...db,
            [key]: db[key].map((x)=>ids.includes(x.id) ? {
                    ...x,
                    order: ids.indexOf(x.id)
                } : x)
        }));
}
/* ---------- watchlist (per-browser) ---------- */ const WL = "cineverse_watchlist";
let wl = null;
const wlListeners = new Set();
const EMPTY = [];
function readWL() {
    if (wl) return wl;
    try {
        wl = JSON.parse(localStorage.getItem(WL) || "[]");
    } catch  {
        wl = [];
    }
    return wl;
}
function useWatchlist() {
    const list = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])((l)=>{
        wlListeners.add(l);
        return ()=>wlListeners.delete(l);
    }, readWL, ()=>EMPTY);
    const toggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id)=>{
        const cur = readWL();
        wl = cur.includes(id) ? cur.filter((x)=>x !== id) : [
            ...cur,
            id
        ];
        try {
            localStorage.setItem(WL, JSON.stringify(wl));
        } catch  {}
        wlListeners.forEach((l)=>l());
    }, []);
    return {
        list,
        toggle
    };
}
}),
"[project]/src/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categoryTrail",
    ()=>categoryTrail,
    "cx",
    ()=>cx,
    "downloadFile",
    ()=>downloadFile,
    "embedInfo",
    ()=>embedInfo,
    "fmtViews",
    ()=>fmtViews,
    "isExternal",
    ()=>isExternal,
    "qualityBadge",
    ()=>qualityBadge,
    "readFileAsDataURL",
    ()=>readFileAsDataURL,
    "readImageFile",
    ()=>readImageFile,
    "sanitizeHtml",
    ()=>sanitizeHtml,
    "slugify",
    ()=>slugify,
    "titleCategoryId",
    ()=>titleCategoryId,
    "uid",
    ()=>uid,
    "uniqueSlug",
    ()=>uniqueSlug
]);
const uid = (p = "id")=>`${p}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
const slugify = (s)=>s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
function uniqueSlug(base, taken) {
    let s = slugify(base) || "item";
    let n = 2;
    const orig = s;
    while(taken.includes(s))s = `${orig}-${n++}`;
    return s;
}
const cx = (...a)=>a.filter(Boolean).join(" ");
function sanitizeHtml(html) {
    return html.replace(/<\s*(script|style|iframe\s+srcdoc|object|embed|link|meta)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "").replace(/<\s*(script|style|object|embed|link|meta)[^>]*\/?>/gi, "").replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1="#"');
}
function qualityBadge(q) {
    if (q.includes("4K")) return "4K";
    if (q.includes("1080p") || q.includes("720p")) return "HD";
    return q[0] ? "SD" : "";
}
function embedInfo(url) {
    const u = url.trim();
    const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
    if (yt) return {
        kind: "iframe",
        src: `https://www.youtube.com/embed/${yt[1]}`
    };
    const vm = u.match(/vimeo\.com\/(\d+)/);
    if (vm) return {
        kind: "iframe",
        src: `https://player.vimeo.com/video/${vm[1]}`
    };
    if (u.startsWith("data:video") || u.startsWith("blob:") || /\.(mp4|webm|ogg|mov|m4v)(\?|$)/i.test(u) || u.startsWith("/")) return {
        kind: "video",
        src: u
    };
    return {
        kind: "iframe",
        src: u
    };
}
const isExternal = (u)=>/^https?:\/\//i.test(u);
function categoryTrail(cats, id) {
    const out = [];
    let cur = cats.find((c)=>c.id === id);
    while(cur){
        out.unshift(cur);
        cur = cur.parentId ? cats.find((c)=>c.id === cur.parentId) : undefined;
    }
    return out;
}
function titleCategoryId(t) {
    return t.sub || t.category;
}
const fmtViews = (n)=>n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : String(n);
function readFileAsDataURL(file) {
    return new Promise((res, rej)=>{
        const fr = new FileReader();
        fr.onload = ()=>res(String(fr.result));
        fr.onerror = ()=>rej(fr.error);
        fr.readAsDataURL(file);
    });
}
async function readImageFile(file, maxW = 1920) {
    if (file.type === "image/svg+xml" || file.type === "image/gif") return readFileAsDataURL(file);
    const src = await readFileAsDataURL(file);
    return new Promise((res)=>{
        const img = new Image();
        img.onload = ()=>{
            const scale = Math.min(1, maxW / img.width);
            const c = document.createElement("canvas");
            c.width = Math.round(img.width * scale);
            c.height = Math.round(img.height * scale);
            const ctx = c.getContext("2d");
            if (!ctx) return res(src);
            ctx.drawImage(img, 0, 0, c.width, c.height);
            const png = file.type === "image/png" && file.size < 250_000;
            res(c.toDataURL(png ? "image/png" : "image/jpeg", 0.82));
        };
        img.onerror = ()=>res(src);
        img.src = src;
    });
}
function downloadFile(name, text, type = "application/json") {
    const blob = new Blob([
        text
    ], {
        type
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__201fu8bgt19qt._.js.map