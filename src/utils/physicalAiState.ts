import type { DefectCategory, DefectOverlay } from '../data/physicalAiContent';

export interface RobotArmPose {
  baseYaw: number;
  shoulderPitch: number;
  elbowPitch: number;
  wristPitch: number;
  gripperOpen: number;
  partX: number;
  partY: number;
  partZ: number;
  partAttached: boolean;
}

export interface PointCloudData {
  positions: Float32Array;
  colors: Float32Array;
  count: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  interest: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

/**
 * Computes normalized vertical scroll progress in [0, 1] from scroll offset
 * and document/viewport heights, safely handling non-scrollable pages and
 * overscroll bounce values.
 */
export function computeScrollProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  if (
    !Number.isFinite(scrollTop) ||
    !Number.isFinite(scrollHeight) ||
    !Number.isFinite(clientHeight)
  ) {
    return 0;
  }
  const maxScrollable = scrollHeight - clientHeight;
  if (maxScrollable <= 0) {
    return 0;
  }
  return clamp(scrollTop / maxScrollable, 0, 1);
}

/**
 * Computes deterministic kinematic joint targets for the 4-stage
 * vision-to-robotics demonstration (Section 06).
 * Stage 0: Camera identifies object (arm parked in clear observation pose)
 * Stage 1: AI interprets shape & position (arm pre-aligns toward pickup datum)
 * Stage 2: 3D point cloud mapping (arm hovers above grasp corridor)
 * Stage 3: Conceptual pick and place cycle (phase in [0, 1] animates grasp -> lift -> transfer -> place)
 */
export function computeRobotArmPose(stageIndex: number, phase: number): RobotArmPose {
  const p = clamp(phase, 0, 1);

  if (stageIndex === 0) {
    return {
      baseYaw: -0.45,
      shoulderPitch: -0.22,
      elbowPitch: 0.72,
      wristPitch: 0.55,
      gripperOpen: 1.0,
      partX: 0.0,
      partY: 0.0,
      partZ: 0.0,
      partAttached: false,
    };
  }

  if (stageIndex === 1) {
    return {
      baseYaw: -0.18,
      shoulderPitch: -0.08,
      elbowPitch: 0.62,
      wristPitch: 0.68,
      gripperOpen: 0.9,
      partX: 0.0,
      partY: 0.0,
      partZ: 0.0,
      partAttached: false,
    };
  }

  if (stageIndex === 2) {
    return {
      baseYaw: 0.02,
      shoulderPitch: 0.08,
      elbowPitch: 0.52,
      wristPitch: 0.76,
      gripperOpen: 0.85,
      partX: 0.0,
      partY: 0.0,
      partZ: 0.0,
      partAttached: false,
    };
  }

  // Stage 3: Smooth 4-subphase pick-and-place trajectory
  if (p < 0.25) {
    // Descend & close gripper over source part
    const t = p / 0.25;
    return {
      baseYaw: lerp(0.02, 0.08, t),
      shoulderPitch: lerp(0.08, 0.34, t),
      elbowPitch: lerp(0.52, 0.44, t),
      wristPitch: lerp(0.76, 0.82, t),
      gripperOpen: lerp(0.85, 0.22, t),
      partX: 0.0,
      partY: 0.0,
      partZ: 0.0,
      partAttached: false,
    };
  }

  if (p < 0.65) {
    // Lift & sweep part from inspection fixture to target station
    const t = (p - 0.25) / 0.4;
    const arcLift = Math.sin(t * Math.PI) * 0.42;
    return {
      baseYaw: lerp(0.08, 0.72, t),
      shoulderPitch: lerp(0.34, 0.12, Math.sin(t * Math.PI)) * 0.65 + 0.14,
      elbowPitch: lerp(0.44, 0.52, t),
      wristPitch: lerp(0.82, 0.72, t),
      gripperOpen: 0.22,
      partX: lerp(0.0, 0.92, t),
      partY: arcLift,
      partZ: lerp(0.0, -0.46, t),
      partAttached: true,
    };
  }

  if (p < 0.85) {
    // Lower onto target fixture and release gripper
    const t = (p - 0.65) / 0.2;
    return {
      baseYaw: 0.72,
      shoulderPitch: lerp(0.24, 0.32, t),
      elbowPitch: lerp(0.52, 0.46, t),
      wristPitch: lerp(0.72, 0.78, t),
      gripperOpen: lerp(0.22, 0.95, t),
      partX: 0.92,
      partY: lerp(0.06, 0.0, t),
      partZ: -0.46,
      partAttached: false,
    };
  }

  // Retract cleanly above target station
  const t = (p - 0.85) / 0.15;
  return {
    baseYaw: lerp(0.72, 0.45, t),
    shoulderPitch: lerp(0.32, 0.06, t),
    elbowPitch: lerp(0.46, 0.64, t),
    wristPitch: lerp(0.78, 0.65, t),
    gripperOpen: 0.95,
    partX: 0.92,
    partY: 0.0,
    partZ: -0.46,
    partAttached: false,
  };
}

/**
 * Procedurally generates a deterministic 3D structured-light point cloud representing
 * a stamped sheet-metal automotive component with raised ribs, central aperture,
 * and subtle surface elevation gradients mapped into Veract blue-to-white depth colors.
 */
export function generateSheetMetalPointCloud(
  cols = 44,
  rows = 28,
  width = 1.4,
  depth = 0.88,
): PointCloudData {
  const safeCols = Math.max(4, Math.floor(cols));
  const safeRows = Math.max(4, Math.floor(rows));
  const count = safeCols * safeRows;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  let idx = 0;
  for (let r = 0; r < safeRows; r++) {
    const v = r / (safeRows - 1);
    const z = (v - 0.5) * depth;

    for (let c = 0; c < safeCols; c++) {
      const u = c / (safeCols - 1);
      const x = (u - 0.5) * width;

      // Sculpted stamped rib profile + recessed pocket + smooth flange lip
      const edgeTaper =
        Math.min(1, Math.min(u, 1 - u) * 7) * Math.min(1, Math.min(v, 1 - v) * 7);
      const ribRidge = Math.exp(-Math.pow((u - 0.34) * 5.2, 2)) * 0.14;
      const domeContour = Math.exp(-((u - 0.68) ** 2 * 18 + (v - 0.5) ** 2 * 14)) * 0.19;
      const subtleDent = -Math.exp(-((u - 0.58) ** 2 * 90 + (v - 0.54) ** 2 * 90)) * 0.065;
      const y = 0.04 + (0.06 + ribRidge + domeContour + subtleDent) * edgeTaper;

      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;

      // Depth color gradient: deep cobalt (#1E4BB8) -> Veract electric blue (#4285F4) -> crisp ice white (#D8EAFF)
      const hNorm = clamp((y - 0.04) / 0.24, 0, 1);
      const red = lerp(0.14, 0.82, hNorm * hNorm);
      const green = lerp(0.36, 0.91, hNorm);
      const blue = lerp(0.84, 1.0, hNorm);

      colors[idx * 3] = red;
      colors[idx * 3 + 1] = green;
      colors[idx * 3 + 2] = blue;

      idx++;
    }
  }

  return { positions, colors, count };
}

export function filterDefectRegions(
  regions: DefectOverlay[],
  activeCategory: DefectCategory,
): DefectOverlay[] {
  if (activeCategory === 'all') {
    return regions;
  }
  return regions.filter((item) => item.category === activeCategory);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!values.email.trim() || !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (!values.company.trim() || values.company.trim().length < 2) {
    errors.company = 'Please enter your organization or manufacturing team.';
  }

  if (!values.message.trim() || values.message.trim().length < 12) {
    errors.message = 'Please share a brief overview of your inspection or automation goals.';
  }

  return errors;
}

export interface BentoCardInteractionState {
  hoveredId: string | null;
  tappedId: string | null;
}

export type BentoCardAction =
  | { type: 'mouseEnter'; id: string }
  | { type: 'mouseLeave'; id: string }
  | { type: 'tapToggle'; id: string }
  | { type: 'clearAll' };

export const INITIAL_BENTO_CARD_STATE: BentoCardInteractionState = {
  hoveredId: null,
  tappedId: null,
};

/**
 * Pure state machine governing desktop hover and touch/keyboard tap interactions
 * for the Machine Vision bento grid cards.
 * - Mouse hover reveals immediately; mouse leave always restores the resting state.
 * - Touch/keyboard tap toggles the tapped card and dismisses any previously tapped card.
 */
export function reduceBentoCardState(
  state: BentoCardInteractionState,
  action: BentoCardAction,
): BentoCardInteractionState {
  switch (action.type) {
    case 'mouseEnter':
      return {
        hoveredId: action.id,
        tappedId: state.tappedId === action.id ? state.tappedId : null,
      };
    case 'mouseLeave':
      return {
        hoveredId: state.hoveredId === action.id ? null : state.hoveredId,
        tappedId: state.tappedId === action.id ? null : state.tappedId,
      };
    case 'tapToggle':
      return {
        hoveredId: null,
        tappedId: state.tappedId === action.id ? null : action.id,
      };
    case 'clearAll':
      return INITIAL_BENTO_CARD_STATE;
    default:
      return state;
  }
}

export function getActiveBentoCardId(state: BentoCardInteractionState): string | null {
  return state.hoveredId ?? state.tappedId;
}

/**
 * Resolves the active industrial application from a list by ID, falling back
 * deterministically to the first entry (Visual Inspection) if not found.
 */
export function resolveSelectedApplication<T extends { id: string }>(
  applications: readonly T[],
  selectedId: string,
): T {
  return applications.find((item) => item.id === selectedId) ?? applications[0];
}

/**
 * Computes the next application tab ID for keyboard navigation (next/prev/first/last)
 * with wrap-around across the application tablist.
 */
export function getNextApplicationTabId<T extends { id: string }>(
  applications: readonly T[],
  currentId: string,
  direction: 'next' | 'prev' | 'first' | 'last',
): string {
  if (applications.length === 0) {
    return currentId;
  }
  if (direction === 'first') {
    return applications[0].id;
  }
  if (direction === 'last') {
    return applications[applications.length - 1].id;
  }
  const currentIndex = applications.findIndex((item) => item.id === currentId);
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;
  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (safeIndex + delta + applications.length) % applications.length;
  return applications[nextIndex].id;
}
