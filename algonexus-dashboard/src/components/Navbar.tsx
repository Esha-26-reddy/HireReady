import { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ChevronDown, User, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/firebase/firebase";

const navLinks = [
  { label: "DSA Sheet", path: "/" },
  { label: "Core Subjects", path: "/core-subjects" },
  { label: "Aptitude", path: "/aptitude" },
  { label: "Soft Skills", path: "/soft-skills" },
  { label: "Last-Minute Prep", path: "/last-minute" },
  { label: "Roadmaps", path: "/roadmaps" },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setProfileOpen(false);
    navigate("/");
  };

  // Reusable profile avatar
  const ProfileAvatar = ({ size = "sm" }: { size?: "sm" | "lg" }) => {
    const dimension = size === "lg" ? "w-10 h-10" : "w-8 h-8";
    const textSize = size === "lg" ? "text-base" : "text-sm";

    return user?.photoURL ? (
      <img
        src={user.photoURL}
        alt={user.displayName || "User"}
        referrerPolicy="no-referrer"
        className={`${dimension} rounded-full object-cover object-center ring-2 ring-purple-500 flex-shrink-0`}
        style={{ minWidth: size === "lg" ? "2.5rem" : "2rem", minHeight: size === "lg" ? "2.5rem" : "2rem" }}
      />
    ) : (
      <div className={`${dimension} rounded-full gradient-bg flex items-center justify-center flex-shrink-0`}>
        <span className={`text-primary-foreground font-bold ${textSize}`}>
          {user?.displayName?.charAt(0).toUpperCase() ||
            user?.email?.charAt(0).toUpperCase() ||
            "U"}
        </span>
      </div>
    );
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center">
            <img
              src="/images/hireready-logo.png"
              alt="HireReady"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 gradient-bg rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Desktop Right Side ── */}
          <div className="hidden md:flex items-center gap-3">
            {!user ? (
              // Not logged in → Login button
              <button
                onClick={() => navigate("/login")}
                className="px-4 py-2 rounded-lg text-sm font-semibold gradient-bg text-primary-foreground hover:opacity-90 transition"
              >
                Login
              </button>
            ) : (
              // Logged in → Avatar + Dropdown
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <ProfileAvatar size="sm" />
                  <ChevronDown
                    size={14}
                    className={`text-muted-foreground transition-transform duration-200 ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-52 glass-card p-2 z-50 bg-card border border-border rounded-xl shadow-xl">

                    {/* User Info Header */}
                    <div className="flex items-center gap-3 px-3 py-2 mb-1 border-b border-border">
                      <ProfileAvatar size="lg" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {user.displayName || "User"}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    {/* Dashboard */}
                    <button
                      onClick={() => { navigate("/dashboard"); setProfileOpen(false); }}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                    >
                      <User size={14} />
                      Dashboard
                    </button>

                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <LogOut size={14} />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── Mobile Toggle ── */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="md:hidden glass-card mx-4 mb-4 p-4 bg-card border border-border rounded-xl">

          {/* Nav Links */}
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                location.pathname === link.path
                  ? "text-foreground gradient-bg bg-clip-padding"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* Mobile Login / Profile */}
          <div className="mt-3 pt-3 border-t border-border">
            {!user ? (
              <button
                onClick={() => { navigate("/login"); setMobileOpen(false); }}
                className="w-full px-3 py-2 rounded-lg text-sm font-semibold gradient-bg text-primary-foreground hover:opacity-90 transition"
              >
                Login
              </button>
            ) : (
              <div className="space-y-1">

                {/* User Info */}
                <div className="flex items-center gap-3 px-3 py-2">
                  <ProfileAvatar size="lg" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {user.displayName || "User"}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {user.email}
                    </p>
                  </div>
                </div>

                {/* Dashboard */}
                <button
                  onClick={() => { navigate("/dashboard"); setMobileOpen(false); }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                >
                  <User size={14} /> Dashboard
                </button>

                {/* Logout */}
                <button
                  onClick={() => { handleLogout(); setMobileOpen(false); }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                >
                  <LogOut size={14} /> Logout
                </button>

              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;