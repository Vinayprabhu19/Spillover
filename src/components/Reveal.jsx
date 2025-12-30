import useRevealOnScroll from "../hooks/useRevealOnScroll";

export default function Reveal({ children }) {
  const [ref, visible] = useRevealOnScroll();

  return (
    <div ref={ref} className={`reveal ${visible ? "visible" : ""}`}>
      {children}
    </div>
  );
}
