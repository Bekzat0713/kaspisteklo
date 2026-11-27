import { Flame, Gem, PencilRuler, Scissors, Shapes, type LucideIcon } from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Изготовление стеклянных изделий",
    description: "Полный цикл: от замера и согласования эскиза до готового изделия.",
    icon: Shapes,
  },
  {
    title: "Обработка стекла",
    description: "Шлифовка и полировка кромки, сверление отверстий, вырезы под фурнитуру.",
    icon: Gem,
  },
  {
    title: "Закалка стекла",
    description: "Термическое упрочнение для изделий, к которым предъявляются требования безопасности.",
    icon: Flame,
  },
  {
    title: "Резка стекла",
    description: "Точный раскрой листового стекла и зеркал по заданным размерам.",
    icon: Scissors,
  },
  {
    title: "Изготовление по индивидуальным размерам",
    description: "Нестандартные формы и габариты — под конкретное пространство и задачу.",
    icon: PencilRuler,
  },
];
