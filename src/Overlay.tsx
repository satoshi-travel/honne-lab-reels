import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { buildLayout, pairsMade } from "./layout";
import type { VideoScript } from "./script";

const FONT =
  '"Noto Sans CJK JP", "Noto Sans JP", "Hiragino Sans", "Noto Sans CJK TC", "Noto Sans CJK KR", sans-serif';

// [[強調]] を黄色にする
const renderLine = (line: string) =>
  line.split(/(\[\[.*?\]\])/g).map((part, i) =>
    part.startsWith("[[") ? (
      <span key={i} style={{ color: "#ffd21f" }}>
        {part.slice(2, -2)}
      </span>
    ) : (
      <span key={i}>{part}</span>
    ),
  );

export const Overlay: React.FC<{ script: VideoScript }> = ({ script }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const layout = useMemo(() => buildLayout(script), [script]);

  const scene =
    [...script.scenes].reverse().find((s) => t >= s.start) ?? script.scenes[0];
  const local = frame - Math.round(scene.start * fps);
  const pop = spring({ frame: local, fps, config: { damping: 12, stiffness: 260 } });
  const opacity = 1; // カットで切り替える(フェードしない)
  const statPop = spring({ frame: local - 3, fps, config: { damping: 13, stiffness: 200 } });

  const made = pairsMade(layout, t);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      {/* 上部テロップ(投稿UIを避けて少し下げる) */}
      <div
        style={{
          position: "absolute",
          top: 250,
          left: 0,
          width: 1080,
          padding: "0 40px",
          boxSizing: "border-box",
          textAlign: "center",
          opacity,
          transform: `scale(${0.8 + pop * 0.2})`,
          transformOrigin: "50% 0%",
        }}
      >
        {scene.caption.split("\n").map((line, i) => (
          <div
            key={i}
            style={{
              fontSize: 84,
              lineHeight: 1.22,
              fontWeight: 900,
              color: "#fff",
              WebkitTextStroke: "16px #151515",
              paintOrder: "stroke fill",
              letterSpacing: 2,
            }}
          >
            {renderLine(line)}
          </div>
        ))}
      </div>

      {/* 下部カウンター */}
      {scene.counter && (
        <div
          style={{
            position: "absolute",
            top: 1400,
            left: 0,
            width: 1080,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "rgba(14, 18, 44, 0.97)",
              border: "5px solid #ffd21f",
              borderRadius: 28,
              padding: "18px 56px 22px",
              textAlign: "center",
              minWidth: 520,
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            }}
          >
            <div style={{ color: "#fff", fontSize: 34, fontWeight: 700, opacity: 0.9 }}>
              {scene.counter.label}
            </div>
            <div style={{ color: "#ffd21f", fontSize: 92, fontWeight: 900, lineHeight: 1.1 }}>
              {made}
              <span style={{ fontSize: 44, color: "#fff", marginLeft: 10 }}>
                / {script.pairCount} {scene.counter.unit}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 吹き出し(左右の人形のセリフ) */}
      {scene.bubbles &&
        scene.bubbles.map((b, i) => {
          const appear = spring({ frame: local - Math.round(i * 0.8 * fps) - 4, fps, config: { damping: 13, stiffness: 220 } });
          const left = b.who === "L";
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: 1330 + i * 190,
                [left ? "left" : "right"]: 70,
                maxWidth: 760,
                background: "#fff",
                border: `8px solid ${left ? "#ef7fa6" : "#3b8be0"}`,
                borderRadius: 40,
                padding: "20px 34px",
                color: "#222",
                fontSize: 50,
                whiteSpace: "pre-line",
                fontWeight: 800,
                lineHeight: 1.3,
                boxShadow: "0 8px 22px rgba(0,0,0,0.3)",
                transform: `scale(${0.6 + appear * 0.4})`,
                transformOrigin: left ? "0% 50%" : "100% 50%",
                opacity: Math.min(1, appear * 1.6),
              }}
            >
              {renderLine(b.text)}
            </div>
          );
        })}

      {/* 数字・比較カード */}
      {scene.stat && (
        <div
          style={{
            position: "absolute",
            top: 1330,
            left: 0,
            width: 1080,
            display: "flex",
            justifyContent: "center",
            transform: `scale(${0.7 + statPop * 0.3})`,
            opacity: Math.min(1, statPop * 1.5),
          }}
        >
          <div
            style={{
              background: "rgba(14, 18, 44, 0.97)",
              border: "5px solid #ffd21f",
              borderRadius: 28,
              padding: "18px 44px 22px",
              textAlign: "center",
              minWidth: 620,
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            }}
          >
            {scene.stat.big && (
              <div style={{ color: "#ffd21f", fontSize: 112, fontWeight: 900, lineHeight: 1.1 }}>
                {scene.stat.big}
              </div>
            )}
            {scene.stat.lines.map((ln, i) => (
              <div key={i} style={{ color: "#fff", fontSize: 44, fontWeight: 800, lineHeight: 1.45 }}>
                {renderLine(ln)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 注釈(断定を避ける一言) */}
      <div
        style={{
          position: "absolute",
          bottom: 36,
          left: 40,
          width: 1000,
          textAlign: "left",
          color: "#fff",
          opacity: 0.5,
          fontSize: 22,
          fontWeight: 500,
          textShadow: "0 1px 3px rgba(0,0,0,0.6)",
        }}
      >
        ※{script.note}
      </div>
      {scene.source && (
        <div
          style={{
            position: "absolute",
            top: 1330,
            left: 0,
            width: 1080,
            textAlign: "center",
            color: "#fff",
            fontSize: 32,
            fontWeight: 700,
            textShadow: "0 2px 6px rgba(0,0,0,0.8)",
          }}
        >
          {scene.source}
        </div>
      )}
    </AbsoluteFill>
  );
};
