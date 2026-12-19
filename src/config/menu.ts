import { createElement } from "react";
import type { AccountMenuGroupConfig } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { LogOut, UserRound } from "lucide-react";
import { authApi } from "@/features/auth";

/**
 * Menu tài khoản (Avatar Header context menu) cho eco-farm-app, đồng bộ với fe-mevi-farm.
 */
// Thư viện ép class text-emerald-600 cho icon → override bằng inline style.
function RedLogOutIcon({ className }: { className?: string }) {
  return createElement(LogOut, {
    className,
    style: { color: "hsl(var(--destructive))" },
  });
}

export function getAppAccountMenuItems(
  onOpenPersonalInfo?: () => void,
): AccountMenuGroupConfig[] {
  return [
    ...(onOpenPersonalInfo
      ? [
          {
            items: [
              {
                label: "Thông tin cá nhân",
                icon: UserRound,
                onClick: ({ closeMenu }: { closeMenu: () => void }) => {
                  closeMenu();
                  onOpenPersonalInfo();
                },
              },
            ],
          },
        ]
      : []),
    {
      items: [
        {
          label: "Đăng xuất",
          icon: RedLogOutIcon,
          className: "text-destructive focus:text-destructive",
          onClick: () => {
            void authApi.logout();
          },
        },
      ],
    },
  ];
}
