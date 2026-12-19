/**
 * Core team tabs on the About page (_includes/core-team-tabs.html).
 *
 * Gives each term its own link, like the apprentice batch pages:
 * /about.html#core-team-2023-2026 opens that tab, and switching tabs updates the
 * URL. Panes are named "<hash>-pane" so the hash never matches an element id,
 * which keeps the browser from jumping to a hidden pane.
 */
document.addEventListener("DOMContentLoaded", () => {
  const tablist = document.querySelector(".core-team-tabs")
  if (!tablist || typeof bootstrap === "undefined") return

  const tabs = Array.from(tablist.querySelectorAll('[data-bs-toggle="tab"]'))

  const openFromHash = () => {
    if (!window.location.hash) return
    const tab = tabs.find(
      (t) => t.dataset.bsTarget === `${window.location.hash}-pane`
    )
    if (!tab) return
    bootstrap.Tab.getOrCreateInstance(tab).show()
    tablist.scrollIntoView()
  }

  for (const tab of tabs) {
    tab.addEventListener("shown.bs.tab", () => {
      const hash = tab.dataset.bsTarget.replace(/-pane$/, "")
      history.replaceState(null, "", hash)
    })
  }

  openFromHash()
  window.addEventListener("hashchange", openFromHash)
})
