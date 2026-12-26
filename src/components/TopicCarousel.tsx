import type { FC, PointerEvent, WheelEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import type { Topic } from '../types/learning';
import { TopicCard } from './TopicCard';

interface TopicCarouselProps {
  domainId: string;
  topics: Topic[];
  selectedTopicId: string;
  onSelectTopic: (topicId: string) => void;
}

function modIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

function getLayoutForOffset(offset: number, stepFactor: number) {
  const abs = Math.abs(offset);
  const sign = offset < 0 ? -1 : 1;

  if (abs === 0) {
    return { translateX: 0, scale: 1.32, opacity: 1, zIndex: 30 };
  }
  if (abs === 1) {
    return { translateX: sign * 178 * stepFactor, scale: 0.9, opacity: 0.92, zIndex: 20 };
  }
  if (abs === 2) {
    return { translateX: sign * 324 * stepFactor, scale: 0.8, opacity: 0.8, zIndex: 15 };
  }
  if (abs === 3) {
    return { translateX: sign * 452 * stepFactor, scale: 0.7, opacity: 0.66, zIndex: 10 };
  }
  return { translateX: sign * 568 * stepFactor, scale: 0.6, opacity: 0, zIndex: 5 };
}

export const TopicCarousel: FC<TopicCarouselProps> = ({
  domainId,
  topics,
  selectedTopicId,
  onSelectTopic,
}) => {
  const total = topics.length;
  const selectedArrayIndex = Math.max(
    0,
    topics.findIndex((t) => t.id === selectedTopicId),
  );

  const [virtualIndex, setVirtualIndex] = useState<number>(selectedArrayIndex);
  const prevDomainRef = useRef<string>(domainId);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stepFactor, setStepFactor] = useState<number>(1);
  const wheelAccumRef = useRef<number>(0);
  const wheelLockUntilRef = useRef<number>(0);
  const dragStartXRef = useRef<number | null>(null);
  const dragConsumedRef = useRef<boolean>(false);

  // Responsive spacing factor based on container width
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateFactor = () => {
      const width = el.clientWidth;
      if (width < 520) setStepFactor(0.76);
      else if (width < 820) setStepFactor(0.86);
      else if (width < 1080) setStepFactor(0.94);
      else setStepFactor(1);
    };

    updateFactor();
    const observer = new ResizeObserver(updateFactor);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Synchronize virtualIndex when domain changes or topics/selectedTopicId change externally
  useEffect(() => {
    if (total === 0) return;

    if (prevDomainRef.current !== domainId) {
      prevDomainRef.current = domainId;
      setVirtualIndex(selectedArrayIndex);
      return;
    }

    setVirtualIndex((prev) => {
      const currentMod = modIndex(prev, total);
      if (currentMod === selectedArrayIndex) return prev;

      let delta = selectedArrayIndex - currentMod;
      if (delta > total / 2) delta -= total;
      if (delta < -total / 2) delta += total;
      return prev + delta;
    });
  }, [domainId, selectedArrayIndex, total]);

  const stepBy = (delta: number) => {
    if (total <= 1 || delta === 0) return;
    const nextVirtual = virtualIndex + delta;
    setVirtualIndex(nextVirtual);
    const nextTopic = topics[modIndex(nextVirtual, total)];
    if (nextTopic && nextTopic.id !== selectedTopicId) {
      onSelectTopic(nextTopic.id);
    }
  };

  // Keyboard arrow navigation when no input/modal is active
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBy(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBy(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (total <= 1) return;
    const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(primaryDelta) < 2) return;

    const now = performance.now();
    if (now < wheelLockUntilRef.current) return;

    wheelAccumRef.current += primaryDelta;
    if (Math.abs(wheelAccumRef.current) >= 42) {
      const dir = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      wheelLockUntilRef.current = now + 170;
      stepBy(dir);
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
    dragConsumedRef.current = false;
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null || dragConsumedRef.current || total <= 1) return;
    const diff = e.clientX - dragStartXRef.current;
    if (Math.abs(diff) > 46) {
      dragConsumedRef.current = true;
      stepBy(diff < 0 ? 1 : -1);
    }
  };

  const handlePointerUp = () => {
    dragStartXRef.current = null;
    window.setTimeout(() => {
      dragConsumedRef.current = false;
    }, 0);
  };

  if (total === 0) return null;

  // Build visible slots symmetrically around virtualIndex without duplicating items on screen
  const visibleRadius = total >= 7 ? 3 : total >= 5 ? 2 : total >= 3 ? 1 : 0;
  const bufferRadius = total >= 3 ? visibleRadius + 1 : 0;

  if (total === 2) {
    const currentIdx = modIndex(virtualIndex, 2);
    const otherIdx = currentIdx === 0 ? 1 : 0;
    return (
      <section
        aria-label="Topic navigation"
        ref={containerRef}
        onWheel={handleWheel}
        className="relative mx-auto h-[242px] w-full max-w-[1180px] select-none overflow-hidden"
      >
        <TopicCard
          key={topics[currentIdx].id}
          name={topics[currentIdx].name}
          offset={0}
          translateX={0}
          scale={1.32}
          opacity={1}
          zIndex={30}
          isActive={true}
          isHiddenBuffer={false}
          onClick={() => {}}
        />
        <TopicCard
          key={topics[otherIdx].id}
          name={topics[otherIdx].name}
          offset={1}
          translateX={178 * stepFactor}
          scale={0.9}
          opacity={0.92}
          zIndex={20}
          isActive={false}
          isHiddenBuffer={false}
          onClick={() => stepBy(1)}
        />
      </section>
    );
  }

  const slots: number[] = [];
  for (let offset = -bufferRadius; offset <= bufferRadius; offset++) {
    slots.push(virtualIndex + offset);
  }

  return (
    <section
      aria-label="Topic navigation"
      ref={containerRef}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative mx-auto h-[242px] w-full max-w-[1180px] touch-pan-y select-none overflow-hidden"
    >
      {slots.map((slot) => {
        const offset = slot - virtualIndex;
        const topic = topics[modIndex(slot, total)];
        const isHiddenBuffer = Math.abs(offset) > visibleRadius;
        const layout = getLayoutForOffset(offset, stepFactor);

        return (
          <TopicCard
            key={`slot-${slot}`}
            name={topic.name}
            offset={offset}
            translateX={layout.translateX}
            scale={layout.scale}
            opacity={isHiddenBuffer ? 0 : layout.opacity}
            zIndex={layout.zIndex}
            isActive={offset === 0}
            isHiddenBuffer={isHiddenBuffer}
            onClick={() => {
              if (dragConsumedRef.current || offset === 0) return;
              stepBy(offset);
            }}
          />
        );
      })}
    </section>
  );
};
