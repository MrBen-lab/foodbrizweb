## Error Type
Console Error

## Error Message
A tree hydrated but some attributes of the server rendered HTML didn't match the client properties. This won't be patched up. This can happen if a SSR-ed Client Component used:

- A server/client branch `if (typeof window !== 'undefined')`.
- Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch

  ...
    <SegmentViewNode type="page" pagePath="admin/dash...">
      <SegmentTrieNode>
      <ClientPageRoot Component={function Dashboard} serverProvidedParams={{...}}>
        <Dashboard params={Promise} searchParams={Promise}>
          <div className="min-h-scre...">
            <Header>
            <div className="max-w-7xl ...">
              <section>
                <div className="grid grid-...">
                  <StatCard label="Total Supp..." value="38" change={1} icon="📦">
                    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} whileHover={{y:-4, ...}} ...>
                      <div className={"\n      ..."} style={{opacity:0, ...}} ref={function useMotionRef.useCallback}>
                        <div>
                        <div>
                        <div>
                        <div>
                        <div className="mt-4 flex ...">
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "33.7711009028089%"
-                             height: "23.8891%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "38.77477345264859%"
-                             height: "32.2405%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "52.6413459071417%"
-                             height: "49.0615%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "64.20890222879733%"
-                             height: "56.3142%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "73.8701049659399%"
-                             height: "66.3545%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "82.6022605212073%"
-                             height: "79.9634%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "83.11599152981519%"
-                             height: "82.472%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "96.91234482542676%"
-                             height: "93.7655%"
                            }}
                          >
                  <StatCard label="Active Sup..." value="8" change={8} icon="✅">
                    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} whileHover={{y:-4, ...}} ...>
                      <div className={"\n      ..."} style={{opacity:0, ...}} ref={function useMotionRef.useCallback}>
                        <div>
                        <div>
                        <div>
                        <div>
                        <div className="mt-4 flex ...">
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "24.778168321741262%"
-                             height: "24.1187%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "37.3953861906985%"
-                             height: "42.1183%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "47.63201233099433%"
-                             height: "44.5659%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "58.662241285403056%"
-                             height: "62.4112%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "60.58752363160394%"
-                             height: "68.6305%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "80.39036263388451%"
-                             height: "74.0986%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "91.1792301841125%"
-                             height: "82.5564%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "93.89873259052932%"
-                             height: "100%"
                            }}
                          >
                  <StatCard label="Preferred ..." value="12" change={7} icon="⭐">
                    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} whileHover={{y:-4, ...}} ...>
                      <div className={"\n      ..."} style={{opacity:0, ...}} ref={function useMotionRef.useCallback}>
                        <div>
                        <div>
                        <div>
                        <div>
                        <div className="mt-4 flex ...">
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "20.614734388472048%"
-                             height: "24.3579%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "36.3651056711317%"
-                             height: "31.0675%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "40.7164210324187%"
-                             height: "44.6361%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "60.47516327333614%"
-                             height: "57.8808%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "70.61520859739755%"
-                             height: "64.0432%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "79.51851941687242%"
-                             height: "81.5029%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
                            style={{
+                             height: "83.8312412864693%"
-                             height: "87.3924%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-emerald-400"
+                           style={{height:"100%"}}
-                           style={{height:"93.749%"}}
                          >
                  <StatCard label="Monthly Spend" value="₹2,21,850" change={-3} icon="💰">
                    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} whileHover={{y:-4, ...}} ...>
                      <div className={"\n      ..."} style={{opacity:0, ...}} ref={function useMotionRef.useCallback}>
                        <div>
                        <div>
                        <div>
                        <div>
                        <div className="mt-4 flex ...">
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "89.30540854210929%"
-                             height: "86.4637%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "79.03763054991319%"
-                             height: "81.0048%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "64.75743652440018%"
-                             height: "72.2234%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "62.13042650967721%"
-                             height: "63.8896%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "52.99402262074795%"
-                             height: "52.4807%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "45.96530948914359%"
-                             height: "42.4236%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "40.82449040671014%"
-                             height: "34.3399%"
                            }}
                          >
                          <div
                            className="flex-1 rounded-t-sm bg-rose-400"
                            style={{
+                             height: "28.423498097822986%"
-                             height: "32.5727%"
                            }}
                          >
              <section>
              <section>
              ...
                <PriceChangeAlert data={[...]}>
                  <div className="space-y-3">
                    <motion.div>
                    <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:0, ...}} ...>
                      <div className="group rela..." style={{opacity:1, ...}} ref={function useMotionRef.useCallback}>
                        <div className="flex items...">
                          <div>
                          <div className="flex items...">
                            <div className="hidden sm:...">
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "37.686325289279694%"
-                                 height: "37.8905%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "46.68286189643773%"
-                                 height: "54.4003%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "64.89769029936966%"
-                                 height: "63.1237%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "76.11695078102358%"
-                                 height: "79.7162%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "98.89952929869796%"
-                                 height: "93.6392%"
                                }}
                              >
                            ...
                        ...
                    <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:0.08, ...}} ...>
                      <div className="group rela..." style={{opacity:1, ...}} ref={function useMotionRef.useCallback}>
                        <div className="flex items...">
                          <div>
                          <div className="flex items...">
                            <div className="hidden sm:...">
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "31.519502848062317%"
-                                 height: "37.0777%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "54.26523421930105%"
-                                 height: "52.8818%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "66.47148503628803%"
-                                 height: "68.3686%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "75.33869690757756%"
-                                 height: "80.8221%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-rose-300"
                                style={{
+                                 height: "99.84906624126809%"
-                                 height: "98.8508%"
                                }}
                              >
                            ...
                        ...
                    <motion.div initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:0.16, ...}} ...>
                      <div className="group rela..." style={{opacity:1, ...}} ref={function useMotionRef.useCallback}>
                        <div className="flex items...">
                          <div>
                          <div className="flex items...">
                            <div className="hidden sm:...">
                              <div
                                className="w-1.5 rounded-full bg-emerald-300"
                                style={{
+                                 height: "78.81656055452905%"
-                                 height: "77.0852%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-emerald-300"
                                style={{
+                                 height: "64.53146955725336%"
-                                 height: "62.8043%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-emerald-300"
                                style={{
+                                 height: "45.54600773456899%"
-                                 height: "48.5701%"
                                }}
                              >
                              <div
                                className="w-1.5 rounded-full bg-emerald-300"
                                style={{
+                                 height: "26.796158011757523%"
-                                 height: "27.5332%"
                                }}
                              >
                              ...
                            ...
                        ...
                    ...
              ...
    ...



    at div (<anonymous>:null:null)
    at <unknown> (app/admin/components/StatCard.tsx:136:17)
    at Array.map (<anonymous>:null:null)
    at StatCard (app/admin/components/StatCard.tsx:129:28)
    at Dashboard (app/admin/dashboard/page.tsx:40:13)

## Code Frame
  134 |                 : 40 + Math.random() * 30;
  135 |               return (
> 136 |                 <div
      |                 ^
  137 |                   key={i}
  138 |                   className={`flex-1 rounded-t-sm ${determinedTren...
  139 |                   style={{ height: `${Math.min(100, Math.max(10, h...

Next.js version: 16.2.9 (Turbopack)
