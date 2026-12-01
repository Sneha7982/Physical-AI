export const IMAGES = {
  sheetMetal: '/src/assets/images/sheet_metal_inspection_1795671289430.jpg',
  visionCamera: '/src/assets/images/machine_vision_camera_1795671289493.jpg',
  qualityLine: '/src/assets/images/quality_control_line_1795671291092.jpg',
  visionRobotics: '/src/assets/images/vision_guided_robotics_1795671293865.jpg',
  collaborativeFactory: '/src/assets/images/collaborative_factory_1795671294246.jpg',
  defectRecognitionVertical: '/src/assets/images/defect_recognition_vertical_1796017827975.jpg',
  qualityInsightsAnalytics: '/src/assets/images/quality_insights_analytics_1796017827592.jpg',
} as const;

export const VERACT_LINKS = {
  home: 'https://veract.co/',
  services: 'https://veract.co/services',
  agenticAi: 'https://veract.co/agentic-ai',
  physicalAi: '/physical-ai',
  caseStudies: 'https://veract.co/case-studies',
  visualInspectionCaseStudy: 'https://veract.co/case-studies/visual-inspection-ai',
  contactUs: 'https://veract.co/contact-us',
  email: 'mailto:info@veract.io',
  phonePrimary: 'tel:+919789991565',
  phoneSecondary: 'tel:+919962837650',
  locationMaps: 'https://maps.app.goo.gl/raqAmwGuLW77jdLf8',
  linkedin: 'https://www.linkedin.com/company/veract-consultancy-private-limited/',
  youtube: 'https://youtube.com/@veract-consultancy?si=tGt9K1cCpnNgzFkJ',
  whatsapp: 'https://www.whatsapp.com/channel/0029VahNUEB90x31HeDatt2o',
  instagram: 'https://www.instagram.com/veractconsultancy/',
} as const;

export interface VisualStateStep {
  id: 'physical' | 'understanding' | 'response';
  index: string;
  label: string;
  caption: string;
  detail: string;
}

export const BEYOND_DIGITAL_STATES: VisualStateStep[] = [
  {
    id: 'physical',
    index: '01',
    label: 'Physical object',
    caption: 'Raw industrial component on the production line',
    detail:
      'Stamped sheet metal components arrive with fine surface variations, contours, and alignment tolerances that require reliable visual capture.',
  },
  {
    id: 'understanding',
    index: '02',
    label: 'AI-generated visual understanding',
    caption: 'Structured geometry, contour mapping, and surface analysis',
    detail:
      'Machine vision models segment edges, map surface geometry, and isolate visual abnormalities across the component profile.',
  },
  {
    id: 'response',
    index: '03',
    label: 'Potential physical response',
    caption: 'Translating visual understanding into guided physical action',
    detail:
      'Spatial coordinates and part orientation can inform downstream routing, automated sorting, or future vision-guided robotic handling.',
  },
];

export interface VisionCapability {
  id: string;
  index: string;
  title: string;
  description: string;
  focusArea: string;
  image: string;
  imageAlt: string;
}

export const MACHINE_VISION_AREAS: VisionCapability[] = [
  {
    id: 'visual-perception',
    index: '01',
    title: 'Visual Perception',
    description:
      'Capture and interpret visual information from industrial environments through calibrated optical imaging and controlled illumination.',
    focusArea: 'Camera-based optical capture',
    image: IMAGES.visionCamera,
    imageAlt: 'Industrial machine vision camera inspecting brushed metal parts on a conveyor',
  },
  {
    id: 'defect-recognition',
    index: '02',
    title: 'Defect Recognition',
    description:
      'Identify scratches, dents, deformations and surface abnormalities across stamped, machined, and formed metal surfaces.',
    focusArea: 'Deep learning defect identification',
    image: IMAGES.defectRecognitionVertical,
    imageAlt: 'Overhead vertical inspection line carrying stamped brushed steel parts beneath optical lighting',
  },
  {
    id: 'intelligent-analysis',
    index: '03',
    title: 'Intelligent Analysis',
    description:
      'Apply production-specific AI models trained on labeled inspection datasets to evaluate visual patterns and classify anomalies consistently.',
    focusArea: 'Model training & evaluation',
    image: IMAGES.qualityLine,
    imageAlt: 'High-volume precision manufacturing line with dual overhead optical inspection sensors',
  },
  {
    id: 'quality-insights',
    index: '04',
    title: 'Quality Insights',
    description:
      'Transform inspection data into meaningful visual quality insights and shop-floor reporting for manufacturing operations.',
    focusArea: 'Automated quality intelligence',
    image: IMAGES.qualityInsightsAnalytics,
    imageAlt: 'Dark industrial workstation displaying live visual inspection heatmaps and quality trend analytics',
  },
];

export const VISION_PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Image Data Collection & Labeling',
    summary: 'Capture representative component imagery across lighting and finish variations, annotating known defect classes.',
  },
  {
    step: '02',
    title: 'AI Model Training',
    summary: 'Train deep learning models tailored to specific production geometries, materials, and surface characteristics.',
  },
  {
    step: '03',
    title: 'Model Evaluation',
    summary: 'Validate detection consistency against edge cases and subtle surface deformations before shop-floor deployment.',
  },
  {
    step: '04',
    title: 'Automated Line Integration',
    summary: 'Connect camera hardware and inference software into existing manufacturing lines for continuous quality control.',
  },
] as const;

export type DefectCategory = 'all' | 'scratch' | 'dent' | 'deformation' | 'region';

export interface DefectOverlay {
  id: string;
  category: Exclude<DefectCategory, 'all'>;
  label: string;
  description: string;
  x: number;
  y: number;
  width: number;
  height: number;
  severityTone: 'alert' | 'warning' | 'info';
}

// Calibrated directly to visible features on sheet_metal_inspection_1795671289430.jpg
export const SHEET_METAL_DEFECTS: DefectOverlay[] = [
  {
    id: 'defect-scratch',
    category: 'scratch',
    label: 'Scratch detected',
    description: 'Linear abrasion mark across the upper-left brushed flat plane.',
    x: 23.5,
    y: 25.5,
    width: 17.5,
    height: 19.5,
    severityTone: 'alert',
  },
  {
    id: 'defect-dent',
    category: 'dent',
    label: 'Dent detected',
    description: 'Localized shallow surface indentation adjacent to the aperture cluster.',
    x: 56.2,
    y: 45.2,
    width: 7.4,
    height: 10.2,
    severityTone: 'alert',
  },
  {
    id: 'defect-deformation',
    category: 'deformation',
    label: 'Surface deformation',
    description: 'Irregular contour wave along the lower stamped flange edge.',
    x: 41.5,
    y: 67.8,
    width: 26.5,
    height: 11.2,
    severityTone: 'warning',
  },
  {
    id: 'region-apertures',
    category: 'region',
    label: 'Inspection regions',
    description: 'Active optical verification boundary covering punched mounting features and stamped perimeter.',
    x: 13.5,
    y: 17.5,
    width: 72.5,
    height: 61.5,
    severityTone: 'info',
  },
];

export const CASE_STUDY_OUTCOMES = [
  'Improved defect identification',
  'Reduced dependency on manual inspection',
  'Improved inspection consistency',
  'Better manufacturing productivity',
] as const;

export interface EvolutionStage {
  index: string;
  title: string;
  status: string;
  description: string;
  visualCaption: string;
  image: string;
  imageAlt: string;
}

export const EVOLUTION_STAGES: EvolutionStage[] = [
  {
    index: '01',
    title: 'Perceive',
    status: 'Existing foundation',
    description:
      'Capture visual information through cameras, sensors and machine vision systems across high-volume industrial lines.',
    visualCaption: 'Industrial camera scanning a metal component',
    image: IMAGES.visionCamera,
    imageAlt: 'Industrial machine vision camera scanning a brushed metal component',
  },
  {
    index: '02',
    title: 'Understand',
    status: 'Intelligence layer',
    description:
      'Process visual information using AI to recognise objects, identify abnormalities and support operational decisions.',
    visualCaption: 'Object recognition, detection boxes and AI surface analysis',
    image: IMAGES.sheetMetal,
    imageAlt: 'Stamped sheet metal component analysed with AI defect bounding boxes',
  },
  {
    index: '03',
    title: 'Act',
    status: 'Emerging direction',
    description:
      'Explore translating intelligent decisions into physical movement through robotic systems and connected machinery.',
    visualCaption: 'Robotic arm conceptually interacting with an identified component',
    image: IMAGES.visionRobotics,
    imageAlt: 'Articulated industrial robotic arm poised over a machined aluminum housing',
  },
];

export interface RoboticsScenarioStep {
  step: number;
  code: string;
  title: string;
  description: string;
  conceptFocus: string;
}

export const ROBOTICS_SCENARIO_STEPS: RoboticsScenarioStep[] = [
  {
    step: 0,
    code: '01',
    title: 'Camera identifies an object',
    description:
      'An overhead industrial vision system captures the workspace and detects the presence of a manufactured metal component on the fixture.',
    conceptFocus: 'Optical detection & structured lighting',
  },
  {
    step: 1,
    code: '02',
    title: 'AI interprets its shape and position',
    description:
      'Visual intelligence estimates object geometry, orientation axes, and precise spatial coordinates relative to the workcell datum.',
    conceptFocus: 'Pose estimation & bounding geometry',
  },
  {
    step: 2,
    code: '03',
    title: 'A 3D representation visualises the object',
    description:
      'Depth sensing constructs a 3D point cloud and surface elevation map, verifying clearance and optimal grasp points in space.',
    conceptFocus: '3D depth sensing & point cloud mapping',
  },
  {
    step: 3,
    code: '04',
    title: 'A robotic arm conceptually picks and positions the object',
    description:
      'Vision-guided coordinates direct a connected robotic arm to approach, grasp, and place the component onto its target station.',
    conceptFocus: 'Conceptual vision-guided physical motion',
  },
];

export interface IndustrialApplication {
  id: string;
  title: string;
  description: string;
  maturity: 'Demonstrated experience' | 'Potential application';
  image: string;
  imageAlt: string;
  featured?: boolean;
  spanClass: string;
}

export const INDUSTRIAL_APPLICATIONS: IndustrialApplication[] = [
  {
    id: 'visual-inspection',
    title: 'Visual Inspection',
    description:
      'AI-powered identification of manufacturing defects and surface abnormalities across high-volume metal production.',
    maturity: 'Demonstrated experience',
    image: IMAGES.sheetMetal,
    imageAlt: 'Macro inspection of stamped sheet metal surface',
    featured: true,
    spanClass: 'md:col-span-2 lg:col-span-7',
  },
  {
    id: 'quality-control',
    title: 'Quality Control',
    description:
      'Intelligent inspection supporting consistent product quality and structured shop-floor reporting.',
    maturity: 'Demonstrated experience',
    image: IMAGES.qualityLine,
    imageAlt: 'Automated optical quality control station inspecting metal brackets',
    featured: true,
    spanClass: 'md:col-span-2 lg:col-span-5',
  },
  {
    id: 'production-monitoring',
    title: 'Production Monitoring',
    description:
      'Potential camera-based detection of production irregularities, line jams, and workflow deviations.',
    maturity: 'Potential application',
    image: IMAGES.visionCamera,
    imageAlt: 'Industrial camera monitoring an active manufacturing conveyor',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'vision-guided-robotics',
    title: 'Vision-Guided Robotics',
    description:
      'Potential use of visual intelligence and 3D positioning to guide precise robotic movements.',
    maturity: 'Potential application',
    image: IMAGES.visionRobotics,
    imageAlt: 'Robotic arm with overhead 3D optical sensor bar over aluminum workpiece',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'material-handling',
    title: 'Material Handling',
    description:
      'Explore intelligent object picking, positioning, machine tending, and adaptive part movement.',
    maturity: 'Potential application',
    image: IMAGES.visionRobotics,
    imageAlt: 'Precision mechanical gripper positioning a machined industrial component',
    spanClass: 'md:col-span-1 lg:col-span-4',
  },
  {
    id: 'workplace-safety',
    title: 'Workplace Safety',
    description:
      'Explore AI-based visual monitoring of industrial environments, restricted zones, and equipment boundaries.',
    maturity: 'Potential application',
    image: IMAGES.collaborativeFactory,
    imageAlt: 'Modern manufacturing floor with visual safety monitoring zones',
    spanClass: 'md:col-span-1 lg:col-span-6',
  },
  {
    id: 'collaborative-automation',
    title: 'Collaborative Automation',
    description:
      'Explore intelligent systems that assist workers with repetitive physical tasks alongside human supervision.',
    maturity: 'Potential application',
    image: IMAGES.collaborativeFactory,
    imageAlt: 'Engineer collaborating beside an industrial robotic cell',
    spanClass: 'md:col-span-2 lg:col-span-6',
  },
];

export interface EcosystemLayer {
  id: 'robotics' | 'sensors' | 'ai' | 'vision';
  name: string;
  role: string;
  summary: string;
  isFoundation?: boolean;
}

export const ECOSYSTEM_LAYERS: EcosystemLayer[] = [
  {
    id: 'robotics',
    name: 'Robotics',
    role: 'Emerging physical actuation',
    summary:
      'Connected articulated arms, collaborative manipulators, and industrial actuators capable of executing guided physical tasks.',
  },
  {
    id: 'sensors',
    name: 'Sensors',
    role: 'Spatial & environmental context',
    summary:
      '3D depth sensing, proximity feedback, and industrial IoT telemetry providing real-time physical awareness around machinery.',
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    role: 'Decision & orchestration layer',
    summary:
      'Deep learning models, adaptive classification, and decision logic translating perception into structured operational intent.',
  },
  {
    id: 'vision',
    name: 'Machine Vision',
    role: 'Veract existing foundation',
    summary:
      'High-precision optical inspection, surface defect detection, and visual quality intelligence proven in high-volume manufacturing.',
    isFoundation: true,
  },
];
