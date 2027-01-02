import { useEffect, useRef, useState } from 'react';
import { randomWorksData } from '../data/randomWorksData';

function useIntroReady() {
  const [ready, setReady] = useState(() =>
    typeof window !== 'undefined' ? Boolean(window.__hasIntroLoaded) : true
  );
  useEffect(() => {
    if (ready) return;
    const onReady = () => setReady(true);
    window.addEventListener('introComplete', onReady, { once: true });
    return () => window.removeEventListener('introComplete', onReady);
  }, [ready]);
  return ready;
}

function InteractiveFrame({ src, poster, posterDark, title, onOpenPreview, isCardHovered, onFrameHoverChange, isOccluded }) {
  const containerRef = useRef(null);
  const iframeRef = useRef(null);
  const isInViewRef = useRef(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Unmount heavy WebGL/interactive iframe when scrolled away or occluded by another page
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) {
          setShouldLoad(false);
          setIsLoaded(false);
        }
        if (iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            { type: 'set-active', active: entry.isIntersecting && !isOccluded },
            '*'
          );
        }
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isOccluded]);

  useEffect(() => {
    if (isOccluded) {
      setShouldLoad(false);
      setIsLoaded(false);
    } else if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: 'set-active', active: isInViewRef.current && !isOccluded },
        '*'
      );
    }
  }, [isOccluded]);

  useEffect(() => {
    if (!onOpenPreview) return;
    const handleMessage = (e) => {
      if (
        e.data?.type === 'open-snapshot-preview' &&
        e.source === iframeRef.current?.contentWindow
      ) {
        onOpenPreview();
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onOpenPreview]);

  useEffect(() => {
    if (!isLoaded || !onFrameHoverChange) return;
    const iframe = iframeRef.current;
    if (!iframe) return;

    let doc;
    try {
      doc = iframe.contentDocument || iframe.contentWindow?.document;
    } catch {
      return;
    }
    if (!doc || !doc.documentElement) return;

    const onEnter = () => onFrameHoverChange(true);
    const onLeave = () => onFrameHoverChange(false);

    doc.documentElement.addEventListener('pointerenter', onEnter);
    doc.documentElement.addEventListener('mousemove', onEnter);
    doc.documentElement.addEventListener('pointerleave', onLeave);
    doc.addEventListener('mouseleave', onLeave);

    return () => {
      try {
        doc.documentElement.removeEventListener('pointerenter', onEnter);
        doc.documentElement.removeEventListener('mousemove', onEnter);
        doc.documentElement.removeEventListener('pointerleave', onLeave);
        doc.removeEventListener('mouseleave', onLeave);
      } catch {
        // ignore if iframe unloaded
      }
    };
  }, [isLoaded, onFrameHoverChange]);

  const activateLiveFrame = () => {
    if (!isOccluded && !shouldLoad) {
      setShouldLoad(true);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={activateLiveFrame}
      onPointerDown={activateLiveFrame}
      onClick={(e) => e.stopPropagation()}
      className="w-full h-full relative"
    >
      {poster ? (
        <>
          <img
            src={poster}
            alt={title}
            loading="lazy"
            decoding="async"
            className={`snapshot-poster-light absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 pointer-events-none ${
              isLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {posterDark && (
            <img
              src={posterDark}
              alt={title}
              loading="lazy"
              decoding="async"
              className={`snapshot-poster-dark absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 pointer-events-none ${
                isLoaded ? 'opacity-0' : 'opacity-100'
              }`}
            />
          )}
        </>
      ) : !isLoaded ? (
        <div className="absolute inset-0 bg-black/[0.04] pointer-events-none" />
      ) : null}
      {shouldLoad && (
        <iframe
          ref={iframeRef}
          src={`${src}${src.includes('?') ? '&' : '?'}embed=1`}
          title={title}
          loading="eager"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full border-0 block transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          allow="accelerometer; gyroscope"
        />
      )}
    </div>
  );
}

// Shared lightweight scroll-activity tracker + active video cap so GPU never chokes on 12 simultaneous MP4s
let scrollListenersCount = 0;
let isPageScrolling = false;
let scrollSettleTimer = null;
const scrollSubscribers = new Set();
const activePlayingVideos = new Set();
const MAX_CONCURRENT_VIDEOS = 3;

function handleGlobalScroll() {
  if (!isPageScrolling) {
    isPageScrolling = true;
    scrollSubscribers.forEach((cb) => cb(true));
  }
  if (scrollSettleTimer) clearTimeout(scrollSettleTimer);
  scrollSettleTimer = setTimeout(() => {
    isPageScrolling = false;
    scrollSubscribers.forEach((cb) => cb(false));
  }, 350);
}

function subscribePageScroll(cb) {
  scrollSubscribers.add(cb);
  if (scrollListenersCount === 0 && typeof window !== 'undefined') {
    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
  }
  scrollListenersCount++;
  return () => {
    scrollSubscribers.delete(cb);
    scrollListenersCount--;
    if (scrollListenersCount === 0 && typeof window !== 'undefined') {
      window.removeEventListener('scroll', handleGlobalScroll);
      if (scrollSettleTimer) clearTimeout(scrollSettleTimer);
      isPageScrolling = false;
    }
  };
}

function LazyVideo({ src, poster, objectFit, padding, onRatioDetected, isOccluded }) {
  const videoRef = useRef(null);
  const isVisibleRef = useRef(false);
  const isOccludedRef = useRef(isOccluded);
  const introReady = useIntroReady();
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isReady, setIsReady] = useState(false);

  isOccludedRef.current = isOccluded;

  useEffect(() => {
    if (!introReady) return;
    const el = videoRef.current;
    if (!el) return;

    const pauseVideo = () => {
      activePlayingVideos.delete(el);
      el.pause();
    };

    const tryActivate = () => {
      if (!isVisibleRef.current || isOccludedRef.current || isPageScrolling) return;
      if (!activePlayingVideos.has(el) && activePlayingVideos.size >= MAX_CONCURRENT_VIDEOS) {
        const oldest = activePlayingVideos.values().next().value;
        if (oldest && oldest !== el) {
          activePlayingVideos.delete(oldest);
          oldest.pause();
        }
      }
      activePlayingVideos.add(el);
      setShouldLoad(true);
      el.play().catch(() => {});
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !isOccludedRef.current) {
          tryActivate();
        } else {
          pauseVideo();
        }
      },
      { rootMargin: '0px', threshold: 0.25 }
    );

    const unsubscribeScroll = subscribePageScroll((scrolling) => {
      if (!scrolling) {
        tryActivate();
      }
    });

    observer.observe(el);
    return () => {
      unsubscribeScroll();
      pauseVideo();
      observer.disconnect();
    };
  }, [introReady, isOccluded]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isOccluded) {
      el.pause();
    } else if (shouldLoad && isVisibleRef.current) {
      el.play().catch(() => {});
    }
  }, [shouldLoad, isOccluded]);

  const handleMetadata = (e) => {
    const { videoWidth, videoHeight } = e.target;
    if (videoWidth && videoHeight && onRatioDetected) {
      onRatioDetected(`${videoWidth} / ${videoHeight}`);
    }
  };

  const handleCanPlay = (e) => {
    setIsReady(true);
    if (isVisibleRef.current && !isOccludedRef.current) {
      e.target.play().catch(() => {});
    }
  };

  const isContain = objectFit === 'contain';
  const fitClass = isContain ? 'object-contain' : 'object-cover';
  const padClass = isContain && padding ? padding : 'p-0';

  return (
    <div className="w-full h-full relative">
      {!isReady && !poster && (
        <div className="absolute inset-0 bg-black/[0.04] pointer-events-none" />
      )}
      <video
        ref={videoRef}
        src={shouldLoad ? src : undefined}
        poster={poster}
        preload={shouldLoad ? 'metadata' : 'none'}
        loop
        muted
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        onLoadedMetadata={handleMetadata}
        onCanPlay={handleCanPlay}
        style={{ transform: 'translateZ(0)' }}
        className={`w-full h-full ${fitClass} ${padClass} object-center transition-opacity duration-500 ease-out ${
          isReady || poster ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

function SnapshotSlideImage({ slides, alt, objectFit, padding, onRatioDetected, activeIdx, onActiveIdxChange, onVisibilityChange, isOccluded }) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [firstLoaded, setFirstLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
        }
        setIsVisible(entry.isIntersecting);
        if (onVisibilityChange) onVisibilityChange(entry.isIntersecting);
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onVisibilityChange]);

  useEffect(() => {
    if (isOccluded || !isVisible || !slides || slides.length <= 1 || !onActiveIdxChange) return;
    const interval = setInterval(() => {
      onActiveIdxChange((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isOccluded, isVisible, slides, onActiveIdxChange]);

  const isContain = objectFit === 'contain';
  const fitClass = isContain ? 'object-contain' : 'object-cover';
  const padClass = isContain && padding ? padding : 'p-0';

  const nextIdx = slides.length > 1 ? (activeIdx + 1) % slides.length : 0;

  return (
    <div ref={containerRef} className="w-full h-full relative overflow-hidden group/slide">
      {!firstLoaded && (
        <div className="absolute inset-0 bg-black/[0.04] pointer-events-none" />
      )}
      {shouldLoad && slides.map((src, idx) => {
        if (idx !== activeIdx && idx !== nextIdx) return null;
        return (
          <img
            key={src}
            src={src}
            alt={`${alt} slide ${idx + 1}`}
            loading="lazy"
            decoding="async"
            onLoad={idx === 0 ? (e) => {
              setFirstLoaded(true);
              const { naturalWidth, naturalHeight } = e.target;
              if (naturalWidth && naturalHeight && onRatioDetected) {
                onRatioDetected(`${naturalWidth} / ${naturalHeight}`);
              }
            } : undefined}
            className={`absolute inset-0 w-full h-full ${fitClass} ${padClass} object-center transition-opacity duration-500 ease-out ${
              activeIdx === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          />
        );
      })}
    </div>
  );
}

function AdaptiveImage({ src, srcDark, alt, objectFit, padding, onRatioDetected }) {
  const containerRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleLoad = (e) => {
    setIsLoaded(true);
    const { naturalWidth, naturalHeight } = e.target;
    if (naturalWidth && naturalHeight && onRatioDetected) {
      onRatioDetected(`${naturalWidth} / ${naturalHeight}`);
    }
  };

  const isContain = objectFit === 'contain';
  const fitClass = isContain ? 'object-contain' : 'object-cover';
  const padClass = isContain && padding ? padding : 'p-0';

  return (
    <div ref={containerRef} className="w-full h-full relative">
      {!isLoaded && (
        <div className="absolute inset-0 bg-black/[0.04] pointer-events-none" />
      )}
      {shouldLoad && (
        <div
          className={`w-full h-full relative transition-opacity duration-500 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={src}
            alt={alt}
            decoding="async"
            onLoad={handleLoad}
            className={`${srcDark ? 'snapshot-poster-light ' : ''}w-full h-full ${fitClass} ${padClass} object-center`}
          />
          {srcDark && (
            <img
              src={srcDark}
              alt={alt}
              decoding="async"
              onLoad={handleLoad}
              className={`snapshot-poster-dark absolute inset-0 w-full h-full ${fitClass} ${padClass} object-center`}
            />
          )}
        </div>
      )}
    </div>
  );
}

const getAspectRatio = (aspect) => {
  if (!aspect) return null;
  if (aspect.startsWith('aspect-[')) {
    return aspect.slice(8, -1).replace('/', ' / ');
  }
  if (aspect === 'aspect-square' || aspect === 'square' || aspect === '1/1') return '1 / 1';
  if (aspect === 'aspect-video' || aspect === '16/9') return '16 / 9';
  if (aspect.includes('/')) return aspect.replace('/', ' / ');
  return aspect;
};

function SnapshotCard({ item, onSelect, isOccluded }) {
  const [detectedRatio, setDetectedRatio] = useState(null);
  const [isFrameHovered, setIsFrameHovered] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isSlideVisible, setIsSlideVisible] = useState(false);

  // If item.aspect is specified, parse it; otherwise use detected media ratio, fallback to 4/3
  const configuredRatio = item.aspect ? getAspectRatio(item.aspect) : null;
  const effectiveAspect = configuredRatio || detectedRatio || '4 / 3';

  return (
    <div
      onClick={() => onSelect && onSelect(item)}
      onMouseLeave={() => setIsFrameHovered(false)}
      className="card-60fps snapshot-card group relative w-full min-w-0 flex flex-col pt-[10px] px-[10px] pb-0 cursor-pointer select-none rounded-[34px] corner-apple"
      data-cursor="view"
    >
      {/* Inner Rounded Media Frame Container */}
      <div
        className="snapshot-media-frame w-full overflow-hidden relative rounded-[30px] corner-apple"
        style={{
          aspectRatio: effectiveAspect,
          backgroundColor: item.bg || '#FFFFFF',
          contain: 'layout style',
        }}
      >
        {item.interactiveUrl ? (
          <InteractiveFrame
            src={item.interactiveUrl}
            poster={item.image}
            posterDark={item.imageDark}
            title={item.title}
            onOpenPreview={() => onSelect && onSelect(item)}
            isCardHovered={isFrameHovered}
            onFrameHoverChange={setIsFrameHovered}
            isOccluded={isOccluded}
          />
        ) : item.slides && item.slides.length > 0 ? (
          <SnapshotSlideImage
            slides={item.slides}
            alt={item.title}
            objectFit={item.objectFit}
            padding={item.padding}
            onRatioDetected={configuredRatio ? undefined : setDetectedRatio}
            activeIdx={activeSlideIdx}
            onActiveIdxChange={setActiveSlideIdx}
            onVisibilityChange={setIsSlideVisible}
            isOccluded={isOccluded}
          />
        ) : item.video ? (
          <LazyVideo
            src={item.video}
            poster={item.image}
            objectFit={item.objectFit}
            padding={item.padding}
            onRatioDetected={configuredRatio ? undefined : setDetectedRatio}
            isOccluded={isOccluded}
          />
        ) : (
          <AdaptiveImage
            src={item.image}
            srcDark={item.imageDark}
            alt={item.title}
            objectFit={item.objectFit}
            padding={item.padding}
            onRatioDetected={configuredRatio ? undefined : setDetectedRatio}
          />
        )}
      </div>

      {/* 60fps.design Bottom Title Row — vertically centered with equal 16px top & bottom padding */}
      <div
        className="flex items-center justify-between gap-2 px-[8px] py-[16px] w-full overflow-hidden text-left"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <span
          className={`card-60fps-title text-[14px] font-medium leading-[1.35] truncate transition-transform duration-200 ease-out ${
            isFrameHovered ? 'translate-x-1' : 'group-hover:translate-x-1'
          }`}
        >
          {item.title}
        </span>
        {item.interactiveUrl ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect && onSelect(item);
            }}
            aria-label={`Open ${item.title} preview`}
            title="Open preview"
            data-cursor="view"
            className="card-60fps-expand shrink-0 w-8 h-8 -my-1.5 rounded-full flex items-center justify-center cursor-pointer active:scale-95"
          >
            <svg width="14.5" height="14.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3H5a2 2 0 0 0-2 2v3" />
              <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
              <path d="M3 16v3a2 2 0 0 0 2 2h3" />
              <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
            </svg>
          </button>
        ) : item.slides && item.slides.length > 1 ? (
          <div
            className="card-60fps-progress shrink-0 flex items-center gap-1.5 px-3 py-2 -my-1.5 rounded-full pointer-events-none"
            aria-hidden="true"
          >
            {item.slides.map((_, sIdx) => {
              const isActive = activeSlideIdx === sIdx;
              return (
                <span
                  key={sIdx}
                  className={`relative overflow-hidden transition-all duration-300 rounded-full h-[7px] card-60fps-dot ${
                    isActive ? 'w-5' : 'w-[7px]'
                  }`}
                >
                  {isActive && isSlideVisible && (
                    <span
                      key={`fill-${activeSlideIdx}`}
                      className="absolute inset-0 rounded-full card-60fps-dot-active card-60fps-dot-progress"
                    />
                  )}
                </span>
              );
            })}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function getColumnCount() {
  if (typeof window === 'undefined') return 4;
  if (window.innerWidth >= 1024) return 4;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export default function HomeSnapshots({ onSelectRandomWork, onOpenPage, isOccluded = false }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [colCount, setColCount] = useState(getColumnCount);

  useEffect(() => {
    const handleResize = () => {
      const next = getColumnCount();
      setColCount((prev) => (prev !== next ? next : prev));
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Distribute items into active column count preserving left-to-right reading order
  const columns = Array.from({ length: colCount }, (_, colIdx) =>
    randomWorksData
      .map((item, idx) => ({ item, idx }))
      .filter(({ idx }) => idx % colCount === colIdx)
  );

  return (
    <section
      id="snapshots"
      ref={sectionRef}
      className="w-full bg-[#FFFFFF] text-charcoal pt-[40px] pb-10"
    >
      <div className="w-full px-5 sm:px-6 md:px-[30px] flex flex-col">
        <div
          ref={gridRef}
          className={`w-full flex ${colCount === 1 ? 'flex-col' : 'flex-row items-start'} gap-[8px]`}
        >
          {columns.map((colItems, cIdx) => (
            <div key={cIdx} className="w-full flex-1 min-w-0 flex flex-col gap-[8px]">
              {colItems.map(({ item, idx }) => (
                <SnapshotCard
                  key={item.id}
                  item={item}
                  index={idx}
                  isOccluded={isOccluded}
                  onSelect={onSelectRandomWork}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
