import { RefreshCw } from "lucide-react";
import type { DayPlan, Meal, PlanMealType } from "../types";
import { groupMealPortions } from "../planLogic";
import styles from "./WeeklyCards.module.css";

type Props = {
  t: any;
  lang: "bg" | "en";
  weeklyPlan: DayPlan[];
  mealTypeIcons: Record<PlanMealType, string>;
  mealTypeLabels: Record<PlanMealType, string>;
  openMeal: (dayIndex: number, mealType: PlanMealType, meal: Meal) => void;
  replaceMeal: (dayIndex: number, mealType: PlanMealType, oldSlug: string) => void;
};

const mealTypes = ["breakfast", "lunch", "dinner", "snack"] as const;

export function WeeklyCards({ t, lang, weeklyPlan, mealTypeIcons, mealTypeLabels, openMeal, replaceMeal }: Props) {
  return (
    <div className={styles.planner}>
      {weeklyPlan.map((day, idx) => (
        <article key={idx} className={styles.card}>
          <header className={styles.header}>
            <div className={styles.day}>
              <span className={styles.number} aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
              <h3 className={styles.title}>{t.Main.day} {idx + 1}</h3>
            </div>
            <span className={styles.calories}><span aria-hidden="true">🔥</span> {day.total.kcal} kcal</span>
          </header>
          <div className={styles.meals}>
            {mealTypes.map((type) => {
              const portions = groupMealPortions(day.meals[type]);
              return (
                <section key={type}>
                  {portions.length ? portions.map(({ meal, servings }, portionIndex) => (
                    <div key={meal.slug} className={styles.row}>
                      {portionIndex === 0 ? <h4 className={styles.label}><span aria-hidden="true" className={styles.emoji}>{mealTypeIcons[type]}</span> {mealTypeLabels[type]}</h4> : <span aria-hidden="true" />}
                      <div className={styles.mealName}>
                        <button type="button" className={styles.name} onClick={() => openMeal(idx, type, meal)}>
                          {meal.icon && <span aria-hidden="true" className={styles.mealIcon}>{meal.icon}</span>}
                          {meal.name[lang]}
                          {servings > 1 && <span className={styles.servings}>×{servings}</span>}
                        </button>
                      </div>
                      <button type="button" className={styles.replace}
                        onClick={() => replaceMeal(idx, type, meal.slug)}
                        aria-label={lang === "bg" ? `Смени ${meal.name[lang]}` : `Replace ${meal.name[lang]}`}>
                        <RefreshCw aria-hidden="true" size={15} />
                      </button>
                    </div>
                  )) : (
                    <div className={styles.row}>
                      <h4 className={styles.label}><span aria-hidden="true" className={styles.emoji}>{mealTypeIcons[type]}</span> {mealTypeLabels[type]}</h4>
                      <span className={styles.calories}>—</span>
                    </div>
                  )}
                </section>
              );
            })}
          </div>
          <footer className={styles.footer}>
            {[
              { label: t.Main.proteinLabel, value: day.total.protein, color: styles.protein },
              { label: t.Main.carb, value: day.total.carbs, color: styles.carbs },
              { label: t.Main.fat, value: day.total.fat, color: styles.fat },
            ].map(({ label, value, color }) => (
              <span key={label} className={`${styles.macro} ${color}`}>
                {String(label).replace(/:\s*$/, "")} <span className={styles.value}>{value}g</span>
              </span>
            ))}
          </footer>
        </article>
      ))}
    </div>
  );
}
