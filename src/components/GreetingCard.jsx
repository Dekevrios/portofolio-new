import { useEffect, useState } from "react";

const WORDS = [
  "Hello",
  "Halo",
  "Hola",
  "Bonjour",
  "こんにちは",
  "안녕하세요",
  "Hallo",
  "Ciao",
  "Olá",
  "Salam",
];

export default function GreetingCard() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = WORDS[wordIndex];
    let delay = isDeleting ? 60 : 120;

    if (!isDeleting && charIndex === current.length) {
      delay = 1500; // jeda saat kata selesai diketik
    } else if (isDeleting && charIndex === 0) {
      delay = 400; // jeda sebelum mengetik kata berikutnya
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < current.length) {
          setCharIndex((prev) => prev + 1);
        } else {
          setIsDeleting(true);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex((prev) => prev - 1);
        } else {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % WORDS.length);
        }
      }
    }, delay);

    // Wajib dibersihkan agar tidak bentrok dengan StrictMode React
    return () => clearTimeout(timer);
  }, [wordIndex, charIndex, isDeleting]);

  const displayedText = WORDS[wordIndex].slice(0, charIndex);

  return (
    <section className="intro">
      <div className="greeting-card">
        <h1>
          <span>{displayedText}</span>
          <span className="cursor" aria-hidden="true" />
        </h1>
      </div>
    </section>
  );
}