import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { KoalaVectorMascot } from './KoalaMascot';

const processedCache: Record<string, string> = {};

function removeCornerBackground(img: HTMLImageElement, targetSize = 560): string {
  const scale = Math.min(1, targetSize / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * scale));
  const h = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.drawImage(img, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  // Sample average corner background color (top-left, top-right, bottom-left, bottom-right)
  const corners = [
    0,
    (w - 1) * 4,
    (h - 1) * w * 4,
    ((h - 1) * w + (w - 1)) * 4,
  ];
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  corners.forEach((idx) => {
    bgR += data[idx];
    bgG += data[idx + 1];
    bgB += data[idx + 2];
  });
  bgR /= 4;
  bgG /= 4;
  bgB /= 4;

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const colorDist = (pixelIdx: number) => {
    const i = pixelIdx * 4;
    const dr = data[i] - bgR;
    const dg = data[i + 1] - bgG;
    const db = data[i + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  // Seed flood-fill from all 4 outer edges so enclosed cream chest fur/laptop stay intact
  const seed = (x: number, y: number) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (colorDist(p) < 42) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) {
    seed(x, 0);
    seed(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    seed(0, y);
    seed(w - 1, y);
  }

  // 4-directional BFS
  while (head < tail) {
    const p = queue[head++];
    data[p * 4 + 3] = 0; // make transparent

    const x = p % w;
    const y = (p - x) / w;

    if (x > 0) {
      const np = p - 1;
      if (!visited[np] && colorDist(np) < 42) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (x < w - 1) {
      const np = p + 1;
      if (!visited[np] && colorDist(np) < 42) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (y > 0) {
      const np = p - w;
      if (!visited[np] && colorDist(np) < 42) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
    if (y < h - 1) {
      const np = p + w;
      if (!visited[np] && colorDist(np) < 42) {
        visited[np] = 1;
        queue[tail++] = np;
      }
    }
  }

  // Soft edge feathering on neighbors of transparent pixels
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (visited[p]) continue;
      const hasTransparentNeighbor =
        visited[p - 1] || visited[p + 1] || visited[p - w] || visited[p + w];
      if (hasTransparentNeighbor) {
        const dist = colorDist(p);
        if (dist < 65) {
          const alphaFactor = Math.max(0.15, (dist - 30) / 35);
          data[p * 4 + 3] = Math.round(255 * Math.min(1, alphaFactor));
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toDataURL('image/png');
}

interface TransparentKoalaProps {
  src: string;
  alt: string;
  className?: string;
  fallbackPose?: 'wave' | 'laptop';
  showGroundShadow?: boolean;
  floatAmplitude?: number;
}

export const TransparentKoala: React.FC<TransparentKoalaProps> = ({
  src,
  alt,
  className = 'w-72 h-72',
  fallbackPose = 'laptop',
  showGroundShadow = true,
  floatAmplitude = 14,
}) => {
  const [cutoutUrl, setCutoutUrl] = useState<string | null>(() => processedCache[src] ?? null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (processedCache[src]) {
      setCutoutUrl(processedCache[src]);
      return;
    }

    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const pngUrl = removeCornerBackground(img);
        if (pngUrl) {
          processedCache[src] = pngUrl;
          setCutoutUrl(pngUrl);
        } else {
          setFailed(true);
        }
      } catch {
        setFailed(true);
      }
    };
    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    img.src = src;

    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      <motion.div
        animate={{
          y: [0, -floatAmplitude, 0],
          rotate: [-1.8, 1.8, -1.8],
        }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileHover={{ scale: 1.04, rotate: 0 }}
        className="w-full h-full flex items-center justify-center drop-shadow-[0_18px_24px_rgba(22,41,33,0.28)]"
      >
        {failed || !cutoutUrl ? (
          <KoalaVectorMascot className="w-[88%] h-[88%]" pose={fallbackPose} />
        ) : (
          <img
            src={cutoutUrl}
            alt={alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain pointer-events-none"
          />
        )}
      </motion.div>

      {showGroundShadow && (
        <motion.div
          animate={{
            scaleX: [1, 0.84, 1],
            opacity: [0.34, 0.18, 0.34],
          }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-40 h-4 -mt-3 rounded-full bg-[#162921] blur-md pointer-events-none"
          aria-hidden="true"
        />
      )}
    </div>
  );
};
