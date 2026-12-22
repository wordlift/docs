---
sidebar_position: 20
---

# WordPress Plugin

Use the WordLift Cloud plugin to:

- load the WordLift Cloud `bootstrap.js` script on the frontend,
- configure FAQ rendering defaults for WordLift Cloud output,
- assign semantic Entity Types directly in WordPress, and
- expose selected entity types in page metadata.

## What this plugin adds

- A dedicated **Entity Types** panel in the post and page editors.
- A managed `wl_entity_type` taxonomy based on a distilled Schema.org dataset.
- Front-end metadata output for selected entity types.
- Plugin settings with:
  - **Enable FAQ rendering** (global default, disabled by default)
  - **FAQ target element ID**
  - **FAQ HTML template** (editable HTML/Mustache)
  - **Enable telemetry** (optional admin-only usage telemetry)

## Open plugin settings

1. Go to **Plugins > Installed Plugins**.
2. Find **WordLift Cloud** and click **Settings**.

![WordLift Cloud plugin row with Settings link](/img/cloud-plugin/step-1-plugins-page.png)

3. Review settings in **Settings > WordLift Cloud**.

![WordLift Cloud settings page](/img/cloud-plugin/step-2-settings-page.png)

## Settings behavior

- `bootstrap.js` loading:
  - `https://cloud.wordlift.io/app/bootstrap.js` is injected on all frontend pages. The `wordlift_cloud_has_bootstrap_consent` filter can turn this off and defaults to `true`; don't connect it to a cookie banner or consent check.
  - `bootstrap.js` must run without waiting for consent or any user action; if a performance plugin delays JavaScript until the visitor interacts (such as WP Rocket's "Delay JavaScript execution"), exclude `bootstrap.js` from it. See [No user action required](./index.md#no-user-action-required).
  - if your site uses CSP, allow the WordLift Cloud script and API endpoint; see [Content Security Policy](./index.md#content-security-policy).
- **Enable FAQ rendering**:
  - disabled by default.
  - when enabled, plugin output adds FAQ-related `data-*` attributes to the bootstrap script and outputs in-page template markup (`wl-faq-template`).
- **FAQ target element ID**:
  - identifies where FAQ HTML should be rendered.
  - the plugin does **not** auto-create this container; developers add it to theme/templates.
- **FAQ HTML template**:
  - editable HTML/Mustache template used for FAQ rendering.
- Post-level override:
  - all public post types have a dedicated **FAQ** metabox with:
    - **Inherit (default)**
    - **Enable**
    - **Disable**
  - post override takes precedence over the global FAQ setting.
- Missing target behavior:
  - if FAQ rendering is enabled and target container is missing, logged-in admins see a frontend notice.
- **Enable telemetry**:
  - optional and admin-only.
  - tracks authenticated backend feature usage; no public frontend telemetry snippet is injected.

## Enable or disable FAQ per post

Use the **FAQ** metabox on the edit post screen to override the global FAQ setting for a single post.

- **Inherit (default)**: use the global plugin setting.
- **Enable**: force FAQ rendering for this post.
- **Disable**: force FAQ rendering off for this post.

### Block Editor metabox

![FAQ metabox in Block Editor](/img/cloud-plugin/step-7-block-editor-faq-metabox.png)

### Classic Editor metabox

![FAQ metabox in Classic Editor](/img/cloud-plugin/step-6-classic-editor-faq-metabox.png)

## Next steps

- To assign Entity Types to a web page, follow [Select Entity Types for a Web Page](./wordpress-plugin-entity-types.md).
- To load WordLift Cloud using GTM, see [WordLift Cloud via GTM](./google-tag-manager.md).
