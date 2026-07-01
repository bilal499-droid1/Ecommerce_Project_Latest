// import React from "react";
import {
  X,
  Home,
  Package,
  Info,
  HelpCircle,
  ShoppingCart,
  List,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "../../store/slices/popupSlice";

const Sidebar = () => {
  const { authUser } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const menuItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Products", icon: Package, path: "/products" },
    { name: "About", icon: Info, path: "/about" },
    { name: "FAQ", icon: HelpCircle, path: "/faq" },
    { name: "Contact", icon: Phone, path: "/contact" },
    { name: "Cart", icon: ShoppingCart, path: "/cart" },
    authUser && { name: "My Orders", icon: List, path: "/orders" },
  ];

  const { isSidebarOpen } = useSelector((state) => state.popup);
  if (!isSidebarOpen) return null;

  return (
    <>
      {/* overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
        onClick={() => dispatch(toggleSidebar())}
      />

      {/* sidebar */}
      <div className="fixed left-0 top-0 z-50 h-full w-80 glass-panel animate-slide-in-left">
        <div className="flex items-center justify-between border-b border-[hsla(var(--glass-border))] p-6">
          <h2 className="text-xl font-semibold text-primary">Menu</h2>
          <button
            className="animate-smooth rounded-lg p-2 glass-card hover:glow-on-hover"
            onClick={() => dispatch(toggleSidebar())}
          >
            <X className="h-5 w-5 text-primary" />
          </button>
        </div>

        <nav className="p-6">
          <ul className="space-y-2">
            {menuItems.filter(Boolean).map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  onClick={() => dispatch(toggleSidebar())}
                  className="group flex items-center space-x-3 rounded-lg p-3 text-foreground glass-card animate-smooth hover:text-primary hover:glow-on-hover"
                >
                  <item.icon className="h-5 w-5 text-primary group-hover:text-primary" />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
