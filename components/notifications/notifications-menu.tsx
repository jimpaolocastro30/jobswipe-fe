"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/lib/api/notifications";
import { cn } from "@/lib/utils";

export function NotificationsMenu() {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["notifications"],
    queryFn: () => fetchNotifications({ limit: 30 }),
    enabled: open,
  });

  const markRead = useMutation({
    mutationFn: markNotificationRead,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const markAll = useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const unread = (query.data ?? []).filter((n) => !n.read).length;

  return (
    <div className="relative">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="relative gap-1.5"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Bell className="size-4" aria-hidden />
        <span className="hidden sm:inline">Alerts</span>
        {unread > 0 ? (
          <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
            {unread > 9 ? "9+" : unread}
          </span>
        ) : null}
      </Button>

      {open ? (
        <div
          className="absolute right-0 z-50 mt-2 w-[min(100vw-2rem,22rem)] rounded-xl border bg-popover p-2 shadow-lg ring-1 ring-foreground/10"
          role="menu"
        >
          <div className="mb-2 flex items-center justify-between gap-2 px-1">
            <p className="font-medium text-sm">Notifications</p>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={markAll.isPending || unread === 0}
              onClick={() => markAll.mutate()}
            >
              Mark all read
            </Button>
          </div>
          <ul className="max-h-64 space-y-1 overflow-y-auto">
            {query.isLoading ? (
              <li className="px-2 py-3 text-muted-foreground text-sm">Loading…</li>
            ) : null}
            {(query.data ?? []).map((n) => {
              const id = n.id ?? n._id;
              return (
                <li key={id}>
                  <button
                    type="button"
                    role="menuitem"
                    className={cn(
                      "w-full rounded-lg px-2 py-2 text-left text-sm hover:bg-muted",
                      !n.read && "bg-muted/50",
                    )}
                    onClick={() => {
                      if (!n.read) markRead.mutate(id);
                    }}
                  >
                    <p className="font-medium">{n.title}</p>
                    {n.body ? (
                      <p className="line-clamp-2 text-muted-foreground text-xs">
                        {n.body}
                      </p>
                    ) : null}
                  </button>
                </li>
              );
            })}
            {query.isSuccess && (query.data?.length ?? 0) === 0 ? (
              <li className="px-2 py-3 text-muted-foreground text-sm">
                No notifications.
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
