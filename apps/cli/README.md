# InkUI

Build React terminal interfaces with Ink 6 and React 19. Browse the interactive playground, then copy the TypeScript components you want into your project.

~~~sh
npx @inkui-cli/inkui playground
npx @inkui-cli/inkui list
npx @inkui-cli/inkui add spinner log-view
~~~

Run the installer from your application directory. Edit the generated files under `components/ui`. Existing component files are preserved unless you pass `--overwrite`.

[Getting started](https://inkui-lib.vercel.app/docs/getting-started/introduction) | [LogView example](https://inkui-lib.vercel.app/docs/components/log-view) | [Release history](https://inkui-lib.vercel.app/changelog)

## Investigate slow builds

Compare [stage overlap](https://inkui-lib.vercel.app/docs/components/stage-timeline) and [timing changes](https://inkui-lib.vercel.app/docs/components/duration-diff), then inspect [retry delays](https://inkui-lib.vercel.app/docs/components/retry-history) and [cache misses](https://inkui-lib.vercel.app/docs/components/cache-report).

```sh
npx @inkui-cli/inkui add stage-timeline duration-diff retry-history cache-report
```

## Try a component

[Browse the live gallery](https://inkui-lib.vercel.app/components) or [switch datasets in Histogram](https://inkui-lib.vercel.app/docs/components/histogram).

For samples `[2, 5, 5, 10, 11]` and cutoffs `[5, 10]`, Histogram renders these bucket counts at width 6.

```text
≤ 5  3 ██████
> 5 and ≤ 10  1 ██
> 10  1 ██
```

```sh
npx @inkui-cli/inkui add histogram
```
