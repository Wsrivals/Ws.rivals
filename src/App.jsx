import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

const BANNER =
  "https://media.discordapp.net/attachments/1392494092625117308/1403987840194445372/imsdftdgfsage.png?ex=68998d11&is=68983b91&hm=f70f20b478139f64cc80a9008aa99f30a502e685309d3971f0d85d8ba92d0bd9&=&format=webp&quality=lossless&width=1274&height=769";
const LOGO =
  "https://cdn.discordapp.com/attachments/1392494092625117308/1403987840874053673/Leonardo_Phoenix_10_A_futuristic_and_simplified_logo_featuring_0.jpg?ex=68998d12&is=68983b92&hm=d4ce1593d458cb9023eec65fe2490b57fdefbba2a47d05bfaec5f5a80fed1689&";

const teamMembers = [
  {
    id: 1,
    name: "故墨",
    role: "團長 / 主持",
    avatar: LOGO,
    bio: "帶隊主持、活動設計與直播互動。",
    socials: { discord: "故墨#0001" },
  },
  {
    id: 2,
    name: "白熊",
    role: "副團長",
    avatar: LOGO,
    bio: "不知道",
    socials: { discord: "@quickcut" },
  },
  {
    id: 3,
    name: "瓶子大帝",
    role: "副團長",
    avatar: LOGO,
    bio: "不知道",
    socials: { discord: "rivals_pixel" },
  },
  {
    id: 4,
    name: "老虎",
    role: "副團長",
    avatar: LOGO,
    bio: "不知道",
    socials: { discord: "電光#1234" },
  },
  {
    id: 5,
    name: "shark",
    role: "執行官",
    avatar: LOGO,
    bio: "不知道",
    socials: { discord: "電光#1234" },
  },
  {
    id: 6,
    name: "questionmark0315",
    role: "執行官",
    avatar: LOGO,
    bio: "不知道",
    socials: { discord: "電光#1234" },
  },
  {
    id: 7,
    name: "DYRUFK",
    role: "執行官",
    avatar: LOGO,
    bio: "不知道",
    socials: { discord: "電光#1234" },
  },
];

const judges = [
  {
    id: 101,
    name: "cola",
    role: "考官",
    avatar: LOGO,
    bio: "不知道",
    socials: { discord: "雷霆#4321" },
  },
];

function Navbar() {
  return (
    <nav className="bg-black border-b border-slate-700 p-4 flex gap-6 font-bold text-rivalCyan">
      <Link to="/" className="hover:text-rivalPink">
        團隊介紹
      </Link>
      <Link to="/members" className="hover:text-rivalPink">
        成員與考官
      </Link>
    </nav>
  );
}

function Home() {
  return (
    <div className="min-h-screen relative bg-black text-slate-300">
      {/* 單一大背景圖 */}
      <img
        src="https://media.discordapp.net/attachments/1403938888359084132/1403984341746450473/2025-08-06_164733.png?ex=689989cf&is=6898384f&hm=079c68636d34dd8436d32f77f712eaa6476980bfd745f453ce5f7e689c95f85e&=&format=webp&quality=lossless"
        alt="背景"
        className="w-full h-full object-cover opacity-30 absolute inset-0"
        style={{ imageRendering: "pixelated" }}
      />

      {/* 內容區 */}
      <div className="relative z-10 max-w-5xl mx-auto p-6 overflow-auto" style={{ minHeight: "100vh" }}>
        {/* 首頁橫幅 */}
        <div className="relative h-64 overflow-hidden rounded-md border border-slate-700 mb-8">
          <img
            src={BANNER}
            alt="Rivals Banner"
            className="w-full h-full object-cover"
            style={{ imageRendering: "pixelated" }}
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="flex items-center gap-4">
              <img
                src={LOGO}
                alt="Rivals Logo"
                className="w-20 h-20 rounded-md border-2 border-rivalFuchsia"
                style={{ imageRendering: "pixelated" }}
              />
              <div>
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-rivalCyan to-rivalFuchsia">
                  RIVALS / 競爭者
                </h1>
                <p>娛樂團隊 · 直播互動 · 競賽活動</p>
              </div>
            </div>
          </div>
        </div>

        {/* 關於我們 */}
        <section className="mb-10">
          <h2 className="text-3xl font-bold mb-4">關於我們</h2>
          <p>
            我們是一支以娛樂與競賽為主題的團隊，擅長線上活動、直播互動與玩家比賽。喜歡像素風、懷舊遊戲與熱血賽事的朋友歡迎加入！
          </p>
        </section>

        {/* 活動類型 */}
        <section className="mb-10">
          <h3 className="text-2xl font-semibold mb-3 text-rivalCyan">活動類型</h3>
          <ul className="list-disc list-inside space-y-2">
            <li>直播對戰與觀眾互動</li>
            <li>像素主題比賽與挑戰賽</li>
            <li>社群聯合活動與合作企劃</li>
            <li>實況抽獎與粉絲福利</li>
          </ul>
        </section>

        {/* 聯絡我們 */}
        <section
          id="contact"
          className="bg-slate-900/70 p-6 rounded-lg max-w-xl mx-auto"
        >
          <h3 className="text-2xl font-semibold mb-4 text-rivalCyan">聯絡我們</h3>
          <form className="flex flex-col gap-4">
            <input
              className="p-2 rounded bg-black border border-slate-700 text-slate-200"
              placeholder="roblox遊戲名稱"
            />
            <input
              className="p-2 rounded bg-black border border-slate-700 text-slate-200"
              placeholder="遊戲段位"
            />
            <input
              className="p-2 rounded bg-black border border-slate-700 text-slate-200"
              placeholder="遊戲等級"
            />
            <textarea
              className="p-2 rounded bg-black border border-slate-700 text-slate-200"
              rows={4}
              placeholder="為何加入"
            />
            <div className="flex gap-4 justify-end">
              <button
                type="submit"
                className="bg-gradient-to-r from-rivalFuchsia to-rivalPink px-4 py-2 rounded text-white font-bold hover:brightness-110"
              >
                送出
              </button>
              <button
                type="reset"
                className="border border-slate-700 px-4 py-2 rounded text-slate-400 hover:text-white"
              >
                清除
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

function Members() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const allMembers = [...teamMembers, ...judges];
  const filtered = allMembers.filter(
    (m) =>
      m.name.includes(query) ||
      m.role.includes(query) ||
      m.bio.includes(query)
  );

  return (
    <div className="min-h-screen p-6 max-w-6xl mx-auto bg-black text-slate-100">
      <h2 className="text-3xl font-bold mb-6">團隊成員與考官</h2>
      <div className="flex items-center gap-3 mb-6 max-w-md">
        <Search className="w-5 h-5 opacity-60" />
        <input
          type="text"
          placeholder="搜尋成員 / 職稱 / 技能"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="bg-transparent border border-slate-700 rounded px-3 py-1 text-slate-300 focus:outline-none focus:ring-2 focus:ring-rivalCyan flex-grow"
        />
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((member) => (
          <motion.div
            key={member.id}
            whileHover={{ y: -6 }}
            className="cursor-pointer"
            onClick={() => setSelected(member)}
          >
            <div className="bg-black/60 border border-slate-800 hover:shadow-xl rounded-md p-4 flex flex-col items-center gap-4">
              <div
                className="w-28 h-28 rounded-md overflow-hidden border-2 border-rivalCyan"
                style={{ imageRendering: "pixelated" }}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>
              <div className="text-center">
                <div className="font-semibold">{member.name}</div>
                <div className="text-sm text-slate-400">{member.role}</div>
              </div>
              <p className="text-xs text-slate-300 text-center line-clamp-3">
                {member.bio}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setSelected(null)}
          />
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative z-10 max-w-xl w-full p-6 bg-black rounded-lg border border-rivalCyan"
          >
            <div className="flex gap-4 items-center">
              <div
                className="w-24 h-24 rounded-md overflow-hidden border-2 border-rivalPink"
                style={{ imageRendering: "pixelated" }}
              >
                <img
                  src={selected.avatar}
                  alt={selected.name}
                  className="w-full h-full object-cover"
                  style={{ imageRendering: "pixelated" }}
                />
              </div>
              <div>
                <div className="text-xl font-semibold">{selected.name}</div>
                <div className="text-sm text-slate-400">{selected.role}</div>
                <p className="mt-3 text-slate-300">{selected.bio}</p>
                <div className="mt-4 flex gap-4">
                  {selected.socials.discord && (
                    <a
                      href={`https://discordapp.com/users/${selected.socials.discord}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-rivalCyan text-black px-3 py-1 rounded font-bold"
                    >
                      Discord
                    </a>
                  )}
                  {selected.socials.twitter && (
                    <a
                      href={`https://twitter.com/${selected.socials.twitter.replace(
                        "@",
                        ""
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-rivalFuchsia text-white px-3 py-1 rounded font-bold"
                    >
                      Twitter
                    </a>
                  )}
                  {selected.socials.instagram && (
                    <a
                      href={`https://instagram.com/${selected.socials.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-rivalPink text-white px-3 py-1 rounded font-bold"
                    >
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-slate-400 hover:text-rivalPink font-bold"
            >
              X
            </button>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename="/Ws.rivals">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/members" element={<Members />} />
      </Routes>
    </BrowserRouter>
  );
}