// Regenera `code/structure.figma.json`. No se ejecuta con Node: se pega en la Plugin API de Figma
// (o lo lanza Claude con el conector de Figma) sobre el archivo Manteca Colora, y el resultado se guarda en el JSON.
const collection = (await figma.variables.getLocalVariableCollectionsAsync()).find((c) => c.name === "tokens")
const tokens = {}
for (const v of await figma.variables.getLocalVariablesAsync()) {
  if (v.variableCollectionId !== collection.id || !/^(space|border|breakpoints|containers|motion|font\/(size|line-height))\//.test(v.name)) continue
  let value = v.valuesByMode[collection.modes[0].modeId]
  while (value?.type === "VARIABLE_ALIAS") value = Object.values((await figma.variables.getVariableByIdAsync(value.id)).valuesByMode)[0]
  tokens[v.name] = value
}
const sets = {}
for (const page of figma.root.children) {
  if (/^(----|_temporal|_interno|cover|icons|Inventario|↪)/.test(page.name)) continue
  await page.loadAsync()
  for (const set of page.findAllWithCriteria({ types: ["COMPONENT_SET"] }))
    sets[set.name] = Object.fromEntries(Object.entries(set.componentPropertyDefinitions).filter(([, p]) => p.type === "VARIANT").map(([name, p]) => [name, p.variantOptions]))
}
return JSON.stringify({ sets, tokens })
