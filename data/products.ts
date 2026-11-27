import { images, type MediaImage } from "@/config/media";
import type { ProjectCategory } from "./projects";

export type ProductCategory = {
  id: string;
  title: string;
  description: string;
  /** Photograph — see `config/media.ts` for source and license. */
  image: MediaImage;
  /** Points shown in the "Подробнее" dialog. Copy to be confirmed by the company. */
  details: string[];
  /** Matching filter in the projects gallery, if any. */
  projectCategory?: ProjectCategory;
};

export const products: ProductCategory[] = [
  {
    id: "showers",
    title: "Душевые кабины",
    description:
      "Душевые ограждения из закалённого стекла по размерам вашего санузла — от лаконичной перегородки до кабины с распашной дверью.",
    image: images.products.showers,
    details: ["Фиксированные, распашные и раздвижные конструкции","Прямые, угловые и нестандартные конфигурации","Прозрачное, матовое или тонированное стекло"],
    projectCategory: "showers",
  },
  {
    id: "partitions",
    title: "Стеклянные перегородки",
    description:
      "Зонирование пространства без потери света: офисные и интерьерные перегородки с прозрачным, матовым или тонированным стеклом.",
    image: images.products.partitions,
    details: ["Цельностеклянные и каркасные перегородки","Для офисов, квартир и коммерческих помещений","Возможность встроить дверь в перегородку"],
    projectCategory: "partitions",
  },
  {
    id: "doors",
    title: "Стеклянные двери",
    description:
      "Распашные и раздвижные цельностеклянные двери, которые сохраняют ощущение простора и визуальную лёгкость интерьера.",
    image: images.products.doors,
    details: ["Распашные, маятниковые и раздвижные системы","Межкомнатные и офисные двери","Подбор фурнитуры под интерьер"],
    projectCategory: "doors",
  },
  {
    id: "railings",
    title: "Стеклянные ограждения",
    description:
      "Ограждения для лестниц, балконов и террас — безопасность без визуального барьера между вами и пространством.",
    image: images.products.railings,
    details: ["Лестничные, балконные и террасные ограждения","Закалённое или многослойное стекло","Поручень по проекту или без него"],
    projectCategory: "railings",
  },
  {
    id: "mirrors",
    title: "Зеркала",
    description:
      "Зеркала и зеркальные панели нужного формата с аккуратной обработкой кромки — для ванных комнат, прихожих и залов.",
    image: images.products.mirrors,
    details: ["Зеркала любой формы по вашим размерам","Шлифовка и полировка кромки","Зеркальные панели для стен"],
    projectCategory: "mirrors",
  },
  {
    id: "storefront",
    title: "Витражные окна",
    description:
      "Витражное остекление входных групп, витрин и фасадов — больше света и современный облик здания.",
    image: images.products.storefront,
    details: ["Входные группы и витрины", "Остекление коммерческих помещений", "Изготовление по размерам проёма"],
  },
  {
    id: "triplex",
    title: "Триплекс",
    description:
      "Многослойное безопасное стекло: при ударе осколки удерживаются плёнкой. Для ограждений, навесов и перегородок.",
    image: images.products.triplex,
    details: ["Ограждения, перила и балконы", "Навесы и стеклянные кровли", "Перегородки с повышенными требованиями к безопасности"],
  },
  {
    id: "custom",
    title: "Изделия из стекла на заказ",
    description:
      "Столешницы, полки, фартуки и нестандартные элементы — изготовим изделие по вашему эскизу и точным размерам.",
    image: images.products.custom,
    details: ["Столешницы, полки и кухонные фартуки","Изготовление по эскизу заказчика","Сверление и вырезы под крепёж"],
  },
];

export const productTitles = products.map((p) => p.title);
