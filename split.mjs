import { NodeIO } from '@gltf-transform/core';
import { cloneDocument } from '@gltf-transform/functions';
const io = new NodeIO();

const groups = {
  'LeverBox_red': ['Box3', 'Cube3', 'Lever3', 'LeverPart3', 'Empty3'],
  'LeverBox_blue': ['Box2', 'Cube2', 'Lever2', 'LeverPart2', 'Empty2'],
  'LeverBox_green': ['Box1', 'Cube1', 'Lever1', 'LeverPart1', 'Empty1'],
};

io.read('./public/Rotating_Squares.glb').then(async doc => {
  for (const [name, keep] of Object.entries(groups)) {
    const clone = cloneDocument(doc);
    clone.getRoot().listNodes().forEach(node => {
      if (keep.includes(node.getName()) === false) node.dispose();
    });
    await io.write('./public/' + name + '.glb', clone);
    console.log('wrote', name + '.glb');
  }
});
