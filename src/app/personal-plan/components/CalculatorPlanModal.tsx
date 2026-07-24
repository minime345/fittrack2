"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calculator, Scale, Target, Utensils, X } from "lucide-react";
import Link from "next/link";

type CalculatorPlanModalProps = {
  lang: "bg" | "en";
  open: boolean;
  onClose: () => void;
};

export function CalculatorPlanModal({ lang, open, onClose }: CalculatorPlanModalProps) {
  const copy = lang === "bg" ? {
    eyebrow: "Направи плана личен",
    title: "Започни с твоите калории и цели",
    text: "Въведи няколко основни данни в калкулатора, за да създадем план с порции, съобразени с теб.",
    benefits: [
      { icon: Target, title: "Точна дневна цел", text: "Изчисляваме калориите според твоето тяло, активност и цел." },
      { icon: Scale, title: "Подходящи порции", text: "Количествата във всяко ястие се настройват спрямо твоя резултат." },
      { icon: Utensils, title: "План за теб", text: "След това избираш цел, стил на хранене и нежелани продукти." },
    ],
    calculator: "Въведи моите данни",
    continue: "Продължи с примерен план",
    close: "Затвори",
  } : {
    eyebrow: "Make the plan personal",
    title: "Start with your calories and goals",
    text: "Add a few basic details in the calculator so we can create a plan with portions tailored to you.",
    benefits: [
      { icon: Target, title: "An accurate daily target", text: "We calculate calories from your body, activity level, and goal." },
      { icon: Scale, title: "Portions that fit", text: "The amount of every meal is adjusted to match your result." },
      { icon: Utensils, title: "A plan made for you", text: "Then choose your goal, eating style, and foods you want to avoid." },
    ],
    calculator: "Enter my details",
    continue: "Continue with a sample plan",
    close: "Close",
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#07110d]/70 p-3 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          role="presentation"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="calculator-plan-title"
            className="fit-surface relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] border p-5 shadow-2xl sm:p-8"
            initial={{ y: 28, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 22, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <button
              type="button"
              onClick={onClose}
              className="fit-secondary-button absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full"
              aria-label={copy.close}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-12">
              <div className="fit-logo-mark mb-4 flex h-12 w-12 items-center justify-center rounded-2xl">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <p className="fit-eyebrow">{copy.eyebrow}</p>
              <h2 id="calculator-plan-title" className="fit-section-title mt-2 max-w-xl text-2xl font-black leading-tight sm:text-3xl">
                {copy.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">{copy.text}</p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {copy.benefits.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <Icon className="h-5 w-5 text-green-400" />
                  <h3 className="mt-3 text-sm font-bold text-white">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-400">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 sm:flex-row">
              <Link
                href="/calculator"
                className="fit-primary-button inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl px-5 text-sm font-black"
                onClick={onClose}
              >
                <Calculator className="h-4 w-4" />
                {copy.calculator}
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="fit-secondary-button min-h-12 rounded-xl px-5 text-sm font-bold"
              >
                {copy.continue}
              </button>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
