// Compact Buttons - Simply. Dark. - Shadow | Fixed Script
;(() => {
  const TITLE_BAR_SELECTOR = "._3cykd-VfN_xBxf3Qxriccm"
  const BOTTOM_BAR_SELECTOR = "._1_yS5UP7el0aN4vntx3dx"
  // Gap (px) between the moved buttons and the first visible title bar button
  const GAP = 5

  let currentTitleBar = null
  let currentBottomBar = null
  let currentRow = null
  let titleBarObserver = null
  let bottomBarObserver = null
  let resizeObserver = null

  // Left edge of the leftmost visible control inside the title bar.
  // Steam keeps adding components to TitleBarControls (some render empty or
  // hidden by the theme), so measuring the container's width plus a fixed
  // window-button offset no longer lands next to the notification bell.
  // Only the bar's own in-flow buttons count. Hover tooltips/popups that
  // Steam mounts inside the bar are absolutely/fixed positioned (often
  // off-screen while measuring) and must be ignored, or the moved buttons
  // get pushed off-screen whenever you hover e.g. the account avatar.
  function leftmostVisibleEdge(container) {
    const box = container.getBoundingClientRect()
    let left = Infinity
    for (const child of container.children) {
      const style = getComputedStyle(child)
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") continue
      if (style.position === "absolute" || style.position === "fixed") continue
      const rect = child.getBoundingClientRect()
      if (rect.width < 1 || rect.height < 1) continue
      if (rect.left < box.left - 1 || rect.right > box.right + 1) continue
      left = Math.min(left, rect.left)
    }
    return left === Infinity ? box.left : left
  }

  const ROW_SELECTOR = "._3vCzSrrXZzZjVJFZNg9SGu" // Downloads / Add Game / Friends row
  const TAB_SELECTOR = "._7AlhCx3XGzBeIrQaCneUD" // Library / Store / Community tabs

  // Only write a style when it actually changes. Writing the same value still
  // fires the bottom bar's style observer, which re-ran applyPosition every
  // animation frame forever.
  function setImportant(el, prop, value) {
    if (el.style.getPropertyValue(prop) !== value || el.style.getPropertyPriority(prop) !== "important") {
      el.style.setProperty(prop, value, "important")
    }
  }

  function tabsRightEdge() {
    let right = 0
    for (const tab of document.querySelectorAll(TAB_SELECTOR)) {
      const rect = tab.getBoundingClientRect()
      if (rect.width >= 1 && rect.height >= 1) right = Math.max(right, rect.right)
    }
    return right
  }

  // Keep the button row centred in the window, but always inside the free
  // space between the nav tabs and the title bar controls. If it doesn't fit,
  // collapse Downloads to its icon ("kat-topbar-narrow"); if it still doesn't
  // fit, hide the row ("kat-topbar-hidden") rather than overlap the tabs.
  function layoutRow() {
    const row = currentBottomBar.querySelector(ROW_SELECTOR)
    if (!row) return

    const root = document.documentElement
    const left = tabsRightEdge() + GAP * 2
    const right = leftmostVisibleEdge(currentTitleBar) - GAP * 2
    const available = right - left

    // Measure the row at its natural position and full width
    root.classList.remove("kat-topbar-narrow", "kat-topbar-hidden")
    row.style.translate = "0px 0px"
    let rect = row.getBoundingClientRect()

    if (rect.width > available) {
      root.classList.add("kat-topbar-narrow")
      rect = row.getBoundingClientRect()
    }
    if (rect.width > available) {
      root.classList.add("kat-topbar-hidden")
      return
    }

    const half = rect.width / 2
    const desiredCentre = Math.min(Math.max(window.innerWidth / 2, left + half), right - half)
    const dx = Math.round(desiredCentre - (rect.left + half))
    row.style.translate = `${dx}px 0px`
  }

  function applyPosition() {
    if (!currentTitleBar || !currentBottomBar) return

    const parent = currentBottomBar.offsetParent || document.documentElement
    const parentBox = parent.getBoundingClientRect()
    // Never push the buttons past the left edge of the window
    const maxRight = Math.max(0, parentBox.width - currentBottomBar.offsetWidth)
    const right = Math.min(maxRight, Math.max(0, Math.round(parentBox.right - leftmostVisibleEdge(currentTitleBar) + GAP)))

    setImportant(currentBottomBar, "position", "absolute")
    setImportant(currentBottomBar, "left", "auto")
    // Position is measured, so the per-option margin compensations
    // (Main Window Buttons/*.css, Top Bar Reverse.css) must not stack on top.
    setImportant(currentBottomBar, "margin-right", "0")
    setImportant(currentBottomBar, "right", `${right}px`)

    layoutRow()
  }

  function cleanup() {
    if (titleBarObserver) {
      titleBarObserver.disconnect()
      titleBarObserver = null
    }
    if (bottomBarObserver) {
      bottomBarObserver.disconnect()
      bottomBarObserver = null
    }
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }
  }

  function setupObservers() {
    cleanup()

    titleBarObserver = new MutationObserver(() => {
      requestAnimationFrame(applyPosition)
    })
    titleBarObserver.observe(currentTitleBar, {
      attributes: true,
      childList: true,
      subtree: true,
    })

    bottomBarObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.attributeName === "style") {
          requestAnimationFrame(applyPosition)
        }
      }
    })
    bottomBarObserver.observe(currentBottomBar, {
      attributes: true,
      attributeFilter: ["style", "class"],
    })

    resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(applyPosition)
    })
    resizeObserver.observe(currentTitleBar)
    // The row changes width with the Downloads text
    if (currentRow) resizeObserver.observe(currentRow)
  }

  function init() {
    const titleBar = document.querySelector(TITLE_BAR_SELECTOR)
    const bottomBar = document.querySelector(BOTTOM_BAR_SELECTOR)

    if (!titleBar || !bottomBar) return false

    const row = bottomBar.querySelector(ROW_SELECTOR)
    const elementsChanged = titleBar !== currentTitleBar || bottomBar !== currentBottomBar || row !== currentRow

    currentTitleBar = titleBar
    currentBottomBar = bottomBar
    currentRow = row

    if (elementsChanged) {
      setupObservers()
    }

    applyPosition()
    return true
  }

  // Fires for every DOM change in the window (scrolling the library, hovering
  // a game...), so run at most once per frame and only redo the layout when
  // Steam has replaced the bars. Their own observers cover everything else.
  let bodyCheckPending = false
  const bodyObserver = new MutationObserver(() => {
    if (bodyCheckPending) return
    bodyCheckPending = true
    requestAnimationFrame(() => {
      bodyCheckPending = false
      const ready = [currentTitleBar, currentBottomBar, currentRow].every((el) => el && el.isConnected)
      if (!ready) init()
      resetGripIfNew()
    })
  })

  function startWatching() {
    init()

    if (document.body) {
      bodyObserver.observe(document.body, {
        childList: true,
        subtree: true,
      })
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startWatching)
  } else {
    startWatching()
  }

  // Steam's bottom-right resize grip (.window_resize_grip) is rendered inside
  // the Downloads/Friends bar this script moves into the top bar. Steam sizes
  // the native grip as the distance from the grip element to the window's
  // bottom-right corner, so with the element up in the top bar the "grip"
  // covers most of the right side of the window - including the minimise /
  // maximise / close buttons, which then only show a resize cursor and can't
  // be clicked. Cap it at Steam's own 24px corner size.
  const GRIP_SIZE = 24
  function capResizeGrip() {
    const win = window.SteamClient && window.SteamClient.Window
    if (!win || typeof win.SetResizeGrip !== "function" || win.SetResizeGrip.katCapped) return false
    const original = win.SetResizeGrip.bind(win)
    const capped = (width, height) =>
      original(width ? Math.min(width, GRIP_SIZE) : 0, height ? Math.min(height, GRIP_SIZE) : 0)
    capped.katCapped = true
    try {
      win.SetResizeGrip = capped
    } catch (e) {
      return false
    }
    if (win.SetResizeGrip !== capped) return false
    // Steam already set the oversized grip before this ran; reset it now
    if (document.querySelector(".window_resize_grip")) capped(GRIP_SIZE, GRIP_SIZE)
    return true
  }
  if (!capResizeGrip()) {
    const gripTimer = setInterval(() => capResizeGrip() && clearInterval(gripTimer), 500)
    setTimeout(() => clearInterval(gripTimer), 30000)
  }
  // Fallback if Steam's API object can't be patched: whenever Steam mounts a
  // new grip (e.g. after un-maximising), set the corner size again once its
  // own measurement has run.
  let lastGrip = null
  function resetGripIfNew() {
    const grip = document.querySelector(".window_resize_grip")
    if (grip === lastGrip) return
    lastGrip = grip
    const win = window.SteamClient && window.SteamClient.Window
    if (!grip || !win || typeof win.SetResizeGrip !== "function" || win.SetResizeGrip.katCapped) return
    for (const delay of [100, 500, 1500]) setTimeout(() => grip.isConnected && win.SetResizeGrip(GRIP_SIZE, GRIP_SIZE), delay)
  }

  window.addEventListener("load", init)
  window.addEventListener("resize", () => requestAnimationFrame(applyPosition))

  setInterval(init, 2000)
})()
