import type { ReactNode } from "react";

import { AmbiMobileChrome } from "@/components/AmbiMobileChrome";

export default function MobileBrowseLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <AmbiMobileChrome>{children}</AmbiMobileChrome>;
}
