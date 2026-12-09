const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync('tools/material-graph-converter.html', 'utf8');
const scriptMatch = code.match(/<script>([\s\S]*)<\/script>/);
if (!scriptMatch) {
  console.log('No script tag found');
  process.exit(1);
}

// Strip the IIFE wrapper
let scriptContent = scriptMatch[1].trim();
scriptContent = scriptContent.replace(/^\(function\s*\(\)\s*\{\s*(?:'use strict';)?/, '');
scriptContent = scriptContent.replace(/\}\)\(\);?$/, '');

// Stop before DOM-dependent code (var source = document.getElementById...)
const domStart = scriptContent.indexOf('var source = document.getElementById');
const functionsScript = scriptContent.substring(0, domStart);

// Create a context with all necessary browser polyfills
const context = {
  console: console,
  // Document polyfill
  document: {
    createElement: () => ({
      getContext: () => ({ measureText: () => ({ width: 100 }) }),
      getAttribute: () => null,
      setAttribute: () => {},
      style: {},
      classList: { add: () => {}, remove: () => {}, contains: () => false },
    }),
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    addEventListener: () => {},
    removeEventListener: () => {},
    body: { appendChild: () => {}, removeChild: () => {} },
    createElementNS: () => ({}),
  },
  window: {
    innerWidth: 1920,
    innerHeight: 1080,
    devicePixelRatio: 1,
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    URL: { createObjectURL: () => '', revokeObjectURL: () => {} },
    getComputedStyle: () => ({ fontFamily: 'monospace' }),
    matchMedia: () => ({ matches: false, addEventListener: () => {} }),
    location: { origin: 'http://localhost' },
  },
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  URL: { createObjectURL: () => '', revokeObjectURL: () => {} },
  Map: Map,
  Set: Set,
  JSON: JSON,
  Math: Math,
  Error: Error,
  Number: Number,
  Array: Array,
  Object: Object,
  String: String,
  RegExp: RegExp,
  Promise: Promise,
  requestAnimationFrame: (cb) => setTimeout(cb, 16),
  cancelAnimationFrame: (id) => clearTimeout(id),
};

// Add global properties to context
Object.assign(context, global);

try {
  vm.createContext(context);
  vm.runInContext(functionsScript, context);
  console.log('Script loaded successfully, convert function:', typeof context.convert);

  var SAMPLE = [
    'Begin Object Class=/Script/UnrealEd.MaterialGraphNode_Comment Name="MaterialGraphNode_Comment_0"',
    '   NodeComment="Cel Shading\\nBase colour x Fresnel, opacity from a scalar parameter"',
    '   NodePosX=200',
    '   NodePosY=40',
    '   NodeWidth=980',
    '   NodeHeight=720',
    'End Object',
    'Begin Object Class=/Script/UnrealEd.MaterialGraphNode Name="MaterialGraphNode_Root_0"',
    '   Begin Object Class=/Script/UnrealEd.MaterialGraphNode_Pin Name="MaterialGraphNode_Pin_0"',
    '      PinName="Base Color"',
    '      LinkedTo=(MaterialGraphNode_3 1A2B3C4D5E6F7A8B,)',
    '      PinType=(PinCategory="materialinput")',
    '   End Object',
    '   Begin Object Class=/Script/UnrealEd.MaterialGraphNode_Pin Name="MaterialGraphNode_Pin_1"',
    '      PinName="Opacity"',
    '      LinkedTo=(MaterialGraphNode_4 8B7A6C5D4E3F2A1B,)',
    '      PinType=(PinCategory="materialinput")',
    '   End Object',
    '   MaterialExpressionEditorX=940',
    '   MaterialExpressionEditorY=260',
    'End Object',
    'Begin Object Class=/Script/UnrealEd.MaterialGraphNode Name="MaterialGraphNode_3"',
    '   Begin Object Class=/Script/UnrealEd.MaterialGraphNode_Pin Name="MaterialGraphNode_Pin_0"',
    '      PinName="A"',
    '      LinkedTo=(MaterialGraphNode_1 0D9273C09D7A9C5C,)',
    '   End Object',
    '   Begin Object Class=/Script/UnrealEd.MaterialGraphNode_Pin Name="MaterialGraphNode_Pin_1"',
    '      PinName="B"',
    '      LinkedTo=(MaterialGraphNode_Knot_0 55AA66BB77CC88DD,)',
    '   End Object',
    '   Begin Object Class=/Script/Engine.MaterialExpressionMultiply Name="MaterialExpressionMultiply_0"',
    '      MaterialExpressionEditorX=620',
    '      MaterialExpressionEditorY=230',
    '   End Object',
    'End Object',
    'Begin Object Class=/Script/UnrealEd.MaterialGraphNode Name="MaterialGraphNode_1"',
    '   Begin Object Class=/Script/Engine.MaterialExpressionConstant3Vector Name="MaterialExpressionConstant3Vector_0"',
    '      MaterialExpressionEditorX=290',
    '      MaterialExpressionEditorY=140',
    '      Constant=(R=0.32,G=0.08,B=0.5,A=1)',
    '   End Object',
    'End Object',
    'Begin Object Class=/Script/UnrealEd.MaterialGraphNode Name="MaterialGraphNode_2"',
    '   Begin Object Class=/Script/Engine.MaterialExpressionFresnel Name="MaterialExpressionFresnel_0"',
    '      MaterialExpressionEditorX=300',
    '      MaterialExpressionEditorY=330',
    '      Exponent=4',
    '   End Object',
    'End Object',
    'Begin Object Class=/Script/UnrealEd.MaterialGraphNode Name="MaterialGraphNode_4"',
    '   Begin Object Class=/Script/Engine.MaterialExpressionScalarParameter Name="MaterialExpressionScalarParameter_0"',
    '      MaterialExpressionEditorX=320',
    '      MaterialExpressionEditorY=560',
    '      ParameterName="Opacity"',
    '      DefaultValue=1',
    '   End Object',
    'End Object',
    'Begin Object Class=/Script/UnrealEd.MaterialGraphNode_Knot Name="MaterialGraphNode_Knot_0"',
    '   Begin Object Class=/Script/UnrealEd.MaterialGraphNode_Pin Name="MaterialGraphNode_Pin_0"',
    '      PinName="Input"',
    '      LinkedTo=(MaterialGraphNode_2 99AA88BB77CC66DD,)',
    '   End Object',
    '   MaterialExpressionEditorX=500',
    '   MaterialExpressionEditorY=390',
    'End Object'
  ].join('\n');

  const result = context.convert(SAMPLE, { title: 'Test Material Graph', includeComments: true, keepKnots: true, keepUnconnected: false });
  console.log('Conversion successful!');
  console.log('Nodes count:', result.graph.nodes.length);
  console.log('Wires count:', result.graph.wires.length);

  console.log('\n--- NODES DETAILED ---');
  result.graph.nodes.forEach((node, i) => {
    console.log(`${i+1}. [${node.kind.toUpperCase()}] "${node.title}" (id: ${node.id})`);
    if (node.inputs.length) {
      console.log('   Inputs:', node.inputs.map(p => `${p.name} (${p.type})`).join(', '));
    }
    if (node.outputs.length) {
      console.log('   Outputs:', node.outputs.map(p => `${p.name} (${p.type})`).join(', '));
    }
  });

  console.log('\n--- VERIFICATION CHECKS ---');
  const paramNode = result.graph.nodes.find(n => n.kind === 'parameter');
  const mathNode = result.graph.nodes.find(n => n.kind === 'math');
  const knotNode = result.graph.nodes.find(n => n.kind === 'flow');

  if (paramNode && paramNode.title === 'Scalar Parameter: Opacity') {
    console.log('✅ 1. Parameter name carried over correctly:', paramNode.title);
  } else {
    console.log('❌ 1. Parameter name check failed:', paramNode);
  }

  if (mathNode && mathNode.kind === 'math') {
    console.log('✅ 2. Node kind categorized correctly:', mathNode.title, '-> math');
  } else {
    console.log('❌ 2. Node kind check failed:', mathNode);
  }

  if (knotNode && knotNode.title !== 'Reroute') {
    console.log('✅ 3. Reroute/knot renamed dynamically based on connected pin:', knotNode.title);
  } else {
    console.log('❌ 3. Reroute naming check failed:', knotNode);
  }

} catch (e) {
  console.error('Test execution failed:', e.message);
  console.error(e.stack);
}