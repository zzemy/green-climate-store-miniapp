import Link from "next/link";

import { ProfileDashboard } from "@/components/profile-dashboard";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  return (
    <main className="page-canvas">
      <div className="mx-auto flex max-w-[430px] flex-col px-4 py-5">
        <Button asChild variant="link" className="h-auto w-fit px-0 text-foreground/70">
          <Link href="/">← 返回首页</Link>
        </Button>
        <div className="mt-4">
          <ProfileDashboard />
        </div>
      </div>
    </main>
  );
}
