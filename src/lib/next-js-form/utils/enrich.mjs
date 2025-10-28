const normalize = (str) => str.normalize("NFD").toLowerCase();

const enriched = Object.fromEntries(
  Object.entries(countries).map(([iso2, v]) => [
    iso2,
    { ...v, index: normalize(v.primary) },
  ])
);

const output = "export default " + JSON.stringify(enriched, null, 2) + ";\n";

process.stdout.write(output);
