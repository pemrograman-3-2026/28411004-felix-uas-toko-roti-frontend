'use client'

import Link from "next/link";
import { IMenu } from "./menu/admin.menu";

export default function Sidebar({
  isOpen,
  listMenu,
  collapsed,
  onClose,
}: {
  isOpen: boolean;
  listMenu: IMenu;
  collapsed: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className={`sidebar ${isOpen ? "open" : ""} ${
        collapsed ? "collapsed" : ""
      }`}
    >
      <div className="sidebar-brand">
        {!collapsed && (
          <span className="brand-name">
            ROTI-LIK
          </span>
        )}

        <button
          className="btn d-md-none ms-auto"
          style={{ color: "white" }}
          onClick={onClose}
        >
          ✕
        </button>
      </div>

      <nav className="mt-2">
        <ul className="nav flex-column">
          {listMenu.map((menu, index) => {
            const Icon = menu.icon;

            return (
              <li
                className="nav-item"
                key={menu.to ?? index}
              >
                <Link
                  href={menu.to}
                  className="nav-link"
                  onClick={onClose}
                  title={collapsed ? menu.label : ""}
                >
                  <span className="nav-icon">
                    <Icon size={18} />
                  </span>

                  {!collapsed && (
                    <span className="nav-label">
                      {menu.label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}