# Matrix service URL cleanup delivery artifacts

**DO NOT MERGE INTO MAIN.** This branch intentionally contains only delivery artifacts. Its minimal tree must never replace the canonical source tree.

**PREPARED / NOT INSTALLED / NOT PUBLISHED**

Canonical source authority: `main`, reviewed source commit [2b1e0b179ad9e897c0171a1916d3848c86b91f85](https://github.com/MatrixMassageBodywork-droid/matrix-wix-components/commit/2b1e0b179ad9e897c0171a1916d3848c86b91f85).

The eight renderer files and their manifest are byte-identical copies of that canonical commit. This small delivery tree allows immutable CDN source delivery without including the full source archive.

All existing image, font and other asset references remain absolute URLs, including existing immutable asset pins. No assets, imports or relative dependencies need to be copied here.

Creating this branch does not install the candidates, change live Wix source pins, alter page URLs or redirects, or publish the website. Use exact verified commit URLs after all required installation checks pass.
