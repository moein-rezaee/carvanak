Local Scalar API Reference, MIT license in LICENSE. The embedded bundle is the unmodified browser distribution compressed with gzip. No npm dependency is required at runtime.

Rebuild from this directory using a temporary working directory for the archive.

```sh
npm pack @scalar/api-reference@1.89.0 --ignore-scripts --registry=https://registry.npmjs.org
echo '72194b8fa788748639be2cc92a1edc5fc53e329911fbf7f5becac2ca253b0ce2  scalar-api-reference-1.89.0.tgz' | shasum -a 256 -c -
tar -xOf scalar-api-reference-1.89.0.tgz package/dist/browser/standalone.js | gzip -9n > standalone.js.gz
tar -xOf scalar-api-reference-1.89.0.tgz package/LICENSE > LICENSE
```
