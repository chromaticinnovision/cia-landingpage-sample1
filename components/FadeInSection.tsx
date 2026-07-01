"use client";

import {
  ElementType,
  HTMLAttributes,
  ReactNode,
  useEffect,
  useRef,
  useState
} from "react";

type FadeInSectionProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  children: ReactNode;
};

export function FadeInSection({
  as: Component = "section",
  children,
  className = "",
  ...props
}: FadeInSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.18 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      className={`fade-section ${isVisible ? "is-visible" : ""} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
