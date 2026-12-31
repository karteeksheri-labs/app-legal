# app-legal

Public privacy, support and terms pages for my apps, published with GitHub Pages from the `main` branch.

| App | Privacy | Support | Terms |
|---|---|---|---|
| [MorningMiles](https://karteeksheri-labs.github.io/app-legal/MorningMiles/) | [Privacy policy](https://karteeksheri-labs.github.io/app-legal/MorningMiles/privacy/) | [Support](https://karteeksheri-labs.github.io/app-legal/MorningMiles/support/) | [Apple's standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) |
| [YearPact](https://karteeksheri-labs.github.io/app-legal/YearPact/) | [Privacy policy](https://karteeksheri-labs.github.io/app-legal/YearPact/privacy/) | [Support](https://karteeksheri-labs.github.io/app-legal/YearPact/support/) | [Apple's standard EULA](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) |

## Add an app

Each app has its own folder with its own design, so changing one never affects another.

```
AppName/
  index.html            links to the pages below
  privacy/index.html
  support/index.html
  terms/index.html      only if the app doesn't use Apple's standard EULA
  assets/               styles, scripts and icon
```

1. Create the folder. Its name becomes part of the address, including capital letters.
2. Add a row for the app to `index.html` and to the table above.
3. Push to `main`. The pages update within a few minutes.

App Store listings link to these addresses, so don't rename a folder after its app is released.

There is no build step. Edit the HTML files directly. When a privacy policy changes, update its date too.
