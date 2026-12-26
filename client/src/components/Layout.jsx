import { NavLink, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { FaHouse, FaGaugeHigh, FaCalculator, FaUtensils, FaChartLine, FaUser, FaDumbbell, FaCalendarDays, FaRobot, FaShieldHalved } from "react-icons/fa6";
import MarbleBackground from "./MarbleBackground.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/", label: "Home", Icon: FaHouse },
  { to: "/dashboard", label: "Dashboard", Icon: FaGaugeHigh },
  { to: "/calculator", label: "Calculator", Icon: FaCalculator },
  { to: "/nutrition", label: "Nutrition", Icon: FaUtensils },
  { to: "/exercises", label: "Exercises", Icon: FaDumbbell },
  { to: "/planner", label: "Planner", Icon: FaCalendarDays },
  { to: "/ai", label: "AI Coach", Icon: FaRobot },
  { to: "/progress", label: "Progress", Icon: FaChartLine },
  { to: "/profile", label: "Account", Icon: FaUser },
];

function Layout() {
  const location = useLocation();
  const outlet = useOutlet();
  const { user } = useAuth();
  const items =
    user?.role === "admin"
      ? [...links, { to: "/admin", label: "Admin", Icon: FaShieldHalved }]
      : links;

  return (
    <>
      <MarbleBackground />
      <nav className="glass fixed inset-x-2 bottom-2 z-40 flex justify-between gap-1 overflow-x-auto p-2 lg:inset-y-4 lg:left-4 lg:right-auto lg:w-56 lg:flex-col lg:justify-start lg:gap-2 lg:p-4">
        <h2 className="gold-text mb-6 hidden font-display text-xl lg:block">FITTRACK PRO</h2>
        {items.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex shrink-0 flex-col items-center gap-1 rounded-xl px-0.5 py-2 text-[9px] lg:px-2 transition lg:flex-row lg:gap-3 lg:text-sm ${
                isActive ? "bg-gold/15 text-gold" : "text-silver hover:text-white"
              }`
            }
          >
            <Icon className="text-lg" />
            {label}
          </NavLink>
        ))}
      </nav>
      <main className="px-4 pb-28 lg:ml-64 lg:pb-8">
        <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            {outlet}
          </motion.div>
        </AnimatePresence>
      </main>
    </>
  );
}

export default Layout;
