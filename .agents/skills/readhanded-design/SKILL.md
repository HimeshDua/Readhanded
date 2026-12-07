---
name: readhanded-design
description: Implement or review Readhanded UI changes across the homepage, library, book details, and reader while preserving the established design and behavior.
---

# Readhanded design

1. Read the [repository design rules](../../../design.md), then inspect the current page and its shared components.
2. Identify the requested change and the paths users already take through the page. Preserve those paths unless changing one is part of the request.
3. Use the existing brand mark, theme tokens, and button variants. Check both color modes and avoid adding another component or motion library for behavior the project already supports.
4. Check the changed interaction at narrow and wide widths. Check keyboard access and reduced motion when relevant. For a reader change, check reopening a book at the saved position.
5. Report what changed and the checks that actually ran. When the user approves a lasting design rule, update the repository’s design document.
