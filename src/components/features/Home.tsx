import React, { useState } from "react";
import {
  FaArrowRight,
  FaBolt,
  FaChevronDown,
  FaCode,
  FaFileExcel,
  FaLayerGroup,
  FaPlay,
  FaShareAlt,
  FaSignInAlt,
  FaSlidersH,
  FaStar,
  FaSyncAlt,
} from "react-icons/fa";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";

export const Home: React.FC = () => {
  const { setActiveTab } = useAppState();
  const { currentUser } = useAuth();

  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "// System initialized. Gateway node: gw-v4.production.io",
    "// Bi-directional cell mapping status: ACTIVE",
    "// Select an automated trigger on the left to fire a live simulation stream...",
  ]);
  const [isSimulating, setIsSimulating] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const runSimulation = async (type: "excel" | "restock" | "webhook") => {
    if (isSimulating) return;
    setIsSimulating(type);

    const logsMap = {
      excel: [
        "📡 CONNECT_REQ ➔ Handshaking with Microsoft Excel Online API cluster...",
        "🔐 OAUTH_VERIFY ➔ Access token validated securely via encrypted vault.",
        '📂 READ_STREAM ➔ Parsing workbook cell values in "Inventory_Master_Ledger.xlsx" (Sheet1)',
        "⚡ WEB_BUY_EVENT ➔ Captured storefront checkout: 3 units purchased on SKU-A20.",
        "🔄 RECALCULATE ➔ Offsetting excel cells. Formulating row indices...",
        '📝 Cell Sheet1!C5 modified from "145" units ➔ "142" units.',
        "🎉 SYNC_COMPLETE ➔ Ledger cells fully aligned in 0.42s.",
      ],
      restock: [
        "🔍 THRESHOLD_SCAN ➔ System cron scanning safety levels for active SKU inventory...",
        "⚠️ MARGIN_BREACH ➔ SKU-D99 stock level (18 units) fell below safety limit (20 units).",
        "⚙️ EXECUTE_RULE [Warehouse_Auto_Buy] ➔ Generating bulk restock requisition...",
        "📦 DISPATCH ➔ Dispatched supplier purchase order WR-401 to raw depot.",
        "🔔 PUSH_NOTIFICATION ➔ Broadcasted administrative high-contrast toast alerts.",
        "📝 CRON_COMPLETE ➔ Stock replenishment pipeline finished successfully (Status: 200 OK).",
      ],
      webhook: [
        "🌐 WEBHOOK_EMIT ➔ Order confirmation webhook triggered for Payload [Order_Pay_Success]...",
        "⚙️ SERIALIZE ➔ Marshalling metadata & payload variables into JSON structures...",
        '📤 POST ➔ Emitting cryptographically signed webhook to endpoint "https://api.erp.target"...',
        "📥 RESPONSE ➔ Received HTTP 201 Created from target ERP container.",
        "🎉 PIPELINE_FINISHED ➔ Enterprise webhooks broadcast pipeline fully resolved (Status: 201).",
      ],
    };

    const targetLogs = logsMap[type];
    setTerminalLogs([
      `// Initializing pipeline state trigger: [${type.toUpperCase()}_DISPATCH_PIPELINE]`,
    ]);

    for (let i = 0; i < targetLogs.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setTerminalLogs((prev) => [...prev, targetLogs[i]]);
    }

    setIsSimulating(null);
  };

  const bentoGrid = [
    {
      size: "col-span-1 lg:col-span-8",
      icon: <FaFileExcel className="h-5 w-5 text-emerald-600" />,
      tag: "SYNCHRONIZER ENGINE",
      title: "Real-Time Bi-Directional Spreadsheet Link",
      desc: "Bid farewell to manual sync delay. Store client cart purchases directly into your Excel cells while automatically tracking live database parameters inside your local workbook instantly.",
      badge: "Active Excel Connection",
      graphic: (
        <div className="mt-6 border border-neutral-200/80 rounded-xl bg-neutral-50/50 p-4 font-mono text-[10px] text-neutral-600 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-2 mb-1.5 font-bold text-neutral-800">
            <span>TARGET EXCEL CELL</span>
            <span>MAPPED STOCK NODE</span>
            <span>SYNC STATUS</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200/50 font-bold font-mono">
              Sheet1!C5
            </span>
            <span className="font-mono text-neutral-700">
              Security Intelligence Layer
            </span>
            <span className="text-emerald-600 font-bold flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Synced (0.42s)
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200/50 font-bold font-mono">
              Sheet1!C8
            </span>
            <span className="font-mono text-neutral-700">
              Cognitive Neural Router
            </span>
            <span className="text-amber-600 font-bold flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
              Margin Alert
            </span>
          </div>
        </div>
      ),
    },
    {
      size: "col-span-1 lg:col-span-4",
      icon: <FaBolt className="h-5 w-5 text-amber-600" />,
      tag: "AUTOMATION ENGINE",
      title: "Self-Healing Restock Thresholds",
      desc: "Establish intelligent automation rules that actively monitor ledger state. Automatically purchase stock as soon as parameters fall below limits.",
      badge: "Edge Triggers",
      graphic: (
        <div className="mt-6 p-4 rounded-xl border border-neutral-200/60 bg-neutral-50/50 space-y-3 shadow-xs">
          <div className="flex justify-between items-center text-xs font-bold text-neutral-800">
            <span>Low Stock Limit</span>
            <span className="text-amber-600 font-mono">15 Units Threshold</span>
          </div>
          <div className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"
              style={{ width: "38%" }}
            />
          </div>
          <p className="text-[10px] text-neutral-500 font-mono italic leading-relaxed">
            Auto-trigger purchase: Buy SKU-D99 via wholesale supplier WR-401
            when cell level is breached.
          </p>
        </div>
      ),
    },
    {
      size: "col-span-1 lg:col-span-4",
      icon: <FaShareAlt className="h-5 w-5 text-indigo-600" />,
      tag: "WEBHOOK INTEGRATION",
      title: "Enterprise REST Outbound Webhooks",
      desc: "Instantly stream order fulfillment payloads directly to Salesforce, SAP, and custom cloud apps via secure outbound webhooks.",
      badge: "Cryptographic Signatures",
      graphic: (
        <div className="mt-6 font-mono text-[9px] text-neutral-600 bg-neutral-900 text-neutral-300 p-4 rounded-xl border border-neutral-800 text-left shadow-md">
          <p className="text-indigo-400 font-bold">
            POST https://api.erp.target/v1/sync
          </p>
          <p className="text-neutral-500 mt-1">{`{`}</p>
          <p className="pl-3 text-neutral-300">
            "event": "store.checkout.paid",
          </p>
          <p className="pl-3 text-emerald-400">"amount_usd": 1450.00,</p>
          <p className="pl-3 text-neutral-300">"cell_offset": "Sheet1!C5",</p>
          <p className="pl-3 text-neutral-500">
            "signature": "sha256_e109d93..."
          </p>
          <p className="text-neutral-500">{`}`}</p>
        </div>
      ),
    },
    {
      size: "col-span-1 lg:col-span-8",
      icon: <FaLayerGroup className="h-5 w-5 text-primary-600" />,
      tag: "OUTCROPS CORE",
      title: "Full-Scale Omnichannel Commerce Layer",
      desc: "Deliver beautiful product catalogs to shoppers, collect secure sandboxed payments, and synchronize transaction ledgers back to executive dashboards seamlessly.",
      badge: "DataBridge UI Suite",
      graphic: (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border border-neutral-200/80 rounded-xl p-4 bg-white shadow-xs">
            <div className="flex gap-3 items-center">
              <div className="h-9 w-9 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center text-xs font-mono font-bold border border-primary-200/60">
                S5
              </div>
              <div>
                <p className="text-xs font-bold text-neutral-800">
                  Security Layer Node
                </p>
                <p className="text-[10px] text-neutral-500">
                  $1,450.00 / license
                </p>
              </div>
            </div>
          </div>
          <div className="border border-neutral-200/80 rounded-xl p-4 bg-white shadow-xs flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs font-bold text-neutral-800">
              <span>Checkout Engine</span>
              <span className="text-emerald-700 font-mono text-[10px] bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/40">
                SECURE
              </span>
            </div>
            <div className="p-1.5 bg-neutral-50 rounded text-center text-[9px] text-neutral-600 font-mono mt-2 border border-neutral-200/40">
              ⚡ Sandbox Card Payment Dispatch Ready
            </div>
          </div>
        </div>
      ),
    },
  ];

  const faqs = [
    {
      question: "How does the bi-directional Excel synchronization work?",
      answer:
        "DataBridge registers a live API connection to your spreadsheet workspace. The instant a client completes checkout on the public storefront, the engine offsets the designated inventory SKU cell immediately. Likewise, updates made to workbook parameters are pulled dynamically to refresh your web catalog instantly.",
    },
    {
      question: "Are custom restock rules safe from cell overwriting?",
      answer:
        "Absolutely. Our spreadsheet compilation compiler targets only precise cell coordinate tags (such as Sheet1!C5) without disrupting surrounding formulas, charts, macros, or pivot table aggregates. Your formulas remain 100% secure and intact.",
    },
    {
      question:
        "Can I dispatch payloads to multiple custom enterprise webhooks?",
      answer:
        "Yes. Within the unified admin configuration console, you can define multiple REST endpoints. Each outbound webhook transaction payload is cryptographically signed with AES-256 signatures to confirm authentication and protect transmission integrity.",
    },
    {
      question: "Do my clients need administrator access to browse products?",
      answer:
        "No. The system keeps access permissions separate. Registered buyers have localized storefront shopping privileges. Only authenticated administrator profiles can access backend dashboards, trigger restock rules, or inspect the direct spreadsheet sync parameters.",
    },
  ];

  return (
    <div className="w-full bg-white text-neutral-800 select-none overflow-hidden font-sans">
      <section className="relative pt-24 pb-28 md:pt-32 md:pb-40 bg-gradient-to-b from-neutral-50 via-white to-white overflow-hidden border-b border-neutral-200/80">
        <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary-100/30 rounded-full filter blur-[100px] opacity-70 z-0 pointer-events-none" />
        <div className="absolute top-20 left-1/3 w-[400px] h-[400px] bg-indigo-50/20 rounded-full filter blur-[120px] opacity-40 z-0 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 bg-white border border-neutral-200/80 rounded-full text-neutral-600 text-xs font-bold tracking-wider shadow-md hover:border-primary-500/30 transition-all cursor-pointer group">
              <span className="flex h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
              <span className="text-neutral-800">DataBridge Pro 2.0</span>
              <span className="text-neutral-300">|</span>
              <span className="text-primary-600 flex items-center gap-1 group-hover:text-primary-500">
                Excel Core & REST Webhooks Live
                <FaStar className="h-3 w-3 text-amber-500" />
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-neutral-900 leading-[1.05] sm:text-5xl md:text-6xl lg:text-[4.6rem]">
              Turn Complex Spreadsheets Into <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-primary-600 via-indigo-600 to-indigo-500 bg-clip-text text-transparent">
                Powerful Storefronts & Admins. Instantly.
              </span>
            </h1>

            <p className="text-sm text-neutral-600 sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
              A high-performance synchronization layer that links spreadsheet
              cells directly to client shopping portals. Orchestrate
              bi-directional ledger flows, trigger safety restocks, and stream
              outbound webhook parameters in real-time.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => setActiveTab("shop")}
                className="relative px-8 py-4 text-xs font-bold tracking-wider uppercase bg-primary-600 hover:bg-primary-700 text-white rounded-xl shadow-lg shadow-primary-500/20 transition-all duration-300 hover:scale-[1.02] cursor-pointer group outline-hidden"
              >
                <span className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-r from-primary-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-md" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <span>Browse Storefront Catalog</span>
                  <FaArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </button>

              {currentUser?.role === "admin" ? (
                <button
                  type="button"
                  onClick={() => setActiveTab("dashboard")}
                  className="px-8 py-4 text-xs font-bold tracking-wider uppercase bg-white border border-neutral-200/80 hover:border-neutral-300 text-neutral-700 rounded-xl hover:bg-neutral-50/80 transition-all duration-200 outline-hidden flex items-center gap-2 cursor-pointer group shadow-xs"
                >
                  <FaSlidersH className="h-4 w-4 text-neutral-400 group-hover:text-primary-600 transition-colors" />
                  <span>Launch Admin Suite</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTab("login")}
                  className="px-8 py-4 text-xs font-bold tracking-wider uppercase bg-white border border-neutral-200/80 hover:border-neutral-300 text-neutral-700 rounded-xl hover:bg-neutral-50/80 transition-all duration-200 outline-hidden flex items-center gap-2 cursor-pointer group shadow-xs"
                >
                  <FaSignInAlt className="h-4 w-4 text-neutral-400 group-hover:text-primary-600 transition-colors" />
                  <span>Sign In as Admin</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-20 md:mt-24 max-w-5xl mx-auto relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary-500/10 to-indigo-500/10 rounded-[2.5rem] blur-3xl opacity-60 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />
            <div className="relative bg-white text-neutral-800 rounded-3xl border border-neutral-200/90 p-5 md:p-8 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-500/80 shadow-xs border border-red-600/10" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/80 shadow-xs border border-yellow-600/10" />
                    <span className="h-3 w-3 rounded-full bg-green-500/80 shadow-xs border border-green-600/10" />
                  </div>
                  <div className="h-5 w-px bg-neutral-200" />
                  <span className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
                    databridge_synced_app.c
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200/60 px-3 py-1 rounded-full text-[10px] font-mono text-emerald-700 font-bold">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  <span>SYNC CHANNEL: SUCCESSFUL</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-4">
                  <div className="bg-neutral-50/50 p-5 rounded-2xl border border-neutral-200/80">
                    <span className="text-[9px] text-neutral-400 uppercase font-extrabold tracking-widest block">
                      Core Connection Ledger
                    </span>
                    <div className="flex items-baseline justify-between mt-1">
                      <h3 className="text-xl font-bold text-neutral-900 tracking-tight">
                        Active Online
                      </h3>
                      <span className="text-[10px] text-emerald-700 font-mono bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 font-bold">
                        MASTER
                      </span>
                    </div>
                    <p className="text-[10px] text-neutral-500 font-mono mt-1">
                      Inventory_Master_Ledger.xlsx
                    </p>

                    <div className="mt-4 flex items-center justify-between text-[11px] font-mono text-neutral-600 bg-white p-2.5 rounded-xl border border-neutral-200 shadow-xs">
                      <span>Sync Latency:</span>
                      <span className="text-emerald-600 font-extrabold">
                        0.42s
                      </span>
                    </div>
                  </div>

                  <div className="bg-neutral-50/50 p-5 rounded-2xl border border-neutral-200/80">
                    <span className="text-[9px] text-neutral-400 uppercase font-extrabold tracking-widest block">
                      Edge Triggers Status
                    </span>
                    <div className="space-y-2 mt-3">
                      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-600 bg-white p-2 rounded-lg border border-neutral-200 shadow-xs">
                        <span>Low Stock Replenishment</span>
                        <span className="text-emerald-600 font-extrabold">
                          ONLINE
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-600 bg-white p-2 rounded-lg border border-neutral-200 shadow-xs">
                        <span>Outbound Webhooks</span>
                        <span className="text-emerald-600 font-extrabold">
                          ONLINE
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8 bg-neutral-50/30 border border-neutral-200 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                    <div>
                      <span className="text-[9px] text-neutral-400 uppercase font-extrabold tracking-widest block">
                        MAPPED SPREADSHEET ROW CHANNELS
                      </span>
                      <p className="text-xs text-neutral-700 mt-0.5">
                        Parameters map cleanly into target database rows
                      </p>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-neutral-100 border border-neutral-200 px-3 py-1 rounded-lg text-neutral-600">
                      14 Cells Active
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-neutral-200 hover:border-primary-500/30 transition-all duration-200 shadow-xs group/row">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60">
                          <FaFileExcel className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-neutral-800 group-hover/row:text-primary-600 transition-colors">
                            Security Intelligence Layer
                          </p>
                          <p className="text-[10px] text-neutral-500 font-mono">
                            SKU-A20 ➔ Spreadsheet Cell: Sheet1!C5
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-extrabold text-neutral-800">
                          $1,450.00
                        </p>
                        <p className="text-[10px] text-neutral-400 font-mono">
                          142 Units in Stock
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-neutral-200 hover:border-primary-500/30 transition-all duration-200 shadow-xs group/row">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200/60">
                          <FaFileExcel className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-neutral-800 group-hover/row:text-primary-600 transition-colors">
                            Cognitive Neural Router
                          </p>
                          <p className="text-[10px] text-neutral-500 font-mono">
                            SKU-D99 ➔ Spreadsheet Cell: Sheet1!C8
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-extrabold text-neutral-800">
                          $890.00
                        </p>
                        <p className="text-[10px] text-amber-600 font-mono font-bold">
                          18 Units in Stock (Low)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-neutral-50/50 border-b border-neutral-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-amber-800 text-xs font-bold shadow-xs">
                <FaBolt className="h-3.5 w-3.5 text-amber-500" />
                <span>Interact with Core Pipelines</span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl leading-tight">
                Simulate Your Automation Pipeline Live
              </h2>

              <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                Test the bidirectional pipeline mechanisms. Click a trigger
                below to execute real-time events and view the live JSON
                streaming telemetry dashboard payload on the right.
              </p>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={() => runSimulation("excel")}
                  disabled={isSimulating !== null}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer outline-hidden ${isSimulating === "excel" ? "bg-emerald-50 border-emerald-400 shadow-md text-emerald-900" : "bg-white border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700 shadow-xs"}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-2.5 rounded-lg transition-all duration-300 ${isSimulating === "excel" ? "bg-emerald-600 text-white shadow-xs" : "bg-neutral-100 text-neutral-500"}`}
                    >
                      <FaFileExcel className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-neutral-900">
                        Real-Time Excel Synchronization
                      </span>
                      <span className="text-[10px] text-neutral-500 block mt-0.5 font-semibold">
                        Instantly maps checkout items to worksheet quantities
                      </span>
                    </div>
                  </div>
                  <FaPlay
                    className={`h-4 w-4 transition-colors ${isSimulating === "excel" ? "text-emerald-600" : "text-neutral-400"}`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => runSimulation("restock")}
                  disabled={isSimulating !== null}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer outline-hidden ${isSimulating === "restock" ? "bg-amber-50 border-amber-400 shadow-md text-amber-900" : "bg-white border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700 shadow-xs"}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-2.5 rounded-lg transition-all duration-300 ${isSimulating === "restock" ? "bg-amber-600 text-white shadow-xs" : "bg-neutral-100 text-neutral-500"}`}
                    >
                      <FaSyncAlt className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-neutral-900">
                        Restock Threshold Trigger
                      </span>
                      <span className="text-[10px] text-neutral-500 block mt-0.5 font-semibold">
                        Detects stock drop, initiates supply order
                      </span>
                    </div>
                  </div>
                  <FaPlay
                    className={`h-4 w-4 transition-colors ${isSimulating === "restock" ? "text-amber-600" : "text-neutral-400"}`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => runSimulation("webhook")}
                  disabled={isSimulating !== null}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer outline-hidden ${isSimulating === "webhook" ? "bg-indigo-50 border-indigo-400 shadow-md text-indigo-900" : "bg-white border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700 shadow-xs"}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-2.5 rounded-lg transition-all duration-300 ${isSimulating === "webhook" ? "bg-indigo-600 text-white shadow-xs" : "bg-neutral-100 text-neutral-500"}`}
                    >
                      <FaShareAlt className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold block text-neutral-900">
                        Enterprise Webhook Emittance
                      </span>
                      <span className="text-[10px] text-neutral-500 block mt-0.5 font-semibold">
                        Broadcasts customer receipt payloads to third-party ERPs
                      </span>
                    </div>
                  </div>
                  <FaPlay
                    className={`h-4 w-4 transition-colors ${isSimulating === "webhook" ? "text-indigo-600" : "text-neutral-400"}`}
                  />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-neutral-200 shadow-xl overflow-hidden relative">
                <div className="flex items-center justify-between px-5 py-4 bg-neutral-50 border-b border-neutral-200">
                  <div className="flex items-center gap-2">
                    <FaCode className="h-4 w-4 text-primary-600" />
                    <span className="text-[11px] font-mono font-bold text-neutral-700">
                      automation_pipeline_logs.sh
                    </span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                    <span className="h-2.5 w-2.5 rounded-full bg-neutral-200" />
                  </div>
                </div>

                <div className="p-6 font-mono text-[11px] text-neutral-800 min-h-[320px] max-h-[360px] overflow-y-auto space-y-2.5 select-text bg-white">
                  {terminalLogs.map((log, idx) => {
                    let textClass = "text-neutral-600";
                    if (log.startsWith("//")) {
                      textClass = "text-neutral-400 italic";
                    } else if (
                      log.includes("SUCCESS") ||
                      log.includes("COMPLETE") ||
                      log.includes("modified") ||
                      log.includes("verified")
                    ) {
                      textClass = "text-emerald-700 font-bold";
                    } else if (
                      log.includes("ALERT") ||
                      log.includes("⚠️") ||
                      log.includes("BREACH")
                    ) {
                      textClass = "text-amber-700 font-bold";
                    } else if (
                      log.includes("CONNECT_REQ") ||
                      log.includes("STREAM") ||
                      log.includes("EMIT")
                    ) {
                      textClass = "text-indigo-700 font-medium";
                    } else if (log.startsWith("// Initializing")) {
                      textClass = "text-primary-700 font-bold";
                    }
                    return (
                      <div
                        key={idx}
                        className={`${textClass} leading-relaxed animate-fade-in flex items-start gap-3`}
                      >
                        <span className="text-neutral-300 select-none text-[10px] pr-2.5 border-r border-neutral-200 min-w-[24px] text-right">
                          {(idx + 1).toString().padStart(2, "0")}
                        </span>
                        <span>{log}</span>
                      </div>
                    );
                  })}

                  {isSimulating && (
                    <div className="flex items-center gap-2 text-primary-600 italic animate-pulse pl-8 mt-2.5">
                      <FaSyncAlt className="h-3.5 w-3.5 animate-spin text-primary-500" />
                      <span>
                        Fetching dynamic JSON telemetry log variables...
                      </span>
                    </div>
                  )}
                </div>

                <div className="px-5 py-4 bg-neutral-50 border-t border-neutral-200 flex justify-between text-[10px] text-neutral-400 font-mono">
                  <span>LOGS: SYSTEM_READY_IDLE</span>
                  <span>ENCRYPTED: SHA_256</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white border-b border-neutral-200/80 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16 md:mb-24">
            <span className="text-xs font-extrabold uppercase tracking-widest text-primary-600 block">
              Robust Unified Architecture
            </span>
            <h2 className="text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl leading-tight">
              One Tool. Complete Full-Stack Authority.
            </h2>
            <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed font-semibold">
              We did not build another simple connector. Explore the robust
              real-time modules built directly into the DataBridge engine
              workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            {bentoGrid.map((card, idx) => (
              <div
                key={idx}
                className={`${card.size} bg-white border border-neutral-200/80 rounded-3xl p-6 hover:border-primary-400 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden relative shadow-xs`}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full -mr-16 -mt-16 group-hover:bg-primary-100/30 transition-colors pointer-events-none" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-neutral-50 rounded-xl text-primary-600 border border-neutral-200/50 group-hover:border-primary-200 transition-all inline-flex">
                      {card.icon}
                    </div>
                    <span className="text-[10px] text-neutral-400 font-mono tracking-wider font-bold block">
                      {card.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-neutral-900 leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs text-neutral-500 leading-relaxed font-medium">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-4">{card.graphic}</div>

                <div className="pt-4 border-t border-neutral-100 mt-5 flex justify-between items-center text-[10px] text-neutral-400 font-mono relative z-10">
                  <span className="font-extrabold text-neutral-600 uppercase tracking-wider">
                    {card.badge}
                  </span>
                  <span
                    className="flex items-center gap-0.5 text-primary-600 font-bold group-hover:underline cursor-pointer"
                    onClick={() => setActiveTab("shop")}
                  >
                    <span>Explore System</span>
                    <FaArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-50/50 border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[10px] font-extrabold text-neutral-400 uppercase tracking-widest mb-10">
            Trusted by the world's leading hypothetical enterprises
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-50 hover:opacity-85 transition-opacity duration-300">
            <span className="text-xs font-black tracking-widest text-neutral-600 uppercase font-mono">
              CYBERDYNE SYSTEMS
            </span>
            <span className="text-xs font-black tracking-widest text-neutral-600 uppercase font-mono">
              TYRELL CORPORATION
            </span>
            <span className="text-xs font-black tracking-widest text-neutral-600 uppercase font-mono">
              WEYLAND-YUTANI
            </span>
            <span className="text-xs font-black tracking-widest text-neutral-600 uppercase font-mono">
              STARK ENTERPRISES
            </span>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-white border-b border-neutral-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center space-y-4 mb-16 md:mb-20">
            <span className="text-xs font-extrabold uppercase tracking-widest text-primary-600 block">
              System Documentation
            </span>
            <h2 className="text-3xl font-black text-neutral-900 tracking-tight">
              Sync & Automation FAQs
            </h2>
            <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
              Find instant answers to questions regarding active workbook
              connections, custom automation settings, and credentials setup.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? "border-primary-400 bg-primary-50/20 shadow-md" : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50/50"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left cursor-pointer outline-hidden"
                  >
                    <span className="text-xs font-bold text-neutral-800 pr-4">
                      {faq.question}
                    </span>
                    <div
                      className={`p-1 bg-white rounded-lg border border-neutral-200 shadow-xs transition-transform duration-300 ${isOpen ? "rotate-180 border-primary-300 text-primary-600" : "text-neutral-500"}`}
                    >
                      <FaChevronDown className="h-3.5 w-3.5" />
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-neutral-600 leading-relaxed font-medium">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
