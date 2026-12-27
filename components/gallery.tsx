"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { portfolios, ROLES, type Role } from "@/data/portfolios";

const usedRoles = ROLES.filter((role) => portfolios.some((p) => p.role === role));

const toParam = (role: Role) => role.toLowerCase().replaceAll(" ", "-");

const ROLE_CHANGE = "rolechange";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(ROLE_CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(ROLE_CHANGE, onChange);
  };
}

const readParam = () => new URLSearchParams(window.location.search).get("role");

function selectRole(role: Role | null) {
  window.history.pushState(null, "", role ? `?role=${toParam(role)}` : window.location.pathname);
  window.dispatchEvent(new Event(ROLE_CHANGE));

  // Deep in the grid, a new filter should start from its first card.
  // This comes after pushState so Back returns to the old scroll position.
  const main = document.querySelector("main");
  if (main && main.getBoundingClientRect().top < 0) main.scrollIntoView();
}

/**
 * The role lives in the address, so a filtered view can be shared and Back works.
 * The server always renders the full grid.
 */
export function Gallery() {
  const param = useSyncExternalStore(subscribe, readParam, () => null);
  const role = usedRoles.find((r) => toParam(r) === param) ?? null;
  const filterRef = useRef<HTMLDivElement>(null);

  // On small screens the row scrolls sideways: keep the selected role in view.
  useEffect(() => {
    const row = filterRef.current;
    const selected = row?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!row || !selected) return;
    const r = row.getBoundingClientRect();
    const s = selected.getBoundingClientRect();
    row.scrollLeft += s.left + s.width / 2 - (r.left + r.width / 2);
  }, [role]);

  const shown = role ? portfolios.filter((p) => p.role === role) : portfolios;

  return (
    <>
      <div className="filter-bar">
        <div ref={filterRef} className="filter" role="group" aria-label="Filter by role">
          {[null, ...usedRoles].map((option) => (
            <button
              key={option ?? "all"}
              type="button"
              aria-pressed={option === role}
              onClick={() => option !== role && selectRole(option)}
            >
              {option ?? "All"}
            </button>
          ))}
        </div>
      </div>

      <p className="visually-hidden" role="status">
        {shown.length} {shown.length === 1 ? "portfolio" : "portfolios"} shown
      </p>

      <ul className="grid">
        {shown.map((portfolio, index) => (
          <li key={portfolio.slug}>
            <a className="card" href={portfolio.url} target="_blank" rel="noopener">
              <span className="shot">
                <Image
                  src={`/portfolios/${portfolio.slug}.webp`}
                  alt=""
                  width={1600}
                  height={1200}
                  sizes="(min-width: 1680px) 512px, (min-width: 1000px) 31vw, (min-width: 620px) 46vw, 92vw"
                  loading={index < 3 ? "eager" : "lazy"}
                />
              </span>
              <span className="caption">
                <span className="name">{portfolio.name}</span>
                <span className="role">{portfolio.role}</span>
                <span className="visually-hidden">(opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
