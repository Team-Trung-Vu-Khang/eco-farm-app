import {
  AdminLayout,
  MobileAppLayout,
  RadixToaster,
  TooltipProvider,
  useIsMobile,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Suspense, useEffect, useMemo, useState } from "react";
import AppRouter from "./AppRouter";
import { AppLoadingState } from "./components/AppLoadingState";
import { getAppAccountMenuItems } from "./config/menu";
import { AuthWrapper } from "./features/auth/components/AuthWrapper";
import { useRegions } from "./features/farm/hooks/useRegions";
import { useSelectedWorkspaceId } from "./features/workspace";
import { OnboardRegionDialog } from "./pages/region-chart/region-basic-distribution/components/OnboardRegionDialog";
import { PersonalInfoBottomSheet } from "./pages/profile/components/PersonalInfoBottomSheet";

import { WorkspaceChangeHandler } from "./components/WorkspaceChangeHandler";
import { ScrollToTop } from "./components/ScrollToTop";
import { useCurrentUser } from "./features/auth/hooks/useCurrentUser";
import { NotificationBell } from "./layouts/mobile/NotificationBell";
import { SwitchToMobileAppButton } from "./layouts/mobile/SwitchToMobileAppButton";
import { MobileRouteGuard } from "./layouts/mobile/MobileRouteGuard";
import { useMobileUiMode } from "./shared/hooks/useMobileUiMode";
import { MobileHeaderSubtitle } from "./layouts/mobile/MobileHeaderSubtitle";

interface OnboardCheckerProps {
  children: React.ReactNode;
}

const OnboardChecker: React.FC<OnboardCheckerProps> = ({ children }) => {
  const [showOnboard, setShowOnboard] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const workspaceId = useSelectedWorkspaceId();

  // Reset trạng thái kiểm tra và đóng modal cũ khi người dùng đổi workspace
  useEffect(() => {
    setHasChecked(false);
    setShowOnboard(false);
  }, [workspaceId]);

  // Chỉ gọi API lấy danh sách vùng trồng khi ĐÃ CÓ workspaceId
  const { response, isLoading, isError, refetch } = useRegions({
    params: {
      page: 0,
      size: 1, // Chỉ lấy 1 bản ghi để tối ưu tốc độ kiểm tra
      domainCode: "CROP",
    },
    enabled: Boolean(workspaceId),
  });

  const { currentUser, isLoading: isLoadingUser } = useCurrentUser();

  useEffect(() => {
    // Chỉ tự động kích hoạt Dialog khi:
    // 1. Đã có workspaceId
    // 2. Dữ liệu vùng trồng và dữ liệu user đã tải xong (không lỗi, không loading)
    // 3. User không thuộc các role loại trừ (MEVI_SUPER_ADMIN, MEVI_ADMIN, MEVI_FARM_ADMIN)
    // 4. Danh sách vùng trồng trống và chưa kiểm tra onboarding
    if (
      workspaceId &&
      !isLoading &&
      !isError &&
      response &&
      !isLoadingUser &&
      currentUser
    ) {
      const userRoles = currentUser.roleCodes ?? [];
      const hasExcludedRole = userRoles.some((role) =>
        ["MEVI_SUPER_ADMIN", "MEVI_ADMIN", "MEVI_FARM_ADMIN"].includes(role),
      );

      if (!hasExcludedRole && response.totalElements === 0 && !hasChecked) {
        // if (response.totalElements === 0 && !hasChecked) {
        setShowOnboard(true);
        setHasChecked(true);
      } else {
        setHasChecked(true);
      }
    }
  }, [
    workspaceId,
    isLoading,
    isError,
    response,
    isLoadingUser,
    currentUser,
    hasChecked,
  ]);

  const handleOnboardSuccess = () => {
    setShowOnboard(false);
    refetch();
  };

  return (
    <>
      {children}
      <OnboardRegionDialog
        open={showOnboard}
        onSuccess={handleOnboardSuccess}
      />
    </>
  );
};

function App() {
  const isMobile = useIsMobile();
  const mobileUiMode = useMobileUiMode();
  // Điện thoại mặc định dùng giao diện mobile (bottom nav); người dùng có thể
  // chuyển về giao diện hiện tại trong trang Tài khoản.
  const useMobileApp = isMobile && mobileUiMode === "app";
  const [isPersonalInfoOpen, setIsPersonalInfoOpen] = useState(false);
  const accountMenuItems = useMemo(
    () => getAppAccountMenuItems(() => setIsPersonalInfoOpen(true)),
    [],
  );

  const content = (
    <Suspense fallback={<AppLoadingState />}>
      <ScrollToTop />
      <WorkspaceChangeHandler />
      <OnboardChecker>
        <AppRouter />
      </OnboardChecker>
    </Suspense>
  );

  return (
    <TooltipProvider>
      <AuthWrapper>
        {useMobileApp ? (
          <MobileRouteGuard>
            <MobileAppLayout
              brandSubtitle={<MobileHeaderSubtitle />}
              // headerActions={<NotificationBell />}
              ignoredHeaderRoutes={["/", "/home"]}
              extraExcludedPaths={["/diary", "/history"]}
            >
              {content}
            </MobileAppLayout>
          </MobileRouteGuard>
        ) : (
          <AdminLayout isDev accountMenuItems={accountMenuItems}>
            {content}
            <PersonalInfoBottomSheet
              side="right"
              open={isPersonalInfoOpen}
              onOpenChange={setIsPersonalInfoOpen}
            />
          </AdminLayout>
        )}
        {isMobile && mobileUiMode === "classic" && <SwitchToMobileAppButton />}
        <RadixToaster />
      </AuthWrapper>
    </TooltipProvider>
  );
}

export default App;
