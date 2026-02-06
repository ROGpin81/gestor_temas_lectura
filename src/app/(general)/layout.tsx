'use client'

import NavBarLecturas from "../../components/NavBarLecturas";

export default function GeneralLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div>
      <NavBarLecturas />
      <main className="container py-4">{children}</main>
    </div>
  );
}
