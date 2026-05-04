"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { label: "入門案内", href: "#" },
  { label: "道場訓", href: "#" },
  { label: "お問い合わせ", href: "#" },
];

export default function Home() {
  return (
    <div style={{ backgroundColor: "#0a0a0a", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#0a0a0a",
          borderBottom: "1px solid #D4AF37",
          padding: "0 40px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
        }}
      >
        <span
          style={{
            color: "#D4AF37",
            fontFamily: "var(--font-noto-serif-jp), serif",
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          壁打ち道場
        </span>
        <div style={{ display: "flex", gap: "32px" }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              style={{ color: "#999", textDecoration: "none", fontSize: "14px" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#D4AF37")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#999")}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* FV */}
      <div
        className="fv-container"
        style={{
          display: "flex",
          minHeight: "100vh",
          paddingTop: "60px",
        }}
      >
        {/* Left column */}
        <div
          className="fv-left"
          style={{
            width: "50%",
            display: "flex",
            alignItems: "center",
            padding: "60px",
          }}
        >
          <div style={{ maxWidth: "520px" }}>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                color: "#D4AF37",
                fontSize: "13px",
                letterSpacing: "0.2em",
                marginBottom: "20px",
              }}
            >
              思考の壁打ち道場
            </motion.p>

            <motion.h1
              className="fv-main-catch"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                color: "#F0F0F0",
                fontFamily: "var(--font-noto-serif-jp), serif",
                fontSize: "3rem",
                fontWeight: 700,
                lineHeight: 1.4,
                marginBottom: "24px",
              }}
            >
              お前の考えは甘い！
              <br />
              出直してこい！！
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{
                color: "#D4AF37",
                fontSize: "16px",
                fontStyle: "italic",
                marginBottom: "28px",
              }}
            >
              …でも、その"甘さ"の中に答えがある。
            </motion.p>

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 40 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              style={{
                height: "2px",
                backgroundColor: "#C41E1E",
                marginBottom: "28px",
              }}
            />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              style={{
                color: "#999",
                fontSize: "14px",
                lineHeight: 1.9,
                marginBottom: "40px",
              }}
            >
              あなたのモヤモヤを、塾長が本気で叩きます。
              <br />
              叩いた先に、本当にやりたいことが見えてくる。
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.0 }}
              style={{ marginBottom: "16px" }}
            >
              <motion.a
                href="#"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                style={{
                  display: "inline-block",
                  backgroundColor: "#C41E1E",
                  color: "#fff",
                  borderRadius: "4px",
                  padding: "16px 40px",
                  fontWeight: 700,
                  fontSize: "16px",
                  textDecoration: "none",
                  cursor: "pointer",
                }}
              >
                入門を申し込む
              </motion.a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              style={{ color: "#666", fontSize: "12px" }}
            >
              ※ 初回無料・オンライン60分・勧誘なし
            </motion.p>
          </div>
        </div>

        {/* Right column */}
        <motion.div
          className="fv-right"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          style={{
            width: "50%",
            position: "relative",
            height: "calc(100vh - 60px)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "120px",
              height: "100%",
              background: "linear-gradient(to right, #0a0a0a, transparent)",
              zIndex: 10,
            }}
          />
          <Image
            src="/kabeuchi-dojo/images/shihan.png"
            alt="塾長"
            fill
            style={{ objectFit: "cover", objectPosition: "top" }}
            priority
          />
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .fv-container {
            flex-direction: column !important;
          }
          .fv-left {
            width: 100% !important;
            padding: 40px 24px !important;
          }
          .fv-right {
            width: 100% !important;
            height: 350px !important;
            position: relative !important;
          }
          .fv-main-catch {
            font-size: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
}
