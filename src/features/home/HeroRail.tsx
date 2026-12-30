import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react';
import { useEffect, useRef, type PointerEvent } from 'react';
import type { Product } from '../../types/product';
import { ProductImage } from '../products/ProductImage';
import './hero.css';

type Direction = -1 | 1;

export function HeroRail({
  products,
  position,
  move,
}: {
  products: Product[];
  position: number;
  move: (direction: Direction) => void;
}) {
  const reduced = useReducedMotion();
  const offset = useMotionValue(0);
  const start = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const lastDrag = useRef(-Infinity);
  const hoverTimer = useRef<number | undefined>(undefined);

  const loop = (value: number) =>
    products[((value % products.length) + products.length) % products.length];
  const canMove = products.length > 1;

  function clearHover() {
    window.clearTimeout(hoverTimer.current);
  }
  useEffect(() => clearHover, [position]);

  function enterSide(event: PointerEvent<HTMLButtonElement>) {
    const direction = Number(event.currentTarget.dataset.side) as Direction;
    if (
      event.pointerType !== 'mouse' ||
      event.buttons ||
      start.current !== null ||
      event.timeStamp - lastDrag.current < 250
    )
      return;
    clearHover();

    // Advance once per deliberate visit. A resting pointer never starts autoplay.
    hoverTimer.current = window.setTimeout(() => move(direction), 450);
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    if (start.current === null) return;
    const distance = event.clientX - start.current;
    start.current = null;
    // Releasing capture over a preview also fires pointerenter.
    if (suppressClick.current || Math.abs(distance) > 6) {
      suppressClick.current = true;
      lastDrag.current = event.timeStamp;
    } else if (
      event.type === 'pointerup' &&
      event.pointerType === 'touch' &&
      event.target instanceof HTMLButtonElement
    ) {
      // A previous swipe can suppress the browser's synthetic touch click.
      suppressClick.current = true;
      move(Number(event.target.dataset.side) as Direction);
    }
    animate(offset, 0, { duration: reduced ? 0 : 0.32, ease: 'easeOut' });
    if (event.type === 'pointerup' && Math.abs(distance) >= 36) move(distance < 0 ? 1 : -1);
  }

  function clickSide(event: React.MouseEvent<HTMLButtonElement>) {
    clearHover();
    if (!event.detail || !suppressClick.current)
      move(Number(event.currentTarget.dataset.side) as Direction);
  }
  return (
    <div
      className="hero-rail relative min-h-0 min-w-0 touch-pan-y overflow-hidden select-none"
      onPointerDown={(event) => {
        if (!canMove || !event.isPrimary || event.button !== 0) return;
        clearHover();
        offset.stop();
        suppressClick.current = false;
        start.current = event.clientX;
        (event.target as Element).setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (start.current === null || !event.isPrimary) return;
        const distance = event.clientX - start.current;
        if (Math.abs(distance) > 6) suppressClick.current = true;
        if (!reduced) offset.set(Math.max(-110, Math.min(110, distance)));
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ x: offset }}>
        {(canMove ? [-2, -1, 0, 1, 2] : [0]).map((slot) => {
          const item = loop(position + slot);
          const active = slot === 0;
          return (
            <motion.div
              key={position + slot}
              aria-hidden={!active}
              className="absolute inset-y-0 left-[18%] w-[64%]"
              initial={false}
              animate={{
                x: slot * 60 + '%',
                scale: active ? 1 : 0.55,
                opacity: active ? 1 : Math.abs(slot) === 1 ? 0.42 : 0,
              }}
              transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductImage product={item} eager compact={!active} />
            </motion.div>
          );
        })}
      </motion.div>
      {canMove &&
        ([-1, 1] as const).map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={`${direction === 1 ? 'Next' : 'Previous'} product: ${loop(position + direction).name}`}
            className={`absolute inset-y-0 w-1/4 cursor-pointer focus-visible:-outline-offset-4 ${direction === 1 ? 'right-0' : 'left-0'}`}
            data-side={direction}
            onPointerEnter={enterSide}
            onPointerLeave={clearHover}
            onClick={clickSide}
          />
        ))}
    </div>
  );
}
