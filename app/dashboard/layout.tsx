import { DashboardShell } from "@/components/DashboardShell";
import { auth } from "@/auth";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();
    const userName = session?.user?.name || "";

    return (
        <DashboardShell userName={userName}>
            {children}
        </DashboardShell>
    );
}
