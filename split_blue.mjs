import { NodeIO } from '@gltf-transform/core';
import { cloneDocument } from '@gltf-transform/functions';
const io = new NodeIO();

io.read('./public/Rotating_Squares.glb').then(async doc => {
  const clone = cloneDocument(doc);
  clone.getRoot().listNodes().forEach(node => {
    const keep = ['Box2', 'Cube2', 'Lever2', 'LeverPart2', 'Empty2'];
    if (keep.includes(node.getName()) === false) node.dispose();
  });
  await io.write('./public/LeverBox_blue.glb', clone);
  console.log('done');
});
