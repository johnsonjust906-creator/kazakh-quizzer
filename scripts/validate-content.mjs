import fs from "node:fs";
import assert from "node:assert/strict";
const manifest=JSON.parse(fs.readFileSync("data/content/manifest.json","utf8"));
assert.equal(manifest.units.length,6,"Expected six curriculum units");
const schema=JSON.parse(fs.readFileSync("schemas/content.schema.json","utf8"));
assert.equal(schema.title,"Kvizer educational content");
const lessonFiles=["01-robot-dos.pl","02-ake-men-bala.pl","03-otbasymnyn-bir-kuni.pl","04-ananyn-mahabbaty.pl","05-ata-ana-zhauapkershiligi.pl","06-onegeli-otbasy.pl"];
let total=0;
for(const file of lessonFiles){
  const path="data/lessons/"+file;
  const pl=fs.readFileSync(path,"utf8");
  assert.match(pl,/^\\[name\\]/m,"Missing lesson name: "+file);
  assert.match(pl,/^\\[words\\]/m,"Missing vocabulary block: "+file);
  assert.match(pl,/^\\[end\\]/m,"Missing lesson end: "+file);
  const entries=pl.split(/\\r?\\n/).filter(line=>/^\\s*[-*]\\s+.+\\[.+\\]\\s*$/.test(line));
  assert.ok(entries.length>0,"Expected vocabulary entries in "+file);
  total+=entries.length;
}
const legacy=fs.readFileSync("data/lessons/grammar-analysis.pl","utf8");
assert.match(legacy,/^\\[name\\]/m);assert.match(legacy,/^\\[words\\]/m);assert.match(legacy,/^\\[end\\]/m);
const app=fs.readFileSync("app.js","utf8");
for(const feature of ["function parsePL","localStorage","function dictionary","function progress","function renderDrill","01-robot-dos.pl","06-onegeli-otbasy.pl"])assert.ok(app.includes(feature),"Missing app feature: "+feature);
console.log("Content validation passed.");
console.log("Units: "+manifest.units.length+"; curriculum lessons: "+lessonFiles.length+"; curriculum vocabulary entries: "+total);
