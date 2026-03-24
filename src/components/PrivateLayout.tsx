import type { ReactNode } from "react";

export type PrivateNavItem = {
  key: string;
  label: string;
  onClick: () => void;
  isLogout?: boolean;
};

type PrivateLayoutProps = {
  navItems: PrivateNavItem[];
  activeKey?: string;
  children: ReactNode;
};

export default function PrivateLayout({
  navItems,
  activeKey,
  children,
}: PrivateLayoutProps) {
  return (
    <div className="dashboard-shell">
      <nav className="dashboard-nav">
        <div className="dashboard-nav__brand">Translation AI</div>
        <div className="dashboard-nav__menu">
          {navItems.map((item) => {
            const classes = ["dashboard-nav__button"];

            if (item.key === activeKey) {
              classes.push("is-active");
            }

            if (item.isLogout) {
              classes.push("is-logout");
            }

            return (
              <button
                key={item.key}
                type="button"
                className={classes.join(" ")}
                onClick={item.onClick}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
