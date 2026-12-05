export interface OverviewPillar {
  code: string;
  title: string;
  description: string;
}

export interface ServiceDivision {
  code: string;
  id: string;
  title: string;
  purpose: string;
  services: readonly string[];
  deliverables: string;
}

export interface IndustrySector {
  index: string;
  name: string;
  challenge: string;
  capability: string;
}

export type PlateMode = "terrain" | "ndvi" | "parcel";

export interface CapabilityWorkflow {
  id: string;
  code: string;
  title: string;
  division: string;
  plateMode: PlateMode;
  plateFigure: string;
  plateTitle: string;
  plateMeta: string;
  plateCaption: string;
  plateSource: string;
  summary: string;
  inputs: readonly string[];
  methods: readonly string[];
  outputs: readonly string[];
}

export interface DemonstrationItem {
  id: string;
  classification: "ILLUSTRATIVE TECHNICAL DEMONSTRATION";
  division: string;
  title: string;
  plateMode: PlateMode;
  problem: string;
  whatWasAnalyzed: string;
  studyArea: string;
  observationPeriod: string;
  datasets: readonly string[];
  method: string;
  outputs: string;
  findings: string;
  limitations: string;
}

export interface ApproachStage {
  step: string;
  title: string;
  description: string;
}

export interface TechnicalWorkPackage {
  id: string;
  code: string;
  title: string;
  problem: string;
  scope: string;
  deliverables: readonly string[];
  workflowFit: string;
}

export interface DirectSolution {
  id: string;
  title: string;
  qualification?: string;
  problem: string;
  deliverables: readonly string[];
}

export const heroData = {
  eyebrow: "REMOTE GEOSPATIAL DELIVERY",
  headline: ["Your Geospatial", "Delivery Partner."],
  subheadline:
    "KARA supports consulting, engineering and land-focused organisations with remote sensing analysis, spatial data processing, GIS development and environmental intelligence.",
  primaryCta: { label: "Explore Technical Partnerships", href: "#partnerships" },
  secondaryCta: { label: "Discuss a Project", href: "#direct-client-form" },
  figure: {
    figureNumber: "FIG 00",
    title: "TERRAIN & HYDROLOGICAL REFERENCE",
    metadata: "SCHEMATIC / DEM + DRAINAGE",
    caption:
      "Schematic terrain surface showing how elevation contours, drainage corridors, and parcel boundaries can inform early site screening.",
    sourceNote: "Illustrative spatial schema · no site measurements",
  },
};

export const audienceChannels = [
  {
    id: "technical-partners",
    index: "01",
    title: "Technical and consulting partners",
    description:
      "KARA supports geospatial, environmental, engineering and GIS consultancies through project-based delivery capacity—behind the scenes, white-label where agreed, or alongside your team.",
    organisations: [
      "Geospatial consultancies",
      "Environmental consultancies",
      "Engineering companies",
      "GIS and remote-sensing providers",
      "Infrastructure consultants",
    ],
  },
  {
    id: "direct-clients",
    index: "02",
    title: "Organisations working with land",
    description:
      "Direct assessments, monitoring and spatial technology for organisations making decisions about property, natural resources and infrastructure.",
    organisations: [
      "Property and land developers",
      "Forestry and land managers",
      "Environmental organisations",
      "Agricultural businesses",
      "Infrastructure operators",
    ],
  },
] as const;

export const partnershipPackages: TechnicalWorkPackage[] = [
  {
    id: "remote-sensing",
    code: "01 / REMOTE SENSING",
    title: "Remote Sensing & Change Detection Support",
    problem:
      "Satellite imagery can be difficult to prepare consistently across locations, dates and project requirements.",
    scope:
      "Prepare satellite imagery and carry out scoped land-cover classification, vegetation-index and change-analysis workflows for partner projects.",
    deliverables: [
      "Processed satellite imagery and GIS-ready datasets",
      "Land-cover, vegetation-index and change outputs",
      "Spatial statistics and technical documentation",
    ],
    workflowFit:
      "Supply agreed data packages and methods for integration into your analysis, reports or client deliverables.",
  },
  {
    id: "gis-workflows",
    code: "02 / GIS ENGINEERING",
    title: "GIS Development & Spatial Workflows",
    problem:
      "Repeated spatial data preparation and manual GIS steps can consume capacity across project teams.",
    scope:
      "Build or extend custom web GIS, spatial data pipelines, automation and API-connected geospatial applications.",
    deliverables: [
      "Web GIS applications and interactive mapping dashboards",
      "Spatial data pipelines and GIS automation",
      "API integrations and custom geospatial applications",
    ],
    workflowFit:
      "Work to agreed technical specifications, data schemas, access requirements and handover standards.",
  },
  {
    id: "terrain-environment",
    code: "03 / TERRAIN & ENVIRONMENT",
    title: "Terrain & Environmental Analysis Support",
    problem:
      "Land and infrastructure projects need clear terrain context and early visibility of environmental constraints.",
    scope:
      "Prepare elevation, slope and land-cover analysis, preliminary drainage screening, and supporting maps and reports.",
    deliverables: [
      "Elevation, slope and land-cover layers",
      "Preliminary terrain-derived drainage screening",
      "Environmental constraint maps and technical reports",
    ],
    workflowFit:
      "Provide scoped screening outputs to support early assessment; engineering-grade flood modelling requires specialist validation.",
  },
  {
    id: "monitoring-reporting",
    code: "04 / MONITORING",
    title: "Monitoring & Reporting Support",
    problem:
      "Distributed assets and land areas can be challenging to review consistently over time.",
    scope:
      "Create scoped satellite-based vegetation or land-cover monitoring and summarize spatial change for review.",
    deliverables: [
      "Vegetation and land-cover change analysis",
      "Change summaries and geographic prioritisation",
      "Periodic monitoring maps and reports",
    ],
    workflowFit:
      "Agree observation periods and review cycles up front, then supply repeatable outputs in the partner’s preferred formats.",
  },
];

export const directSolutions: DirectSolution[] = [
  {
    id: "site-intelligence",
    title: "Site Intelligence Assessment",
    problem:
      "Understand terrain, land cover and preliminary drainage conditions before committing to detailed site work.",
    deliverables: [
      "Site context and terrain maps",
      "Elevation and slope summaries",
      "Preliminary drainage screening and a documented report",
    ],
  },
  {
    id: "land-change",
    title: "Land Change Intelligence",
    problem:
      "Review how land cover and site conditions have changed across a defined area and observation period.",
    deliverables: [
      "Satellite-derived change layers",
      "Geographic change summaries",
      "GIS-ready outputs and methods notes",
    ],
  },
  {
    id: "forestry-vegetation",
    title: "Forestry & Vegetation Intelligence",
    problem:
      "Prioritise areas for review using repeatable satellite-based vegetation and canopy-change indicators.",
    deliverables: [
      "Vegetation-index summaries",
      "Land-cover and canopy-change maps",
      "Monitoring reports for management areas",
    ],
  },
  {
    id: "custom-systems",
    title: "Custom Geospatial Systems",
    problem:
      "Make spatial data and recurring analysis more accessible within existing operational workflows.",
    deliverables: [
      "Custom GIS applications and dashboards",
      "Spatial data pipelines and automation",
      "Documented handover and GIS-compatible exports",
    ],
  },
  {
    id: "agricultural-intelligence",
    title: "Agricultural Land Intelligence",
    qualification: "DEVELOPING · PROJECT-SPECIFIC SCOPE",
    problem:
      "Establish a suitable satellite-monitoring approach for agricultural land, based on the location, available data and project question.",
    deliverables: [
      "Scoped land-cover and vegetation monitoring",
      "Exploratory spatial summaries",
      "Project-specific methods and limitations",
    ],
  },
];

export const reasonsToWorkWithKara = [
  "Additional geospatial delivery capacity",
  "Flexible, project-based technical support",
  "Documented analytical workflows",
  "GIS-compatible deliverables",
  "Technical reporting and handover",
  "Remote collaboration",
];

export const overviewData = {
  index: "01",
  label: "OVERVIEW",
  title: "Consultancy rigour paired with geospatial software engineering",
  lead: "Organisations managing land, infrastructure, or natural resources need clear spatial evidence and reliable technical systems—without unnecessary abstraction.",
  pillars: [
    {
      code: "01 / ANALYTICAL RIGOUR",
      title: "Evidence-Led Spatial Assessment",
      description:
        "We structure site evaluations, terrain studies, and environmental monitoring around verifiable spatial datasets and transparent methodology.",
    },
    {
      code: "02 / OPERATIONAL CONTEXT",
      title: "Aligned With Commercial Decisions",
      description:
        "Outputs are designed for practical due diligence, engineering scoping, portfolio screening, and land-management operations.",
    },
    {
      code: "03 / CUSTOM ENGINEERING",
      title: "Built For Client Workflows",
      description:
        "Beyond one-off analysis, we develop custom GIS applications, spatial dashboards, and automated data-processing pipelines.",
    },
  ] satisfies OverviewPillar[],
};

export const serviceDivisions: ServiceDivision[] = [
  {
    code: "DIVISION A",
    id: "geospatial-intelligence",
    title: "Geospatial Intelligence",
    purpose:
      "Helping organisations understand the physical characteristics, environmental conditions, and spatial risks associated with specific locations and properties.",
    services: [
      "Site and property assessments",
      "Flood-risk analysis",
      "Terrain analysis",
      "Land-use monitoring",
    ],
    deliverables:
      "Spatial risk briefings, elevation & slope surfaces, flood exposure layers, GIS vector packages.",
  },
  {
    code: "DIVISION B",
    id: "agricultural-environmental",
    title: "Agricultural & Environmental Intelligence",
    purpose:
      "Providing multi-temporal spatial information and environmental analysis to support agricultural operations, forestry management, and baseline assessments.",
    services: [
      "Agricultural land monitoring",
      "Forestry monitoring",
      "Vegetation analysis",
      "Environmental change detection",
    ],
    deliverables:
      "Multi-season vegetation index series, canopy and land-cover change maps, parcel monitoring reports.",
  },
  {
    code: "DIVISION C",
    id: "custom-geospatial-technology",
    title: "Custom Geospatial Technology",
    purpose:
      "Developing software, analytical tools, and automated processing systems tailored to an organisation's specific geospatial and operational requirements.",
    services: [
      "GIS application development",
      "Geospatial dashboards",
      "AI-powered geospatial systems",
      "Custom data-processing solutions",
    ],
    deliverables:
      "Web GIS interfaces, automated spatial ETL pipelines, spatial APIs, custom analytical tooling.",
  },
];

export const industrySectors: IndustrySector[] = [
  {
    index: "01",
    name: "Corporate Organisations",
    challenge:
      "Evaluating physical site exposure, land holdings, and environmental change across distributed commercial portfolios.",
    capability:
      "Portfolio-wide spatial screening, land-use tracking, and executive geospatial dashboards.",
  },
  {
    index: "02",
    name: "Real Estate & Infrastructure Developers",
    challenge:
      "Identifying terrain constraints, drainage corridors, and flood exposure before committing capital to acquisition or design.",
    capability:
      "Pre-development site assessments, slope and elevation modelling, and flood-risk analysis.",
  },
  {
    index: "03",
    name: "Agricultural & Forestry Businesses",
    challenge:
      "Monitoring large land areas for seasonal crop variability, canopy condition, and boundary land-cover shifts.",
    capability:
      "Multi-spectral vegetation time-series monitoring, forestry tracking, and change detection.",
  },
  {
    index: "04",
    name: "Engineering & Environmental Consultancies",
    challenge:
      "Scaling specialist remote-sensing processing, terrain hydrology workflows, and repetitive spatial data preparation.",
    capability:
      "Technical spatial analysis support, automated GIS data pipelines, and custom analytical tools.",
  },
  {
    index: "05",
    name: "Government Institutions",
    challenge:
      "Maintaining structured visibility over land-use change, flood vulnerability, and environmental baselines across jurisdictions.",
    capability:
      "Systematic land-use monitoring, watershed terrain analysis, and accessible GIS reporting systems.",
  },
  {
    index: "06",
    name: "Research Organisations",
    challenge:
      "Processing multi-source satellite and elevation datasets into reproducible analytical pipelines and custom interfaces.",
    capability:
      "Custom spatial processing workflows, multi-temporal imagery pipelines, and bespoke software development.",
  },
];

export const capabilityWorkflows: CapabilityWorkflow[] = [
  {
    id: "terrain-flood",
    code: "WORKFLOW 01",
    title: "Terrain & Preliminary Drainage Screening",
    division: "Geospatial Intelligence",
    plateMode: "terrain",
    plateFigure: "FIG 01",
    plateTitle: "ELEVATION CONTOURS & FLOW ACCUMULATION",
    plateMeta: "ILLUSTRATIVE TERRAIN SCHEMA",
    plateCaption:
      "Conceptual terrain view for discussing elevation and drainage context in preliminary site screening; not a processed site model.",
    plateSource: "Public dataset references: Copernicus DEM (GLO-30) & HydroSHEDS",
    summary:
      "A representative workflow can derive terrain context from suitable elevation and hydrography data. This panel is illustrative and does not show results from a real site.",
    inputs: [
      "Digital Elevation Models (Copernicus DEM GLO-30 / national LiDAR)",
      "Hydrographic networks and catchment boundaries",
      "Parcel polygons and proposed site footprints",
    ],
    methods: [
      "Review and prepare elevation data for the agreed area",
      "Derive slope and other agreed terrain indicators",
      "Compare terrain patterns with available drainage data",
    ],
    outputs: [
      "Potential scoped terrain and drainage screening layers",
      "Area-level elevation and slope summaries",
      "Maps with documented methods and limitations",
    ],
  },
  {
    id: "vegetation-ndvi",
    code: "WORKFLOW 02",
    title: "Satellite Vegetation & Change Analysis",
    division: "Environmental Monitoring",
    plateMode: "ndvi",
    plateFigure: "FIG 02",
    plateTitle: "VEGETATION INDEX REFERENCE",
    plateMeta: "ILLUSTRATIVE SATELLITE SCHEMA",
    plateCaption:
      "Conceptual vegetation-index view; no time series, crop condition or measured change is represented.",
    plateSource: "Public dataset references: Copernicus Sentinel-2 L2A & ESA WorldCover",
    summary:
      "A project-specific workflow may compare vegetation-index patterns across suitable observation dates. This panel does not show processed imagery or crop diagnostics.",
    inputs: [
      "ESA Copernicus Sentinel-2 Level-2A surface reflectance imagery",
      "Scene classification / cloud-mask layers",
      "Field, forestry stand, or protected area boundaries",
    ],
    methods: [
      "Review imagery coverage, cloud conditions and observation dates",
      "Calculate agreed vegetation indices where data is suitable",
      "Summarize differences across the agreed areas and periods",
    ],
    outputs: [
      "Potential area-level vegetation summaries",
      "Scoped change layers and maps",
      "Monitoring notes with observation dates and limitations",
    ],
  },
  {
    id: "custom-gis-pipeline",
    code: "WORKFLOW 03",
    title: "Automated Spatial Processing & GIS Systems",
    division: "Custom Geospatial Technology",
    plateMode: "parcel",
    plateFigure: "FIG 03",
    plateTitle: "PARCEL OVERLAY & SCREENING WORKFLOW",
    plateMeta: "ILLUSTRATIVE VECTOR WORKFLOW",
    plateCaption:
      "Conceptual spatial overlay using sample geometry; no real parcel or risk result is represented.",
    plateSource: "Public dataset references: OpenStreetMap & Copernicus DEM; parcel schema illustrative",
    summary:
      "A scoped data workflow can validate supplied geometry and combine agreed spatial layers for structured review. This panel is illustrative, not a completed parcel assessment.",
    inputs: [
      "Client parcel portfolios, asset registries, or CAD/GIS exports",
      "Public terrain, land-cover, and infrastructure vector layers",
      "Organisational screening rules and reporting schemas",
    ],
    methods: [
      "Review coordinate systems and validate supplied geometry",
      "Intersect agreed layers using project-defined rules",
      "Prepare structured outputs or a web-map interface if scoped",
    ],
    outputs: [
      "Potential Python or database processing workflows",
      "Custom web GIS dashboards and screening interfaces",
      "Structured GIS or tabular exports",
    ],
  },
];

export const demonstrationsData: DemonstrationItem[] = [
  {
    id: "floodplain-terrain-modelling",
    classification: "ILLUSTRATIVE TECHNICAL DEMONSTRATION",
    division: "Geospatial Intelligence",
    title: "Terrain & Preliminary Drainage Screening",
    plateMode: "terrain",
    problem:
      "Early-stage land evaluation often needs terrain context before detailed site engineering is commissioned.",
    whatWasAnalyzed:
      "No real elevation or drainage data was processed; the plate is a schematic terrain reference.",
    studyArea: "Schematic polygon only; no real study area analyzed.",
    observationPeriod: "No observation period; illustrative plate.",
    datasets: [
      "Copernicus DEM (GLO-30)",
      "HydroSHEDS Drainage Network",
      "OpenStreetMap Hydrography",
    ],
    method:
      "Representative workflow: terrain conditioning, slope derivation and drainage-network context. These steps are described, not run against a real site in this plate.",
    outputs:
      "Schematic terrain visualization only; no site-specific GIS layers or report are represented.",
    findings:
      "No measured findings. The visualization is illustrative and contains no site analysis.",
    limitations:
      "Preliminary terrain-derived screening only. Not a flood-risk assessment, hydraulic model, engineering design or ground-validated result.",
  },
  {
    id: "agricultural-ndvi-monitoring",
    classification: "ILLUSTRATIVE TECHNICAL DEMONSTRATION",
    division: "Environmental Monitoring",
    title: "Satellite Vegetation Index Monitoring",
    plateMode: "ndvi",
    problem:
      "Satellite vegetation indices can support periodic review of land-cover and vegetation patterns when suitable imagery is available.",
    whatWasAnalyzed:
      "No satellite scenes or parcel data were processed; the plate is a schematic vegetation reference.",
    studyArea: "Schematic parcels only; no real study area analyzed.",
    observationPeriod: "No observation period; illustrative plate.",
    datasets: [
      "ESA Copernicus Sentinel-2 Level-2A (10 m)",
      "ESA WorldCover Land Cover",
    ],
    method:
      "Representative workflow: screen suitable imagery, derive vegetation indices and summarize values over agreed areas. No time series is processed in this plate.",
    outputs:
      "Schematic vegetation visualization only; no parcel-level statistics or monitoring report are represented.",
    findings:
      "No measured findings. No crop condition, stress, yield or field outcome is inferred.",
    limitations:
      "Illustrative only. Crop-specific diagnosis and agronomic recommendations require appropriate data, expertise and validation.",
  },
  {
    id: "automated-parcel-risk-assessment",
    classification: "ILLUSTRATIVE TECHNICAL DEMONSTRATION",
    division: "Custom Geospatial Technology",
    title: "Parcel Overlay & Screening Workflow",
    plateMode: "parcel",
    problem:
      "Repeated parcel checks can involve several spatial datasets and project-specific screening rules.",
    whatWasAnalyzed:
      "No real parcel geometry or screening layers were processed; the plate illustrates a possible overlay workflow.",
    studyArea: "Schematic parcel only; no real study area analyzed.",
    observationPeriod: "No observation period; illustrative plate.",
    datasets: [
      "Public Cadastral Geometry Schemas",
      "Copernicus DEM",
      "ESA WorldCover",
      "OpenStreetMap Infrastructure",
    ],
    method:
      "Representative workflow: validate supplied geometry, intersect agreed spatial layers and prepare structured records. No client parcel or risk score is processed here.",
    outputs:
      "Schematic map only; no parcel-specific rating, dataset package or software result is represented.",
    findings:
      "No measured findings. The plate illustrates a workflow concept, not a completed assessment.",
    limitations:
      "Data availability, resolution, positional accuracy and screening criteria must be reviewed for each project; outputs are not regulatory determinations.",
  },
];

export const approachStages: ApproachStage[] = [
  {
    step: "01",
    title: "Scope & Requirements Review",
    description:
      "We review the question, area, available data, required formats, timeline and acceptance criteria before work begins.",
  },
  {
    step: "02",
    title: "Data Acquisition & Preparation",
    description:
      "We source or prepare agreed datasets, inspect coverage and suitability, and record relevant limitations.",
  },
  {
    step: "03",
    title: "Analysis or Development",
    description:
      "We carry out the scoped geospatial analysis, data processing or GIS development using documented methods.",
  },
  {
    step: "04",
    title: "Quality Assurance & Documentation",
    description:
      "We check outputs against the agreed requirements and document methods, assumptions and limitations.",
  },
  {
    step: "05",
    title: "Delivery & Handover",
    description:
      "We deliver agreed datasets, reports or systems in the specified formats and hand them over for integration into your work.",
  },
];
