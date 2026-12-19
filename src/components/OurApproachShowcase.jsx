import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Cpu,
  Briefcase,
  Layers,
  Sparkles,
  Clock,
  Compass,
  CheckCircle2,
  FileText,
  ShieldCheck,
  ChevronRight,
  Play,
  Lock,
  ShieldAlert,
} from "lucide-react";
import { getCategoryCards } from "../services/presentationService";
import Methodology from "./Methodology";
import ConnectModal from "./ConnectModal";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

// =========================================================================
// TIER 1: Master Categories Landing Component
// =========================================================================

// Single-screen compact Master Categories Landing (zero vertical scroll on desktop, spacious & loose feel)
const MasterCategoriesLanding = ({ onSelectCategory }) => {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col justify-center py-1">
      {/* Header Banner - Balanced & Clear of Navbar */}
      <div className="text-center max-w-2xl mx-auto mb-3.5 sm:mb-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-[11px] font-extrabold uppercase tracking-wider mb-1.5 shadow-sm"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Explore Methodologies & Workflows</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight mb-1"
        >
          Our Approach at{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
            3D Bharat
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mx-auto"
        >
          Choose a domain category below to explore our precision engineering methodologies,
          3D LiDAR & Drone spatial surveys, or enterprise operational governance.
        </motion.p>
      </div>

      {/* 2 Master Cards: Technical vs Non-Technical - Spacious, Free & Balanced */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch max-w-4xl mx-auto w-full"
      >
        {/* Master Card 1: Technical */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6, scale: 1.015, transition: { type: "spring", stiffness: 350, damping: 22 } }}
          whileTap={{ scale: 0.985 }}
          onClick={() => onSelectCategory("technical")}
          className="group relative cursor-pointer rounded-3xl p-5 sm:p-5.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-amber-500/30 hover:border-amber-500 dark:border-amber-500/30 dark:hover:border-amber-400 shadow-xl hover:shadow-2xl hover:shadow-amber-500/15 dark:hover:shadow-amber-500/20 transition-all duration-300 flex flex-col justify-between overflow-hidden"
        >
          {/* Ambient Corner Glow */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-amber-500/15 via-orange-500/10 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

          <div>
            {/* Top Bar: Icon + Category Badge */}
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 text-white flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform duration-300">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 border border-amber-500/30">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span>Engineering & Infrastructure</span>
              </span>
            </div>

            {/* Title & Description */}
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white mb-1.5 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
              Technical
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
              Precision methodologies for Highways, Bridges, Metro Rail, Tunnels, 3D LiDAR scanning,
              and Drone photogrammetry surveys.
            </p>

            {/* Feature Highlights / Pills */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {[
                "Road Construction",
                "Bridge Engineering",
                "Metro Rail Systems",
                "3D LiDAR Surveys",
              ].map((pill, i) => (
                <span
                  key={i}
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200/80 dark:border-white/10 text-gray-700 dark:text-gray-300 group-hover:border-amber-400/40 transition-colors"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTA Bar */}
          <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
              Interactive Domain Modules
            </span>
            <div className="inline-flex items-center gap-2 font-bold text-xs sm:text-sm text-amber-600 dark:text-amber-400 group-hover:text-amber-700 dark:group-hover:text-amber-300 group-hover:translate-x-1 transition-all">
              <span>Explore Technical</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </motion.div>

        {/* Master Card 2: Marketing (formerly Non-Technical) */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6, scale: 1.015, transition: { type: "spring", stiffness: 350, damping: 22 } }}
          whileTap={{ scale: 0.985 }}
          onClick={() => onSelectCategory("marketing")}
          className="group relative cursor-pointer rounded-3xl p-5 sm:p-5.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-emerald-500/30 hover:border-emerald-500 dark:border-emerald-500/30 dark:hover:border-emerald-400 shadow-xl hover:shadow-2xl hover:shadow-emerald-500/15 dark:hover:shadow-emerald-500/20 transition-all duration-300 flex flex-col justify-between overflow-hidden"
        >
          {/* Ambient Corner Glow */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-bl from-emerald-500/15 via-teal-500/10 to-transparent rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500" />

          <div>
            {/* Top Bar: Icon + Category Badge */}
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform duration-300">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Governance & Operations</span>
              </span>
            </div>

            {/* Title & Description */}
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white mb-1.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              Marketing
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
              Operational workflows, project governance guidelines, quality assurance audits,
              and executive stakeholder frameworks.
            </p>

            {/* Feature Highlights / Pills */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {[
                "Project Governance",
                "Quality Assurance",
                "Site Safety Protocols",
                "Compliance Audits",
              ].map((pill, i) => (
                <span
                  key={i}
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200/80 dark:border-white/10 text-gray-700 dark:text-gray-300 group-hover:border-emerald-400/40 transition-colors"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Action CTA Bar */}
          <div className="pt-3 border-t border-gray-100 dark:border-white/10 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
              Operational Frameworks
            </span>
            <div className="inline-flex items-center gap-2 font-bold text-xs sm:text-sm text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 group-hover:translate-x-1 transition-all">
              <span>Explore Marketing</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

// =========================================================================
// TIER 1.5: Technical Sub-Domain Selection (Road vs Bridge)
// =========================================================================

const TECHNICAL_DOMAINS = [
  {
    id: "road",
    title: "Road",
    badge: "Highway & Corridor Design",
    tag: "Field-to-3D Workflows",
    image: "/images/road-construction-monitoring.png",
    fallbackImage: "https://img.youtube.com/vi/_3Do4IZU3Xs/hqdefault.jpg",
    description:
      "Guided playlists for road design markings, material layers, road mergers, assets, measurements, and site inspection.",
    ctaLabel: "Explore Road Playlists",
    theme: "amber",
  },
  {
    id: "bridge",
    title: "Bridge",
    badge: "Structural & Span Engineering",
    tag: "3D Span & Pier Modeling",
    image: "/images/bridge-domain-cover.jpg",
    fallbackImage: "https://img.youtube.com/vi/E9zDb1Q4gDc/hqdefault.jpg",
    description:
      "Guided playlists for bridge types, foundations, bar meshing, worksheets & layers, mergers, assets, and inspection.",
    ctaLabel: "Explore Bridge Playlists",
    theme: "sky",
  },
];

const TechnicalDomainsLanding = ({ onSelectDomain, onBack }) => {
  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col justify-center py-0">
      {/* Compact Top Back Button + Centered Header */}
      <div className="mb-1.5 flex items-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 bg-white/95 hover:bg-white dark:bg-zinc-900/95 dark:hover:bg-zinc-800 border border-gray-200/90 dark:border-white/15 transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-sm"
          title="Back to Categories"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
          <span>Back to Categories</span>
        </button>
      </div>

      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-7">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-sky-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-[11px] font-extrabold uppercase tracking-wider mb-1.5 shadow-sm"
        >
          <Cpu className="w-3.5 h-3.5 text-amber-500" />
          <span>Technical Infrastructure Domains</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="text-xl sm:text-2xl lg:text-[28px] font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight mb-1"
        >
          Choose an{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-sky-500">
            Engineering Domain
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mx-auto"
        >
          Select a discipline below to view guided step-by-step video playlists.
        </motion.p>
      </div>

      {/* 2 Visual Domain Cards: Road vs Bridge */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch max-w-[796px] mx-auto w-full"
      >
        {TECHNICAL_DOMAINS.map((item) => {
          const isRoad = item.theme === "amber";
          return (
            <motion.div
              key={item.id}
              variants={cardVariants}
              whileHover={{ y: -7, scale: 1.015, transition: { type: "spring", stiffness: 340, damping: 22 } }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onSelectDomain(item.id)}
              className={`group relative cursor-pointer rounded-3xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border shadow-[0_12px_36px_-10px_rgba(15,23,42,0.16)] dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.65)] transition-all duration-300 flex flex-col justify-between overflow-hidden w-full max-w-[368px] mx-auto ${isRoad
                ? "border-amber-500/35 hover:border-amber-500 dark:border-amber-500/30 dark:hover:border-amber-400 hover:shadow-[0_24px_48px_-12px_rgba(245,158,11,0.28)]"
                : "border-sky-500/35 hover:border-sky-500 dark:border-sky-500/30 dark:hover:border-sky-400 hover:shadow-[0_24px_48px_-12px_rgba(14,165,233,0.28)]"
                }`}
            >
              {/* Top Accent Hairline */}
              <div
                className={`h-1 w-full bg-gradient-to-r ${isRoad
                  ? "from-amber-500 via-orange-500 to-red-500"
                  : "from-sky-500 via-cyan-500 to-blue-600"
                  }`}
              />

              {/* Subtle Hover Sheen Sweep */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20" />

              {/* Cover Image Banner */}
              <div className="relative w-full h-40 sm:h-[172px] overflow-hidden bg-zinc-950 border-b border-gray-100 dark:border-white/10">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    if (item.fallbackImage && e.currentTarget.src !== item.fallbackImage) {
                      e.currentTarget.src = item.fallbackImage;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15 pointer-events-none" />

                {/* Bottom-Left Icon + Domain Title Overlay */}
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl bg-gradient-to-br text-white flex items-center justify-center shadow-lg border border-white/30 shrink-0 group-hover:scale-110 transition-transform duration-300 ${isRoad
                      ? "from-amber-500 via-orange-500 to-red-500"
                      : "from-sky-500 via-cyan-500 to-blue-600"
                      }`}
                  >
                    {isRoad ? <Compass className="w-5 h-5" /> : <Layers className="w-5 h-5" />}
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white drop-shadow-sm leading-none">
                      {item.title}
                    </h2>
                    <p className="text-[11px] font-medium text-white/80 mt-0.5">
                      Interactive Video Series
                    </p>
                  </div>
                </div>
              </div>

              {/* Short Description + CTA */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                <p className="text-xs sm:text-[13px] text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                <div
                  className={`inline-flex w-full items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all duration-250 ${isRoad
                    ? "text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-orange-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-orange-500/25"
                    : "text-sky-700 dark:text-sky-300 bg-sky-500/10 border-sky-500/25 group-hover:bg-gradient-to-r group-hover:from-sky-500 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent group-hover:shadow-lg group-hover:shadow-sky-500/25"
                    }`}
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

// =========================================================================
// TIER 2: Domain Cards Grid Component
// =========================================================================

const DomainCardsGrid = ({ category, domain = null, onSelectCard, onBack, onSwitchCategory }) => {
  const [searchParams] = useSearchParams();
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);

  const isTechnical = category === "technical";
  const categoryType = isTechnical ? 1 : 2;
  const domainLabel = domain === "bridge" ? "Bridge" : "Road";
  const isForceUnauthorized = searchParams.get("unauthorized") === "true";

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setFetchError(null);

    getCategoryCards(categoryType, isTechnical ? domain : null)
      .then((res) => {
        if (isMounted) {
          if (res && res.cards && Array.isArray(res.cards)) {
            setCards(res.cards);
          } else {
            setCards([]);
          }
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("[DomainCardsGrid] Error fetching category cards:", err);
        if (isMounted) {
          // Gracefully fallback to empty cards so visitors seamlessly see the polite cover-up screen
          // instead of a raw red technical error box
          setCards([]);
          setFetchError(null);
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [categoryType, domain, isTechnical]);

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col justify-start py-0">
      {/* Top Header Bar & Navigation - Back button on left, Title & subtitle on right */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-8 pb-4 border-b border-gray-200/80 dark:border-white/10">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Back button to Technical Domains (when inside Road/Bridge) or Tier 1 Categories */}
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-200 bg-white hover:bg-gray-50 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-gray-200 dark:border-white/15 transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-sm"
            title={isTechnical ? "Back to Technical Domains" : "Back to Categories"}
          >
            <ArrowLeft className={`w-3.5 h-3.5 ${isTechnical ? "text-amber-500" : "text-emerald-500"}`} />
            <span>{isTechnical ? "Back to Technical Domains" : "Back to Categories"}</span>
          </button>

          {!isLoading && !isForceUnauthorized && cards.length > 0 && (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border ${isTechnical
                ? "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25"
                : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25"
                }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{cards.length} {cards.length === 1 ? "Playlist" : "Playlists"}</span>
            </span>
          )}
        </div>

        <div className="sm:text-right">
          <h1 className="text-lg sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
            {isTechnical ? (
              <>
                {domainLabel}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
                  Infrastructure Modules
                </span>
              </>
            ) : (
              <>
                Marketing{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">
                  Operational Modules
                </span>
              </>
            )}
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Select a module playlist to launch the guided step-by-step walkthrough.
          </p>
        </div>
      </div>

      {/* Cards Grid / States */}
      {isLoading ? (
        // Skeleton Loader
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 sm:gap-8 gap-y-9 w-full">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden bg-white/80 dark:bg-zinc-900/80 border border-gray-200 dark:border-white/10 animate-pulse flex flex-col w-full max-w-[252px] mx-auto"
            >
              <div className="w-full h-[128px] bg-gray-200 dark:bg-white/10" />
              <div className="p-3.5 space-y-2">
                <div className="w-1/3 h-2.5 rounded-md bg-gray-200 dark:bg-white/10" />
                <div className="w-3/4 h-3.5 rounded-md bg-gray-200 dark:bg-white/10" />
                <div className="w-full h-2.5 rounded-md bg-gray-200 dark:bg-white/5" />
                <div className="w-5/6 h-2.5 rounded-md bg-gray-200 dark:bg-white/5" />
                <div className="w-full h-8 rounded-lg bg-gray-200 dark:bg-white/10 mt-2" />
              </div>
            </div>
          ))}
        </div>
      ) : /* PRESERVED: Previous technical error block preserved per zero-deletions rule:
      fetchError ? (
        <div className="w-full py-8 text-center">
          <p className="text-xs sm:text-sm font-semibold text-red-500 mb-3">{fetchError}</p>
          <button
            type="button"
            onClick={onBack}
            className="px-4 py-1.5 rounded-xl text-xs font-bold text-white bg-amber-500 hover:bg-amber-600 shadow-md transition-all cursor-pointer"
          >
            Return to Categories
          </button>
        </div>
      ) : */ !isForceUnauthorized && cards.length > 0 ? (
          // Dynamic Cards Grid: Compact, refined cards with generous spacing between them
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 sm:gap-8 gap-y-9 sm:gap-y-10 w-full"
          >
            {cards.map((card, index) => {
              const cardPptId = card.wph_id || card.pptId;
              const title = card.category_name || card.title || "Methodology Presentation";
              const description =
                card.category_short_description ||
                "Explore interactive 3D construction mapping, chainage analytics, and execution guidelines.";
              const moduleNumber = String(index + 1).padStart(2, "0");

              return (
                <motion.div
                  key={cardPptId}
                  variants={cardVariants}
                  whileHover={{ y: -5, transition: { type: "spring", stiffness: 360, damping: 24 } }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onSelectCard(cardPptId)}
                  className={`group relative cursor-pointer rounded-2xl bg-white dark:bg-zinc-900/95 backdrop-blur-xl border shadow-[0_2px_14px_rgba(15,23,42,0.06)] dark:shadow-[0_4px_22px_rgba(0,0,0,0.45)] transition-all duration-300 flex flex-col justify-between overflow-hidden w-full max-w-[252px] mx-auto ${isTechnical
                    ? "border-gray-200/90 dark:border-white/10 hover:border-amber-500/75 dark:hover:border-amber-400/70 hover:shadow-[0_16px_32px_-8px_rgba(245,158,11,0.22)]"
                    : "border-gray-200/90 dark:border-white/10 hover:border-emerald-500/75 dark:hover:border-emerald-400/70 hover:shadow-[0_16px_32px_-8px_rgba(16,185,129,0.22)]"
                    }`}
                >
                  {/* Interactive Sheen Sweep Effect on Hover */}
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-20" />

                  <div className="flex flex-col flex-1">
                    {/* Compact Card Cover Thumbnail - Crops YouTube 4:3 letterbox bars cleanly */}
                    <div className="relative w-full h-[126px] sm:h-[132px] overflow-hidden bg-zinc-950 flex items-center justify-center border-b border-gray-100 dark:border-white/10">
                      {card.category_image ? (
                        <img
                          src={card.category_image}
                          alt={title}
                          className="w-full h-full object-cover scale-[1.16] group-hover:scale-[1.22] transition-transform duration-500 ease-out"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                            const fallback = e.currentTarget.parentElement?.querySelector(".img-fallback");
                            if (fallback) fallback.classList.remove("hidden");
                          }}
                        />
                      ) : null}

                      {/* Stylized Fallback if remote host fails or times out */}
                      <div
                        className={`img-fallback ${card.category_image ? "hidden" : "flex"
                          } absolute inset-0 w-full h-full bg-gradient-to-br from-amber-600/25 via-orange-600/15 to-zinc-950 items-center justify-center flex-col gap-1`}
                      >
                        <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
                          <Cpu className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[9px] font-bold text-amber-300/80">3D Engineering</span>
                      </div>

                      {/* Subtle Gradient Overlay for Depth & Badge Contrast */}
                      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/10 to-black/30 pointer-events-none" />

                      {/* Top-Left Compact Playlist Badge */}
                      <div className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/15 shadow-sm">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${isTechnical ? "bg-amber-400" : "bg-emerald-400"
                            }`}
                        />
                        <span className="text-[9.5px] font-mono font-bold tracking-wider text-white uppercase">
                          Playlist {moduleNumber}
                        </span>
                      </div>

                      {/* Interactive Animated Play Indicator on Card Hover */}
                      <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none bg-black/30 backdrop-blur-[1.5px]">
                        <div className="relative flex items-center justify-center">
                          <span
                            className={`animate-ping absolute inline-flex h-10 w-10 rounded-full opacity-55 ${isTechnical ? "bg-amber-400" : "bg-emerald-400"
                              }`}
                          />
                          <div
                            className={`relative w-10 h-10 rounded-full text-white flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-transform duration-300 border border-white/30 ${isTechnical
                              ? "bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 shadow-orange-500/40"
                              : "bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 shadow-emerald-500/40"
                              }`}
                          >
                            <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Compact Card Body */}
                    <div className="p-3.5 pt-3 pb-2.5 flex-1 flex flex-col">
                      <h3
                        className={`text-[13.5px] font-extrabold tracking-tight text-gray-900 dark:text-white transition-colors leading-snug line-clamp-1 mb-1 ${isTechnical
                          ? "group-hover:text-amber-600 dark:group-hover:text-amber-400"
                          : "group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                          }`}
                      >
                        {title}
                      </h3>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                        {description}
                      </p>
                    </div>
                  </div>

                  {/* Compact Professional Footer Action Bar */}
                  <div className="px-3.5 py-2.5 bg-gray-50/75 dark:bg-white/[0.02] border-t border-gray-100 dark:border-white/10">
                    <span
                      className={`inline-flex w-full items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all duration-250 border ${isTechnical
                        ? "text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25 group-hover:bg-gradient-to-r group-hover:from-amber-500 group-hover:to-orange-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-md group-hover:shadow-orange-500/25"
                        : "text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25 group-hover:bg-gradient-to-r group-hover:from-emerald-500 group-hover:to-teal-500 group-hover:text-white group-hover:border-transparent group-hover:shadow-md group-hover:shadow-emerald-500/25"
                        }`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Watch</span>
                      <ArrowRight className="w-3 h-3 transform group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <>

            {/* Strategic Access Authorization Cover-Up Modal Card with Uplifting, Positive Vibe (Emerald & Teal Theme) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-lg mx-auto my-auto p-6 sm:p-8 rounded-3xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-emerald-500/25 dark:border-emerald-500/35 shadow-2xl shadow-emerald-500/10 text-center relative overflow-hidden"
            >
              {/* Soft, Positive Ambient Glows (Emerald & Teal) */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-emerald-500/15 dark:bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-28 h-28 bg-teal-500/15 dark:bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />

              {/* Positive Viewing Access Status Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 mb-4 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                <span>Viewing Access</span>
              </div>

              {/* Radiant Positive Icon Halo */}
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/20 via-teal-500/15 to-cyan-500/10 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center mb-4 border border-emerald-500/30 shadow-lg shadow-emerald-500/20">
                <Sparkles className="w-7 h-7 text-emerald-500" />
              </div>

              {/* Polite, Courteous Heading */}
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-2">
                We're Sorry!
              </h2>

              {/* Polite Sub-heading stating authorization status clearly as requested by seniors */}
              <p className="text-sm sm:text-base font-semibold text-gray-800 dark:text-gray-100 mb-2">
                You are not authorized to view this page.
              </p>

              {/* Polite, Courteous Body Message */}
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6 max-w-md mx-auto">
                We sincerely apologize for the inconvenience. Kindly connect with us to request viewing access, or return to explore other available categories.
              </p>

              {/* Action Buttons: Back to Categories & Connect with us in Positive Vibrant Colors */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onBack}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-gray-700 dark:text-gray-200 bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/15 border border-gray-300/80 dark:border-white/15 hover:border-emerald-500/40 transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer shadow-sm"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Back to Categories</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsConnectModalOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-600 hover:to-teal-600 shadow-md shadow-emerald-500/25 transition-all duration-200 hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  <span>Connect with us</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </>
        )
      }

      {/* Connect with Us Popup Modal */}
      <ConnectModal
        isOpen={isConnectModalOpen}
        onClose={() => setIsConnectModalOpen(false)}
      />
    </div >
  );
};

// =========================================================================
// Main Export: OurApproachShowcase (Handles All 3 Tiers via URL SearchParams)
// =========================================================================
const OurApproachShowcase = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const currentCategory = searchParams.get("category"); // 'technical' | 'marketing' | 'non-technical' | null
  const currentDomain = searchParams.get("domain"); // 'road' | 'bridge' | null
  const currentPptId = searchParams.get("ppt") || searchParams.get("wph_id"); // '11', '19', '1', etc. | null

  const isSelectingTechnicalDomain = currentCategory === "technical" && !currentDomain;

  useEffect(() => {
    if (!currentPptId) {
      if (currentCategory === "technical") {
        document.title = currentDomain === "bridge"
          ? "Bridge Methodologies - 3D Bharat"
          : currentDomain === "road"
            ? "Road Methodologies - 3D Bharat"
            : "Technical Methodologies - 3D Bharat";
      } else if (currentCategory === "marketing" || currentCategory === "non-technical") {
        document.title = "Marketing Modules - 3D Bharat";
      } else {
        document.title = "Our Approach - 3D Bharat";
      }
    }
  }, [currentCategory, currentDomain, currentPptId]);

  // Tier 3: If a PPT ID is present in URL, immediately show the Presentation Player (Methodology)
  if (currentPptId) {
    const isFromOpenings = searchParams.get("from") === "openings";

    const backButtonLabel =
      currentCategory === "technical"
        ? currentDomain === "bridge"
          ? "Back to Bridge Modules"
          : currentDomain === "road"
            ? "Back to Road Modules"
            : "Back to Technical Modules"
        : currentCategory === "marketing" || currentCategory === "non-technical"
          ? "Back to Marketing Modules"
          : isFromOpenings
            ? "Back to Openings"
            : "Back";

    const handleBackFromPlayer = () => {
      if (currentCategory) {
        // Return back to the category/domain cards (Technical Road/Bridge or Marketing)
        const nextParams = { category: currentCategory };
        if (currentDomain) {
          nextParams.domain = currentDomain;
        }
        setSearchParams(nextParams);
      } else if (isFromOpenings) {
        // Return back to Openings module
        navigate("/openings");
      } else {
        if (window.history.length > 1) {
          navigate(-1);
        } else {
          setSearchParams({});
        }
      }
    };

    return (
      <Methodology
        pptId={currentPptId}
        onBack={handleBackFromPlayer}
        backButtonLabel={backButtonLabel}
      />
    );
  }

  // Tier 1 & Tier 1.5 (Road/Bridge) fit cleanly on one desktop screen; Tier 2 (playlist cards) scrolls naturally
  return (
    <div
      className={`min-h-screen bg-stone-100 dark:bg-black text-gray-800 dark:text-white transition-colors duration-300 px-4 sm:px-6 lg:px-8 flex flex-col relative ${!currentCategory
        ? "lg:h-screen lg:max-h-screen lg:overflow-hidden justify-center pt-20 pb-4"
        : isSelectingTechnicalDomain
          ? "lg:h-screen lg:max-h-screen lg:overflow-hidden justify-start pt-[84px] sm:pt-[88px] pb-4"
          : "justify-start pt-[96px] sm:pt-28 pb-12 overflow-y-auto"
        }`}
    >
      {/* Background Decorative Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/10 via-orange-500/5 to-transparent rounded-full blur-3xl opacity-60 dark:opacity-30" />
      </div>

      <div className={`relative z-10 w-full flex flex-col ${currentCategory ? "justify-start" : "justify-center"}`}>
        {/* Tier 1.5: Road vs Bridge Domain Picker (when Technical is clicked without a domain) */}
        {isSelectingTechnicalDomain ? (
          <TechnicalDomainsLanding
            onSelectDomain={(dom) => {
              setSearchParams({ category: "technical", domain: dom });
            }}
            onBack={() => setSearchParams({})}
          />
        ) : currentCategory ? (
          /* Tier 2: Playlists Grid (for Road, Bridge, or Marketing) */
          <DomainCardsGrid
            category={currentCategory}
            domain={currentDomain}
            onSelectCard={(pptId) => {
              const nextParams = { category: currentCategory, ppt: String(pptId), slide: "1" };
              if (currentDomain) {
                nextParams.domain = currentDomain;
              }
              setSearchParams(nextParams);
            }}
            onBack={() => {
              if (currentCategory === "technical") {
                setSearchParams({ category: "technical" });
              } else {
                setSearchParams({});
              }
            }}
            onSwitchCategory={(targetCategory) => {
              setSearchParams({ category: targetCategory });
            }}
          />
        ) : (
          /* Tier 1: Master Categories Landing (Technical vs Marketing) */
          <MasterCategoriesLanding
            onSelectCategory={(cat) => {
              setSearchParams({ category: cat });
            }}
          />
        )}
      </div>
    </div>
  );
};

export default OurApproachShowcase;
