import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHeroCanvas } from './webgl/heroCanvas';
import { initSpecsCanvas } from './webgl/specsCanvas';

import gkHeroTeeImg from './assets/images/gk_hero_tee_1798449848413.jpg';
import gkBackTeeImg from './assets/images/gk_back_tee_1798449849129.jpg';
import gkModelFrontImg from './assets/images/gk_model_front_hero_1798450358571.jpg';
import gkModelBackImg from './assets/images/gk_model_back_hero_1798450358960.jpg';
import gkModelStreetImg from './assets/images/gk_model_street_wide_1798450358910.jpg';
import gkModelTerraceImg from './assets/images/gk_model_terrace_wide_1798450360258.jpg';
import gkHoodieImg from './assets/images/gk_hoodie_studio_1798450768493.jpg';
import gkJacketImg from './assets/images/gk_jacket_studio_1798450769071.jpg';
import gkTrousersImg from './assets/images/gk_trousers_studio_1798450769547.jpg';
import gkCollectionBannerImg from './assets/images/gk_collection_banner_1798450770713.jpg';
import gkMacroLogoImg from './assets/images/gk_macro_logo_1798449850710.jpg';
import gkDesignAnimeImg from './assets/images/gk_design_anime_1798451543788.jpg';
import gkDesignKineticImg from './assets/images/gk_design_kinetic_1798451544781.jpg';
import gkDesignBrushImg from './assets/images/gk_design_brush_1798451545020.jpg';
import gkDesignDuoImg from './assets/images/gk_design_duo_wide_1798451545780.jpg';
import comparisonHeavyImg from './assets/images/comparison_heavy_1798448787535.jpg';
import comparisonLightImg from './assets/images/comparison_light_1798448787375.jpg';

gsap.registerPlugin(ScrollTrigger);

const CONTACT = {
  phone: '074131413113',
  email: 'kelpikl30@gmail.com',
  whatsappBase: 'https://wa.me/074131413113',
};

type ProductId =
  | 'tee'
  | 'hoodie'
  | 'jacket'
  | 'trousers'
  | 'anime-tee'
  | 'kinetic-hoodie'
  | 'brush-jacket';
type EditionFilter = 'all' | 'core' | 'graphic';
type ColorwayId = 'sage' | 'obsidian' | 'slate';
type SizeLabel = 'S' | 'M' | 'L' | 'XL';
type ViewSide = 'front' | 'back';

interface ProductMeta {
  id: ProductId;
  shortLabel: string;
  category: string;
  edition: 'core' | 'graphic';
  styleTag?: string;
  name: string;
  price: number;
  defaultColorway: ColorwayId;
  image: string;
  backImage?: string;
  objectPosition: string;
  alt: string;
  backAlt?: string;
  fabric: string;
  fit: string;
  branding: string;
  origin: string;
}

interface BagItem {
  productId: ProductId;
  name: string;
  colorway: ColorwayId;
  size: SizeLabel;
  price: number;
  qty: number;
}

const COLORWAY_META: Record<ColorwayId, { name: string; swatch: string }> = {
  sage: { name: 'Alpine Sage', swatch: '#5E7261' },
  obsidian: { name: 'Obsidian', swatch: '#202422' },
  slate: { name: 'Midnight Slate', swatch: '#394854' },
};

const PRODUCTS: ProductMeta[] = [
  {
    id: 'tee',
    shortLabel: 'Tee',
    category: 'Tops',
    edition: 'core',
    name: 'GK 300 Signature Tee',
    price: 54,
    defaultColorway: 'sage',
    image: gkModelFrontImg,
    backImage: gkModelBackImg,
    objectPosition: 'center 14%',
    alt: 'Black man wearing the GK 300 heavyweight washed sage tee with embroidered GK chest monogram',
    backAlt: 'Black woman wearing the GK 300 heavyweight washed sage tee from behind showing the oversized GK emblem print',
    fabric: '300 GSM organic Supima cotton jersey',
    fit: 'Structured boxy drape',
    branding: 'Chest embroidery + back GK print',
    origin: 'Knitted & finished in Portugal',
  },
  {
    id: 'hoodie',
    shortLabel: 'Hoodie',
    category: 'Knitwear',
    edition: 'core',
    name: 'GK Heavy Fleece Hoodie',
    price: 118,
    defaultColorway: 'obsidian',
    image: gkHoodieImg,
    objectPosition: 'center 14%',
    alt: 'Black man wearing the GK heavyweight washed charcoal pullover hoodie with bone-white GK chest monogram',
    fabric: '420 GSM loopback brushed cotton fleece',
    fit: 'Relaxed dropped shoulder',
    branding: 'Embroidered GK chest monogram',
    origin: 'Cut & sewn in Portugal',
  },
  {
    id: 'jacket',
    shortLabel: 'Jacket',
    category: 'Outerwear',
    edition: 'core',
    name: 'GK Structured Work Jacket',
    price: 165,
    defaultColorway: 'sage',
    image: gkJacketImg,
    objectPosition: 'center 14%',
    alt: 'Black woman wearing the GK cropped matte alpine sage canvas work jacket with embroidered pocket monogram',
    fabric: '380 GSM heavy organic cotton twill',
    fit: 'Cropped boxy architectural cut',
    branding: 'Pocket GK stitch & matte snaps',
    origin: 'Cut & sewn in Portugal',
  },
  {
    id: 'trousers',
    shortLabel: 'Trousers',
    category: 'Bottoms',
    edition: 'core',
    name: 'GK Pleated Wide Trousers',
    price: 128,
    defaultColorway: 'obsidian',
    image: gkTrousersImg,
    objectPosition: 'center 26%',
    alt: 'Tailored wide-leg charcoal double-pleated wool-blend trousers styled with a tucked sage tee and leather belt',
    fabric: '290 GSM brushed wool-cotton twill',
    fit: 'High-rise relaxed wide leg',
    branding: 'Internal woven GK waist label',
    origin: 'Tailored in Portugal',
  },
  {
    id: 'anime-tee',
    shortLabel: 'Manga Tee',
    category: 'Graphic Edition',
    edition: 'graphic',
    styleTag: 'Manga Ink',
    name: 'GK Manga Wave Tee',
    price: 62,
    defaultColorway: 'obsidian',
    image: gkDesignAnimeImg,
    objectPosition: 'center 14%',
    alt: 'Black man wearing the washed charcoal GK tee featuring a bold sage-and-bone manga ink wave and eye illustration with GK emblem',
    fabric: '300 GSM garment-dyed cotton jersey',
    fit: 'Boxy streetwear cut',
    branding: 'Multi-pass manga ink chest graphic',
    origin: 'Printed & finished in Portugal',
  },
  {
    id: 'kinetic-hoodie',
    shortLabel: 'Wave Hoodie',
    category: 'Graphic Edition',
    edition: 'graphic',
    styleTag: 'Kinetic Wave',
    name: 'GK Kinetic Wave Hoodie',
    price: 132,
    defaultColorway: 'obsidian',
    image: gkDesignKineticImg,
    objectPosition: 'center 14%',
    alt: 'Black woman seen from behind wearing an oversized obsidian GK hoodie with sweeping halftone kinetic energy ribbons around the GK monogram',
    fabric: '420 GSM heavy combed cotton fleece',
    fit: 'Oversized drop-shoulder silhouette',
    branding: 'Full-back halftone ribbon graphic',
    origin: 'Cut, sewn & printed in Portugal',
  },
  {
    id: 'brush-jacket',
    shortLabel: 'Brush Jacket',
    category: 'Graphic Edition',
    edition: 'graphic',
    styleTag: 'Brush Flow',
    name: 'GK Brush Flow Jacket',
    price: 178,
    defaultColorway: 'sage',
    image: gkDesignBrushImg,
    objectPosition: 'center 14%',
    alt: 'Black man wearing a pale stone cropped GK canvas jacket painted with sweeping charcoal and sage ink brush waves across chest and sleeve',
    fabric: '390 GSM unbleached cotton twill',
    fit: 'Cropped boxy workwear cut',
    branding: 'Brush-wave sleeve print + GK chest mark',
    origin: 'Cut & finished in Portugal',
  },
];

const SIZE_OPTIONS: { size: SizeLabel; measure: string }[] = [
  { size: 'S', measure: 'Chest 54 · Waist 30"' },
  { size: 'M', measure: 'Chest 57 · Waist 32"' },
  { size: 'L', measure: 'Chest 60 · Waist 34"' },
  { size: 'XL', measure: 'Chest 63 · Waist 36"' },
];

const SHOWCASE_STAGES = [
  {
    src: gkCollectionBannerImg,
    alt: 'Black man and Black woman walking together beneath sunlit concrete arches wearing GK hoodies, jackets, and tailored pleated trousers',
    title: 'The GK Wardrobe',
    sub: 'Tees, hoodies, outerwear, and tailored bottoms designed to layer effortlessly',
    position: 'center 28%',
  },
  {
    src: gkModelStreetImg,
    alt: 'Black woman wearing the GK 300 heavyweight washed sage tee with wide-leg charcoal trousers under golden-hour concrete arches',
    title: 'Built for Movement',
    sub: 'Boxy tailored proportions that transition from studio to street',
    position: 'center 20%',
  },
  {
    src: gkModelTerraceImg,
    alt: 'Black man wearing the GK 300 heavyweight washed sage tee with off-white linen trousers on a sunlit coastal terrace',
    title: 'All-Season Drape',
    sub: 'Dense combed cotton and breathable twill across every piece',
    position: 'center 18%',
  },
  {
    src: gkMacroLogoImg,
    alt: 'Macro view of raised satin-stitch bone-white GK embroidered monogram on dense 300 GSM sage cotton jersey',
    title: 'Signature GK Emblem',
    sub: 'Precision raised embroidery and reinforced double-needle finishing',
    position: 'center center',
  },
];

function GkMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="30"
      height="19"
      viewBox="0 0 38 24"
      fill="none"
      aria-hidden="true"
    >
      <line x1="1" y1="2" x2="37" y2="2" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      <path
        d="M17.5 6.5H8.5L5 12L8.5 17.5H17.5V12H12.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M21 6.5V17.5M21 12L31.5 6.5M22 11.4L32 17.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <line x1="1" y1="22" x2="37" y2="22" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
    </svg>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [heroProductId, setHeroProductId] = useState<ProductId>('tee');
  const [selectedProductId, setSelectedProductId] = useState<ProductId>('tee');
  const [colorway, setColorway] = useState<ColorwayId>('sage');
  const [size, setSize] = useState<SizeLabel>('M');
  const [orderSide, setOrderSide] = useState<ViewSide>('front');
  const [activeStage, setActiveStage] = useState<number>(0);
  const [captionBlur, setCaptionBlur] = useState<boolean>(false);
  const [splitPct, setSplitPct] = useState<number>(50);
  const [splitAnimate, setSplitAnimate] = useState<boolean>(false);
  const [bag, setBag] = useState<BagItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<number | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);
  const [heroPaused, setHeroPaused] = useState<boolean>(false);
  const [heroAutoEnabled, setHeroAutoEnabled] = useState<boolean>(true);
  const [bagBump, setBagBump] = useState<boolean>(false);
  const [editionFilter, setEditionFilter] = useState<EditionFilter>('all');
  const [artMotionOn, setArtMotionOn] = useState<boolean>(true);

  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const specsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);
  const sheenCardRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const frameRefs = useRef<(HTMLElement | null)[]>([]);
  const collectionGridRef = useRef<HTMLDivElement | null>(null);
  const bentoGridRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const stageIdxRef = useRef<number>(0);
  const stageTimerRef = useRef<number | null>(null);
  const checkoutTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const bumpTimerRef = useRef<number | null>(null);

  const activeProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];
  const heroProduct =
    PRODUCTS.find((p) => p.id === heroProductId) ?? PRODUCTS[0];
  const activeSizeOpt =
    SIZE_OPTIONS.find((s) => s.size === size) ?? SIZE_OPTIONS[1];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Smoothly cycle hero clothing items until hovered or manually clicked
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || heroPaused || !heroAutoEnabled) return;
    const id = window.setInterval(() => {
      setHeroProductId((prev) => {
        const curIdx = PRODUCTS.findIndex((p) => p.id === prev);
        return PRODUCTS[(curIdx + 1) % PRODUCTS.length].id;
      });
    }, 4200);
    return () => window.clearInterval(id);
  }, [heroPaused, heroAutoEnabled]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const cleanupHeroGl = initHeroCanvas(heroCanvasRef.current);
    const cleanupSpecsGl = initSpecsCanvas(specsCanvasRef.current);

    let lenis: InstanceType<typeof Lenis> | null = null;
    let lenisTicker: ((time: number) => void) | null = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on('scroll', ScrollTrigger.update);
      lenisTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    }

    let targetRotX = 0;
    let targetRotY = 0;
    let curRotX = 0;
    let curRotY = 0;
    let velX = 0;
    let velY = 0;
    let tiltTicker: (() => void) | null = null;

    const heroStage = heroStageRef.current;
    const onHeroMove = (e: PointerEvent) => {
      if (!heroStage) return;
      const rect = heroStage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const nx = (px - 0.5) * 2;
      const ny = (py - 0.5) * 2;
      targetRotY = nx * 9;
      targetRotX = -ny * 6;
      if (sheenCardRef.current) {
        sheenCardRef.current.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
        sheenCardRef.current.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
        sheenCardRef.current.style.setProperty('--sheen-op', '1');
      }
    };
    const onHeroLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
      if (sheenCardRef.current) {
        sheenCardRef.current.style.setProperty('--sheen-op', '0');
      }
    };

    if (heroStage && tiltWrapRef.current && !prefersReduced) {
      heroStage.addEventListener('pointermove', onHeroMove);
      heroStage.addEventListener('pointerleave', onHeroLeave);
      tiltTicker = () => {
        const ax = (targetRotX - curRotX) * 0.08;
        const ay = (targetRotY - curRotY) * 0.08;
        velX = (velX + ax) * 0.82;
        velY = (velY + ay) * 0.82;
        curRotX += velX;
        curRotY += velY;
        if (tiltWrapRef.current) {
          tiltWrapRef.current.style.transform = `rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;
        }
        if (shadowRef.current) {
          shadowRef.current.style.transform = `translateX(${(-curRotY * 1.4).toFixed(1)}px) scale(${1 - Math.abs(curRotX) * 0.01})`;
        }
      };
      gsap.ticker.add(tiltTicker);
    }

    const gsapCtx = gsap.context(() => {
      if (prefersReduced) return;

      const frames = frameRefs.current.filter(
        (el): el is HTMLElement => el !== null
      );
      if (showcaseRef.current && frames.length === SHOWCASE_STAGES.length) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: 'top top',
            end: '+=280%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self: { progress: number }) => {
              const t = self.progress * 3.5;
              let nextIdx = 0;
              if (t >= 3.07) nextIdx = 3;
              else if (t >= 2.02) nextIdx = 2;
              else if (t >= 0.97) nextIdx = 1;

              if (nextIdx !== stageIdxRef.current) {
                stageIdxRef.current = nextIdx;
                setCaptionBlur(true);
                if (stageTimerRef.current !== null) {
                  window.clearTimeout(stageTimerRef.current);
                }
                stageTimerRef.current = window.setTimeout(() => {
                  stageTimerRef.current = null;
                  setActiveStage(nextIdx);
                  setCaptionBlur(false);
                }, 100);
              }
            },
          },
        });

        const wipeStarts = [0.25, 1.3, 2.35];
        frames.forEach((frame, i) => {
          if (i === 0) return;
          tl.fromTo(
            frame,
            { clipPath: 'inset(0 0 0 100%)' },
            { clipPath: 'inset(0 0 0 0%)', ease: 'none', duration: 0.8 },
            wipeStarts[i - 1]
          );
        });
        tl.set({}, {}, 3.5);
      }

      if (collectionGridRef.current) {
        gsap.from('.reveal-product', {
          y: 34,
          scale: 0.96,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: collectionGridRef.current,
            start: 'top 84%',
            once: true,
          },
        });
      }

      if (bentoGridRef.current) {
        gsap.from('.reveal-tile', {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: bentoGridRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    });

    return () => {
      if (stageTimerRef.current !== null) window.clearTimeout(stageTimerRef.current);
      if (checkoutTimerRef.current !== null) window.clearTimeout(checkoutTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (bumpTimerRef.current !== null) window.clearTimeout(bumpTimerRef.current);
      cleanupHeroGl();
      cleanupSpecsGl();
      gsapCtx.revert();
      if (tiltTicker) gsap.ticker.remove(tiltTicker);
      if (lenisTicker) gsap.ticker.remove(lenisTicker);
      lenis?.destroy();
      heroStage?.removeEventListener('pointermove', onHeroMove);
      heroStage?.removeEventListener('pointerleave', onHeroLeave);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const selectStage = (idx: number) => {
    stageIdxRef.current = idx;
    setCaptionBlur(true);
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
    }
    stageTimerRef.current = window.setTimeout(() => {
      stageTimerRef.current = null;
      setActiveStage(idx);
      setCaptionBlur(false);
    }, 110);
    frameRefs.current.forEach((frame, i) => {
      if (!frame) return;
      frame.style.clipPath =
        i <= idx ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)';
    });
  };

  const selectProduct = (productId: ProductId, scrollToOrder = false) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setSelectedProductId(productId);
    setColorway(product.defaultColorway);
    setOrderSide('front');
    if (scrollToOrder) {
      const orderEl = document.getElementById('order');
      orderEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const updateSplit = (pct: number, animate: boolean) => {
    const clamped = Math.max(0, Math.min(100, pct));
    setSplitAnimate(animate);
    setSplitPct(clamped);
  };

  const handleCompPointerDown = (e: {
    currentTarget: HTMLDivElement;
    pointerId: number;
    clientX: number;
  }) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handleCompPointerMove = (e: {
    currentTarget: HTMLDivElement;
    clientX: number;
  }) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handleCompPointerUp = () => {
    isDraggingRef.current = false;
  };

  const cancelPendingCheckout = () => {
    if (checkoutTimerRef.current !== null) {
      window.clearTimeout(checkoutTimerRef.current);
      checkoutTimerRef.current = null;
      setConfirmedOrderId(null);
    }
  };

  const addProductToBag = (
    product: ProductMeta,
    chosenColorway: ColorwayId,
    chosenSize: SizeLabel
  ) => {
    cancelPendingCheckout();
    setBag((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.colorway === chosenColorway &&
          item.size === chosenSize
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          colorway: chosenColorway,
          size: chosenSize,
          price: product.price,
          qty: 1,
        },
      ];
    });
    setBagBump(false);
    window.requestAnimationFrame(() => setBagBump(true));
    if (bumpTimerRef.current !== null) {
      window.clearTimeout(bumpTimerRef.current);
    }
    bumpTimerRef.current = window.setTimeout(() => {
      bumpTimerRef.current = null;
      setBagBump(false);
    }, 520);
    setDrawerOpen(true);
  };

  const updateBagQty = (idx: number, delta: number) => {
    cancelPendingCheckout();
    setBag((prev) => {
      const next = [...prev];
      const updatedQty = next[idx].qty + delta;
      if (updatedQty <= 0) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...next[idx], qty: updatedQty };
      }
      return next;
    });
  };

  const handleCheckout = () => {
    if (confirmedOrderId !== null) return;
    if (checkoutTimerRef.current !== null) {
      window.clearTimeout(checkoutTimerRef.current);
    }
    const orderNum = 1040 + Math.floor(Math.random() * 899);
    setConfirmedOrderId(orderNum);
    checkoutTimerRef.current = window.setTimeout(() => {
      checkoutTimerRef.current = null;
      setBag([]);
      setConfirmedOrderId(null);
      setDrawerOpen(false);
    }, 1800);
  };

  const copyContact = (field: 'phone' | 'email', value: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(field);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopiedField(null);
    }, 1600);
  };

  const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Use full-color Black model portraits; only switch the Tee to ghost-mannequin
  // cutouts on Obsidian / Midnight Slate so skin tones are never color-filtered.
  const isTeeCutoutMode =
    activeProduct.id === 'tee' && colorway !== 'sage';
  const orderFrontSrc = isTeeCutoutMode ? gkHeroTeeImg : activeProduct.image;
  const orderBackSrc = isTeeCutoutMode
    ? gkBackTeeImg
    : activeProduct.backImage ?? activeProduct.image;

  const productWhatsAppHref = `${CONTACT.whatsappBase}?text=${encodeURIComponent(
    `Hello GK Studio, I would like to order: ${activeProduct.name} (${COLORWAY_META[colorway].name}, Size ${size}) — $${activeProduct.price}.`
  )}`;

  const bagSummaryText = bag
    .map(
      (item) =>
        `${item.qty}x ${item.name} (${COLORWAY_META[item.colorway].name}, ${item.size}) - $${item.price * item.qty}`
    )
    .join('\n');

  const bagWhatsAppHref = `${CONTACT.whatsappBase}?text=${encodeURIComponent(
    `Hello GK Studio, I would like to place an order:\n${bagSummaryText}\nSubtotal: $${totalPrice}`
  )}`;

  const bagMailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    'GK Studio Order Inquiry'
  )}&body=${encodeURIComponent(
    `Hello GK Studio,\n\nI would like to place an order:\n${bagSummaryText}\n\nSubtotal: $${totalPrice}\n\nThank you.`
  )}`;

  const getBagThumb = (item: BagItem) => {
    if (item.productId === 'tee' && item.colorway !== 'sage') {
      return { src: gkHeroTeeImg, filter: item.colorway };
    }
    const meta = PRODUCTS.find((p) => p.id === item.productId) ?? PRODUCTS[0];
    return { src: meta.image, filter: 'none' };
  };

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <header className="site-header" id="site-header">
        <div className="container header-inner">
          <a href="#hero" className="brand-lockup" aria-label="GK Studio Home">
            <GkMark className="brand-mark" />
            <span className="brand-wordmark">GK</span>
          </a>

          <nav className="header-nav" aria-label="Primary">
            <a href="#collection" className="nav-link">
              Collection
            </a>
            <a href="#showcase" className="nav-link">
              Lookbook
            </a>
            <a href="#craft" className="nav-link">
              Details
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn theme-toggle"
              id="theme-toggle"
              aria-label="Toggle color theme"
              title="Switch light or dark theme"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              <svg
                id="theme-icon-sun"
                width="18"
                height="18"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="128" cy="128" r="56" stroke="currentColor" strokeWidth="18" />
                <line x1="128" y1="24" x2="128" y2="44" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="128" y1="212" x2="128" y2="232" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="24" y1="128" x2="44" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="212" y1="128" x2="232" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="54" x2="68" y2="68" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="188" x2="202" y2="202" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="202" x2="68" y2="188" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="68" x2="202" y2="54" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              </svg>
              <svg
                id="theme-icon-moon"
                width="18"
                height="18"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M210.69 158.18A96.78 96.78 0 0 1 192 160 96.11 96.11 0 0 1 96 64a96.78 96.78 0 0 1 1.82-18.69A96.04 96.04 0 1 0 210.69 158.18Z"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className={`icon-btn bag-trigger${bagBump ? ' is-bumped' : ''}`}
              id="bag-trigger"
              aria-label={`Open shopping bag (${totalQty} items)`}
              onClick={() => setDrawerOpen(true)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="32"
                  y="72"
                  width="192"
                  height="144"
                  rx="16"
                  stroke="currentColor"
                  strokeWidth="18"
                />
                <path
                  d="M88 72V64a40 40 0 0 1 80 0v8"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
              </svg>
              <span className="bag-count" id="bag-count">
                {totalQty}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* SECTION 1: Asymmetric Split Hero */}
        <section id="hero" className="hero">
          <canvas
            ref={heroCanvasRef}
            id="hero-gl-canvas"
            className="hero-canvas"
            aria-hidden="true"
          />

          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-meta">GK Studio · Clothing &amp; Everyday Uniforms</p>
              <h1 className="hero-title">Dressed with intent.</h1>
              <p className="hero-sub">
                Heavyweight tees, brushed fleece hoodies, structured jackets,
                and pleated trousers — each tailored for clean drape and
                finished with the signature GK monogram.
              </p>

              <div className="hero-actions">
                <a href="#collection" className="btn btn-primary">
                  Shop Collection
                </a>
                <a
                  href={CONTACT.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  WhatsApp Us
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 256 256"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="64"
                      y1="192"
                      x2="192"
                      y2="64"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="88 64 192 64 192 168"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className="hero-details-row">
                <div className="hero-detail">
                  <span className="hero-detail-val">{CONTACT.phone}</span>
                  <span className="hero-detail-key">Phone &amp; WhatsApp</span>
                </div>
                <div className="hero-detail-sep" aria-hidden="true" />
                <div className="hero-detail">
                  <span className="hero-detail-val">{CONTACT.email}</span>
                  <span className="hero-detail-key">Direct Gmail orders</span>
                </div>
              </div>
            </div>

            <div
              className="hero-stage"
              ref={heroStageRef}
              id="hero-stage"
              onPointerEnter={() => setHeroPaused(true)}
              onPointerLeave={() => setHeroPaused(false)}
            >
              <div className="garment-float">
                <div
                  className="tee-tilt-wrap"
                  ref={tiltWrapRef}
                  id="tee-tilt-wrap"
                >
                  <div
                    className="tee-studio-card"
                    ref={sheenCardRef}
                  >
                    {PRODUCTS.map((p) => (
                      <img
                        key={p.id}
                        src={p.image}
                        alt={p.alt}
                        className={`tee-hero-img${heroProductId === p.id ? ' is-shown' : ''}`}
                        style={{ objectPosition: p.objectPosition }}
                        referrerPolicy="no-referrer"
                      />
                    ))}
                    <div className="card-sheen" aria-hidden="true" />
                    <div
                      className={`hero-progress-bar${heroPaused || !heroAutoEnabled ? ' is-paused' : ''}`}
                      key={heroProductId}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
              <div className="tee-shadow shadow-breathe" ref={shadowRef} aria-hidden="true" />

              <div className="hero-controls">
                <div
                  className="hero-swatches"
                  role="tablist"
                  aria-label="Preview garment category"
                >
                  {PRODUCTS.map((p) => {
                    const isActive = heroProductId === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        role="tab"
                        className={`swatch-btn${isActive ? ' is-active' : ''}`}
                        aria-selected={isActive}
                        onClick={() => {
                          setHeroAutoEnabled(false);
                          setHeroProductId(p.id);
                          selectProduct(p.id, false);
                        }}
                      >
                        <span className="swatch-label">{p.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="hero-piece-caption" key={heroProduct.id}>
                  {heroProduct.name} · ${heroProduct.price}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Featured Clothing Collection Grid */}
        <section id="collection" className="collection-section">
          <div className="container">
            <div className="collection-header">
              <div>
                <h2 className="section-title">Core &amp; graphic collection.</h2>
                <p className="section-sub">
                  Minimal everyday uniforms alongside bold animated-style
                  illustrated GK graphic pieces.
                </p>
              </div>
              <div
                className="segmented-control collection-filter"
                role="tablist"
                aria-label="Filter clothing style"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={editionFilter === 'all'}
                  className={`seg-btn${editionFilter === 'all' ? ' is-active' : ''}`}
                  onClick={() => setEditionFilter('all')}
                >
                  All Pieces
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={editionFilter === 'core'}
                  className={`seg-btn${editionFilter === 'core' ? ' is-active' : ''}`}
                  onClick={() => setEditionFilter('core')}
                >
                  Minimal Core
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={editionFilter === 'graphic'}
                  className={`seg-btn${editionFilter === 'graphic' ? ' is-active' : ''}`}
                  onClick={() => setEditionFilter('graphic')}
                >
                  Animated Graphics
                </button>
              </div>
            </div>

            <div className="collection-grid" ref={collectionGridRef}>
              {PRODUCTS.filter(
                (p) => editionFilter === 'all' || p.edition === editionFilter
              ).map((item) => (
                <article key={item.id} className="product-card reveal-product">
                  <button
                    type="button"
                    className="product-card-media"
                    onClick={() => selectProduct(item.id, true)}
                    aria-label={`View ${item.name}`}
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="product-card-img"
                      style={{ objectPosition: item.objectPosition }}
                      referrerPolicy="no-referrer"
                    />
                  </button>
                  <div className="product-card-body">
                    <span className="product-card-cat">
                      {item.styleTag
                        ? `${item.category} · ${item.styleTag}`
                        : item.category}
                    </span>
                    <h3 className="product-card-name">{item.name}</h3>
                    <div className="product-card-footer">
                      <span className="product-card-price">${item.price}</span>
                      <button
                        type="button"
                        className="product-quick-btn"
                        onClick={() =>
                          addProductToBag(item, item.defaultColorway, 'M')
                        }
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2B: Animated Graphic Edition Studio */}
        <section id="graphics" className="graphics-section">
          <div className="container">
            <div className="graphics-header">
              <div>
                <p className="hero-meta">GK Studio · Graphic Capsule</p>
                <h2 className="section-title">Animated design styles.</h2>
                <p className="section-sub">
                  Manga wave line-art, kinetic halftone ribbons, and
                  hand-painted brush-ink strokes printed directly on heavyweight
                  GK garments.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setArtMotionOn((prev) => !prev)}
                aria-pressed={artMotionOn}
              >
                {artMotionOn ? 'Pause Motion Lines' : 'Animate Motion Lines'}
              </button>
            </div>

            <div className="graphics-stage">
              <img
                src={gkDesignDuoImg}
                alt="Black man and Black woman on concrete steps wearing GK animated manga wave tee and kinetic ribbon hoodie"
                className="graphics-banner-img"
                referrerPolicy="no-referrer"
              />
              {artMotionOn && (
                <svg
                  className="graphics-motion-svg"
                  viewBox="0 0 1200 675"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <path
                    className="art-wave-path wave-a"
                    d="M-60 490 C 180 390, 340 570, 620 440 C 890 315, 1020 470, 1280 370"
                    stroke="rgba(239, 236, 230, 0.55)"
                    strokeWidth="2.2"
                  />
                  <path
                    className="art-wave-path wave-b"
                    d="M-80 210 C 200 120, 410 290, 690 165 C 940 55, 1080 185, 1290 110"
                    stroke="rgba(164, 198, 168, 0.52)"
                    strokeWidth="1.8"
                  />
                  <path
                    className="art-wave-path wave-c"
                    d="M40 -20 L 290 220 M 1020 695 L 1220 450 M 80 680 L 240 520 M 960 -10 L 1140 160"
                    stroke="rgba(239, 236, 230, 0.34)"
                    strokeWidth="1.4"
                  />
                </svg>
              )}
              <div className="graphics-stage-scrim" aria-hidden="true" />
              <div className="graphics-stage-copy">
                <span className="graphics-kicker">Manga Ink · Kinetic Wave · Brush Flow</span>
                <h3 className="graphics-stage-title">Art worn in motion.</h3>
              </div>
            </div>

            <div className="graphics-cards-row">
              {PRODUCTS.filter((p) => p.edition === 'graphic').map((piece) => (
                <article key={piece.id} className="graphic-style-card">
                  <div className="graphic-thumb-wrap">
                    <img
                      src={piece.image}
                      alt={piece.alt}
                      className="graphic-thumb-img"
                      style={{ objectPosition: piece.objectPosition }}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="graphic-style-info">
                    <span className="product-card-cat">{piece.styleTag}</span>
                    <h3 className="graphic-style-name">{piece.name}</h3>
                    <p className="graphic-style-spec">{piece.branding}</p>
                    <div className="graphic-style-actions">
                      <button
                        type="button"
                        className="product-quick-btn"
                        onClick={() => selectProduct(piece.id, true)}
                      >
                        Preview — ${piece.price}
                      </button>
                      <button
                        type="button"
                        className="contact-copy-btn"
                        onClick={() =>
                          addProductToBag(piece, piece.defaultColorway, 'M')
                        }
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: Pinned 4-Angle Lookbook Showcase */}
        <section id="showcase" ref={showcaseRef} className="showcase-pin">
          <div className="showcase-viewport" id="showcase-viewport">
            <div className="showcase-frames" id="showcase-frames">
              {SHOWCASE_STAGES.map((stage, i) => (
                <figure
                  key={stage.title}
                  ref={(el: HTMLElement | null) => {
                    frameRefs.current[i] = el;
                  }}
                  className={`showcase-frame${i === 0 ? ' is-active' : ''}`}
                  data-index={i}
                >
                  <img
                    src={stage.src}
                    alt={stage.alt}
                    className="showcase-img"
                    style={{ objectPosition: stage.position }}
                    referrerPolicy="no-referrer"
                  />
                </figure>
              ))}
            </div>

            <div className="showcase-hud">
              <div
                className={`showcase-caption${captionBlur ? ' is-blurring' : ''}`}
                id="showcase-caption"
              >
                <h2 className="caption-title" id="caption-title">
                  {SHOWCASE_STAGES[activeStage].title}
                </h2>
                <p className="caption-sub" id="caption-sub">
                  {SHOWCASE_STAGES[activeStage].sub}
                </p>
              </div>

              <div
                className="showcase-dots"
                role="tablist"
                aria-label="Lookbook views"
              >
                {SHOWCASE_STAGES.map((stage, i) => (
                  <button
                    key={stage.title}
                    type="button"
                    role="tab"
                    aria-selected={activeStage === i}
                    className={`stage-dot${activeStage === i ? ' is-active' : ''}`}
                    aria-label={`View ${i + 1}: ${stage.title}`}
                    onClick={() => selectStage(i)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Interactive Fabric Weight Comparison Slider */}
        <section id="fabric" className="fabric-section">
          <div className="container fabric-grid">
            <div
              className="comparison-wrap"
              id="comparison-wrap"
              onPointerDown={handleCompPointerDown}
              onPointerMove={handleCompPointerMove}
              onPointerUp={handleCompPointerUp}
              onPointerCancel={handleCompPointerUp}
            >
              <div className="comparison-layer">
                <img
                  src={comparisonLightImg}
                  alt="Airy 180 GSM lightweight combed cotton jersey catching warm sunlight"
                  className="comparison-img"
                  referrerPolicy="no-referrer"
                />
                <span className="comp-label comp-label-right">180 GSM Light</span>
              </div>

              <div
                className="comparison-layer comparison-heavy"
                id="comparison-heavy"
                style={{
                  clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                  transition: splitAnimate
                    ? 'clip-path 380ms var(--ease-out)'
                    : 'none',
                }}
              >
                <img
                  src={comparisonHeavyImg}
                  alt="Dense 300 GSM heavyweight interlocked cotton jersey in sculpted folds"
                  className="comparison-img"
                  referrerPolicy="no-referrer"
                />
                <span className="comp-label comp-label-left">300–420 GSM Heavy</span>
              </div>

              <div
                className={`comparison-handle${
                  splitPct <= 2 || splitPct >= 98 ? ' is-edge' : ''
                }`}
                id="comparison-handle"
                role="slider"
                tabIndex={0}
                aria-label="Compare heavyweight and lightweight fabrics"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(splitPct)}
                style={{
                  left: `clamp(22px, ${splitPct}%, calc(100% - 22px))`,
                  transition: splitAnimate
                    ? 'left 380ms var(--ease-out)'
                    : 'none',
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') updateSplit(splitPct - 8, true);
                  if (e.key === 'ArrowRight') updateSplit(splitPct + 8, true);
                }}
              >
                <div className="handle-line" />
                <div className="handle-knob">
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 256 256"
                    fill="none"
                    aria-hidden="true"
                  >
                    <polyline
                      points="176 144 208 176 176 208"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="48"
                      y1="176"
                      x2="208"
                      y2="176"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="80 112 48 80 80 48"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="208"
                      y1="80"
                      x2="48"
                      y2="80"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="fabric-copy">
              <h2 className="section-title">Structured weight or airy drape.</h2>
              <p className="section-sub">
                Our outerwear, hoodies, and flagship tees are milled in dense
                300–420 GSM cotton, balanced by lighter 180 GSM weaves for
                year-round comfort and layering.
              </p>

              <div
                className="segmented-control"
                role="tablist"
                aria-label="Fabric weight comparison"
              >
                <button
                  type="button"
                  role="tab"
                  className={`seg-btn${splitPct >= 98 ? ' is-active' : ''}`}
                  aria-selected={splitPct >= 98}
                  onClick={() => updateSplit(100, true)}
                >
                  Heavyweight
                </button>
                <button
                  type="button"
                  role="tab"
                  className={`seg-btn${splitPct <= 2 ? ' is-active' : ''}`}
                  aria-selected={splitPct <= 2}
                  onClick={() => updateSplit(0, true)}
                >
                  Lightweight
                </button>
              </div>

              <div className="fabric-metrics">
                <div className="metric-item">
                  <span className="metric-value">420 GSM</span>
                  <span className="metric-label">Hoodies &amp; outerwear</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">300 GSM</span>
                  <span className="metric-label">Core signature tees</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Asymmetric 3-Tile Craft Bento */}
        <section id="craft" className="bento-section">
          <div className="container">
            <div className="section-header-stack">
              <h2 className="section-title">Signature details.</h2>
            </div>

            <div className="bento-grid" ref={bentoGridRef}>
              <article className="bento-tile bento-tall reveal-tile">
                <img
                  src={gkMacroLogoImg}
                  alt="Macro close-up of the raised bone-white satin-stitch GK monogram embroidered on matte sage cotton"
                  className="bento-img"
                  referrerPolicy="no-referrer"
                />
                <div className="bento-footer">
                  <h3 className="bento-title">Raised GK Monogram</h3>
                  <p className="bento-sub">
                    High-density satin embroidery carried consistently across
                    tees, hoodies, and work jackets
                  </p>
                </div>
              </article>

              <article className="bento-tile bento-top reveal-tile">
                <img
                  src={gkModelBackImg}
                  alt="Black woman wearing the GK heavyweight tee from behind showing the oversized architectural GK monogram print"
                  className="bento-img"
                  style={{ objectPosition: 'center 22%' }}
                  referrerPolicy="no-referrer"
                />
                <div className="bento-footer">
                  <h3 className="bento-title">Statement Back Print</h3>
                  <p className="bento-sub">
                    Oversized geometric GK emblem in soft-hand bone ink
                  </p>
                </div>
              </article>

              <article className="bento-tile bento-bottom reveal-tile">
                <canvas
                  ref={specsCanvasRef}
                  id="specs-gl-canvas"
                  className="specs-canvas"
                  aria-hidden="true"
                />
                <div className="bento-footer bento-footer-specs">
                  <div>
                    <h3 className="bento-title">Organic Cotton</h3>
                    <p className="bento-sub">Pre-shrunk &amp; enzyme washed</p>
                  </div>
                  <span className="spec-text">GK · 100% Supima</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SECTION 6: Interactive Clothing Piece Configurator */}
        <section id="order" className="order-section">
          <div className="container order-grid">
            <div className="order-preview-col">
              <div
                className="order-preview"
                id="order-preview"
                data-colorway={isTeeCutoutMode ? colorway : 'sage'}
              >
                <div className="order-plinth" aria-hidden="true" />
                <img
                  src={orderFrontSrc}
                  alt={activeProduct.alt}
                  className={`order-tee-img${isTeeCutoutMode ? '' : ' is-portrait'}${
                    orderSide === 'front' ? ' is-shown' : ''
                  }`}
                  style={{
                    objectPosition: isTeeCutoutMode
                      ? 'center 42%'
                      : activeProduct.objectPosition,
                    transform: `scale(${
                      size === 'S'
                        ? 0.96
                        : size === 'M'
                          ? 1.0
                          : size === 'L'
                            ? 1.03
                            : 1.06
                    })`,
                  }}
                  data-colorway={isTeeCutoutMode ? colorway : 'sage'}
                  referrerPolicy="no-referrer"
                />
                {activeProduct.backImage && (
                  <img
                    src={orderBackSrc}
                    alt={activeProduct.backAlt ?? activeProduct.alt}
                    className={`order-tee-img order-tee-back${
                      isTeeCutoutMode ? '' : ' is-portrait'
                    }${orderSide === 'back' ? ' is-shown' : ''}`}
                    style={{
                      objectPosition: isTeeCutoutMode ? 'center 42%' : 'center 14%',
                      transform: `scale(${
                        size === 'S'
                          ? 0.96
                          : size === 'M'
                            ? 1.0
                            : size === 'L'
                              ? 1.03
                              : 1.06
                      })`,
                    }}
                    data-colorway={isTeeCutoutMode ? colorway : 'sage'}
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              {activeProduct.backImage && (
                <div className="order-view-row" role="tablist" aria-label="Garment angle">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={orderSide === 'front'}
                    className={`view-btn${orderSide === 'front' ? ' is-active' : ''}`}
                    onClick={() => setOrderSide('front')}
                  >
                    Front — Chest GK
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={orderSide === 'back'}
                    className={`view-btn${orderSide === 'back' ? ' is-active' : ''}`}
                    onClick={() => setOrderSide('back')}
                  >
                    Back — Emblem Print
                  </button>
                </div>
              )}
            </div>

            <div className="order-panel">
              <div className="order-title-lockup">
                <GkMark className="order-brand-mark" />
                <div className="order-piece-pills" role="tablist" aria-label="Select clothing item">
                  {PRODUCTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedProductId === p.id}
                      className={`piece-tab${selectedProductId === p.id ? ' is-active' : ''}`}
                      onClick={() => selectProduct(p.id, false)}
                    >
                      {p.shortLabel}
                    </button>
                  ))}
                </div>
                <h2 className="section-title">{activeProduct.name}</h2>
              </div>
              <p className="order-price" id="order-price">
                ${activeProduct.price}
              </p>

              <div className="config-group">
                <span className="config-label">
                  Colorway —{' '}
                  <span className="config-val-inline">
                    {COLORWAY_META[colorway].name}
                  </span>
                </span>
                <div className="option-row" id="order-colorway-row">
                  {(Object.keys(COLORWAY_META) as ColorwayId[]).map((key) => {
                    const meta = COLORWAY_META[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`option-btn${
                          colorway === key ? ' is-active' : ''
                        }`}
                        onClick={() => setColorway(key)}
                      >
                        <span
                          className="dot"
                          style={{ background: meta.swatch }}
                        />
                        {meta.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="config-group">
                <span className="config-label">
                  Size —{' '}
                  <span className="config-val-inline">
                    {activeSizeOpt.measure}
                  </span>
                </span>
                <div className="option-row size-row" id="order-size-row">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.size}
                      type="button"
                      className={`option-btn size-btn${
                        size === opt.size ? ' is-active' : ''
                      }`}
                      onClick={() => setSize(opt.size)}
                    >
                      {opt.size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="spec-list">
                <div className="spec-row">
                  <span className="spec-key">Branding</span>
                  <span className="spec-val">{activeProduct.branding}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Fabric</span>
                  <span className="spec-val">{activeProduct.fabric}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Fit</span>
                  <span className="spec-val">{activeProduct.fit}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-key">Origin</span>
                  <span className="spec-val">{activeProduct.origin}</span>
                </div>
              </div>

              <div className="order-cta-stack">
                <button
                  type="button"
                  className="btn btn-primary btn-full"
                  id="add-to-bag-btn"
                  onClick={() => addProductToBag(activeProduct, colorway, size)}
                >
                  <span className="btn-label" id="add-to-bag-label">
                    Add to Bag — ${activeProduct.price}
                  </span>
                </button>
                <a
                  href={productWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-full"
                >
                  Order via WhatsApp ({CONTACT.phone})
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: Direct Contact & Orders (Phone, WhatsApp, Gmail) */}
        <section id="contact" className="contact-section">
          <div className="container">
            <div className="contact-header">
              <h2 className="section-title">Order directly with GK.</h2>
              <p className="section-sub">
                Reach out for sizing questions, custom orders, or fast delivery
                via phone, WhatsApp, or Gmail.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-card">
                <span className="contact-label">Phone Call</span>
                <a href={`tel:${CONTACT.phone}`} className="contact-value">
                  {CONTACT.phone}
                </a>
                <div className="contact-actions">
                  <a href={`tel:${CONTACT.phone}`} className="contact-link">
                    Call now
                  </a>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => copyContact('phone', CONTACT.phone)}
                  >
                    {copiedField === 'phone' ? 'Copied' : 'Copy number'}
                  </button>
                </div>
              </div>

              <div className="contact-card">
                <span className="contact-label">WhatsApp</span>
                <a
                  href={CONTACT.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-value"
                >
                  {CONTACT.phone}
                </a>
                <div className="contact-actions">
                  <a
                    href={CONTACT.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <span className="contact-label">Gmail</span>
                <a href={`mailto:${CONTACT.email}`} className="contact-value">
                  {CONTACT.email}
                </a>
                <div className="contact-actions">
                  <a href={`mailto:${CONTACT.email}`} className="contact-link">
                    Send email
                  </a>
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={() => copyContact('email', CONTACT.email)}
                  >
                    {copiedField === 'email' ? 'Copied' : 'Copy email'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-brand-wrap">
            <GkMark className="footer-mark" />
            <span className="footer-brand">GK Studio</span>
          </span>
          <span className="footer-contact-inline">
            <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
            <span aria-hidden="true"> · </span>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </span>
          <span className="footer-copy">© 2026 GK</span>
        </div>
      </footer>

      {/* Slide-Over Shopping Bag Drawer */}
      <div
        className="drawer-backdrop"
        id="drawer-backdrop"
        hidden={!drawerOpen}
        onClick={() => setDrawerOpen(false)}
      />
      <aside
        className="bag-drawer"
        id="bag-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        hidden={!drawerOpen}
      >
        <div className="drawer-header">
          <h2 id="drawer-title" className="drawer-title">
            Bag
          </h2>
          <button
            type="button"
            className="icon-btn"
            id="drawer-close"
            aria-label="Close bag"
            onClick={() => setDrawerOpen(false)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 256 256"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="200"
                y1="56"
                x2="56"
                y2="200"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <line
                x1="200"
                y1="200"
                x2="56"
                y2="56"
                stroke="currentColor"
                strokeWidth="20"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="drawer-body" id="drawer-body">
          <div className="drawer-empty" id="drawer-empty" hidden={bag.length > 0}>
            <p>Your bag is empty.</p>
            <a
              href="#collection"
              className="btn btn-primary btn-sm"
              id="drawer-empty-cta"
              onClick={() => setDrawerOpen(false)}
            >
              Browse Collection
            </a>
          </div>

          <div className="drawer-items" id="drawer-items" hidden={bag.length === 0}>
            {bag.map((item, idx) => {
              const thumb = getBagThumb(item);
              return (
                <div
                  key={`${item.productId}-${item.colorway}-${item.size}`}
                  className="bag-item"
                >
                  <div
                    className="bag-item-thumb-wrap"
                    data-colorway={thumb.filter !== 'none' ? thumb.filter : 'sage'}
                  >
                    <img
                      src={thumb.src}
                      alt={`${item.name} in ${COLORWAY_META[item.colorway].name}`}
                      className={`bag-item-thumb${thumb.filter === 'none' ? ' is-portrait' : ''}`}
                      data-colorway={thumb.filter !== 'none' ? thumb.filter : 'sage'}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="bag-item-info">
                    <div className="bag-item-name">{item.name}</div>
                    <div className="bag-item-meta">
                      {COLORWAY_META[item.colorway].name} · {item.size} · ${item.price}
                    </div>
                    <div className="bag-qty-row">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Decrease quantity"
                        onClick={() => updateBagQty(idx, -1)}
                      >
                        −
                      </button>
                      <span className="bag-qty">{item.qty}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label="Increase quantity"
                        onClick={() => updateBagQty(idx, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="drawer-footer" id="drawer-footer" hidden={bag.length === 0}>
          <div className="drawer-total-row">
            <span>Subtotal</span>
            <span className="drawer-total" id="drawer-total">
              ${totalPrice}
            </span>
          </div>
          {confirmedOrderId !== null ? (
            <div className="order-confirm-msg" role="status">
              Order #{confirmedOrderId} confirmed — preparing shipment
            </div>
          ) : (
            <div className="drawer-action-stack">
              <button
                type="button"
                className="btn btn-primary btn-full"
                id="checkout-btn"
                onClick={handleCheckout}
              >
                Checkout
              </button>
              <a
                href={bagWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-full"
              >
                Send Order on WhatsApp
              </a>
              <a href={bagMailHref} className="drawer-email-link">
                Email order to {CONTACT.email}
              </a>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
