# tick-counter CLI demo

A minimum CLI implementation of the
[tick-counter library](https://github.com/hidden-primary-net/js-tick-demo-01-lib).

The [package.json](package.json) expects the library in a directory `../01-lib`
parallel to this repo directory!

## Start the app

```sh
npm install
npm run start
```

It should look similar to this:

```
$ npm run start

> tick-counter-cli-demo@0.0.1 start
> ts-node src/main.ts

Tick: 1
Tick: 2
Tick: 3
Tick: 4
Tick: 5
Tick: 6
Tick: 7
Tick: 8
Tick: 9
Stopped
```
