import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react';

/** Cursor morph presets. Labels render inside the pill, empty = plain dot. */
export const CURSOR_VARIANTS = {
  default: { label: '', bg: '#F26522', color: '#0B1248' },
  drag: { label: 'DRAG ⇄', bg: '#FFE135', color: '#0B1248' },
  explore: { label: 'EXPLORE ↗', bg: '#5546FF', color: '#FFFFFF' },
  click: { label: 'CLICK!', bg: '#00D68F', color: '#0B1248' },
  open: { label: 'OPEN', bg: '#00D68F', color: '#0B1248' },
};

const DEFAULT_ACTIVE = { id: 'default', variant: 'default', ...CURSOR_VARIANTS.default };
const noop = () => {};

const CursorContext = createContext({
  active: DEFAULT_ACTIVE,
  register: noop,
  unregister: noop,
});

/**
 * Hover targets register themselves on a stack, so nested elements behave:
 * hovering a button inside a card shows CLICK!, and leaving the button
 * falls back to the card's EXPLORE ↗ instead of the default dot.
 */
export function CursorProvider({ children }) {
  const [stack, setStack] = useState([]);

  const register = useCallback((id, variant, label) => {
    const base = CURSOR_VARIANTS[variant] || CURSOR_VARIANTS.default;
    const entry = {
      id,
      variant,
      bg: base.bg,
      color: base.color,
      label: label ?? base.label,
    };
    setStack((s) => [...s.filter((e) => e.id !== id), entry]);
  }, []);

  const unregister = useCallback((id) => {
    setStack((s) => (s.some((e) => e.id === id) ? s.filter((e) => e.id !== id) : s));
  }, []);

  const active = stack.length ? stack[stack.length - 1] : DEFAULT_ACTIVE;
  const value = useMemo(() => ({ active, register, unregister }), [active, register, unregister]);

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

/** Read the current cursor state (used by <CustomCursor />). */
export const useCursor = () => useContext(CursorContext);

/**
 * Spread the returned handlers on any hoverable element:
 *   const bind = useCursorBind('explore');
 *   <div {...bind}>…</div>
 * Optional `label` overrides the preset text.
 */
export function useCursorBind(variant = 'click', label) {
  const { register, unregister } = useContext(CursorContext);
  const id = useId();

  useEffect(() => () => unregister(id), [id, unregister]);

  return useMemo(
    () => ({
      onPointerEnter: (e) => {
        if (e.pointerType === 'touch') return;
        register(id, variant, label);
      },
      onPointerLeave: () => unregister(id),
      onPointerCancel: () => unregister(id),
    }),
    [id, variant, label, register, unregister],
  );
}