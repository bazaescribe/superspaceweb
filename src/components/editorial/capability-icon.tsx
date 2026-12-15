import { HugeiconsIcon } from "@hugeicons/react";
import {
  AlertSquareIcon,
  BulbIcon,
  CheckListIcon,
  CloudIcon,
  CloudUploadIcon,
  DatabaseLockedIcon,
  Flowchart01Icon,
  GitBranchIcon,
  GitCompareIcon,
  GitMergeIcon,
  Globe02Icon,
  IdIcon,
  Layers01Icon,
  Link01Icon,
  Robot01Icon,
  Shield01Icon,
  SparklesIcon,
  Tablet01Icon,
  UserGroupIcon,
  UserRemove01Icon,
  WavingHand01Icon,
  WorkHistoryIcon,
} from "@hugeicons/core-free-icons";
import type { CapabilityIcon as IconName } from "@/lib/editorial/capabilities";

/** Icon and accent per capability. Accents follow the Figma capability grids. */
const icons: Record<IconName, { icon: typeof SparklesIcon; color: string }> = {
  objects: { icon: GitMergeIcon, color: "#7c3aed" },
  rules: { icon: Flowchart01Icon, color: "#0d9488" },
  views: { icon: BulbIcon, color: "#db2777" },
  roles: { icon: IdIcon, color: "#ea580c" },
  actions: { icon: Robot01Icon, color: "#6d28d9" },
  intelligence: { icon: SparklesIcon, color: "#65a30d" },
  exceptions: { icon: AlertSquareIcon, color: "#9333ea" },
  activity: { icon: WorkHistoryIcon, color: "#0891b2" },
  relationships: { icon: Link01Icon, color: "#d97706" },
  files: { icon: CloudIcon, color: "#e11d48" },
  integrations: { icon: Tablet01Icon, color: "#f97316" },
  comments: { icon: WavingHand01Icon, color: "#7c3aed" },
  tenant: { icon: DatabaseLockedIcon, color: "#65a30d" },
  authorization: { icon: Shield01Icon, color: "#0284c7" },
  revocation: { icon: UserRemove01Icon, color: "#ea580c" },
  audit: { icon: GitCompareIcon, color: "#7c3aed" },
  transitions: { icon: GitBranchIcon, color: "#0d9488" },
  validation: { icon: CheckListIcon, color: "#d97706" },
  versions: { icon: Layers01Icon, color: "#9333ea" },
  updates: { icon: CloudUploadIcon, color: "#7c3aed" },
  cloud: { icon: CloudIcon, color: "#e11d48" },
  anywhere: { icon: Globe02Icon, color: "#f97316" },
  collaboration: { icon: UserGroupIcon, color: "#7c3aed" },
};

export function CapabilityIcon({ name }: { name: IconName }) {
  const { icon, color } = icons[name];
  return <HugeiconsIcon icon={icon} size={20} color={color} strokeWidth={1.5} aria-hidden="true" />;
}
