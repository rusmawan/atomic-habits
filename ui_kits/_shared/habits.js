/* Ban Kota — seed data shared by the UI kits. Registers window.BKData. */
(function () {
  const goodHabits = [
    { id: "g1", title: "Read 20 minutes", category: "Focus", icon: "BookOpen", streak: 21, doneToday: true },
    { id: "g2", title: "Drink 8 glasses of water", category: "Health", icon: "Droplet", streak: 9, doneToday: true },
    { id: "g3", title: "Morning workout", category: "Health", icon: "Dumbbell", streak: 5, doneToday: false },
    { id: "g4", title: "Meditate 10 minutes", category: "Mind", icon: "Brain", streak: 12, doneToday: false },
    { id: "g5", title: "Lights out by 11pm", category: "Sleep", icon: "Moon", streak: 3, doneToday: false },
  ];

  const badHabits = [
    { id: "b1", title: "No added sugar", category: "Health", icon: "Cookie", cleanDays: 3, safeToday: true },
    { id: "b2", title: "No doom-scrolling", category: "Focus", icon: "Smartphone", cleanDays: 7, safeToday: true },
    { id: "b3", title: "No cigarettes", category: "Health", icon: "Cigarette", cleanDays: 41, safeToday: true },
    { id: "b4", title: "No late-night snacking", category: "Health", icon: "Wine", cleanDays: 0, safeToday: false },
  ];

  const categories = ["Health", "Focus", "Mind", "Sleep", "Finance", "Social"];

  function greeting() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  }

  function todayLabel() {
    return new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  window.BKData = { goodHabits, badHabits, categories, greeting, todayLabel, user: { name: "Rushmun", initials: "R" } };
})();
