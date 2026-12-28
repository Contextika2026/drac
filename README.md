# CONTEXTIKA — Company Website

A static, responsive, multi-page website built in plain HTML, CSS and JavaScript. No framework, package installation, build process, subscription, database or API keys are required. All styling and functionality are local to the project.

## Preview on your computer

1. Extract the ZIP file.
2. Open the extracted folder in VS Code or any text editor.
3. Double-click `index.html` to preview it in your browser. The navigation works from the extracted folder.
4. For a local server, open a terminal in the folder and run `python -m http.server 8000` (Python must be installed); visit http://localhost:8000.

## Edit your content

| File | What it controls |
| --- | --- |
| index.html | Homepage |
| about.html | About Us |
| mission-vision.html | Mission and Vision |
| services.html | Marketing, Communication and Strategy service offerings |
| the-contextika-edge.html | Differentiators and method |
| contact.html | Contact and project brief form |
| terms.html | Draft website terms |
| privacy.html | Draft privacy notice |
| disclaimer.html | Draft disclaimer |
| sitemap.html | Human-readable sitemap |
| 404.html | Page-not-found page |
| assets/styles.css | Colours, typography, layout, responsive styles |
| assets/config.js | Official email, phone, address and LinkedIn URL |
| assets/site.js | Mobile navigation and contact form behaviour |
| assets/favicon.png | Browser tab icon |
| sitemap.xml.example | Search-engine sitemap template |

Colours are defined near the top of `assets/styles.css` under `:root`. The text content is directly in each HTML file: search for the sentence you want to change. Shared navigation/footer markup is repeated in each page so the site works without JavaScript; edit each copy consistently when adding or renaming pages.

## Important before going live

- Confirm copy and service scope. The positioning statements, mission, vision and brand concept are proposed, not supplied official wording.
- Add your verified business details in `assets/config.js`. Do not use a placeholder address or pretend to have a working email.
- The contact form never sends data to a server. Visitors can copy their prepared brief. With a valid email configured, the form can open an email draft in the visitor's own email application; they must send it themselves. If you want server-side enquiries, configure a suitable form provider or backend and update your privacy notice.
- All three legal pages are drafts, not a guarantee of legal compliance. Obtain jurisdiction-specific review, specify your real legal entity and practices, and remove the draft notice only after approval. The final privacy language must reflect your chosen hosting and any integrations.
- After choosing the published URL, update all URLs in `sitemap.xml.example` and rename it to `sitemap.xml`. For example, a site in a repository path needs that path included in every URL.
- Keep passwords, private client information and credentials out of this project/repository.
- Update the footer and legal pages if CONTEXTIKA uses another registered business name.

## Put the source on GitHub

1. Sign in to GitHub and create a new repository, such as `contextika-website`. Choose a private repository if you do not wish to make the source code public.
2. Use the repository's **Add file → Upload files** workflow, or clone it and copy the extracted files into it locally. Upload the contents of the folder, not the ZIP itself. Ensure `index.html` and the `assets` directory are at the repository root; include `.nojekyll` if using GitHub Pages.
3. Commit your changes. To edit later, use the repository file editor or edit locally and commit the updated files.

## Hosting

GitHub is useful for storing and versioning the source. GitHub Pages is primarily intended for showcasing projects and has restrictions on business/transactional use. Since CONTEXTIKA is a commercial consultancy, verify whether your intended use complies before publishing there; a commercial-friendly static web host connected to the GitHub repository is another option. This site has no checkout, payment or account system.

If your intended use is permitted on Pages:
- Open your GitHub repository, choose **Settings → Pages**.
- Under **Build and deployment**, select **Deploy from a branch**.
- Choose the `main` branch, `/(root)` folder, and save.
- If desired, configure a custom domain through your hosting service and DNS provider.

Official GitHub information:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

The website is ready for editing and local preview; it has not been uploaded or published to your GitHub account.
