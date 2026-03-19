import { useEffect, useRef, useState } from "react";

interface AnimatedHeadingProps {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  tag?: "h1" | "h2" | "h3" | "h4";
  delay?: number;
}

interface WordToken {
  text: string;
  id: string;
}

function tokenize(sentence: string): WordToken[] {
  return sentence
    .split(" ")
    .map((word, pos) => ({ text: word, id: `w${pos}` }));
}

export default function AnimatedHeading({
  children,
  className = "",
  style,
  tag: Tag = "h2",
  delay = 0,
}: AnimatedHeadingProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const tokens = tokenize(children);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
      style={style}
      aria-label={children}
    >
      {tokens.map((token, i) => (
        <span
          key={token.id}
          className="inline-block overflow-hidden mr-[0.25em] last:mr-0"
          aria-hidden="true"
        >
          <span
            className="inline-block word-reveal"
            style={{
              transitionDelay: visible ? `${delay + i * 0.08}s` : "0s",
              transform: visible ? "translateY(0)" : "translateY(100%)",
              opacity: visible ? 1 : 0,
            }}
          >
            {token.text}
          </span>
        </span>
      ))}
    </Tag>
  );
}
