const packagePaths = [
  ['apps/cli/', 'portcn'],
  ['apps/docs/', '@portcn/docs'],
  ['packages/core/', '@portcn/core'],
];
const sharedConfiguration = /(?:^|\/)(?:package\.json|tsconfig[^/]*|[^/]*\.config\.[^/]+|AGENTS\.md|[^/]*lock[^/]*)$/;

function selectAffected(files) {
  if (!Array.isArray(files) || files.length === 0) return { full: true, reason: 'No reliable changed-file scope.' };
  const packages = new Set();
  for (const file of files) {
    if (typeof file !== 'string' || !file || sharedConfiguration.test(file))
      return { full: true, reason: 'Shared or package configuration changed.' };
    const match = packagePaths.find(([prefix]) => file.startsWith(prefix));
    if (!match) return { full: true, reason: 'Shared, root, workflow or unknown path changed.' };
    packages.add(match[1]);
  }
  if (packages.has('@portcn/core')) packages.add('portcn');
  return { full: false, packages: [...packages].sort() };
}
module.exports = { selectAffected };
