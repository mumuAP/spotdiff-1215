// Both paintings replay the same brush strokes, switching only the catalogued motifs.
export function applyDifferences(brush, specs, forged) {
  return (index,paint) => {
    const {x,y} = specs[index]
    brush.at(x,y,()=>paint(forged))
  }
}
