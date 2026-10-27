import type { ReactNode } from "react";

import { RegisterProvider } from "@/components/auth/RegisterContext";

export default function RegisterLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <RegisterProvider>{children}</RegisterProvider>;
}