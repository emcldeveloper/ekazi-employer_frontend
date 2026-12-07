import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { FRONTEND_URL } from "@/config/config";

import { useProfile } from "@/hooks/profile";
import { useQueryClient } from "@tanstack/react-query";
import { BellIcon, LogOutIcon } from "lucide-react";
import { Outlet, useNavigate } from "react-router-dom";
import { AppSidebar } from "./AppSidebar";
import { useNotifications } from "@/hooks/notifications";

export default function NewPage() {
  const queryClient = useQueryClient();

  const navigate = useNavigate();

  const { data: notifications } = useNotifications({});
  const unReadNotifications = notifications?.unread_count ?? 0;

  const { data: companyProfile } = useProfile();
  const profile = companyProfile?.data;

  const handleLogout = () => {
    localStorage.clear();

    queryClient.clear();

    window.location.replace(FRONTEND_URL);
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-50 bg-background flex items-center justify-between h-16 shrink-0 border-b gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2" />
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="text-base text-muted-foreground font-semibold">
                {profile?.name}
              </span>
            </div>
          </div>

          {/*  */}
          <div className="flex items-center gap-2 px-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate("/app/notifications")}
              className="relative"
            >
              <BellIcon size={20} />

              {unReadNotifications > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-3 min-w-3 items-center justify-center rounded-full bg-Orange px-1 text-[10px] font-semibold text-white">
                  {unReadNotifications > 99 ? "99+" : unReadNotifications}
                </span>
              )}
            </Button>

            <ThemeToggle />

            <div className="hidden sm:block">
              <Button variant="secondary" size="icon" onClick={handleLogout}>
                <LogOutIcon />
              </Button>
            </div>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-4 p-4">
          <Outlet />
        </div>

        <div className="mb-4 flex items-center justify-center w-full text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Powered by ekazi. All rights reserved.
          </p>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
