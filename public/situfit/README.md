# SituFit · VERSO-Bench

**[Open the SituFit project page →](https://mintlab.korea.ac.kr/situfit/)**

Project page for **SituFit: Reasoning about Relative Object Suitability under Task, State, and Relation Changes**.

## Current status

The project page is public at https://mintlab.korea.ac.kr/situfit/.

The Paper, Code, and Dataset buttons currently point to the Resources section and will be updated when the materials are released. The Paper link is planned to point to the arXiv record containing the main paper and supplementary material. Model training and evaluation code will be maintained in a separate repository; it is not included in this website folder.

## Deployment

Website source files are stored in `public/situfit/` within `mintlabkorea/mintlabkorea.github.io`. The repository's existing GitHub Actions workflow builds the lab website and deploys it to GitHub Pages when changes are pushed to `main`.

The site uses the lab's custom domain, `mintlab.korea.ac.kr`. No separate Pages configuration is needed for this folder. Keep SituFit website changes within `public/situfit/`.

## Local preview

From this folder, run `python -m http.server 8000` and open `http://localhost:8000`.

## Attribution

This page adapts the [Nerfies project page](https://nerfies.github.io/) and [template](https://github.com/nerfies/nerfies.github.io), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). See TEMPLATE-NOTICE.md. Research images, data, and paper rights are separate from the website template.
