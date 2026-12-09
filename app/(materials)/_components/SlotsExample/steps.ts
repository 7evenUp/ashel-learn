import type { SlotsFeatures } from "./types"

export const slotsSteps = [
  {
    id: "intro",
    section: "Начало",
    title: "Соберём слот с нуля",
    description:
      "Листай статью: этот пример будет получать те возможности, которые ты только что разобрал.",
  },
  {
    id: "setup",
    section: "1.2",
    title: "Проверяем окружение",
    description:
      "Пока только React и кнопка. Нажми на неё — цвета поменяются, а кнопка пружинит.",
  },
  {
    id: "structure",
    section: "2.1–2.2",
    title: "Три столбика, девять ячеек",
    description:
      "Красным выделены центральные ячейки. Четыре сверху и четыре снизу нужны для прокрутки.",
  },
  {
    id: "viewport",
    section: "2.3",
    title: "Обозначаем видимую область",
    description:
      "Голубая рамка — окно высотой 220 px. Первый столбик сдвинут вверх на HIDDEN_SIZE.",
  },
  {
    id: "single",
    section: "2.3",
    title: "Первый барабан оживает",
    description:
      "Запусти прокрутку. Пока движется только первый столбик, а отмена возвращает его в начало.",
  },
  {
    id: "reels",
    section: "2.4",
    title: "Три независимые анимации",
    description:
      "У каждого столбика своя скорость. Остановка пока просто отменяет все три анимации.",
  },
  {
    id: "settle",
    section: "2.4",
    title: "Останавливаемся на награде",
    description:
      "Теперь столбики по очереди докручиваются до центра с небольшим отскоком.",
  },
  {
    id: "cabinet",
    section: "2.5",
    title: "Надеваем корпус",
    description:
      "Картинка поверх столбиков и overflow: hidden превращают конструкцию в игровой автомат.",
  },
  {
    id: "blur",
    section: "3.1 · блюр",
    title: "Прячем повторение картинок",
    description:
      "Во время вращения столбики размыты. Скорость пока прежняя — цикл ещё можно заметить.",
  },
  {
    id: "speed",
    section: "3.1 · скорость",
    title: "Добавляем скорость",
    description:
      "Один оборот занимает 0.06 / 0.08 / 0.07 секунды. При остановке награды снова становятся чёткими.",
  },
  {
    id: "outcomes",
    section: "3.2 · исходы",
    title: "Обычный исход или джекпот?",
    description:
      "Сначала запусти слот, затем выбери исход. Здесь блюр ещё исчезает сразу — как в первом варианте из статьи.",
  },
  {
    id: "individual-blur",
    section: "3.2 · MotionValue",
    title: "Блюр у каждого свой",
    description:
      "Попробуй джекпот: второй и третий столбики остаются размытыми до своей остановки.",
  },
  {
    id: "sound",
    section: "3.3",
    title: "Последний штрих — звук",
    description:
      "Включи звук и проверь оба исхода. У каждой остановки свой звук, у джекпота — отдельный финал.",
  },
] as const

export type SlotsStepId = (typeof slotsSteps)[number]["id"]

export type SlotsStepData = (typeof slotsSteps)[number]

export const isSlotsStepId = (id: string): id is SlotsStepId => {
  return slotsSteps.some((step) => step.id === id)
}

export const getSlotsStepIndex = (id: SlotsStepId) => {
  return slotsSteps.findIndex((step) => step.id === id)
}

export const getSlotsStep = (id: SlotsStepId) => {
  const step = slotsSteps.find((item) => item.id === id)
  if (!step) throw new Error(`Unknown slots step: ${id}`)
  return step
}

export const getSlotsFeatures = (id: SlotsStepId): SlotsFeatures => {
  const activeIndex = getSlotsStepIndex(id)
  const hasReached = (step: SlotsStepId) =>
    activeIndex >= getSlotsStepIndex(step)

  return {
    hasViewport: hasReached("viewport"),
    hasAnimation: hasReached("single"),
    hasAllReels: hasReached("reels"),
    hasSmoothStop: hasReached("settle"),
    hasCabinet: hasReached("cabinet"),
    hasBlur: hasReached("blur"),
    hasFastSpin: hasReached("speed"),
    hasOutcomes: hasReached("outcomes"),
    hasIndividualBlur: hasReached("individual-blur"),
  }
}
