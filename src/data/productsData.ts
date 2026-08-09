import { Product } from '../types';

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'grp-ptl-01',
    name: 'High-Precision Industrial Machine Tooling Block',
    category: 'PRECISION TOOLING',
    type: 'STANDARD_PRODUCT',
    price: 1450,
    sku: 'GRP-PTL-01',
    shortDescription: 'High-precision hardened tool steel machining block for toolroom datum references and precision fixture setups.',
    description: 'Custom precision ground industrial tooling block manufactured from high-grade alloy tool steel (HCHCR / D2). Engineered to sub-micron dimensional tolerances for toolroom Datum setup, VMC milling, and CMM quality inspection.',
    mainImage: '/precision-tooling/precision.jpg',
    realPhotos: [
      '/precision-tooling/precision.jpg'
    ],
    isRealPhoto: true,
    model3dKey: '',
    has3dModel: false,
    is3dIllustrative: false,
    material: 'D2 Tool Steel / HCHCR Alloy Steel',
    gstRate: 18,
    manufacturingProcess: ['CNC Surface Grinding', 'VMC Precision Milling', 'Sub-Zero Heat Treatment', 'CMM Verification'],
    applications: ['Toolroom Datum Setup', 'VMC Milling Reference', 'CMM Quality Inspection', 'Precision Jig Assembly'],
    customizationAvailable: true,
    leadTime: 'Immediate Dispatch / 2-3 Days',
    inStock: true,
    featured: true,
    technicalSpecs: {
      'Hardness': '60 ± 2 HRC',
      'Flatness & Parallelism': '±0.003 mm',
      'Surface Finish': 'Ra 0.15 micron mirror finish',
      'Coating': 'Anti-Rust Protective Coating'
    }
  },
  {
    id: 'grp-ptl-02',
    name: 'Sub-Micron Precision Tooling Insert & Gauge Set',
    category: 'PRECISION TOOLING',
    type: 'STANDARD_PRODUCT',
    price: 2850,
    sku: 'GRP-PTL-02',
    shortDescription: 'Precision ground tungsten carbide & hardened alloy steel tooling insert for high-accuracy VMC machining.',
    description: 'Heavy-duty precision tooling insert engineered for extended wear resistance and high repeatability under high-speed milling operations.',
    mainImage: '/precision-tooling/precision.jpg',
    realPhotos: [
      '/precision-tooling/precision.jpg'
    ],
    isRealPhoto: true,
    model3dKey: '',
    has3dModel: false,
    is3dIllustrative: false,
    material: 'Tungsten Carbide / EN31 Alloy Steel',
    gstRate: 18,
    manufacturingProcess: ['CNC Wire Cut EDM', 'Precision Profile Grinding', 'Vacuum Hardening'],
    applications: ['High-Speed VMC Milling', 'Toolroom Datum Gauge', 'Production Tooling'],
    customizationAvailable: true,
    leadTime: 'Immediate Dispatch / 2-3 Days',
    inStock: true,
    featured: true,
    technicalSpecs: {
      'Hardness': '62 HRC',
      'Concentricity': '±0.002 mm',
      'Wear Resistance': 'High Wear Resistance Grade'
    }
  },
  {
    id: 'grp-pt-01',
    name: 'High Precision Progressive Punching & Blanking Die',
    category: 'PRESS TOOLS',
    type: 'CUSTOM_QUOTE_PRODUCT',
    sku: 'GRP-PT-PRG-01',
    shortDescription: 'Multi-station high-speed progressive press tool die set engineered for complex sheet metal stamping.',
    description: 'Custom engineered high-precision progressive press tool manufactured using premium alloy steel (D2/OHNS). Designed for continuous high-speed stamping operations with hardened stripper plates and modular punch inserts.',
    mainImage: '/press-tools/press-tool-1.jpg',
    realPhotos: [
      '/press-tools/press-tool-1.jpg',
      '/press-tools/press-tool-2.jpg',
      '/press-tools/press-tool-3.jpg'
    ],
    isRealPhoto: true,
    model3dKey: 'press-tool',
    has3dModel: true,
    is3dIllustrative: false,
    material: 'D2 Tool Steel / HCHCR / OHNS (or as per customer requirement)',
    gstRate: 18,
    manufacturingProcess: ['CNC Wire Cut EDM', 'Precision Surface Grinding', 'VMC Milling', 'Vacuum Heat Treatment'],
    applications: ['Automotive Stamping', 'Electrical Enclosures', 'Hardware Components', 'Appliance Assemblies'],
    customizationAvailable: true,
    leadTime: 'Available as per customer requirement',
    featured: true,
    technicalSpecs: {
      'Die Plate Hardness': '58 - 62 HRC (as required)',
      'Tolerance Range': '±0.005 mm',
      'Press Capacity Support': 'Available as per customer requirement',
      'Guide Pin Assembly': 'Ball Bearing Guide Bush Set',
      'Stroke Rate': 'Available as per customer requirement'
    }
  },
  {
    id: 'grp-pt-02',
    name: 'Compound Blanking & Piercing Tool Assembly',
    category: 'PRESS TOOLS',
    type: 'CUSTOM_QUOTE_PRODUCT',
    sku: 'GRP-PT-CMP-02',
    shortDescription: 'Single-operation compound die designed for high concentricity blanking and hole piercing.',
    description: 'Precision compound press tool engineered to perform outer contour blanking and inner piercing in a single press stroke, ensuring maximum dimensional accuracy.',
    mainImage: '/press-tools/press-tool-2.jpg',
    realPhotos: [
      '/press-tools/press-tool-2.jpg',
      '/press-tools/press-tool-3.jpg',
      '/press-tools/press-tool-1.jpg'
    ],
    isRealPhoto: true,
    model3dKey: '',
    has3dModel: false,
    is3dIllustrative: false,
    material: 'HCHCR D3 / OHNS Steel (or as per customer requirement)',
    gstRate: 18,
    manufacturingProcess: ['CNC Profile Grinding', 'Wire Cut EDM', 'Conventional Milling', 'Hardening'],
    applications: ['Washer & Gasket Stamping', 'Precision Brackets', 'Motor Lamination', 'Structural Fasteners'],
    customizationAvailable: true,
    leadTime: 'Available as per customer requirement',
    featured: true,
    technicalSpecs: {
      'Hardness': '60 ± 2 HRC',
      'Tolerance': '±0.008 mm',
      'Max Sheet Thickness': 'Available as per customer requirement',
      'Ejector System': 'Spring Loaded Mechanical Ejector'
    }
  },
  {
    id: 'grp-jf-01',
    name: 'Heavy-Duty CNC Machining Milling Fixture',
    category: 'JIGS & FIXTURES',
    type: 'CUSTOM_QUOTE_PRODUCT',
    sku: 'GRP-JF-MLG-01',
    shortDescription: 'Pneumatic hydraulic clamping milling fixture designed for high-vibration CNC machining setups.',
    description: 'Rigid, high-repeatability CNC milling jig designed for quick loading and precise part locating. Features hardened tool steel resting pads, clamp arms, and zero-point alignment pins.',
    mainImage: '/jig-and-fixture/jig-and-fixture-1.jpg',
    realPhotos: [
      '/jig-and-fixture/jig-and-fixture-1.jpg',
      '/jig-and-fixture/jig-and-fixture-2.jpg',
      '/jig-and-fixture/jig-and-fixture-3.jpg',
      '/jig-and-fixture/jig-and-fixture-4.jpg'
    ],
    isRealPhoto: true,
    model3dKey: 'jig-fixture',
    has3dModel: true,
    is3dIllustrative: false,
    material: 'EN31 / C45 Steel Base / Hardened Inserts',
    gstRate: 18,
    manufacturingProcess: ['VMC Machining', 'Precision Boring', 'Cylindrical Grinding', 'Blackizing Coating'],
    applications: ['Engine Block Machining', 'Transmission Housing', 'Pump Body Milling', 'Heavy Engineering'],
    customizationAvailable: true,
    leadTime: 'Available as per customer requirement',
    featured: true,
    technicalSpecs: {
      'Locating Accuracy': '±0.005 mm',
      'Clamping Mechanism': 'Pneumatic / Manual Toggle Clamp',
      'Baseplate Flatness': '0.005 mm over 500mm',
      'Coating': 'Anti-Rust Black Oxide Coating'
    }
  },
  {
    id: 'grp-jf-02',
    name: 'Multi-Station Machining Jig & Modular Clamp Assembly',
    category: 'JIGS & FIXTURES',
    type: 'CUSTOM_QUOTE_PRODUCT',
    sku: 'GRP-JF-MOD-02',
    shortDescription: 'Flexible modular jig assembly for multi-part batch production on VMC machining centers.',
    description: 'Modular production jig allowing simultaneous clamping of multiple workpieces. Built with ground locator blocks and quick-release toggle clamps.',
    mainImage: '/jig-and-fixture/jig-and-fixture-4.jpg',
    realPhotos: [
      '/jig-and-fixture/jig-and-fixture-4.jpg',
      '/jig-and-fixture/jig-and-fixture-5.jpg',
      '/jig-and-fixture/jig-and-fixture-6.jpg',
      '/jig-and-fixture/jig-and-fixture-2.jpg'
    ],
    isRealPhoto: true,
    model3dKey: '',
    has3dModel: false,
    is3dIllustrative: false,
    material: 'EN9 / Hardened Steel Pins',
    gstRate: 18,
    manufacturingProcess: ['5-Axis VMC Machining', 'Surface Grinding', 'Induction Hardening'],
    applications: ['Batch Manufacturing', 'Automotive Components', 'Valve Bodies', 'Agricultural Spares'],
    customizationAvailable: true,
    leadTime: 'Available as per customer requirement',
    featured: true,
    technicalSpecs: {
      'Station Count': 'Available as per customer requirement',
      'Repeatability': '±0.005 mm',
      'Clamp Force': 'Available as per customer requirement'
    }
  },
  {
    id: 'grp-jf-03',
    name: 'Precision VMC Modular Clamping Fixture Plate',
    category: 'JIGS & FIXTURES',
    type: 'CUSTOM_QUOTE_PRODUCT',
    sku: 'GRP-JF-VMC-03',
    shortDescription: 'High-precision ground steel grid fixture plate with hardened bushings for rapid VMC job setup.',
    description: 'Precision ground grid fixture baseplate engineered for rapid part positioning and high-rigidity clamping during 3-axis and 5-axis VMC machining operations.',
    mainImage: '/jig-and-fixture/jig-and-fixture-5.jpg',
    realPhotos: [
      '/jig-and-fixture/jig-and-fixture-5.jpg',
      '/jig-and-fixture/jig-and-fixture-6.jpg',
      '/jig-and-fixture/jig-and-fixture-3.jpg',
      '/jig-and-fixture/jig-and-fixture-1.jpg'
    ],
    isRealPhoto: true,
    model3dKey: '',
    has3dModel: false,
    is3dIllustrative: false,
    material: 'C45 / EN24 Alloy Steel',
    gstRate: 18,
    manufacturingProcess: ['VMC Machining', 'Grid Hole Jig Boring', 'Induction Hardening', 'Surface Grinding'],
    applications: ['VMC Machining Centers', 'Toolroom Milling', 'Batch Production', 'Precision Component Boring'],
    customizationAvailable: true,
    leadTime: 'Available as per customer requirement',
    featured: true,
    technicalSpecs: {
      'Grid Pitch Accuracy': '±0.005 mm',
      'Baseplate Parallelism': '0.005 mm over 600mm',
      'Surface Hardness': '55 HRC'
    }
  },
  {
    id: 'grp-wf-01',
    name: 'Automotive Tubular Chassis Welding Fixture',
    category: 'WELDING FIXTURES',
    type: 'CUSTOM_QUOTE_PRODUCT',
    sku: 'GRP-WF-AUT-01',
    shortDescription: 'Robust copper-backed robotic welding fixture engineered for distortion-free frame welding.',
    description: 'Precision welding fixture designed for MIG/TIG and robotic arm welding processes. Features heat-resistant beryllium copper backing plates and pneumatic toggle clamps.',
    mainImage: '/welding-fixture/welding-fixture.jpg',
    realPhotos: [
      '/welding-fixture/welding-fixture.jpg'
    ],
    isRealPhoto: true,
    model3dKey: 'welding-fixture',
    has3dModel: true,
    is3dIllustrative: false,
    material: 'Structural Steel Base + Copper Backing & Hardened Locators',
    gstRate: 18,
    manufacturingProcess: ['Precision Fabrication', 'Laser Cutting', 'VMC Boring', 'Stress Relieving'],
    applications: ['2-Wheeler & 4-Wheeler Chassis', 'Exhaust Manifold Assembly', 'Structural Tubular Frames', 'Agricultural Equipment'],
    customizationAvailable: true,
    leadTime: 'Available as per customer requirement',
    featured: true,
    technicalSpecs: {
      'Thermal Resistance': 'Spatter Proof / Copper Heat Sink',
      'Alignment Tolerance': '±0.1 mm',
      'Clamping Type': 'Heavy Duty Pneumatic Toggle',
      'Grounding Connection': 'Integrated Copper Earthing Point'
    }
  }
];

export const CATEGORIES_LIST = [
  'PRECISION TOOLING',
  'PRESS TOOLS',
  'JIGS & FIXTURES',
  'WELDING FIXTURES'
] as const;

export const CATEGORY_COVERS: Record<string, string> = {
  'PRECISION TOOLING': '/precision-tooling/precision.jpg',
  'PRESS TOOLS': '/press-tools/press-tool-1.jpg',
  'JIGS & FIXTURES': '/jig-and-fixture/jig-and-fixture-1.jpg',
  'WELDING FIXTURES': '/welding-fixture/welding-fixture.jpg',
};
