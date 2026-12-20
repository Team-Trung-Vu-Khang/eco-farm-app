/**
 * Trình soạn thảo tự lấy focus khi mở bước nên kéo trang xuống giữa; đưa về đầu trang.
 * Truyền thẳng hàm này vào onStepChange vì StepperForm cuộn lại mỗi khi hàm này đổi tham chiếu.
 */
export function scrollToTop() {
  requestAnimationFrame(() => {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
}
