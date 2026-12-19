import fs from "node:fs";
import assert from "node:assert/strict";
const manifest=JSON.parse(fs.readFileSync("data/content/manifest.json","utf8"));
assert.equal(manifest.units.length,6,"Expected six curriculum units");
const schema=JSON.parse(fs.readFileSync("schemas/content.schema.json","utf8"));
assert.equal(schema.title,"Kvizer educational content");
const lessonFiles=["01-robot-dos.pl","02-ake-men-bala.pl","03-otbasymnyn-bir-kuni.pl","04-ananyn-mahabbaty.pl","05-ata-ana-zhauapkershiligi.pl","06-onegeli-otbasy.pl"];
let total=0;
for(const file of lessonFiles){
  const pl=fs.readFileSync("data/lessons/"+file,"utf8");
  assert.ok(pl.startsWith("[name]"),"Missing lesson name: "+file);
  assert.ok(pl.includes("[words]"),"Missing vocabulary block: "+file);
  assert.ok(pl.includes("[end]"),"Missing lesson end: "+file);
  const entries=pl.split("\n").filter(line=>line.trim().startsWith("-")&&line.includes("[")&&line.trim().endsWith("]"));
  assert.ok(entries.length>0,"Expected vocabulary entries in "+file);
  total+=entries.length;
}
const legacy=fs.readFileSync("data/lessons/grammar-analysis.pl","utf8");
assert.ok(legacy.startsWith("[name]"));assert.ok(legacy.includes("[words]"));assert.ok(legacy.includes("[end]"));
const app=fs.readFileSync("app.js","utf8");
for(const feature of ["function parsePL","localStorage","function dictionary","function progress","function renderDrill","01-robot-dos.pl","06-onegeli-otbasy.pl"])assert.ok(app.includes(feature),"Missing app feature: "+feature);
console.log("Content validation passed.");
console.log("Units: "+manifest.units.length+"; curriculum lessons: "+lessonFiles.length+"; curriculum vocabulary entries: "+total);
