export const CALCOM_LINK = "moses-obadeyi-lyzsd2/30min";
export const CALCOM_URL = `https://cal.com/${CALCOM_LINK}`;

// Scales the floating Cal.com modal card (+15% from 0.85 to 0.98)
export function applyCalModalScale() {
  if (typeof document === "undefined") return;

  const boxes = document.querySelectorAll("cal-modal-box");
  boxes.forEach((box) => {
    if (box && box.shadowRoot && !box.shadowRoot.querySelector("#cal-modal-scale-style")) {
      const style = document.createElement("style");
      style.id = "cal-modal-scale-style";
      style.textContent = `
        .modal-box {
          transform: translateY(-50%) translateX(-50%) scale(0.98) !important;
          transform-origin: center center !important;
        }
        @media (max-width: 640px) {
          .modal-box {
            transform: translateY(-50%) translateX(-50%) scale(0.98) !important;
          }
        }
      `;
      box.shadowRoot.appendChild(style);
    }
  });
}

// Observe DOM continuously
if (typeof window !== "undefined" && typeof MutationObserver !== "undefined") {
  const observer = new MutationObserver(applyCalModalScale);
  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    window.addEventListener("DOMContentLoaded", () => {
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }
}

export function openCalcom(e) {
  if (e) {
    if (typeof e.preventDefault === "function") e.preventDefault();
    if (typeof e.stopPropagation === "function") e.stopPropagation();
  }

  // Pre-apply scale
  applyCalModalScale();

  // Use Cal.com API to launch modal directly
  if (typeof window !== "undefined" && window.Cal) {
    try {
      window.Cal("modal", {
        calLink: CALCOM_LINK,
        config: {
          layout: "month_view",
          theme: "dark"
        }
      });
      setTimeout(applyCalModalScale, 50);
      setTimeout(applyCalModalScale, 150);
      setTimeout(applyCalModalScale, 300);
      return;
    } catch (err) {
      console.error("Cal.com modal error:", err);
    }
  }

  // If window.Cal is not immediately ready, poll briefly
  if (typeof window !== "undefined") {
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (window.Cal) {
        clearInterval(interval);
        window.Cal("modal", {
          calLink: CALCOM_LINK,
          config: {
            layout: "month_view",
            theme: "dark"
          }
        });
        setTimeout(applyCalModalScale, 50);
        setTimeout(applyCalModalScale, 150);
        setTimeout(applyCalModalScale, 300);
      } else if (attempts > 20) {
        clearInterval(interval);
        window.open(CALCOM_URL, "_blank", "noopener,noreferrer");
      }
    }, 100);
  }
}
