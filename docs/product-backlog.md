---
title: Product backlog
description: Enhancements planned for TrakRF, grouped by theme. Direction, not a commitment.
---

# Product backlog

What we plan to build, grouped by theme. Items marked "in progress" are being built now, and items marked "under evaluation" are ones we are still testing before deciding to build. For what has already shipped, see the [release notes](./release-notes).

:::note Direction, not a promise
This page shows where TrakRF is heading. It carries no dates, the order means nothing, and any item can change or be dropped. If one of these would decide a purchase or a rollout for you, [email support](mailto:support@trakrf.id). Hearing who needs what is how the order gets set.
:::

## Tracking, alarms and mustering

- **Direction at doors.** Know whether an asset went in or out through a doorway, not only that it was seen there. Alarms and notifications can then fire on one direction only, and a movements report counts every pass.
- **Mustering.** A live roll call for evacuations and drills: who has reached an assembly point and who is still unaccounted for, shown on a dashboard and on each location's map.
- **Location maps.** A floor plan for each location showing where people and assets are now, with any active alarm marked on its zone. Step back to an earlier moment, or replay the path one person or asset took.
- **Bluetooth angle-of-arrival positioning** (under evaluation). Place a Bluetooth tag more precisely than which room or zone it is in, for sites that need finer location accuracy.
- **Alarm severity levels.** Tell a warning from an emergency: a steady light for one, a flasher and siren for the other.
- **Alarm history.** One screen listing every alarm across your organization.
- **Notification delivery status.** See when an alert email or text failed to arrive, and how many alerts you have not read yet.
- **Dwell time.** See how long an asset has been where it is, in the app and in exports.

## Inventory and audits

- **Reconcile against last-known locations.** Check an expected list against where each asset was last seen, without scanning everything again. It flags what has moved and what has not been seen lately.
- **Baseline inventory and missing-asset reports.** Record what belongs at each location, then get a report of what is missing.
- **Offline handheld inventory.** Keep scanning with no connection. The results sync when you are back online.
- **Phone camera scanning** (in progress). Read a barcode with your phone's camera, with no reader attached.
- **Quantity-based inventory.** Track stock by quantity, not only as individually identified assets.

## Assets, people and locations

- **People, assets and inventory.** Mark each record as a person, an asset or an inventory item, so maps, mustering and reports treat each kind correctly.
- **Custom fields for assets.** Add your own fields to assets, so a record holds what your organization tracks.
- **Custom fields for locations.** The same for locations.
- **Tag prefix management.** Add one or more prefixes for your EPC numbering scheme. The app then hides the prefix wherever a tag number appears, in reads and in reports, so the number matches what is printed on the label. Fixed readers can use the same list to ignore tags that are not yours. See [How TrakRF shows tag IDs](./integrations/tag-numbering#how-trakrf-shows-tag-ids).
- **Tag numbers in lists and reports.** Show the tag number on reports, and sort assets by it.
- **Tag battery health.** See which Bluetooth tags are running low on battery before they stop reporting.

## Readers and hardware

- **Impinj readers.** Use Impinj fixed readers with TrakRF.
- **Chainway readers.** Use Chainway RFID readers with TrakRF.
- **CSL CS203X** (in progress). Use the CSL CS203X fixed reader with TrakRF.
- **Live read display.** A small standalone screen for a read point. It shows tags as they are read, without anyone opening the app.
- **Four-output alarm device.** Drive up to four lights, sirens or door signals from one read point.
- **Gateway and tag provisioner in one.** A Bluetooth gateway that also updates tag settings as tags pass by, so a tag never has to be collected to be changed. It also lets you set up tags and gateways from TrakRF, not from each vendor's own app.
- **Reader health in the app.** See that every fixed reader is reading, check one on demand, and get a prompt when its software is out of date.
- **Readers on restricted networks.** Connect fixed readers over port 443, for sites that block other outbound ports.

## Kits

- **Productized demo and starter kits.** Kits that arrive preconfigured: plug them in and read tags, with no on-site engineering.
- **Demo kit configurator.** Choose the readers, tags and outputs for a kit, enter your site's network details such as the Wi-Fi name and passphrase, and order it online. The kit arrives already set up for your network.

## App, accounts and integrations

- **Native mobile app.** A native TrakRF app for phones, alongside the web app, with device setup that is friendlier than the vendors' own apps.
- **Single sign-on.** Sign in through your company's identity provider, with SAML or OIDC.
- **More ways to sign in.** Email sign-in links and Google sign-in.
- **Organization ownership.** Transfer ownership of an organization to another member.
- **Bulk asset API.** Load many assets in one API call.
- **In-app assistant.** Ask about your assets and reports in plain language.
