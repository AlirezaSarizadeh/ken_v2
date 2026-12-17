import { FiBookOpen, FiCamera, FiHome, FiInfo, FiLayers, FiMail, FiShoppingBag, FiUsers } from "react-icons/fi";
import { GiKatana } from "react-icons/gi";
import type { IconType } from "react-icons";

// Section IDs also identify the transition videos. They are independent of menu position.
export const sectionIcons: Record<number, IconType> = {
  1: FiHome,
  2: FiInfo,
  3: FiMail,
  4: FiLayers,
  5: FiCamera,
  6: FiShoppingBag,
  7: FiUsers,
  8: GiKatana,
};

export const BlogIcon = FiBookOpen;

export interface SectionNavProps {
  sections: { id: number; title: string }[];
  currentIndex: number;
  onSectionChange: (index: number) => void;
  locale: string;
}
